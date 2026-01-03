const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const botRoutes = require("./routes/bot.routes");
const shopRoutes = require("./routes/shop.routes");
const orderRoutes = require("./routes/order.routes");
const userRoutes = require("./routes/user.routes");
const analyticsRoutes = require("./routes/analytics.routes");



const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/bot", botRoutes);
app.use("/api/shops", shopRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/analytics", analyticsRoutes);

module.exports = app;
