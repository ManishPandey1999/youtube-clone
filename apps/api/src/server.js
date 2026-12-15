import { app } from "./app.js";
import { PORT, HOST, NODE_ENV } from "./config.js";

app.listen(PORT, HOST, (error) => {
  if(error) throw error;
  console.log(`Server is running on http://${HOST}:${PORT} (${NODE_ENV})`);
});
