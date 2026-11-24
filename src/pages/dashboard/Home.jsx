import React, { useState, useMemo, useCallback, useEffect, memo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useDashboardData } from "../../hooks/useBilling";
import { useMe } from "../../hooks/useAuth";

import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 15, className = "" }) => {
  const paths = {
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
    layers: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    externalLink: (
      <>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </>
    ),
    lifeBuoy: (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
        <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
        <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
        <line x1="14.83" y1="9.17" x2="18.36" y2="5.64" />
        <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
      </>
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    hardDrive: (
      <>
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        <line x1="6" y1="16" x2="6.01" y2="16" />
        <line x1="10" y1="16" x2="10.01" y2="16" />
      </>
    ),
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    arrowUpRight: (
      <>
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="7 7 17 7 17 17" />
      </>
    ),
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    chevronLeft: <polyline points="15 18 9 12 15 6" />,
    indianRupee: (
      <>
        <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8" />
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

const cn = (...c) => c.filter(Boolean).join(" ");

const STATUS_CFG = {
  Active: {
    dot: "bg-emerald-400",
    pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  Processing: {
    dot: "bg-amber-400",
    pill: "bg-amber-50 text-amber-700 border-amber-200",
  },
  Expiring: {
    dot: "bg-red-400",
    pill: "bg-red-50 text-red-700 border-red-200",
  },
  Suspended: {
    dot: "bg-slate-400",
    pill: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

const StatusBadge = memo(({ status }) => {
  const cfg = STATUS_CFG[status] || STATUS_CFG.Processing;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border",
        cfg.pill,
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          cfg.dot,
          status === "Active" && "animate-pulse",
        )}
      />
      {status}
    </span>
  );
});

const TYPE_GRADIENTS = {
  WordPress: "from-blue-500 to-blue-600",
  "VPS Cloud": "from-emerald-500 to-emerald-600",
  Email: "from-sky-500 to-sky-600",
};

const ServiceIcon = memo(({ type, size = 15 }) => {
  const iconMap = {
    WordPress: "server",
    Domain: "globe",
    "VPS Cloud": "lifeBuoy",
    Email: "mail",
  };
  return <Icon name={iconMap[type] || "hardDrive"} size={size} />;
});

/* ─────────────────────────────────────────────
   Counter — CSS-only via @property (no JS interval)
   Fallback to instant value for unsupported browsers
   ───────────────────────────────────────────── */
const Counter = memo(({ to }) => {
  // Simple: render final value. If you want the counting effect,
  // use the CSS @property version below, or a one-shot rAF (cheaper
  // than setInterval at 60fps).

  // One-shot rAF approach — runs once, then clears
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (typeof to !== "number" || to === 0) {
      setVal(to);
      return;
    }
    let raf;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - t, 4);
      setVal(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{val}</>;
});
Counter.displayName = "Counter";

const StatCard = memo(({ label, value, sub, icon, accent, isCurrency }) => (
  <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-sm p-5 flex items-start gap-4 hover:shadow-md hover:bg-white/80 transition-all animate-statCardIn">
    <div
      className={cn(
        "w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0",
        accent,
      )}
    >
      <Icon name={icon} size={20} />
    </div>
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </p>
      <p className="text-2xl font-black text-slate-800 mt-0.5 tabular-nums leading-none flex items-baseline gap-0.5">
        {isCurrency && (
          <Icon name="indianRupee" size={16} className="text-slate-500" />
        )}
        {typeof value === "number" ? <Counter to={value} /> : value}
      </p>
      {sub && <p className="text-[11px] text-slate-400 mt-1">{sub}</p>}
    </div>
  </div>
));
StatCard.displayName = "StatCard";

const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-slate-200/80 rounded-xl ${className}`} />
);

const TableSkeleton = () => (
  <div className="space-y-4 p-6">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="flex gap-4">
        <Skeleton className="w-9 h-9 rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-2 w-1/4" />
        </div>
        <Skeleton className="h-4 w-16 rounded-full" />
      </div>
    ))}
  </div>
);

/* ─────────────────────────────────────────────
   Service Row — memoized
   ───────────────────────────────────────────── */
const ServiceRow = memo(({ svc, idx, onNavigate, onDelete }) => (
  <tr className="border-t border-slate-100/60 hover:bg-white/50 transition group">
    <td className="px-6 py-4">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm shrink-0",
            TYPE_GRADIENTS[svc.type] || "from-slate-400 to-slate-500",
          )}
        >
          <ServiceIcon type={svc.type} />
        </div>
        <div>
          <p className="font-bold text-slate-800 text-[13px]">{svc.name}</p>
          <p className="text-[11px] text-slate-400">{svc.type}</p>
        </div>
      </div>
    </td>
    <td className="px-5 py-4">
      <StatusBadge status={svc.status} />
    </td>
    <td className="px-5 py-4 hidden md:table-cell">
      <code className="text-[11px] text-slate-500 bg-slate-100/80 px-2 py-0.5 rounded font-mono">
        {svc.ip}
      </code>
    </td>
    <td className="px-5 py-4 hidden lg:table-cell text-[12px] text-slate-500">
      {svc.region}
    </td>
    <td className="px-5 py-4 text-[12px] font-semibold text-slate-700">
      ₹{svc.price}
    </td>
    <td className="px-5 py-4 text-right">
      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
        <button
          onClick={() => onNavigate(svc)}
          className="p-1.5 rounded-lg hover:bg-indigo-50 text-indigo-500 transition flex items-center gap-1 text-[11px] font-bold"
        >
          <Icon name="externalLink" size={14} />
          <span className="hidden xl:inline">Dashboard</span>
        </button>
        <button
          onClick={() => onDelete(svc.id, svc.name)}
          className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition"
        >
          <Icon name="trash" size={14} />
        </button>
      </div>
    </td>
  </tr>
));
ServiceRow.displayName = "ServiceRow";

/* ════════════════════════════════════════════════════════════
   DASHBOARD
════════════════════════════════════════════════════════════ */
const Dashboard = () => {
  const navigate = useNavigate();
  const { data: dashboardData, isLoading: isDashboardLoading } =
    useDashboardData();
  const { data: userData } = useMe();
  const { user: userInfo } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = useMemo(
    () => ({
      name: userData?.name || userInfo?.name || "Amit Sharma",
      activeServices: dashboardData?.infrastructure || [],
    }),
    [userData, userInfo, dashboardData],
  );

  const emails = useMemo(
    () => dashboardData?.emailSummary || [],
    [dashboardData],
  );
  const loading = isDashboardLoading;

  const [filterType, setFilterType] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const activeServices = useMemo(
    () => user.activeServices || [],
    [user.activeServices],
  );
  const activeCount = useMemo(
    () => dashboardData?.stats?.activeServices || 0,
    [dashboardData],
  );
  const inactiveCount = useMemo(
    () => dashboardData?.stats?.inactiveServices || 0,
    [dashboardData],
  );
  const emailCount = useMemo(
    () => dashboardData?.stats?.emailAccounts || 0,
    [dashboardData],
  );

  const allTypes = useMemo(
    () => ["All", ...Array.from(new Set(activeServices.map((s) => s.type)))],
    [activeServices],
  );
  const filtered =
    filterType === "All"
      ? activeServices
      : activeServices.filter((s) => s.type === filterType);

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const displayedServices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterType]);

  const goTo = useCallback(
    (path) => {
      if (path) navigate(path);
    },
    [navigate],
  );

  const handleNavigate = useCallback(
    (svc) => {
      if (svc.type === "WordPress")
        goTo(`/wordpress/websitedashboard/${svc.id}`);
      else if (svc.type === "VPS Cloud") goTo(`/vps/paid/${svc.id}`);
      else if (svc.type === "Email") goTo(`/emails`);
    },
    [goTo],
  );

  const handleDeleteService = useCallback((id, name) => {
    if (window.confirm(`Delete "${name}"?`)) {
      alert(
        "Delete functionality is managed in individual service dashboards.",
      );
    }
  }, []);

  const getGreeting = useCallback(() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  return (
    <div className="flex h-screen bg-[#F4F5F9] font-sans overflow-hidden">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes dashFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes dashHeaderIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes dashStatIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes dashFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-10px); }
        }
        @keyframes dashFloatDelayed {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-14px); }
        }
        @keyframes dashFloatSlow {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        .animate-dashHeader { animation: dashHeaderIn 0.4s ease-out both; }
        .animate-dashSection { animation: dashFadeUp 0.45s ease-out both; }
        .animate-dashSection-2 { animation: dashFadeUp 0.45s ease-out 0.15s both; }
        .animate-dashSection-3 { animation: dashFadeUp 0.45s ease-out 0.3s both; }
        .animate-statCardIn { animation: dashStatIn 0.42s cubic-bezier(0.22,1,0.36,1) both; }
        .animate-float { animation: dashFloat 6s ease-in-out infinite; }
        .animate-float-delayed { animation: dashFloatDelayed 7s ease-in-out infinite; }
        .animate-float-slow { animation: dashFloatSlow 8s ease-in-out infinite; }
      `}</style>

      <Sidebar
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          isSidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
        />

        <main className="flex-1 relative overflow-y-auto">
          {/* Ambient blobs — CSS animations */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-32 -left-20 w-[36rem] h-[36rem] bg-indigo-200/15 rounded-full blur-3xl animate-float" />
            <div className="absolute top-1/4 right-0 w-[28rem] h-[28rem] bg-cyan-200/15 rounded-full blur-3xl animate-float-delayed" />
            <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] bg-violet-200/15 rounded-full blur-3xl animate-float-slow" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDR6TTM2IDI2YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 relative z-10 space-y-6 sm:space-y-8">
            {/* Header — CSS animation */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-dashHeader">
              <div>
                <h1 className="text-[22px] sm:text-[26px] font-black text-slate-900">
                  {getGreeting()}, {user.name.split(" ")[0]}!
                </h1>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <StatCard
                label="Total Services"
                value={activeServices.length}
                icon="layers"
                accent="bg-indigo-500"
                sub="Across all regions"
              />
              <StatCard
                label="Active"
                value={activeCount}
                icon="checkCircle"
                accent="bg-emerald-500"
                sub="Fully operational"
              />
              <StatCard
                label="Needs Attention"
                value={inactiveCount}
                icon="activity"
                accent="bg-amber-500"
                sub="Check status"
              />
              <StatCard
                label="Email Orders"
                value={emailCount}
                icon="mail"
                accent="bg-sky-500"
                sub="Business mail"
              />
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Services Table */}
              <section className="lg:col-span-2 bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-sm overflow-hidden animate-dashSection">
                <div className="px-6 py-4 border-b border-slate-100/60 flex flex-wrap gap-3 items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon name="server" size={15} className="text-indigo-600" />
                    <h2 className="font-black text-[15px] text-slate-900">
                      Active Infrastructure
                    </h2>
                    {activeServices.length > 0 && (
                      <span className="text-[10px] font-black bg-indigo-100 text-indigo-600 w-5 h-5 rounded-full flex items-center justify-center">
                        {activeServices.length}
                      </span>
                    )}
                  </div>
                  {activeServices.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {allTypes.map((t) => (
                        <button
                          key={t}
                          onClick={() => setFilterType(t)}
                          className={cn(
                            "text-[11px] font-bold px-3 py-1 rounded-lg border transition",
                            filterType === t
                              ? "bg-indigo-600 text-white border-indigo-600"
                              : "bg-white/60 backdrop-blur-sm text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-600",
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {loading ? (
                  <TableSkeleton />
                ) : activeServices.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                    <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
                      <Icon
                        name="server"
                        size={32}
                        className="text-indigo-300"
                      />
                    </div>
                    <h3 className="text-lg font-black text-slate-800 mb-2">
                      No services yet
                    </h3>
                    <p className="text-sm text-slate-500 max-w-xs">
                      Start building your cloud infrastructure in seconds.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm min-w-[580px]">
                        <thead>
                          <tr className="text-[10px] uppercase tracking-[0.1em] text-slate-400 bg-slate-50/50">
                            <th className="px-6 py-3 text-left font-bold">
                              Service
                            </th>
                            <th className="px-5 py-3 text-left font-bold">
                              Status
                            </th>
                            <th className="px-5 py-3 text-left font-bold hidden md:table-cell">
                              IP / Endpoint
                            </th>
                            <th className="px-5 py-3 text-left font-bold hidden lg:table-cell">
                              Region
                            </th>
                            <th className="px-5 py-3 text-left font-bold">
                              Price
                            </th>
                            <th className="px-5 py-3 text-right font-bold">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {displayedServices.map((svc) => (
                            <ServiceRow
                              key={svc.id}
                              svc={svc}
                              onNavigate={handleNavigate}
                              onDelete={handleDeleteService}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {totalPages > 1 && (
                      <div className="px-6 py-3 border-t border-slate-100/60 flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          Page {currentPage} of {totalPages} ({filtered.length}{" "}
                          services)
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              setCurrentPage((p) => Math.max(1, p - 1))
                            }
                            disabled={currentPage === 1}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-indigo-50 disabled:opacity-30"
                            aria-label="Previous page"
                          >
                            <Icon name="chevronLeft" size={14} />
                          </button>
                          <button
                            onClick={() =>
                              setCurrentPage((p) => Math.min(totalPages, p + 1))
                            }
                            disabled={currentPage === totalPages}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-indigo-50 disabled:opacity-30"
                            aria-label="Next page"
                          >
                            <Icon name="chevronRight" size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </section>

              {/* Right Sidebar */}
              <aside className="space-y-5">
                {/* Quick Actions */}
                <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-sm p-5 animate-dashSection-2">
                  <div className="flex items-center gap-2 mb-4">
                    <h3 className="font-black text-[14px] text-slate-900">
                      Quick Actions
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "Deploy WP", path: "/wordpress" },
                      { label: "Add Email", path: "/emails" },
                      { label: "Billing-History", path: "/payment-history" },
                      { label: "Support", path: "/Support" },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => goTo(item.path)}
                        className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-50/70 hover:bg-white hover:shadow hover:scale-[1.04] active:scale-[0.96] transition-all text-slate-700 text-[12px] font-bold"
                      >
                        <Icon
                          name="arrowUpRight"
                          size={14}
                          className="text-indigo-500"
                        />
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Email Summary */}
                <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-sm p-5 animate-dashSection-3">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Icon name="mail" size={15} className="text-sky-500" />
                      <h3 className="font-black text-[14px] text-slate-900">
                        Email Hosting
                      </h3>
                    </div>
                    <button
                      onClick={() => goTo("/emails")}
                      className="text-[11px] font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
                    >
                      Manage
                    </button>
                  </div>

                  {emails.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-6 text-slate-400 bg-slate-50/80 rounded-xl">
                      <Icon
                        name="mail"
                        size={28}
                        className="text-sky-300 mb-2"
                      />
                      <span className="text-sm font-bold text-slate-500">
                        No mailboxes yet
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {emails.slice(0, 5).map((e) => (
                        <div
                          key={e.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-50/70 border border-slate-100"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                              <Icon name="mail" size={14} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[12px] font-bold text-slate-800 truncate">
                                {e.address}
                              </p>
                              <p className="text-[10px] text-slate-400">
                                {e.domain}
                              </p>
                            </div>
                          </div>
                          <div
                            className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              e.status === "Active"
                                ? "bg-emerald-400"
                                : "bg-slate-300",
                            )}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white/60 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              &copy; 2026 CloudeData Infrastructure · All rights reserved.
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                All Systems Operational
              </span>
              <span>·</span>
              <a href="#" className="hover:text-slate-600 transition">
                Privacy
              </a>
              <a href="#" className="hover:text-slate-600 transition">
                Terms
              </a>
              <a href="#" className="hover:text-slate-600 transition">
                Status
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
