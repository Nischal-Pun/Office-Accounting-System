const express = require("express");
const router = express.Router();

const {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createCourse);

router.get("/", protect, getCourses);

router.get("/:id", protect, getCourseById);

router.put("/:id", protect, updateCourse);

router.delete("/:id", protect, deleteCourse);

module.exports = router;