import api from "./api";

// Fetch logged-in user's cart
export const fetchCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

// Add product variant to cart
export const addCartItem = async (cartData) => {
  const response = await api.post("/cart", cartData);
  return response.data;
};

// Update cart item quantity
export const updateCartItem = async (id, quantity) => {
  const response = await api.patch(`/cart/${id}`, { quantity });
  return response.data;
};

// Remove cart item
export const removeCartItem = async (id) => {
  const response = await api.delete(`/cart/${id}`);
  return response.data;
};
