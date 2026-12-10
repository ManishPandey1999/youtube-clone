import { createServer } from "node:http";

const PORT = process.env.PORT || 4000;
const HOST = "127.0.0.1";

const videos = [
  { id: "1", title: "Demo video" },
  { id: "2", title: "Demo video 2" },
  { id: "3", title: "Demo video 3" },
];

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(JSON.stringify(data));
}

const server = createServer((req, res) => {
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

  return sendJson(res, 404, { error: "route not found" });
});

server.listen(PORT, HOST, () => {
  console.log(`API chal raha hai: http://localhost:${PORT}`);
});
