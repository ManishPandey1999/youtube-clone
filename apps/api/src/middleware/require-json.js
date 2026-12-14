import { HttpError } from "../utils/http-error.js";

export function requireJson(req, res, next) {
  if (!req.is("application/json")) {
    throw new HttpError(415, "Content-Type must be application/json");
  }
  next();
}
