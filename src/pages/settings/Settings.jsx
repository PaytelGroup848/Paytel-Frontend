import { memo } from "react";
import {
  NavLink,
  Route,
  Routes,
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Profile from "./Profile";
import Security from "./Security";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    home: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    ),
    chevronRight: <polyline points="9 18 15 12 9 6" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
});

/* ─────────────────────────────────────────────
   Tab Link
   ───────────────────────────────────────────── */
const TabLink = ({ to, label }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      [
        "relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
        isActive
          ? "text-white bg-[#5c56fe] shadow-md shadow-[#17a0fe]/25"
          : "text-slate-500 hover:text-slate-800 hover:bg-slate-100",
      ].join(" ")
    }
  >
    {label}
  </NavLink>
);

export default function Settings() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 p-6 md:p-10">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes settingsFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-settingsFadeIn { animation: settingsFadeIn 0.35s ease-out both; }
      `}</style>

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <button
          onClick={() => navigate("/home")}
          className="hover:text-[#5c56fe] cursor-pointer transition flex items-center gap-1 font-medium"
        >
          <Icon name="home" size={16} />
          <span>Dashboard</span>
        </button>
        <Icon name="chevronRight" size={16} />
        <span className="font-bold text-slate-800">Settings</span>
      </nav>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">
          Settings
        </h1>
        <p className="text-slate-500 mt-1 text-sm">
          Manage your profile and security preferences.
        </p>
      </div>

      {/* Tabs Container */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-2xl p-1.5 shadow-lg shadow-slate-200/50 mb-8">
        <div className="flex items-center gap-1.5">
          <TabLink to="/settings" label="Profile" />
          <TabLink to="/settings/security" label="Security" />
        </div>
      </div>

      {/* Content Area — CSS fade on route change via key */}
      <div
        key={location.pathname}
        className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-lg shadow-slate-200/50 ring-1 ring-white/60 animate-settingsFadeIn"
      >
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/security" element={<Security />} />
          <Route path="*" element={<Navigate to="/settings" replace />} />
        </Routes>
      </div>
    </div>
  );
}
