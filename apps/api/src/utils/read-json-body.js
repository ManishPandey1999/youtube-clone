import { MAX_BODY_BITES } from "../config.js";
import { HttpError } from "./http-error.js";

export async function readJsonBody(req) {
  const type = req.headers["content-type"] || "";
  if (!type.startsWith("application/json")) {
    throw new HttpError(415, "Content-Type application/json hona chahiye");
  }

  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    if (size <= MAX_BODY_BITES) chunks.push(chunk);
  }

  if (size > MAX_BODY_BITES) {
    throw new HttpError(413, "Request body bahut badi hai");
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "JSON galat hai");
  }
}
