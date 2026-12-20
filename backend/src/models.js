import mongoose from "mongoose";
const { Schema } = mongoose;
const name = { type: String, required: true, match: /^[a-zA-Z0-9._-]{3,24}$/ };
const identity = {
  userId: { type: Schema.Types.ObjectId, required: true },
  username: name,
  avatarUrl: { type: String, default: null },
};
const user = new Schema(
  {
    username: name,
    usernameKey: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
      select: false,
    },
    passwordHash: { type: String, required: true, select: false },
    avatarUrl: String,
    avatarPublicId: { type: String, select: false },
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);
const post = new Schema(
  {
    author: { type: new Schema(identity, { _id: false }), required: true },
    text: { type: String, maxlength: 1000, default: "" },
    image: new Schema(
      { url: String, publicId: String, width: Number, height: Number },
      { _id: false },
    ),
    likes: [
      new Schema(
        { ...identity, createdAt: { type: Date, default: Date.now } },
        { _id: false },
      ),
    ],
    comments: [
      new Schema({
        ...identity,
        text: { type: String, required: true, maxlength: 500 },
        createdAt: { type: Date, default: Date.now },
      }),
    ],
    likesCount: { type: Number, default: 0, min: 0 },
    commentsCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);
post.index({ createdAt: -1, _id: -1 });
post.index({ "author.userId": 1, createdAt: -1, _id: -1 });
for (const field of ["likesCount", "commentsCount"])
  post.index({ [field]: -1, createdAt: -1, _id: -1 });
export const User = mongoose.model("User", user, "users");
export const Post = mongoose.model("Post", post, "posts");
export async function connect(uri, dbName = "3w_social") {
  await mongoose.connect(uri, {
    dbName,
    serverSelectionTimeoutMS: 12000,
    maxPoolSize: 10,
    autoIndex: true,
  });
  await Promise.all([User.init(), Post.init()]);
}
export const publicUser = (u) => ({
  id: u.userId ?? u._id,
  username: u.username,
  avatarUrl: u.avatarUrl ?? null,
});
export const identityOf = (u) => ({
  userId: u._id,
  username: u.username,
  avatarUrl: u.avatarUrl ?? null,
});
