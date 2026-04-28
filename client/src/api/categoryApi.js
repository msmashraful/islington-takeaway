import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

export const fetchCategories = async () => {
  const response = await API.get("/api/categories");
  return response.data;
};

export const createCategory = async (name, token) => {
  const response = await API.post(
    "/api/categories",
    { name },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const deleteCategory = async (id, token) => {
  const response = await API.delete(`/api/categories/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};