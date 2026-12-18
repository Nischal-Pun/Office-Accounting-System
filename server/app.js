
const express = require("express");
const cors = require("cors");

const app = express();

// Allow frontend to communicate with backend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Accept JSON data
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Backend is connected successfully!");
});

// Export Express app
module.exports = app;
