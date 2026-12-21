import { test } from "node:test";
import assert from "node:assert/strict";
import { MongoMemoryReplSet } from "mongodb-memory-server-core";
import mongoose from "mongoose";
import { seed, id } from "../scripts/seed-demo.js";
import { batch, assetId } from "../scripts/demo-media.js";
import { connect } from "../src/models.js";

test("demo seed is insert-only, repeatable and collision-safe", async () => {
  const rs = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  try {
    await connect(rs.getUri(), "seed_test");
    const db = mongoose.connection.db;
    const users = db.collection("users"),
      posts = db.collection("posts");
    const row = {
      username: "Original",
      email: "real@example.test",
      usernameKey: "original",
    };
    await users.insertOne(row);
    const original = {
      text: "Original",
      likes: [{ username: "Original" }],
      comments: [{ text: "hello" }],
    };
    await posts.insertOne(original);
    const calls = new Set();
    const asset = async (key) => {
      assert(!calls.has(key));
      calls.add(key);
      return {
        url: "https://example.test/" + key,
        publicId: assetId(key),
        width: 200,
        height: 200,
      };
    };
    assert.deepEqual(await seed(db), { users: 15, posts: 30, assets: 37 });
    await seed(db, { apply: true, asset });
    assert.equal(calls.size, 37);
    const demo = { "demo.batch": batch };
    const members = await users.find(demo).toArray();
    const all = await posts.find(demo).toArray();
    assert.equal(members.length, 15);
    assert.equal(all.length, 30);
    assert.equal(new Set(members.map((m) => m.passwordHash)).size, 15);
    assert(members.every((m) => m.passwordHash.startsWith("$2b$12$")));
    assert.equal(all.filter((p) => p.text && p.image).length, 18);
    assert.equal(all.filter((p) => !p.text && p.image).length, 4);
    assert.equal(all.filter((p) => p.text && !p.image).length, 8);
    for (const p of all) {
      assert(
        p.likesCount === p.likes.length &&
          p.commentsCount === p.comments.length,
      );
      assert(p.likesCount >= 2 && p.likesCount <= 12 && p.commentsCount <= 6);
      assert.equal(new Set(p.likes.map((l) => l.username)).size, p.likesCount);
      assert(p.likes.every((l) => l.username !== p.author.username));
      assert(Date.now() - p.createdAt < 15 * 86400000);
      for (const action of [...p.likes, ...p.comments]) {
        assert(
          action.createdAt >= p.createdAt && action.createdAt <= p.demo.anchor,
        );
        assert(
          members.some(
            (m) =>
              m._id.equals(action.userId) && m.username === action.username,
          ),
        );
      }
    }
    // A real interaction added after the seed must survive a rerun.
    await posts.updateOne(
      { _id: id("p01") },
      {
        $push: { comments: { text: "New reply" } },
        $inc: { commentsCount: 1 },
      },
    );
    const before = await posts.find().toArray();
    assert.deepEqual(await seed(db, { apply: true, asset }), {
      users: 0,
      posts: 0,
      assets: 0,
    });
    assert.deepEqual(await posts.find().toArray(), before);
    assert.deepEqual(await users.findOne({ _id: row._id }), row);
    assert.deepEqual(await posts.findOne({ _id: original._id }), original);
    // Simulate a collision in this disposable database only.
    await users.updateOne({ _id: id("u01") }, { $unset: { demo: 1 } });
    await assert.rejects(() => seed(db, { apply: true, asset }), /collision/);
  } finally {
    await mongoose.disconnect();
    await rs.stop();
  }
});
