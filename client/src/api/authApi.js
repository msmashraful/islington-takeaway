import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const registerUser = async (userData) => {
  const response = await API.post("/api/auth/register", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post("/api/auth/login", userData);
  return response.data;
};

export const googleLoginUser = async (credential) => {
  const response = await API.post("/api/auth/google", { credential });
  return response.data;
};

export const getProfile = async (token) => {
  const response = await API.get("/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

export const updateProfile = async (profileData, token) => {
  const response = await API.put("/api/auth/profile", profileData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};