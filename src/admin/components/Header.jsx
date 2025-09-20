import { Bell, Globe } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-slate-800 shadow">
      <h1 className="text-lg font-semibold">Admin Dashboard</h1>
      <div className="flex items-center gap-4">
        <Globe size={20} className="cursor-pointer" />
        <Bell size={20} className="cursor-pointer" />
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            alt="User"
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm">Mr. Admin</span>
        </div>
      </div>
    </header>
  );
}
