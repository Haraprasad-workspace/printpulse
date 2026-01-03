const Order = require("../models/order");

exports.getShopAnalytics = async (req, res) => {
  const { shopId } = req.params;

  const orders = await Order.find({ shopId });

  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === "DONE").length;
  const pendingOrders = totalOrders - completedOrders;

  // Temporary pricing logic (can be improved later)
  const pricePerOrder = 10;
  const totalEarnings = completedOrders * pricePerOrder;

  // Orders per day
  const ordersPerDay = {};

  orders.forEach(order => {
    const date = new Date(order.createdAt).toLocaleDateString();
    ordersPerDay[date] = (ordersPerDay[date] || 0) + 1;
  });

  res.json({
    totalOrders,
    completedOrders,
    pendingOrders,
    totalEarnings,
    ordersPerDay,
  });
};
