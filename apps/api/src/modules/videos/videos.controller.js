import * as videosRepository from "./videos.repository.js";
import { validateVideo } from "./videos.validation.js";
import { HttpError } from "../../utils/http-error.js";
import { readJsonBody } from "../../utils/read-json-body.js";
import { sendJson } from "../../utils/send-json.js";

export async function listVideos(req, res) {
  const videos = await videosRepository.findAll();
  sendJson(res, 200, { videos });
}

export async function getVideo(req, res, id) {
  const video = await videosRepository.findById(id);
  if (!video) {
    throw new HttpError(404, "video not found");
  }
  sendJson(res, 200, { video });
}

export async function createVideo(req, res) {
  const body = await readJsonBody(req);
  const data = await validateVideo(body);
  const video = await videosRepository.create(data);

  sendJson(res, 201, { video });
}

export async function deleteVideo(req, res, id){
    const isRemove = await videosRepository.remove(id)
    if(!isRemove) throw new HttpError(404, "video not found");
    sendJson(res, 204, {message: "video deleted"})
}