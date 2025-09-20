import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Menus", path: "/dashboard/menus" },
    { name: "Categories", path: "/dashboard/categories" },
    { name: "Orders", path: "/dashboard/orders" },
    { name: "Users", path: "/dashboard/users" },
    { name: "Teams", path: "/dashboard/teams" },
  ];  

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 768) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-800 w-64 p-6 flex flex-col fixed md:relative top-0 left-0 h-full z-20"
          >
            <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded hover:bg-gray-700 transition ${
                    location.pathname === link.path ? "bg-gray-700" : ""
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col md:ml-0 md:pl-0 bg-gray-900">
        {/* Mobile header */}
        <header className="bg-gray-800 text-white p-4 flex items-center justify-between md:hidden">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        {/* Content with fade animation */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <AnimatePresence exitBeforeEnter>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
