import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { z } from "zod";
import { User, publicUser } from "./models.js";

export function fail(status, message) {
  throw Object.assign(new Error(message), { httpStatus: status });
}
export function requireUser(req, res, next) {
  if (!req.user) fail(401, "Please sign in.");
  next();
}
const credentials = z.object({
  email: z.string().trim().max(254).email().toLowerCase(),
  password: z
    .string()
    .min(1)
    .refine(
      (p) => Buffer.byteLength(p) <= 72 && !p.includes("\0"),
      "Password must fit in 72 bytes.",
    ),
});
const signup = credentials.extend({
  username: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9._-]{3,24}$/),
});
export function auth(config) {
  const router = Router();
  const options = {
    secure: config.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  };
  const cookie = options.secure ? "__Host-3w" : "session3w";
  const secret = config.JWT_SECRET;
  if (!secret || secret.length < 32)
    throw Error("JWT_SECRET must be at least 32 characters");
  const expiresIn = config.JWT_EXPIRES_IN || "7d";
  const limiter = rateLimit({
    windowMs: 900000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Try again later." },
  });
  function session(res, u, status) {
    const token = jwt.sign({ sub: u.id, v: u.tokenVersion }, secret, {
      expiresIn,
      algorithm: "HS256",
    });
    res.cookie(cookie, token, {
      ...options,
      expires: new Date(jwt.decode(token).exp * 1000),
    });
    res
      .status(status)
      .json({ data: { user: { ...publicUser(u), createdAt: u.createdAt } } });
  }
  router.use(async (req, res, next) => {
    const token = req.cookies[cookie];
    if (token) {
      let claims;
      try {
        claims = jwt.verify(token, secret, { algorithms: ["HS256"] });
      } catch {
        res.clearCookie(cookie, options);
      }
      if (claims)
        req.user = await User.findOne({
          _id: claims.sub,
          tokenVersion: claims.v,
        });
    }
    next();
  });
  router.post("/auth/register", limiter, async (req, res) => {
    const { username, email, password } = signup.parse(req.body);
    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    )
      fail(
        400,
        "Use 8 or more characters with upper and lowercase letters and a number.",
      );
    const u = await User.create({
      username,
      usernameKey: username.toLowerCase(),
      email,
      passwordHash: await bcrypt.hash(password, 12),
    });
    session(res, u, 201);
  });
  const dummy = bcrypt.hash("no-account", 12);
  router.post("/auth/login", limiter, async (req, res) => {
    const { email, password } = credentials.parse(req.body);
    const u = await User.findOne({ email }).select("+passwordHash");
    const matches = await bcrypt.compare(
      password,
      u?.passwordHash ?? (await dummy),
    );
    if (!matches || !u) fail(401, "Invalid email or password.");
    session(res, u, 200);
  });
  router.get("/auth/me", requireUser, (req, res) =>
    res.json({
      data: {
        user: { ...publicUser(req.user), createdAt: req.user.createdAt },
      },
    }),
  );
  router.post("/auth/logout", async (req, res) => {
    if (req.user)
      await User.updateOne(
        { _id: req.user._id, tokenVersion: req.user.tokenVersion },
        { $inc: { tokenVersion: 1 } },
      );
    res.clearCookie(cookie, options).json({ data: { signedOut: true } });
  });
  return router;
}
