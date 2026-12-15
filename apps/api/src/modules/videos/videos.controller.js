import * as videosRepository from "./videos.repository.js";
import { validateVideo, validateVideoUpdate } from "./videos.validation.js";
import { HttpError } from "../../utils/http-error.js";

export async function listVideos(req, res) {
  const videos = await videosRepository.findAll();
  res.json({ videos });
}

export async function getVideo(req, res) {
  const video = await videosRepository.findById(req.params.id);
  if (!video) {
    throw new HttpError(404, "video not found");
  }
  res.json({ video });
}

export async function createVideo(req, res) {
  const data = validateVideo(req.body);
  const video = await videosRepository.create(data);
  res.status(201).json({ video });
}

export async function deleteVideo(req, res) {
  const removed = await videosRepository.remove(req.params.id);
  if (!removed) {
    throw new HttpError(404, "video not found");
  }
  res.status(204).end();
}

export async function updateVideo(req, res) {
  const changes = validateVideoUpdate(req.body);
  const video = await videosRepository.update(req.params.id, changes);
  if (!video) {
    throw new HttpError(404, "video not found");
  }
  res.json({ video });
}

export async function updateView(req, res) {
  const video = await videosRepository.incrementViews(req.params.id);
  if (!video) {
    throw new HttpError(404, "video not found");
  }
  res.json({ video });
}
