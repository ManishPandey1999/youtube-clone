import { Router } from "express";
import { requireJson } from "../../middleware/require-json.js";
import {
  listVideos,
  getVideo,
  createVideo,
  deleteVideo,
  updateVideo,
  updateView,
} from "./videos.controller.js";

export const videosRoute = Router();

videosRoute.get("/", listVideos);
videosRoute.post("/", requireJson, createVideo);
videosRoute.post("/:id/views", updateView)
videosRoute.get("/:id", getVideo);
videosRoute.delete("/:id", deleteVideo);
videosRoute.patch("/:id", requireJson, updateVideo)