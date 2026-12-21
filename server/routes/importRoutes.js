const express = require("express");
const router = express.Router();

const {
    getImportLogs,
    previewImport,
    confirmImport,
    getImportTemplate
} = require("../controllers/importController");

const { protect } = require("../middleware/authMiddleware");

router.get("/logs", protect, getImportLogs);

router.get("/template/:type", protect, getImportTemplate);

router.post("/:type/preview", protect, previewImport);

router.post("/:type/confirm", protect, confirmImport);

module.exports = router;