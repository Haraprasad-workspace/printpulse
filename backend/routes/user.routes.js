const express = require("express");
const auth = require("../middleware/auth.middleware");
const { upgradeToOwner } = require("../controllers/user.controller");

const router = express.Router();

router.patch("/upgrade-owner", auth, upgradeToOwner);

module.exports = router;
