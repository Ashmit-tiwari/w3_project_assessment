import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import { pathToFileURL } from "node:url";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { User, Post, identityOf } from "../src/models.js";
import { batch, configure, upload } from "./demo-media.js";
import data from "./demo-data.json" with { type: "json" };

const { names, posts } = data;
const minute = 60000;
const digest = (key) =>
  createHash("sha256")
    .update(batch + "/" + key)
    .digest("hex");
export const id = (key) =>
  new mongoose.Types.ObjectId(digest(key).slice(0, 24));
const accounts = names.map((username, i) => ({
  username,
  usernameKey: username.toLowerCase(),
  email: "social-v1-" + i + "@example.invalid",
  key: "u" + String(i + 1).padStart(2, "0"),
}));
function checkManifest() {
  assert.equal(new Set(accounts.map((u) => u.usernameKey)).size, 15);
  assert.equal(accounts.length, 15);
  assert.equal(posts.length, 30);
  assert.equal(new Set(posts.map((p) => p.key)).size, 30);
  assert.equal(
    new Set(posts.filter((p) => p.photo).map((p) => p.photo)).size,
    22,
  );
  assert.equal(posts.filter((p) => p.text && p.photo).length, 18);
  assert.equal(posts.filter((p) => p.text && !p.photo).length, 8);
  assert.equal(posts.filter((p) => !p.text && p.photo).length, 4);
  assert.equal(
    new Set(posts.map((p) => Math.floor(p.minutesAgo / 1440))).size,
    15,
  );
  for (const name of names)
    assert.equal(posts.filter((p) => p.author === name).length, 2);
  for (const p of posts) {
    assert(p.minutesAgo > 30 && p.minutesAgo < 15 * 1440);
    assert(!p.photo || Number.isSafeInteger(p.photo));
    assert(p.likes >= 2 && p.likes <= 12 && p.comments.length <= 6);
    assert(
      p.comments.every(([who, text]) => names.includes(who) && text.trim()),
    );
  }
}
async function inventory(db) {
  const collections = (
    await db.listCollections({}, { nameOnly: true }).toArray()
  )
    .map((c) => c.name)
    .sort();
  assert.deepEqual(collections, ["posts", "users"]);
  const users = db.collection("users"),
    feed = db.collection("posts");
  const indexes = await users.indexes();
  for (const field of ["email", "usernameKey"])
    assert(
      indexes.some(
        (index) =>
          index.unique &&
          index.key[field] === 1 &&
          Object.keys(index.key).length === 1,
      ),
    );
  const existing = new Map();
  const candidates = await users
    .find(
      {
        $or: [
          { "demo.batch": batch },
          { _id: { $in: accounts.map((a) => id(a.key)) } },
          { usernameKey: { $in: accounts.map((a) => a.usernameKey) } },
          { email: { $in: accounts.map((a) => a.email) } },
        ],
      },
      { projection: { passwordHash: 0 } },
    )
    .toArray();
  for (const doc of candidates) {
    const a = accounts.find((a) => a.key === doc.demo?.key);
    if (
      !a ||
      doc.demo.batch !== batch ||
      !id(a.key).equals(doc._id) ||
      a.username !== doc.username ||
      a.email !== doc.email ||
      a.usernameKey !== doc.usernameKey
    )
      throw Error("Account collision");
    existing.set(a.key, doc);
  }
  const seeded = await feed
    .find(
      {
        $or: [
          { "demo.batch": batch },
          { _id: { $in: posts.map((p) => id(p.key)) } },
        ],
      },
      { projection: { demo: 1, "author.userId": 1 } },
    )
    .toArray();
  for (const doc of seeded) {
    const p = posts.find((p) => p.key === doc.demo?.key);
    if (
      !p ||
      doc.demo.batch !== batch ||
      !id(p.key).equals(doc._id) ||
      !id(accounts.find((a) => a.username === p.author).key).equals(
        doc.author.userId,
      )
    )
      throw Error("Post collision");
    existing.set(p.key, doc);
  }
  return existing;
}

