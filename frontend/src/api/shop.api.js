import api from "./axios";

export const getShops = () => api.get("/shops");
