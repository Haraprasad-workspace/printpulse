import api from "./axios";

export const getShopAnalytics = (shopId) =>
  api.get(`/analytics/shop/${shopId}`);