import { memo } from "react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    headphones: (
      <path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    ),
    layoutList: (
      <>
        <rect x="3" y="3" width="18" height="7" rx="1" />
        <rect x="3" y="14" width="18" height="7" rx="1" />
        <line x1="7" y1="6.5" x2="7.01" y2="6.5" />
        <line x1="7" y1="17.5" x2="7.01" y2="17.5" />
      </>
    ),
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    users: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    package: (
      <>
        <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </>
    ),
    fileText: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </>
    ),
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

export default function SuperAdminSidebar() {
  const user = useAuthStore((s) => s.user);

  const links =
    user?.role === "support"
      ? [{ to: "/superadmin/support", label: "Support", icon: "headphones" }]
      : [
          { to: "/superadmin/servers", label: "Servers", icon: "server" },
          {
            to: "/superadmin/instances",
            label: "Wordpress",
            icon: "layoutList",
          },
          { to: "/superadmin/support", label: "Support", icon: "headphones" },
          { to: "/superadmin/users", label: "Users", icon: "users" },
          { to: "/superadmin/products", label: "Products", icon: "package" },
          { to: "/superadmin/invoices", label: "Invoices", icon: "fileText" },
          {
            to: "/superadmin/upcomming-renewals",
            label: "Upcomming-Renewals",
            icon: "fileText",
          },
        ];

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 border-r border-slate-200 bg-white flex flex-col">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes sidebarLogoFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-2px); }
        }
        @keyframes sidebarBrandIn {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .animate-sidebarLogoFloat { animation: sidebarLogoFloat 3s ease-in-out infinite; }
        .animate-sidebarBrandIn { animation: sidebarBrandIn 0.3s ease-out both; }
      `}</style>

      {/* Brand */}
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <img
            src="/Cloudedatalogo.svg"
            alt="Cloude Data Logo"
            className="w-9 h-9 object-contain animate-sidebarLogoFloat"
          />
          <div className="flex flex-col leading-tight animate-sidebarBrandIn">
            <span className="font-black text-[#17a0fe] text-lg tracking-tight">
              CloudeData
            </span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-rose-500">
              {user?.role === "support" ? "Support Panel" : "Control Panel"}
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  name={item.icon}
                  size={16}
                  className={isActive ? "text-indigo-600" : "text-slate-400"}
                />
                {item.label}
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs uppercase">
            {user?.name?.[0] ?? "A"}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-800 truncate">
              {user?.name ?? "Admin"}
            </p>
            <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
