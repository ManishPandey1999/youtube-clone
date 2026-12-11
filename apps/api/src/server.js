import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const MAX_BODY_BITE = 10 * 1024; // 10kb

const PORT = process.env.PORT || 4000;
const HOST = "127.0.0.1";

const videos = [
  {
    id: "1",
    title: "Demo video",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.",
  },
  {
    id: "2",
    title: "Demo video 2",
    description:
      "It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: "3",
    title: "Demo video 3",
    description:
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
  },
];

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(JSON.stringify(data));
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readJsonBody(req) {
  const type = req.headers["content-type"] || "";
  if (!type.startsWith("application/json")) {
    throw new HttpError(415, "Content-Type application/json hona chahiye");
  }

  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    if (size <= MAX_BODY_BITE) chunks.push(chunk);
  }

  if (size > MAX_BODY_BITE) {
    throw new HttpError(413, "Request body bahut badi hai");
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "JSON galat hai");
  }
}

function validateVideo(body) {
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (body?.description !== undefined && typeof body.description !== "string") {
    throw new HttpError(400, "description string honi chahiye");
  }
  const description = body?.description?.trim() ?? "";
  if (title.length < 3 || title.length > 100) {
    throw new HttpError(400, "title 3 se 100 characters ka hona chahiye");
  }

  if (description.length > 500) {
    throw new HttpError(400, "description 5 se 500 characters ka hona chahiye");
  }

  return { title, description };
}

async function handleRequest(req, res) {
  const path = req.url.split("?")[0];
  console.log(req.method, path);

  if (req.method === "GET" && path === "/health") {
    return sendJson(res, 200, { status: "ok", uptime: process.uptime() });
  }

  if (req.method === "GET" && path === "/api/videos") {
    return sendJson(res, 200, { videos });
  }

  if (req.method === "GET" && path.startsWith("/api/videos/")) {
    const parts = path.split("/");
    const videoId = parts[3];
    const video = videos.find((i) => i.id === videoId);
    if (!video || parts.length > 4) {
      return sendJson(res, 404, { error: "video not found" });
    }

    return sendJson(res, 200, { video });
  }

  if (req.method === "POST" && path === "/api/videos") {
    const body = await readJsonBody(req);
    const { title, description } = validateVideo(body);
    const video = { id: randomUUID(), title, description };
    videos.push(video);
    return sendJson(res, 201, { video });
  }

  return sendJson(res, 404, { error: "route not found" });
}

const server = createServer(async (req, res) => {
  try {
    await handleRequest(req, res);
  } catch (err) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error(err);
    sendJson(res, 500, { error: "server failed" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`API chal raha hai: http://localhost:${PORT}`);
});
