const Shop = require("../models/shop");

exports.createShop = async (req, res) => {
  const { name, location } = req.body;

  const shop = await Shop.create({
    name,
    location,
    ownerId: req.user.id, // 🔥 comes from auth middleware
  });

  res.status(201).json(shop);
};
exports.getShops = async (req, res) => {
  const shops = await Shop.find();
  res.json(shops);
};
