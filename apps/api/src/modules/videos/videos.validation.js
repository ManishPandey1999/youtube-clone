import { HttpError } from "../../utils/http-error.js";

export function validateVideo(body) {
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (body?.description !== undefined && typeof body.description !== "string") {
    throw new HttpError(400, "description must be a string");
  }
  const description = body?.description?.trim() ?? "";
  if (title.length < 3 || title.length > 100) {
    throw new HttpError(400, "title must be between 3 and 100 characters");
  }

  if (description.length > 500) {
    throw new HttpError(
      400,
      "description must be at most 500 characters",
    );
  }

  return { title, description };
}

export function validateVideoUpdate(body) {
  const changes = {};

  if (body?.title !== undefined) {
    if (typeof body.title !== "string") {
      throw new HttpError(400, "title must be a string");
    }
    const title = body.title.trim();
    if (title.length < 3 || title.length > 100) {
      throw new HttpError(
        400,
        "title must be between 3 and 100 characters",
      );
    }
    changes.title = title;
  }

  if (body?.description !== undefined) {
    if (typeof body.description !== "string") {
      throw new HttpError(400, "description must be a string");
    }
    const description = body.description.trim();
    if (description.length > 500) {
      throw new HttpError(400, "description must be at most 500 characters");
    }
    changes.description = description;
  }

  if (Object.keys(changes).length === 0) {
    throw new HttpError(400, "provide at least one field to update: title or description");
  }

  return changes;
}

const SORT_OPTIONS = ["newest", "oldest", "views", "title"];

function readQueryString(value, name) {
  if (value === undefined) return undefined;
  if (typeof value !== "string") {
    throw new HttpError(400, `${name} must be a single text value`);
  }
  return value;
}

function readIntQuery(value, name, fallback, min, max) {
  const text = readQueryString(value, name);
  if (text === undefined) return fallback;

  const number = Number(text);

  if (
    text.trim() === "" ||
    !Number.isInteger(number) ||
    number < min ||
    number > max
  ) {
    throw new HttpError(
      400,
      `${name} must be a whole number between ${min} and ${max}`,
    );
  }
  return number;
}

export function validateListQuery(query) {
  const page = readIntQuery(query.page, "page", 1, 1, 100000);
  const limit = readIntQuery(query.limit, "limit", 10, 1, 50);
  const minViews = readIntQuery(query.minViews, "minViews", 0, 0, 1000000000);

  const sort = readQueryString(query.sort, "sort") ?? "newest";
  if (!SORT_OPTIONS.includes(sort)) {
    throw new HttpError(400, `sort must be one of: ${SORT_OPTIONS.join(", ")}`);
  }
  const q = (readQueryString(query.q, "q") ?? "").trim();
  if (q.length > 100) {
    throw new HttpError(400, `q must be at most 100 characters`);
  }

  return { page, limit, sort, q, minViews };
}
