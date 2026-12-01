import api from "./api";

// PLACE ORDER
export const placeOrder = async () => {
  const response = await api.post("/orders");
  return response.data;
};

// GET ORDER HISTORY
export const fetchOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};
