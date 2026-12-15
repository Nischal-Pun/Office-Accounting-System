
const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
} = require("../controllers/categoryController");


const authorizeRole = require("../middleware/authorizeRole");
const protect = require("../middleware/authMiddleware");
router.use(protect);

router.post("/", authorizeRole("Admin", "Accountant"), createCategory);
router.get("/", getCategories);

module.exports = router;
