const express = require("express");
const { createOrder, markDone } = require("../controllers/order.controller");
const { downloadFile } = require("../controllers/file.controller");
const auth = require("../middleware/auth.middleware");
const { verifyOwner } = require("../middleware/role.middleware");

const router = express.Router();

router.post("/", createOrder);

router.patch("/:orderId/done", auth, verifyOwner, markDone);

// 🔽 NEW
router.get("/:orderId/files/:fileId", downloadFile);

module.exports = router;
