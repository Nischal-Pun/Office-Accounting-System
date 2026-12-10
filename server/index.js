
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

console.log("MONGO_URI exists:", !!process.env.MONGO_URI);

if (!process.env.MONGO_URI) {
    console.log("MongoDB URI is missing. Check your .env file.");
} else {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("MongoDB Connected Successfully!");
        })
        .catch((error) => {
            console.log("MongoDB Connection Failed:", error.message);
        });
}

app.listen(process.env.PORT || 5000, () => {
    console.log("Server is running");
});
