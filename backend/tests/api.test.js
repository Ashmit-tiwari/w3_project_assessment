import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import mongoose from "mongoose";
import sharp from "sharp";
import { createApp } from "../src/app.js";
import { connect, Post } from "../src/models.js";
let db, app, a, b, guest;
const origin = "http://localhost:5173";
const password = randomBytes(18).toString("hex") + "Az9";
const account = {
  username: "test.user",
  email: "sample@example.test",
  password,
};
const removed = [];
const storage = {
  async upload(buffer) {
    const { format, width, height } = await sharp(buffer).metadata();
    assert.equal(format, "webp");
    return {
      url: "https://example.test/photo.webp",
      publicId: "sample",
      width,
      height,
    };
  },
  async remove(id) {
    removed.push(id);
  },
};
before(async () => {
  db = await MongoMemoryServer.create();
  await connect(db.getUri(), "isolated_test");
  app = createApp(
    { JWT_SECRET: randomBytes(32).toString("hex"), CLIENT_URL: origin },
    storage,
  );
  const agent = () => request.agent(app).set("Origin", origin);
  a = agent();
  b = agent();
  guest = agent();
});
after(async () => {
  await mongoose.disconnect();
  await db?.stop();
});
test("auth, session revocation and origin enforcement", async () => {
  await request(app)
    .post("/api/auth/register")
    .set("Origin", "https://untrusted.test")
    .send(account)
    .expect(403);
  await guest.get("/api/ready").expect(200);
  await guest.post("/api/posts").send({ text: "test" }).expect(401);
  const result = await a.post("/api/auth/register").send(account).expect(201);
  assert.match(result.headers["set-cookie"][0], /HttpOnly/);
  assert.deepEqual(Object.keys(result.body.data.user).sort(), [
    "avatarUrl",
    "createdAt",
    "id",
    "username",
  ]);
  for (const change of [
    { username: "different" },
    { email: "other@example.test", username: "TEST.USER" },
  ])
    await guest
      .post("/api/auth/register")
      .send({ ...account, ...change })
      .expect(409);
  await a.get("/api/auth/me").expect(200);
  await a.post("/api/auth/logout").expect(200);
  await guest
    .get("/api/auth/me")
    .set("Cookie", result.headers["set-cookie"][0].split(";")[0])
    .expect(401);
  await guest
    .post("/api/auth/login")
    .send({ ...account, password: "wrong" })
    .expect(401);
  await a.post("/api/auth/login").send(account).expect(200);
  await b
    .post("/api/auth/register")
    .send({ ...account, username: "second", email: "second@example.test" })
    .expect(201);
});
test("multipart validation, image variants, ownership and cleanup", async () => {
  await a.post("/api/posts").send({ text: "  " }).expect(400);
  await a
    .post("/api/posts")
    .attach("image", Buffer.from("invalid"), "test.jpg")
    .expect(415);
  await a
    .post("/api/posts")
    .attach("image", Buffer.alloc(5242881), "test.jpg")
    .expect(413);
  const png = await sharp({
    create: { width: 4, height: 4, channels: 3, background: "red" },
  })
    .png()
    .toBuffer();
  for (const text of ["", "photo"]) {
    const r = await a
      .post("/api/posts")
      .field("text", text)
      .attach("image", png, "test.png")
      .expect(201);
    const p = r.body.data.post;
    assert.equal(p.text, text);
    assert.match(p.imageUrl, /^https:/);
    await b.delete("/api/posts/" + p.id).expect(403);
    await a.delete("/api/posts/" + p.id).expect(200);
  }
  assert.deepEqual(removed, ["sample", "sample"]);
});
test("atomic embedded reactions, comments, search, ranking and cursor", async () => {
  const p = (
    await a.post("/api/posts").field("text", "first [needle]").expect(201)
  ).body.data.post;
  const url = "/api/posts/" + p.id;
  await a.post("/api/posts").send({ text: "second" }).expect(201);
  await guest.put(url + "/like").expect(401);
  await guest
    .post(url + "/comments")
    .send({ text: "no" })
    .expect(401);
  await Promise.all(
    Array.from({ length: 6 }, () => b.put(url + "/like").expect(200)),
  );
  const one = (await b.get(url).expect(200)).body.data.post;
  assert.equal(one.likesCount, 1);
  assert.equal(one.isLiked, true);
  assert.equal(
    (await guest.get(url + "/likes")).body.data.users[0].username,
    "second",
  );
  await b
    .post(url + "/comments")
    .send({ text: " " })
    .expect(400);
  const r = (
    await b
      .post(url + "/comments")
      .send({ text: "hello" })
      .expect(201)
  ).body.data;
  assert.equal(r.commentsCount, 1);
  assert.equal(
    (await guest.get(url + "/comments")).body.data.comments[0].author.username,
    "second",
  );
  for (const sort of ["most_liked", "most_commented"]) {
    const page = (await guest.get("/api/posts").query({ sort, limit: 1 })).body
      .data;
    assert.equal(page.posts[0].id, p.id);
    const next = (
      await guest
        .get("/api/posts")
        .query({ sort, limit: 1, cursor: page.nextCursor })
    ).body.data;
    assert.notEqual(next.posts[0].id, p.id);
    assert.equal(next.hasMore, false);
  }
  await guest.get("/api/posts?cursor=invalid").expect(400);
  assert.equal(
    (await guest.get("/api/posts").query({ search: "[needle]" })).body.data
      .posts.length,
    1,
  );
  assert.equal(
    (await guest.get("/api/posts?search=TEST.USER")).body.data.posts.length,
    2,
  );
  const profile = (await guest.get("/api/users/" + p.author.id)).body.data.user;
  assert.equal(profile.totalLikesReceived, 1);
  assert.equal(profile.email, undefined);
  await a.delete(url + "/comments/" + r.comment.id).expect(403);
  await b.delete(url + "/comments/" + r.comment.id).expect(200);
  await Promise.all([b.delete(url + "/like"), b.delete(url + "/like")]);
  const row = await Post.findById(p.id);
  assert.equal(row.commentsCount, 0);
  assert.equal(row.likesCount, 0);
  assert.equal(row.likes.length + row.comments.length, 0);
});
