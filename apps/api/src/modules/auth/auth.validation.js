import { HttpError } from "../../utils/http-error.js";

const USERNAME_PATTERN = /^[a-z0-9_]{3,30}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(value, name) {
  if (typeof value !== "string") {
    throw new HttpError(400, `${name} is required and must be a string`);
  }
  return value;
}

export function validateRegister(body) {
  const username = readString(body?.username, "username").trim().toLowerCase();
  const email = readString(body?.email, "email").trim().toLowerCase();
  const password = readString(body?.password, "password");

  if (!USERNAME_PATTERN.test(username)) {
    throw new HttpError(
      400,
      "username must be 3 to 30 characters: letters, numbers and underscore only",
    );
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    throw new HttpError(400, "email is not valid");
  }

  if (password.length < 8 || password.length > 128) {
    throw new HttpError(400, "password must be between 8 and 128 characters");
  }

  if (
    password.toLowerCase().includes(username) ||
    (email.split("@")[0].length > 3 &&
      password.toLowerCase().includes(email.split("@")[0]))
  ) {
    throw new HttpError(
      400,
      "password must not contain your username or email name",
    );
  }

  return { username, email, password };
}
