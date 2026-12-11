import { matchVideoRoute } from "./modules/videos/videos.routes.js";
import { HttpError } from "./utils/http-error.js";
import { sendJson } from "./utils/send-json.js";

export async function app(req, res) {
  const path = req.url.split("?")[0];
  console.log(req.method, path);

  try {
    if (req.method === "GET" && path === "/health") {
      return sendJson(res, 200, { status: "ok", uptime: process.uptime() });
    }

    const handler = matchVideoRoute(req.method, path);
    if (!handler) {
      throw new HttpError(404, "route not found");
    }
    return await handler(req, res);
  } catch (err) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error(err);
    sendJson(res, 500, { error: "internal server error" });
  }
}
