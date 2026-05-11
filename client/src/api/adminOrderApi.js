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

export const markOrderAsRead = async (orderId, token) => {
  const res = await API.patch(
    `/api/admin/orders/${orderId}/read`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

export const deleteOrder = async (orderId, token) => {
  const response = await API.delete(
    `/api/admin/orders/${orderId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};