import express from "express";
import { videosRoute } from "./modules/videos/videos.routes.js";
import { notFound, errorHandler } from "./middleware/error-handler.js";
import cors from "cors";
import { MAX_BODY_BYTES, CORS_ORIGINS } from "./config.js";
import { authRoute } from "./modules/auth/auth.routes.js";

export const app = express();

app.disable("x-powered-by");

app.use((req, res, next) => {
  console.log(req.method, req.path);

  res.set("X-Content-Type-Options", "nosniff");
  next();
});

app.use(cors({ origin: CORS_ORIGINS }));
app.use(express.json({ limit: MAX_BODY_BYTES }));

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use("/api/videos", videosRoute);
app.use("/api/auth", authRoute);
app.use(notFound);
app.use(errorHandler);
