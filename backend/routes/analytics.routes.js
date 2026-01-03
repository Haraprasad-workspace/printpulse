const express = require("express");
const auth = require("../middleware/auth.middleware");
const { verifyOwner } = require("../middleware/role.middleware");
const { getShopAnalytics } = require("../controllers/analytics.controller");

const router = express.Router();

router.get("/shop/:shopId", auth, verifyOwner, getShopAnalytics);

module.exports = router;
