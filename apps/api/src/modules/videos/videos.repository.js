import mongoose from "mongoose";
import { Video } from "./videos.model.js";

function isValidId(id) {
  return mongoose.isObjectIdOrHexString(id);
}

export async function findAll() {
  return Video.find().sort({ createdAt: -1 });
}

export async function findById(id) {
  if (!isValidId(id)) return null;
  return Video.findById(id);
}

export async function create(data) {
  return Video.create(data);
}

export async function remove(id) {
  if (!isValidId(id)) return false;
  const deleted = await Video.findByIdAndDelete(id);
  return deleted !== null;
}

export async function update(id, changes) {
  if (!isValidId(id)) return null;
  return Video.findByIdAndUpdate(id, changes, {
    new: true,
    runValidators: true,
  });
}

export async function incrementViews(id) {
  if (!isValidId(id)) return null;
  return Video.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
}
