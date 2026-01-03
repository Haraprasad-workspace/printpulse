const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema(
  {
    name: String,
    location: String,
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    earnings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shop", shopSchema);