function makePost(p, people, anchor, image) {
  const createdAt = new Date(+anchor - p.minutesAgo * minute);
  const peopleByRank = names
    .filter((n) => n !== p.author)
    .sort((a, b) => digest(p.key + a).localeCompare(digest(p.key + b)));
  const identity = (name) => identityOf(people.get(name));
  // Keep all activity after publication and before the original seed run.
  const span = Math.min(p.minutesAgo - 2, 720);
  const activity = (index, total, salt) => {
    const jitter =
      parseInt(digest(p.key + salt + index).slice(0, 4), 16) / 65536;
    return new Date(
      +createdAt +
        Math.floor(((index + 0.15 + jitter * 0.8) / total) * span * minute),
    );
  };
  const likes = peopleByRank.slice(0, p.likes).map((name, i) => ({
    ...identity(name),
    createdAt: activity(i, p.likes, "like"),
  }));
  const comments = p.comments.map(([name, text], i) => ({
    ...identity(name),
    text,
    _id: id(p.key + "/comment/" + i),
    createdAt: activity(i, p.comments.length, "comment"),
  }));
  return new Post({
    _id: id(p.key),
    author: identity(p.author),
    text: p.text,
    image,
    createdAt,
    updatedAt: createdAt,
    likes,
    comments,
    likesCount: likes.length,
    commentsCount: comments.length,
  });
}

export async function seed(db, { apply = false, asset = upload } = {}) {
  checkManifest();
  const existing = await inventory(db);
  const missingUsers = accounts.filter((a) => !existing.has(a.key));
  const missingPosts = posts.filter((p) => !existing.has(p.key));
  const plan = {
    users: missingUsers.length,
    posts: missingPosts.length,
    assets: missingUsers.length + missingPosts.filter((p) => p.photo).length,
  };
  if (!apply || (!plan.users && !plan.posts)) return plan;
  const anchor = existing.values().next().value?.demo.anchor ?? new Date();
  const media = new Map();
  const tasks = [...missingUsers, ...missingPosts.filter((p) => p.photo)];
  async function worker() {
    while (tasks.length) {
      const item = tasks.shift();
      media.set(
        item.key,
        await asset(item.key, names.indexOf(item.username), item.photo),
      );
    }
  }
  await Promise.all(Array.from({ length: 3 }, worker));
  const people = new Map(),
    users = [],
    feed = [];
  for (const [i, a] of accounts.entries()) {
    if (existing.has(a.key)) {
      people.set(a.username, existing.get(a.key));
      continue;
    }
    const portrait = media.get(a.key);
    const createdAt = new Date(+anchor - (21140 + 17 * i) * minute);
    const u = new User({
      ...a,
      _id: id(a.key),
      createdAt,
      updatedAt: createdAt,
      avatarUrl: portrait.url,
      avatarPublicId: portrait.publicId,
      passwordHash: await bcrypt.hash(
        randomBytes(40).toString("base64url"),
        12,
      ),
    });
    await u.validate();
    people.set(a.username, u);
    users.push({ ...u.toObject(), demo: { batch, key: a.key, anchor } });
  }
  for (const p of missingPosts) {
    const doc = makePost(p, people, anchor, media.get(p.key));
    await doc.validate();
    feed.push({
      ...doc.toObject(),
      demo: { batch, key: p.key, anchor, pexelsId: p.photo },
    });
  }
  // Native inserts preserve the private marker without changing the public schemas.
  // Unique IDs and account indexes make concurrent runs fail closed.
  await db.client.withSession((session) =>
    session.withTransaction(
      async () => {
        if (users.length)
          await db.collection("users").insertMany(users, { session });
        if (feed.length)
          await db.collection("posts").insertMany(feed, { session });
      },
      { writeConcern: { w: "majority" } },
    ),
  );
  return plan;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1 || args.some((a) => a !== "--apply"))
    throw Error("Invalid flag");
  dotenv.config({ quiet: true });
  const apply = args.includes("--apply");
  const client = new mongoose.mongo.MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 12000,
  });
  try {
    const db = client.db("3w_social");
    console.log(
      "Seed scope",
      (await db.listCollections({}, { nameOnly: true }).toArray())
        .map((c) => c.name)
        .sort()
        .join(","),
      "initial totals",
      await db.collection("users").countDocuments(),
      await db.collection("posts").countDocuments(),
    );
    const plan = await seed(db);
    console.log("Missing demo records", plan);
    if (apply && (plan.posts || plan.users)) {
      configure();
      console.log("Inserted", await seed(db, { apply: true }));
      console.log("Remaining", await seed(db));
    }
  } finally {
    await client.close();
  }
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main().catch((e) => {
    const safe =
      /^(Account collision|Post collision|Invalid flag|Missing Cloudinary configuration|Media failed for [up]\d{2})$/;
    console.error("Seed stopped:", safe.test(e.message) ? e.message : e.name);
    process.exitCode = 1;
  });
}
