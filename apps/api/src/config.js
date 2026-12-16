function readPort(value) {
  const port = Number(value || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Invalid PORT "${value}". It must be a whole number between 1 and 65535`,
    );
  }
  return port;
}

function readPositiveInt(value) {
  const intValue = Number(value ?? 10);
  if (!Number.isInteger(intValue) || intValue < 1) {
    throw new Error(
      `Invalid MAX_BODY_KB "${value}". It must be a positive whole number`,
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
        throw new Error(`Invalid MONGODB_URI. It must start with "mongodb://" or "mongodb+srv://"`)
    }
    return uri
}
export const MONGODB_URI = readMongoUri(process.env.MONGODB_URI);
