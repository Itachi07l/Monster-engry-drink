import axios from "axios";

const productapi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/auth",
});

export const productApi = {
  getAll: async (params = {}) => {
    const response = await productapi.get("/products", { params });
    return response.data;
  },

  getBySlug: async (slug) => {
    const response = await productapi.get(`/products/${slug}`);
    return response.data;
  },
  
};

export default productapi;