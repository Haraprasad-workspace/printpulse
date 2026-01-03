exports.verifyOwner = (req, res, next) => {
  if (req.user.role !== "OWNER") {
    return res.status(403).json({
      message: "Owner access required",
    });
  }
  next();
};
