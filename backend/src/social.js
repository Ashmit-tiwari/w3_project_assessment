import { Router } from "express";
import { z } from "zod";
import multer from "multer";
import { Types } from "mongoose";
import { User, Post, identityOf, publicUser } from "./models.js";
import { requireUser, fail } from "./auth.js";
import { feed, projection, present, oid, literal, search } from "./feed.js";
import { optimize } from "./media.js";

function found(record) {
  if (!record) fail(404, "Not found.");
  return record;
}
function comment(c) {
  return {
    id: c._id,
    author: publicUser(c),
    text: c.text,
    createdAt: c.createdAt,
  };
}
async function readPost(req) {
  const [row] = await Post.aggregate([
    { $match: { _id: req.postId } },
    { $project: projection(req.user) },
  ]);
  return present(found(row));
}
export function social(storage, config) {
  const router = Router();
  const max = Number(config.MAX_IMAGE_SIZE_MB || 5);
  if (!(max > 0 && max <= 5)) throw Error("Invalid image size limit");
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: max * 1024 * 1024,
      files: 1,
      fields: 1,
      fieldSize: 5000,
    },
  }).single("image");
  router.param("id", (req, res, next, value) => {
    req.postId = new Types.ObjectId(oid.parse(value));
    next();
  });
  router.get("/posts", feed);
  router.get("/posts/:id", async (req, res) =>
    res.json({ data: { post: await readPost(req) } }),
  );
  router.post("/posts", requireUser, upload, async (req, res) => {
    const text = z.string().trim().max(1000).default("").parse(req.body?.text);
    if (!text && !req.file) fail(400, "Add text or an image.");
    const image = req.file
      ? await storage.upload(await optimize(req.file))
      : undefined;
    let post;
    try {
      post = await Post.create({ text, image, author: identityOf(req.user) });
    } catch (e) {
      if (image) await storage.remove(image.publicId);
      throw e;
    }
    res.status(201).json({ data: { post: present(post) } });
  });
  router.delete("/posts/:id", requireUser, async (req, res) => {
    const row = await Post.findOneAndDelete({
      _id: req.postId,
      "author.userId": req.user._id,
    }).select("image.publicId");
    if (!row) {
      found(await Post.exists({ _id: req.postId }));
      fail(403, "Only the author can delete a post.");
    }
    if (row.image) await storage.remove(row.image.publicId);
    res.json({ data: { deleted: true } });
  });
  router.get("/posts/:id/likes", async (req, res) => {
    const row = found(await Post.findById(req.postId).select("likes").lean());
    res.json({ data: { users: row.likes.map(publicUser) } });
  });
  router.put("/posts/:id/like", requireUser, async (req, res) => {
    const result = await Post.updateOne(
      {
        _id: req.postId,
        "likes.userId": { $ne: req.user._id },
        likesCount: { $lt: 20000 },
      },
      { $push: { likes: identityOf(req.user) }, $inc: { likesCount: 1 } },
    );
    if (
      !result.matchedCount &&
      (await Post.exists({
        _id: req.postId,
        "likes.userId": { $ne: req.user._id },
      }))
    )
      fail(409, "Like limit reached.");
    res.json({ data: { post: await readPost(req) } });
  });
  router.delete("/posts/:id/like", requireUser, async (req, res) => {
    await Post.updateOne(
      { _id: req.postId, "likes.userId": req.user._id },
      { $pull: { likes: { userId: req.user._id } }, $inc: { likesCount: -1 } },
    );
    res.json({ data: { post: await readPost(req) } });
  });
  router.get("/posts/:id/comments", async (req, res) => {
    const row = found(
      await Post.findById(req.postId).select("comments").lean(),
    );
    res.json({ data: { comments: row.comments.map(comment) } });
  });
  router.post("/posts/:id/comments", requireUser, async (req, res) => {
    const text = z.string().trim().min(1).max(500).parse(req.body?.text);
    const item = {
      ...identityOf(req.user),
      _id: new Types.ObjectId(),
      createdAt: new Date(),
      text,
    };
    const row = await Post.findOneAndUpdate(
      { _id: req.postId, commentsCount: { $lt: 3000 } },
      { $push: { comments: item }, $inc: { commentsCount: 1 } },
      { returnDocument: "after" },
    ).select("commentsCount");
    if (!row) {
      found(await Post.exists({ _id: req.postId }));
      fail(409, "Comment limit reached.");
    }
    res
      .status(201)
      .json({
        data: { comment: comment(item), commentsCount: row.commentsCount },
      });
  });
  router.delete(
    "/posts/:id/comments/:commentId",
    requireUser,
    async (req, res) => {
      const id = oid.parse(req.params.commentId);
      const row = await Post.findOneAndUpdate(
        {
          _id: req.postId,
          comments: { $elemMatch: { _id: id, userId: req.user._id } },
        },
        { $pull: { comments: { _id: id } }, $inc: { commentsCount: -1 } },
        { returnDocument: "after" },
      ).select("commentsCount");
      if (!row) {
        found(await Post.exists({ _id: req.postId, "comments._id": id }));
        fail(403, "Only the comment author can delete it.");
      }
      res.json({ data: { commentsCount: row.commentsCount } });
    },
  );
  router.get("/users", async (req, res) => {
    const users = await User.find({
      usernameKey: literal(search.parse(req.query.search)),
    })
      .sort({ usernameKey: 1 })
      .limit(30)
      .lean();
    res.json({ data: { users: users.map(publicUser) } });
  });
  router.get("/users/:userId/posts", feed);
  router.get("/users/:userId", async (req, res) => {
    const u = found(await User.findById(oid.parse(req.params.userId)).lean());
    const [stats] = await Post.aggregate([
      { $match: { "author.userId": u._id } },
      {
        $group: {
          _id: null,
          postsCount: { $sum: 1 },
          totalLikesReceived: { $sum: "$likesCount" },
          totalCommentsReceived: { $sum: "$commentsCount" },
        },
      },
    ]);
    res.json({
      data: {
        user: {
          ...publicUser(u),
          createdAt: u.createdAt,
          postsCount: stats?.postsCount ?? 0,
          totalLikesReceived: stats?.totalLikesReceived ?? 0,
          totalCommentsReceived: stats?.totalCommentsReceived ?? 0,
        },
      },
    });
  });
  return router;
}
