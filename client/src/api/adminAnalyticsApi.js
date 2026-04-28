import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const fetchAdminAnalytics = async (token) => {
  const response = await API.get("/api/admin/analytics", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const deleteOrdersByDateRange = async (startDate, endDate, token) => {
  const response = await API.delete("/api/admin/analytics/orders-by-date-range", {
    headers: {
      Authorization: `Bearer ${token}`
    },
    data: { startDate, endDate }
  });

  return response.data;
};