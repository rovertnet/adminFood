// src/services/menuService.js
import axios from "./axiosInstance"; // tu as déjà un axios centralisé normalement

const API_URL = "/menus";

export const getMenus = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getMenuById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const createMenu = async (data) => {
  const res = await axios.post("/menus", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateMenu = async (id, data) => {
  const res = await axios.patch(`/menus/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const deleteMenu = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
