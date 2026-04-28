import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/settings`;

export const getOpeningHours = async () => {
  const res = await axios.get(`${API_URL}/opening-hours`);
  return res.data;
};

export const updateOpeningHours = async (openingTime, closingTime, token) => {
  const res = await axios.put(
    `${API_URL}/opening-hours`,
    { openingTime, closingTime },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};