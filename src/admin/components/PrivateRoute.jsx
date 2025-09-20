import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("Vous devez vous connecter pour accéder à cette page ⚠️");
    return <Navigate to="/" replace />;
  }

  return children;
}
