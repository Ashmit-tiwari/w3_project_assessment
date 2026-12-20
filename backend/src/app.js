import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import { ZodError } from "zod";
import { auth, fail } from "./auth.js";
import { social } from "./social.js";
import { media } from "./media.js";
export function createApp(config, storage = media(config)) {
  const app = express();
  const origins = [
    config.CLIENT_URL,
    ...(config.ALLOWED_ORIGINS || "").split(","),
  ]
    .filter(Boolean)
    .map((o) => new URL(o.trim()).origin);
  if (
    !origins.length ||
    (config.NODE_ENV === "production" &&
      origins.some((o) => !o.startsWith("https://")))
  )
    throw Error("Set trusted client origins");
  if (config.RENDER) app.set("trust proxy", 1);
  app.use(helmet(), compression());
  app.get("/api/health", (req, res) => res.json({ data: { status: "ok" } }));
  app.get("/api/ready", async (req, res) => {
    if (mongoose.connection.readyState !== 1)
      fail(503, "Database unavailable.");
    await mongoose.connection.db.command({ ping: 1 });
    res.json({ data: { status: "ready" } });
  });
  app.use(
    (req, res, next) => {
      res.set("Cache-Control", "private, no-store");
      const origin = req.get("origin");
      if (
        (origin || !["GET", "HEAD"].includes(req.method)) &&
        !origins.includes(origin)
      )
        fail(403, "Untrusted origin.");
      next();
    },
    cors({ origin: origins, credentials: true }),
    rateLimit({
      windowMs: 60000,
      limit: 240,
      message: { message: "Too many requests." },
    }),
    express.json({ limit: "16kb" }),
    cookieParser(),
  );
  app.use("/api", auth(config), social(storage, config));
  app.use((req, res) => res.status(404).json({ message: "Route not found." }));
  // Express identifies error middleware by arity.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.httpStatus)
      return res.status(err.httpStatus).json({ message: err.message });
    if (err.code === 11000)
      return res
        .status(409)
        .json({ message: "Username or email already registered." });
    if (err.code === "LIMIT_FILE_SIZE" || err.status === 413)
      return res.status(413).json({ message: "Upload too large." });
    if (
      err instanceof ZodError ||
      ["MulterError", "CastError", "ValidationError"].includes(err.name) ||
      err.status === 400
    )
      return res
        .status(400)
        .json({ message: "Invalid input. Check the submitted fields." });
    console.error("Request failure", err.name);
    res.status(503).json({ message: "Service unavailable. Please retry." });
  });
  return app;
}
