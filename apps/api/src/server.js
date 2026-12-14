import { app } from "./app.js";
import { PORT, HOST } from "./config.js";

app.listen(PORT, HOST, (error) => {
  if(error) throw error;
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
