import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const fetchAllOrders = async (token) => {
  const response = await API.get("/api/admin/orders", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const updateOrderStatus = async (orderId, status, token) => {
  const response = await API.put(
    `/api/admin/orders/${orderId}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};