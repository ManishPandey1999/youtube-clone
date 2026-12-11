import { createServer } from "node:http";
import { app } from "./app.js";
import { PORT, HOST } from "./config.js";

const server = createServer(app);

server.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
