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
    throw new HttpError(
      400,
      "description 500 characters se zyada nahi ho sakti",
    );
  }

  return { title, description };
}

export function validateVideoUpdate(body) {
  const changes = {};

  if (body?.title !== undefined) {
    if (typeof body.title !== "string") {
      throw new HttpError(400, "title must be string");
    }
    const title = body.title.trim();
    if (title.length < 3 || title.length > 100) {
      throw new HttpError(
        400,
        "title must be greater than 3 and less than 100 characters",
      );
    }
    changes.title = title;
  }

  if (body?.description !== undefined) {
    if(typeof body.description !== "string") {
      throw new HttpError(400, "description must be string");
    }
    const description = body.description.trim();
    if(description > 500) {
      throw new HttpError(400, "description must be less than 500 characters");
    }
    changes.description = description;
  }

  if (Object.keys(changes).length === 0) {
    throw new HttpError(400, "no changes to be made");
  }

  return changes;
}
