import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const createCheckoutSession = async (items, orderId, token, deliveryFee) => {
  const response = await API.post(
    "/api/payments/create-checkout-session",
    { items, orderId, deliveryFee },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};