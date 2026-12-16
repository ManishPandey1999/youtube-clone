import mongoose from "mongoose";
import { Video } from "./videos.model.js";
import { escapeRegex } from "../../utils/escape-regex.js";

const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  views: { views: -1, _id: -1 },
  title: { title: 1, _id: 1 },
};

function isValidId(id) {
  return mongoose.isObjectIdOrHexString(id);
}

// export async function findAll() {
//   return Video.find().sort({ createdAt: -1 });
// }

export function buildListQuery({ page, limit, sort, q, minViews }) {
  // const filter = q ? { title: { $regex: escapeRegex(q), $options: "i" } } : {};
  const filter = {};
  if (q) filter.title = { $regex: escapeRegex(q), $options: "i" };
  if(minViews > 0) filter.views = { $gte: minViews };
  const query = Video.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * limit)
    .limit(limit);
  return { filter, query };
}

export async function findPage(options) {
  const { filter, query } = buildListQuery(options);
  const [ items, total ] = await Promise.all([
    query,
    Video.countDocuments(filter),
  ]);

  return { items, total };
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
