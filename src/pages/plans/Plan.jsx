import { useState, useMemo, useEffect, memo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  useCreateOrder,
  useVerifyPayment,
  useBillingPlans,
} from "../../hooks/useBilling";
import { useProfile } from "../../hooks/useProfile";
import { loadRazorpay } from "../../utils/razorpay";
import toast from "react-hot-toast";
import Spinner from "../../components/ui/Spinner";
import { metaPixel } from "../../utils/metaPixel";
import { useAuthStore } from "../../store/authStore";
import {
  savePendingOrder,
  getPendingOrder,
  clearPendingOrder,
} from "../../utils/pendingOrder";

const TAX_RATE = 0.18;

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(
  ({
    name,
    size = 14,
    className = "",
    strokeWidth = 2,
    fill = "none",
    style,
  }) => {
    const paths = {
      x: (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ),
      check: <polyline points="20 6 9 17 4 12" />,
      sparkles: (
        <>
          <path d="M12 3l1.9 5.8L20 10l-5.8 1.9L12 18l-1.9-5.8L4 10l5.8-1.9L12 3z" />
          <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
        </>
      ),
      shield: (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </>
      ),
      star: (
        <polygon
          points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          fill={fill}
        />
      ),
      arrowRight: (
        <>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </>
      ),
      zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
      globe: (
        <>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </>
      ),
      lock: (
        <>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </>
      ),
      refreshCw: (
        <>
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </>
      ),
      truck: (
        <>
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </>
      ),
      layout: (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </>
      ),
    };
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill === "none" ? "none" : "none"}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        style={style}
        aria-hidden="true"
      >
        {paths[name]}
      </svg>
    );
  },
);

const cn = (...c) => c.filter(Boolean).join(" ");

/* ─── What You Get — common features ─── */
const commonFeatures = [
  {
    icon: "layout",
    title: "Drag-and-drop website builder",
    desc: "Build pages visually without writing a single line of code.",
  },
  {
    icon: "lock",
    title: "Free SSL on every site",
    desc: "Keep every site safe with automatic HTTPS and browser trust badges.",
  },
  {
    icon: "refreshCw",
    title: "Weekly auto backups",
    desc: "Automatic weekly snapshots so you can restore in one click.",
  },
  {
    icon: "truck",
    title: "Free site migration",
    desc: "We migrate your existing site for free with zero downtime.",
  },
  {
    icon: "zap",
    title: "WordPress maintained for you",
    desc: "Core updates, plugin patches and security checks — handled.",
  },
  {
    icon: "globe",
    title: "Global CDN included",
    desc: "Content delivered fast from 30+ edge locations worldwide.",
  },
];

const discountLabels = ["20% off", "45% off", "64% off", "70% off"];

/* ─────────────────────────────────────────────
   Plan Card — memoized, CSS hover
   ───────────────────────────────────────────── */
const PlanCard = memo(({ plan, index, onNavigate }) => {
  const isPopular = plan.name === "Standard";
  const monthlyPrice = plan.monthly || plan.price / 100;
  const discountLabel = discountLabels[index] || "20% off";
  const planId = plan.id || plan._id;

  return (
    <div
      className="relative group flex flex-col animate-planIn"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {isPopular && (
        <div className="absolute -top-px left-0 right-0 z-20 flex justify-center">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-black px-5 py-1 rounded-b-xl flex items-center gap-1.5 shadow-md">
            <Icon name="star" size={12} fill="currentColor" />
            MOST POPULAR
          </div>
        </div>
      )}

      <div
        className={`relative flex flex-col h-full rounded-2xl border transition-all duration-300 overflow-hidden hover:-translate-y-1.5 ${
          isPopular
            ? "border-indigo-400 shadow-xl shadow-indigo-100/60 bg-white"
            : "border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-200 bg-white"
        }`}
      >
        <div
          className={`h-1 w-full ${
            isPopular
              ? "bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400"
              : "bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400"
          }`}
        />

        <div className="flex flex-col flex-1 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {plan.name}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                WordPress Hosting
              </p>
            </div>
            <span
              className="rounded-lg px-2.5 py-1 text-[11px] font-bold"
              style={{
                background: isPopular ? "#eef2ff" : "#f0fdf4",
                color: isPopular ? "#4f46e5" : "#16a34a",
              }}
            >
              {discountLabel}
            </span>
          </div>

          {/* Price */}
          <div className="mb-5">
            <div className="flex items-baseline gap-1">
              <span className="text-[13px] font-semibold text-slate-400">
                ₹
              </span>
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                {monthlyPrice.toLocaleString()}
              </span>
              <span className="text-sm text-slate-400 font-medium">/mo</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Billed annually · incl. taxes
            </p>
          </div>

          <div className="h-px bg-slate-100 mb-5" />

          <ul className="flex-1 space-y-3 mb-6">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                  style={{
                    background: isPopular ? "#eef2ff" : "#f0fdf4",
                  }}
                >
                  <Icon
                    name="check"
                    size={10}
                    strokeWidth={3.5}
                    style={{
                      color: isPopular ? "#6366f1" : "#22c55e",
                    }}
                  />
                </span>
                <span className="text-[13px] text-slate-600 font-medium leading-snug">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => onNavigate(`/wordpress/configure/${planId}`)}
            className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 active:scale-[0.97]
              flex items-center justify-center gap-2 group-hover:gap-3
              ${
                isPopular
                  ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300"
                  : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300"
              }`}
          >
            Get {plan.name}
            <Icon name="arrowRight" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
});
PlanCard.displayName = "PlanCard";

/* ─────────────────────────────────────────────
   Main Plans Component
   ───────────────────────────────────────────── */
export default function Plans() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const { data: backendPlans, isLoading } = useBillingPlans();
  const navigate = useNavigate();

  const plans = useMemo(() => {
    if (backendPlans && backendPlans.length > 0) return backendPlans;
    return [
      {
        id: "661d4a8e2f3a1c001f8e4a01",
        name: "Starter",
        monthly: 199,
        features: [
          "1 Domain Instance",
          "Standard Network",
          "Cloud Backup",
          "24/7 Access",
        ],
      },
      {
        id: "661d4a8e2f3a1c001f8e4a02",
        name: "Pro",
        monthly: 399,
        features: [
          "10 Domain Instances",
          "High-Speed Network",
          "Daily Snapshots",
          "Priority Support",
          "Auto-Scaling",
        ],
      },
      {
        id: "661d4a8e2f3a1c001f8e4a03",
        name: "Business",
        monthly: 699,
        features: [
          "Unlimited Instances",
          "Dedicated Infrastructure",
          "Hourly Backups",
          "VIP Support",
          "Custom Security",
        ],
      },
    ];
  }, [backendPlans]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="relative z-10 px-4 sm:px-6 lg:px-10 py-5 md:py-5">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes plansHeaderIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes plansCardIn {
          from { opacity: 0; transform: translateY(36px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-plansHeader { animation: plansHeaderIn 0.55s ease-out both; }
        .animate-planIn { animation: plansCardIn 0.45s ease-out both; }
      `}</style>

      <div className="text-center mb-14 animate-plansHeader">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-[1.06] mb-1">
          Pick the plan that fits{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
            your growth
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto font-normal">
          All plans include free SSL, daily backups &amp; 24/7 support.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
        {plans.map((plan, index) => (
          <PlanCard
            key={plan.name || index}
            plan={plan}
            index={index}
            onNavigate={(url) => navigate(url)}
          />
        ))}
      </div>
    </div>
  );
}
