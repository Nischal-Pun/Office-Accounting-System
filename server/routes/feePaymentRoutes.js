const express = require("express");
const router = express.Router();

const {
    createFeePayment,
    getStudentPayments,
    getPaymentById,
    updateFeePayment,
    deleteFeePayment,
    getReceipt
} = require("../controllers/feePaymentController");

const { protect } = require("../middleware/authMiddleware");

router.post("/students/:id/payments", protect, createFeePayment);

router.get("/students/:id/payments", protect, getStudentPayments);

router.get("/:id", protect, getPaymentById);

router.put("/:id", protect, updateFeePayment);

router.delete("/:id", protect, deleteFeePayment);

router.get("/:id/receipt", protect, getReceipt);

module.exports = router;