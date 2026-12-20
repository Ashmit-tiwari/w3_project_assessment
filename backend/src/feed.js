import { z } from "zod";
import { Types } from "mongoose";
import { Post, publicUser } from "./models.js";
import { fail } from "./auth.js";
export const oid = z.string().regex(/^[a-f0-9]{24}$/i);
export const search = z.string().trim().max(100).default("");
export const literal = (value) => new RegExp(RegExp.escape(value), "i");
const sorts = {
  latest: null,
  most_liked: "likesCount",
  most_commented: "commentsCount",
  mine: null,
  mostLiked: "likesCount",
  mostCommented: "commentsCount",
};
const args = z.object({
  sort: z.enum(Object.keys(sorts)).default("latest"),
  limit: z.coerce.number().int().min(1).max(30).default(10),
  search,
  cursor: z.string().max(512).optional(),
});
const cursorSchema = z.object({
  id: oid,
  date: z.iso.datetime(),
  score: z.number().int().nonnegative(),
  sort: z.string(),
});
export const projection = (user) => ({
  author: 1,
  text: 1,
  "image.url": 1,
  likesCount: 1,
  commentsCount: 1,
  createdAt: 1,
  updatedAt: 1,
  isLiked: user ? { $in: [user._id, "$likes.userId"] } : { $literal: false },
});
export const present = (p) => ({
  id: p._id,
  author: publicUser(p.author),
  text: p.text,
  imageUrl: p.image?.url ?? null,
  likesCount: p.likesCount,
  commentsCount: p.commentsCount,
  isLiked: p.isLiked ?? false,
  createdAt: p.createdAt,
  updatedAt: p.updatedAt,
});
export async function feed(req, res) {
  const { sort, limit, search: term, cursor } = args.parse(req.query);
  const field = sorts[sort];
  const filter = {};
  if (req.params.userId)
    filter["author.userId"] = new Types.ObjectId(oid.parse(req.params.userId));
  if (sort === "mine") {
    if (!req.user) fail(401, "Please sign in.");
    filter["author.userId"] = req.user._id;
  }
  if (term)
    filter.$or = [
      { text: literal(term) },
      { "author.username": literal(term) },
    ];
  if (cursor) {
    let c;
    try {
      c = cursorSchema.parse(
        JSON.parse(Buffer.from(cursor, "base64url").toString()),
      );
    } catch {
      fail(400, "Invalid cursor.");
    }
    if (c.sort !== sort) fail(400, "Sort changed. Restart pagination.");
    const date = new Date(c.date);
    const same = field ? { [field]: c.score } : {};
    const after = [
      { ...same, createdAt: { $lt: date } },
      { ...same, createdAt: date, _id: { $lt: new Types.ObjectId(c.id) } },
    ];
    if (field) after.push({ [field]: { $lt: c.score } });
    filter.$and = [{ $or: after }];
  }
  const order = { ...(field ? { [field]: -1 } : {}), createdAt: -1, _id: -1 };
  const rows = await Post.aggregate([
    { $match: filter },
    { $sort: order },
    { $limit: limit + 1 },
    { $project: projection(req.user) },
  ]).option({ maxTimeMS: 5000 });
  const hasMore = rows.length > limit;
  if (hasMore) rows.pop();
  const last = rows.at(-1);
  const nextCursor = hasMore
    ? Buffer.from(
        JSON.stringify({
          id: last._id,
          date: last.createdAt,
          sort,
          score: field ? last[field] : 0,
        }),
      ).toString("base64url")
    : null;
  res.json({ data: { posts: rows.map(present), hasMore, nextCursor } });
}
