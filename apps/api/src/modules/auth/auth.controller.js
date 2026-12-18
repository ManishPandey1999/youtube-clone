import * as usersRepository from "../users/users.repository.js";
import { validateRegister } from "./auth.validation.js";
import { hashPassword } from "../../utils/password.js";
import { HttpError } from "../../utils/http-error.js";

export async function register(req, res) {
  const { username, email, password } = validateRegister(req.body);
  const passwordHash = await hashPassword(password);

  try {
    const user = await usersRepository.create({
      username,
      email,
      passwordHash,
    });
    res.status(201).json({ user });
  } catch (error) {
    if (error?.code === 11000) {
      const field = Object.keys(error.keyPattern ?? {})[0];
      const message =
        field === "email"
          ? "email is already registered"
          : "username is already taken";
      throw new HttpError(409, message);
    }
    throw error;
  }
}
