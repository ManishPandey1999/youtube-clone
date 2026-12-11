import { HttpError } from "../../utils/http-error.js";

export function validateVideo(body) {
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (body?.description !== undefined && typeof body.description !== "string") {
    throw new HttpError(400, "description string honi chahiye");
  }
  const description = body?.description?.trim() ?? "";
  if (title.length < 3 || title.length > 100) {
    throw new HttpError(400, "title 3 se 100 characters ka hona chahiye");
  }

  if (description.length > 500) {
    throw new HttpError(400, "description 500 characters se zyada nahi ho sakti");
  }

  return { title, description };
}
