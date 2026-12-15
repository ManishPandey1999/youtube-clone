function readPort(value) {
  const port = Number(value || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Port is wrong: "${value}". Port must be between 1 to 65535`,
    );
  }
  return port;
}

function readPositiveInt(value) {
  const intValue = Number(value ?? 10);
  if (!Number.isInteger(intValue) || intValue < 1) {
    throw new Error(
      `MAX_BODY_KB is wrong: "${value}". Must be positive integer`,
    );
  }
  return intValue;
}

function readList(value, fallback) {
  return (value ?? fallback)
    .split(",")
    .map((i) => i.trim())
    .filter(Boolean);
}

export const NODE_ENV = process.env.NODE_ENV || "development";
export const PORT = readPort(process.env.PORT);
export const HOST = process.env.HOST || "127.0.0.1";
export const CORS_ORIGINS = readList(
  process.env.CORS_ORIGINS,
  "http://localhost:3000",
);
export const MAX_BODY_BYTES = readPositiveInt(process.env.MAX_BODY_KB) * 1024;

function readMongoUri(value) {
    const uri = value ?? "mongodb://127.0.0.1:27017/youtube_clone";
    if(!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
        throw new Error(`MONGODB_URI is wrong. This start with "mongodb://"`)
    }
    return uri
}
export const MONGODB_URI = readMongoUri(process.env.MONGODB_URI);
