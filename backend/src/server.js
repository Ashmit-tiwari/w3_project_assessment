import dotenv from "dotenv";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import { connect } from "./models.js";
dotenv.config({ quiet: true });
try {
  const app = createApp(process.env);
  await connect(process.env.MONGODB_URI);
  const server = app.listen(Number(process.env.PORT || 5000), "0.0.0.0", () =>
    console.log("3W API listening"),
  );
  server.on("error", () => {
    console.error("HTTP listener failed");
    process.exit(1);
  });
  for (const signal of ["SIGINT", "SIGTERM"])
    process.once(signal, () => {
      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 15000).unref();
    });
} catch (e) {
  console.error("Startup failed", e.name);
  process.exit(1);
}
