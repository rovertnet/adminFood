import { Link } from "react-router-dom";
import { LayoutDashboard, Utensils, Layers, ShoppingCart } from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Menus", path: "/admin/menus", icon: Utensils },
  { name: "Categories", path: "/admin/categories", icon: Layers },
  { name: "Orders", path: "/admin/orders", icon: ShoppingCart },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-800 flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">🍽️ Admin</h2>
      <nav className="flex flex-col gap-2">
        {navItems.map(({ name, path, icon: Icon }) => (
          <Link
            key={name}
            to={path}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700 transition"
          >
            <Icon size={20} />
            {name}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-6 border-t border-slate-700">
        <p className="text-sm text-slate-400">© 2025 Restaurant</p>
      </div>
    </aside>
  );
}
