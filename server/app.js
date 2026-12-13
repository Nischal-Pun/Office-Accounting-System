const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "OAS API is running" });
});

module.exports = app;