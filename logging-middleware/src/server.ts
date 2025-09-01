// server.ts
import express from "express";
import { requestLogger } from "./middleware/loggerMiddleware";
import { Log } from "./logger";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(requestLogger); // every request is logged

app.get("/", (req, res) => {
  Log("backend", "info", "controller", "Root endpoint hit");
  res.send("Hello from Logging Middleware!");
});

app.get("/error", (req, res) => {
  Log("backend", "error", "handler", "Simulated error occurred");
  res.status(500).send("Something went wrong");
});

app.listen(PORT, () => {
  Log("backend", "info", "server", `Server running on port ${PORT}`);
  console.log(`Server running on http://localhost:${PORT}`);
});
