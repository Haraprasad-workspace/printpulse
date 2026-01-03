const express = require("express");
const User = require("../models/user");
const router = express.Router();

router.post("/verify-cid", async (req, res) => {
  const { cid } = req.body;

  const user = await User.findOne({ cid });
  if (!user) return res.status(404).json({ valid: false });

  res.json({ valid: true, cid: user.cid });
});

module.exports = router;
