import axios from "axios";

const API_URL = "http://localhost:3000/auth"; // adapte à ton backend

// Récupérer le header avec le token
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};

export const login = async (email, motDePasse) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      motDePasse,
    });
    if (response.data.access_token) {
      localStorage.setItem("token", response.data.access_token);
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};


// Récupérer tous les utilisateurs
export const fetchUsers = async () => {
  try {
    const res = await axios.get(`${API_URL}/users`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Récupérer un utilisateur par ID
export const fetchUserById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/users/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Ajouter un utilisateur
export const addUser = async (userData) => {
  try {
    const res = await axios.post(`${API_URL}/register`, userData, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Modifier un utilisateur
export const updateUser = async (id, userData) => {
  try {
    const res = await axios.put(`${API_URL}/users/${id}`, userData, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Supprimer un utilisateur
export const deleteUser = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/users/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
