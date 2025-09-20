import axios from "axios";

const API_URL = "http://localhost:3000/categories"; // adapte si ton backend est ailleurs

// Récupérer le header avec le token
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};

// Récupérer toutes les catégories
export const fetchCategories = async () => {
  try {
    const res = await axios.get(API_URL, { headers: getAuthHeader() });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Ajouter une catégorie
export const addCategory = async (categoryData) => {
  try {
    const res = await axios.post(`${API_URL}`, categoryData, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Modifier une catégorie
export const updateCategory = async (id, categoryData) => {
  try {
    const res = await axios.patch(`${API_URL}/${id}`, categoryData, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Supprimer une catégorie
export const deleteCategory = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Récupérer une catégorie par ID
export const fetchCategoryById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
