import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark text-textPrimary flex">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes layoutPageIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-layoutPageIn { animation: layoutPageIn 0.3s ease-out both; }
      `}</style>

      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen">
        <Navbar
          isSidebarOpen={mobileOpen}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto animate-layoutPageIn">
          {children}
        </main>
      </div>
    </div>
  );
}
