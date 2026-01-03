const express = require("express");
const auth = require("../middleware/auth.middleware");
const { verifyOwner } = require("../middleware/role.middleware");
const { createShop, getShops } = require("../controllers/shop.controller");

const router = express.Router();

router.post("/", auth, verifyOwner, createShop); // 🔐 protected
router.get("/", getShops); // public

module.exports = router;
