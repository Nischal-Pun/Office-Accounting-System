
const express = require("express");
const router = express.Router();

const { registerUser, loginUser, getMe } = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/authorizeRole");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

router.get("/admin-test", protect, authorizeRole("Admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin! You have access."
  });
});
module.exports = router;
