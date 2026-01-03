const User = require("../models/user");

exports.upgradeToOwner = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { role: "OWNER" },
    { new: true }
  );

  res.json({
    message: "Role upgraded to OWNER",
    role: user.role,
  });
};
