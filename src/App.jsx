import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./admin/layout/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Menus from "./admin/pages/Menus";
import Categories from "./admin/pages/Categories";
import Orders from "./admin/pages/Orders";
import Login from "./admin/pages/Login";
import PrivateRoute from "./admin/components/PrivateRoute";
import Users from "./admin/pages/Users";
import Teams from "./admin/pages/Teams";

export default function App() {
  return (
    <Routes>
      {/* Page login */}
      <Route path="/" element={<Login />} />

      {/* Routes protégées */}
      <Route
        path="/dashboard/*"
        element={
          <PrivateRoute>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="menus" element={<Menus />} />
        <Route path="categories" element={<Categories />} />
        <Route path="orders" element={<Orders />} />
        <Route path="users" element={<Users />} />
        <Route path="teams" element={<Teams />} />
      </Route>

      {/* Redirection par défaut */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
