const express = require("express");
const connectDB = require("./db");
const logger = require("./middleware/logger");
const shortenRoute = require("./routes/shorten");
const statsRoute = require("./routes/stats");

const app = express();
connectDB();

app.use(express.json());
app.use(logger);

app.use("/", shortenRoute);
app.use("/", statsRoute);

app.listen(5000, () => console.log("Server running on port 5000"));
