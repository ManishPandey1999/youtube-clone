import { User } from "./users.model.js";

export async function create(data) {
  return User.create(data);
}
