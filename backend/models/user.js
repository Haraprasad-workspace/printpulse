const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    cid: { type: String, unique: true },
    name: String,
    email: { type: String, unique: true },
    phone: String,
    password: String,
    role: { type: String, enum: ["USER", "OWNER"], default: "USER" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
