const Order = require("../models/order");

exports.createOrder = async (req, res) => {
  const { cid, shopId, files } = req.body;

  const count = await Order.countDocuments({ shopId });
  const queueNo = count + 1;

  const order = await Order.create({
    cid,
    shopId,
    queueNo,
    files,
  });

  res.status(201).json(order);
};

exports.markDone = async (req, res) => {
  const { orderId } = req.params;

  const order = await Order.findByIdAndUpdate(
    orderId,
    { status: "DONE" },
    { new: true }
  );

  // 🔔 Notify user on Telegram
  await axios.post(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      chat_id: order.telegramChatId,
      text: `🖨️ Your print job (Queue #${order.queueNo}) is READY!\nPlease collect it from the shop.`,
    }
  );

  res.json(order);
};
