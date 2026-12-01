import api from "./api";

// Fetch all products
export const fetchProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// Fetch a single product by ID
export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

 