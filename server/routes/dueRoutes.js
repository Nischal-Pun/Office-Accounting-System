const express = require("express");
const router = express.Router();

const {
    createDue,
    getDues,
    getDueById,
    updateDue,
    deleteDue,
    addDuePayment,
    getDuePayments,
    getOverdueDues
} = require("../controllers/dueController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createDue);

router.get("/", protect, getDues);

router.get("/overdue", protect, getOverdueDues);

router.get("/:id", protect, getDueById);

router.put("/:id", protect, updateDue);

router.delete("/:id", protect, deleteDue);

// Due payments
router.post("/:id/payments", protect, addDuePayment);

router.get("/:id/payments", protect, getDuePayments);

module.exports = router;