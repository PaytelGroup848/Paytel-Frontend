import React, { useState, useRef, useEffect, useMemo, memo } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import SkeletonCard from "../../components/ui/skeletons/SkeletonCard";
import { useVpsPlans } from "../../hooks/useVps";
import RebuildVpsModal from "./slidebar/RebuildVpsModal";
import { metaPixel } from "../../utils/metaPixel";
import { useLocation, useNavigate } from "react-router-dom";
import { getPendingOrder, clearPendingOrder } from "../../utils/pendingOrder";

const formatINR = (paise) => `₹${(Number(paise || 0) / 100).toLocaleString()}`;

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "", fill = "none" }) => {
  const paths = {
    cpu: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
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
    monitor: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </>
    ),
    terminal: (
      <>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </>
    ),
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    plus: (
      <>
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </>
    ),
    minus: <line x1="5" y1="12" x2="19" y2="12" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    network: (
      <>
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8" />
      </>
    ),
    rotateCcw: (
      <>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    check: <polyline points="20 6 9 17 4 12" />,
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    barChart: (
      <>
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </>
    ),
    cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
    users: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </>
    ),
    play: <polygon points="5 3 19 12 5 21 5 3" />,
    star: (
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        fill={fill}
      />
    ),
    trendingUp: (
      <>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    mapPin: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    memoryStick: (
      <>
        <path d="M6 19v-3" />
        <path d="M10 19v-3" />
        <path d="M14 19v-3" />
        <path d="M18 19v-3" />
        <path d="M8 11V9" />
        <path d="M16 11V9" />
        <path d="M12 11V9" />
        <path d="M2 15h20" />
        <path d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z" />
      </>
    ),
    wifi: (
      <>
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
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

/* ─────────────────────────────────────────────
   Plan Icon — unchanged helper
   ───────────────────────────────────────────── */
const PlanIcon = ({ icon, label, value }) => (
  <div className="flex items-center space-x-3 text-sm">
    <div className="p-2 rounded-lg bg-primary/10 text-primary">
      <Icon name={icon} size={16} />
    </div>
    <div>
      <div className="text-textMuted text-[10px] uppercase font-bold tracking-wider">
        {label}
      </div>
      <div className="font-semibold">{value}</div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   VPS Plan Card — memoized, CSS hover
   ───────────────────────────────────────────── */
const VpsPlanCard = memo(({ plan, index, isPopular, type, onNavigate }) => {
  const planId = plan.id || plan._id;

  return (
    <div
      className={`relative flex flex-col bg-white rounded-2xl overflow-hidden border transition-all duration-300
        hover:shadow-xl hover:-translate-y-2 group cursor-pointer animate-vpsCardIn
        ${
          isPopular
            ? "border-indigo-300 shadow-lg shadow-indigo-100/70 ring-2 ring-indigo-200"
            : "border-slate-100 shadow-md hover:border-indigo-200"
        }`}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      {isPopular && (
        <div className="absolute -top-px left-0 right-0 flex justify-center z-10">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-black px-5 py-1 rounded-b-xl flex items-center gap-1.5 shadow-md">
            <Icon name="star" size={12} fill="currentColor" />
            MOST POPULAR
          </div>
        </div>
      )}

      <div
        className={`h-1 w-full ${
          isPopular
            ? "bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400"
            : "bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400"
        }`}
      />

      <div
        className={`flex flex-col flex-1 p-5 ${isPopular ? "pt-7" : "pt-5"}`}
      >
        <div className="mb-3">
          <h3 className="text-base font-black text-slate-800 tracking-tight truncate">
            {plan.name}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
              Global Deploy
            </span>
          </div>
        </div>

        <div className="mb-4 pb-4 border-b border-slate-100">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              {formatINR(plan.priceMonthly)}
            </span>
            <span className="text-slate-400 text-xs font-medium">/mo</span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 flex-1 mb-5">
          {[
            { icon: "cpu", label: "vCPU", value: `${plan.vcpu} Cores` },
            { icon: "memoryStick", label: "RAM", value: plan.ram },
            { icon: "hardDrive", label: "NVMe", value: plan.storage },
            { icon: "wifi", label: "Speed", value: plan.portSpeed },
            { icon: "rotateCcw", label: "Backup", value: plan.backups },
          ].map(({ icon, label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <div
                  className={`p-1 rounded-md flex-shrink-0 ${
                    isPopular
                      ? "bg-amber-50 text-amber-600"
                      : "bg-indigo-50 text-indigo-500"
                  }`}
                >
                  <Icon name={icon} size={11} />
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">
                  {label}
                </span>
              </div>
              <span className="text-xs font-bold text-slate-700 text-right truncate">
                {value}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => onNavigate(`/vps/configure/${type}/${planId}`)}
          className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300
            flex items-center justify-center gap-2 group-hover:gap-3 active:scale-[0.98]
            ${
              isPopular
                ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300"
                : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300"
            }`}
        >
          Deploy
          <Icon
            name="arrowRight"
            size={13}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
});
VpsPlanCard.displayName = "VpsPlanCard";

/* ─────────────────────────────────────────────
   Main VpsPlans Component
   ───────────────────────────────────────────── */
export default function VpsPlans() {
  const location = useLocation();
  const navigate = useNavigate();
  const [type, setType] = useState("linux");
  const { data: plans, isLoading } = useVpsPlans(type);

  const pricingRef = useRef(null);

  useEffect(() => {
    metaPixel.pageView();
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-center">
          <div className="bg-bgLighter p-1 rounded-xl flex">
            <div className="w-32 h-10 bg-bgLight animate-pulse rounded-lg" />
            <div className="w-32 h-10 animate-pulse rounded-lg" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkeletonCard height={400} />
          <SkeletonCard height={400} />
          <SkeletonCard height={400} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 font-sans text-slate-900 selection:bg-indigo-100 overflow-x-hidden">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes vpsCardIn {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-vpsCardIn { animation: vpsCardIn 0.5s ease-out both; }
      `}</style>

      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[20%] w-[60%] h-[60%] bg-indigo-100/30 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-100/20 rounded-full blur-[100px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-[10%] left-[10%] w-[30%] h-[30%] bg-cyan-100/20 rounded-full blur-[90px] animate-pulse"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Plans Section */}
      <div ref={pricingRef} className="max-w-[1600px] mx-auto px-6 py-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 mb-1">
            Choose Your&nbsp;
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              VPS Power
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light">
            High-performance NVMe VPS with dedicated resources.
          </p>
        </div>

        {/* OS Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-3xl shadow-lg shadow-slate-200/80 border border-slate-100 flex">
            <button
              onClick={() => setType("linux")}
              className={`px-10 py-4 cursor-pointer rounded-2xl font-semibold text-sm transition-all duration-300 flex items-center gap-3
                ${
                  type === "linux"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
            >
              <Icon name="terminal" size={20} />
              LINUX VPS
            </button>
            <button
              onClick={() => setType("windows")}
              className={`px-10 py-4 rounded-2xl cursor-pointer font-semibold text-sm transition-all duration-300 flex items-center gap-3
                ${
                  type === "windows"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
            >
              <Icon name="monitor" size={20} />
              WINDOWS VPS
            </button>
          </div>
        </div>

        {/* Plans Grid — dynamic columns based on plan count */}
        {(() => {
          const count = plans?.length ?? 3;
          const popularIdx = Math.floor(count / 2);

          const gridClass =
            count <= 3
              ? "grid-cols-1 md:grid-cols-3"
              : count === 4
                ? "grid-cols-2 lg:grid-cols-4"
                : count === 5
                  ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
                  : "grid-cols-2 md:grid-cols-3 xl:grid-cols-6";

          return (
            <div className={`grid ${gridClass} gap-4`}>
              {plans?.map((plan, index) => (
                <VpsPlanCard
                  key={plan.id}
                  plan={plan}
                  index={index}
                  isPopular={index === popularIdx}
                  type={type}
                  onNavigate={(url) => navigate(url)}
                />
              ))}
            </div>
          );
        })()}

        <RebuildVpsModal type={type} />
      </div>
    </div>
  );
}
