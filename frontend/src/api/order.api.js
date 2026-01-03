import api from "./axios";

export const getOrdersByShop = (shopId) =>
  api.get(`/orders?shopId=${shopId}`);

export const markOrderDone = (orderId) =>
  api.patch(`/orders/${orderId}/done`);
