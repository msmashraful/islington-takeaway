import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const fetchProducts = async () => {
  const response = await API.get("/api/products");
  return response.data;
};

export const fetchSingleProduct = async (id) => {
  const response = await API.get(`/api/products/${id}`);
  return response.data;
};

export const createProduct = async (formData, token) => {
  const response = await API.post("/api/products", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    }
  });

  return response.data;
};

export const updateProduct = async (id, formData, token) => {
  const response = await API.put(`/api/products/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    }
  });

  return response.data;
};

export const deleteProduct = async (id, token) => {
  const response = await API.delete(`/api/products/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const updateAvailability = async (id, isAvailable, token) => {
  const response = await API.put(
    `/api/products/availability/${id}`,
    { isAvailable },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};