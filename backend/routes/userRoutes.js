const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  updateUser,
  updateUserRole,
  deleteUser
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/authorizeRole");

router.get("/", protect, authorizeRole("Admin"), getAllUsers);
router.get("/:id", protect, authorizeRole("Admin"), getUserById);
router.put("/:id", protect, authorizeRole("Admin"), updateUser);
router.patch("/:id/role", protect, authorizeRole("Admin"), updateUserRole);
router.delete("/:id", protect, authorizeRole("Admin"), deleteUser);

module.exports = router;