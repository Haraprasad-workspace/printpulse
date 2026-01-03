const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    cid: String,
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop" },
    queueNo: Number,
    files: [
      {
        fileType: String,
        telegramFileId: String,
      },
    ],
    status: {
      type: String,
      enum: ["PENDING", "DONE"],
      default: "PENDING",
    },
    telegramChatId: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
