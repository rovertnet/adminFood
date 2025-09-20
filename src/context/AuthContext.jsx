import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { login as loginService } from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  const login = async (email, motDePasse) => {
    try {
      const data = await loginService(email, motDePasse);
      setToken(data.access_token);
      setUser({ email }); // tu peux améliorer en appelant `/auth/profile`
      toast.success("Connexion réussie 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Email ou mot de passe incorrect ❌");
      throw err;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    toast.success("Déconnexion réussie ✅");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
