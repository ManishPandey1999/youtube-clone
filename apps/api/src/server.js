import { app } from "./app.js";
import { PORT, HOST, NODE_ENV } from "./config.js";
import { connectDb, disconnectDb } from "./db/connect.js";

try {
  await connectDb();
} catch (error) {
  console.error("mongoDB connection failed", error.message);
  process.exit(1);
}

const server = app.listen(PORT, HOST, (error) => {
  if(error) throw error;
  console.log(`Server is running on http://${HOST}:${PORT} (${NODE_ENV})`);
});

function shutDown(signal) {
  console.log(`Received ${signal}. Shutting down...`)
  server.close(async () => {
    await disconnectDb();
    process.exit(0);
  })
}

process.on("SIGINT", () => shutDown("SIGINT"));
process.on("SIGTERM", () => shutDown("SIGTERM"));
