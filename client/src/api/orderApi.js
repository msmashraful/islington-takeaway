import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const createOrder = async (orderData, token) => {
  const response = await API.post("/api/orders", orderData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getMyOrders = async (token) => {
  const response = await API.get("/api/orders/my", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};