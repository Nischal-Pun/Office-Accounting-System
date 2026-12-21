const express = require("express");
const router = express.Router();

const {
    getActivities,
    markActivityRead
} = require("../controllers/activityController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getActivities);

router.put("/:id/read", protect, markActivityRead);

module.exports = router;