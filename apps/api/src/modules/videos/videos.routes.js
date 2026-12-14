import { Router } from "express";
import { requireJson } from "../../middleware/require-json.js";
import {
  listVideos,
  getVideo,
  createVideo,
  deleteVideo,
} from "./videos.controller.js";

export const videosRoute = Router();

videosRoute.get("/", listVideos);
videosRoute.post("/", requireJson, createVideo);
videosRoute.get("/:id", getVideo);
videosRoute.delete("/:id", deleteVideo);
