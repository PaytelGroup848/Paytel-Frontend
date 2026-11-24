import React, { useState, memo } from "react";
import ReactDOM from "react-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useSubscription } from "../../hooks/useBilling";
import RenewModal from "../../components/RenewModal";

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
    creditCard: (
      <>
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </>
    ),
    refreshCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>
    ),
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    trendingUp: (
      <>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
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
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    tag: (
      <>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </>
    ),
    layers: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
    alertCircle: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </>
    ),
    banknote: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M6 12h.01M18 12h.01" />
      </>
    ),
    calculator: (
      <>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="8" y2="10.01" />
        <line x1="12" y1="10" x2="12" y2="10.01" />
        <line x1="16" y1="10" x2="16" y2="10.01" />
        <line x1="8" y1="14" x2="8" y2="14.01" />
        <line x1="12" y1="14" x2="12" y2="14.01" />
        <line x1="16" y1="14" x2="16" y2="14.01" />
        <line x1="8" y1="18" x2="16" y2="18" />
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

/* ─── Helpers ────────────────────────────────────────────── */
const typeIcons = {
  hosting: "globe",
  vps: "server",
  email: "mail",
  "email-hosting": "mail",
  domain: "globe",
  php: "server",
  tally: "calculator",
};
const getIcon = (type) => typeIcons[type] || "creditCard";

/* ─── Subscription Card (mobile) ─────────────────────────── */
const SubscriptionCard = ({ subscription, onOpenDetail, onRenew, index }) => {
  const iconName = getIcon(subscription.type);
  const isExpired =
    subscription.status === "Expired" || subscription.status === "suspended";
  const isActive = subscription.status === "Active";

  return (
    <div
      className={`rounded-2xl border p-4 shadow-sm bg-white/80 backdrop-blur-sm animate-subCardIn ${
        isExpired ? "border-red-200 bg-red-50/30" : "border-slate-200"
      }`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              isExpired
                ? "bg-red-100 text-red-500"
                : "bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600"
            }`}
          >
            <Icon name={iconName} size={18} />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-slate-800 text-sm truncate">
              {subscription.planName}
            </p>
            <p className="text-xs text-slate-500 font-mono truncate">
              {subscription.identifier}
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded-full border shrink-0 ${
            isActive
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : isExpired
                ? "bg-red-50 text-red-700 border-red-200"
                : "bg-amber-50 text-amber-700 border-amber-200"
          }`}
        >
          {isActive ? (
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          ) : isExpired ? (
            <Icon name="alertCircle" size={10} />
          ) : (
            <Icon name="clock" size={10} />
          )}
          {subscription.status}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
        <div className="flex items-center gap-1">
          <Icon name="calendar" size={12} className="text-slate-400" />
          <span>
            {new Date(
              subscription.expiresAt || subscription.expirationDate,
            ).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
        {subscription.price && (
          <span className="font-bold text-slate-800">
            {subscription.currency} {subscription.price}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRenew(subscription);
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            isExpired
              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
              : "bg-indigo-50 text-indigo-700 border border-indigo-200"
          }`}
        >
          {isExpired ? "Reactivate" : "Renew"}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(subscription);
          }}
          className="px-3 py-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
        >
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
    </div>
  );
};

/* ─── Subscription Row (table) ───────────────────────────── */
const SubscriptionRow = ({ subscription, onOpenDetail, onRenew, index }) => {
  const iconName = getIcon(subscription.type);
  const isExpired =
    subscription.status === "Expired" || subscription.status === "suspended";
  const isActive = subscription.status === "Active";

  return (
    <tr
      className={`group relative border-b border-slate-100 transition-all duration-300 animate-subRowIn ${
        isExpired
          ? "bg-red-50/30 hover:bg-red-50/60"
          : "hover:bg-white hover:shadow-[inset_0_0_0_1px_rgba(99,102,241,0.1)]"
      }`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <td className="py-5 px-5">
        <div className="flex items-center gap-4">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-all duration-300 group-hover:scale-105 ${
              isExpired
                ? "bg-red-100 text-red-500"
                : "bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600"
            }`}
          >
            <Icon name={iconName} size={20} />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-slate-800 text-sm truncate">
              {subscription.planName}
            </div>
            <div className="text-xs text-slate-500 font-mono mt-0.5 truncate">
              {subscription.identifier}
            </div>
          </div>
        </div>
      </td>
      <td className="py-5 px-3">
        {isActive ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />{" "}
            Active
          </span>
        ) : isExpired ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 shadow-sm">
            <Icon name="alertCircle" size={12} /> Expired
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 shadow-sm">
            <Icon name="clock" size={12} /> {subscription.status}
          </span>
        )}
      </td>
      <td className="py-5 px-3 text-sm text-slate-700 whitespace-nowrap">
        <Icon
          name="calendar"
          size={14}
          className="inline text-slate-400 mr-1.5"
        />
        {new Date(
          subscription.expiresAt || subscription.expirationDate,
        ).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </td>
      <td className="py-5 px-3 text-right whitespace-nowrap">
        {subscription.price ? (
          <div className="text-sm font-bold text-slate-800">
            {subscription.currency} {subscription.price}
          </div>
        ) : (
          <span className="text-sm text-slate-400">—</span>
        )}
      </td>
      <td className="py-5 px-3 text-right">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRenew(subscription);
            }}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 shadow-sm whitespace-nowrap ${
              isExpired
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-amber-200"
                : "bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 hover:shadow-md"
            }`}
          >
            {isExpired ? "Reactivate" : "Renew"}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(subscription);
            }}
            className="p-2.5 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 group-hover:translate-x-0.5"
            aria-label="View details"
          >
            <Icon name="arrowRight" size={17} />
          </button>
        </div>
      </td>
    </tr>
  );
};

/* ─── Detail Modal ────────────────────────────────────────── */
const SubscriptionDetailModal = ({ subscription, onClose, onRenew }) => {
  const [autoRenew, setAutoRenew] = useState(subscription?.autoRenewal);
  if (!subscription) return null;

  const iconName = getIcon(subscription.type);
  const isExpired =
    subscription.status === "Expired" || subscription.status === "suspended";

  const handleToggleAutoRenew = () => {
    const next = !autoRenew;
    setAutoRenew(next);
    toast.success(`Auto‑renewal ${next ? "enabled" : "disabled"}`);
  };

  const modal = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-subModalBackdrop"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-xl overflow-hidden z-10 max-h-[85vh] overflow-y-auto hide-scrollbar animate-subModalPanel">
        {/* Header */}
        <div
          className={`p-6 flex justify-between items-start ${
            isExpired
              ? "bg-gradient-to-r from-red-50 to-orange-50"
              : "bg-gradient-to-r from-indigo-50 to-purple-50"
          }`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl shadow-md border flex items-center justify-center ${
                isExpired
                  ? "bg-red-100 text-red-500 border-red-200"
                  : "bg-white text-indigo-600 border-slate-200"
              }`}
            >
              <Icon name={iconName} size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {subscription.planName}
              </h2>
              <p className="text-sm text-slate-500 font-mono mt-0.5">
                {subscription.identifier}
              </p>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border mt-1.5 ${
                  isExpired
                    ? "bg-red-50 text-red-700 border-red-200"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isExpired ? "bg-red-500" : "bg-emerald-500"
                  }`}
                />{" "}
                {subscription.status}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-white/80 transition"
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1.5">
                <Icon name="clock" size={14} /> Expiration
              </div>
              <p className="text-base font-bold text-slate-800">
                {new Date(
                  subscription.expiresAt || subscription.expirationDate,
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1.5">
                <Icon name="creditCard" size={14} /> Payment
              </div>
              <p className="text-base font-semibold text-slate-800">
                {subscription.paymentMethod || "—"}
              </p>
            </div>
          </div>

          {subscription.price && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1.5">
                  <Icon name="tag" size={14} /> Renewal price
                </div>
                <p className="text-base font-bold text-slate-800">
                  {subscription.currency} {subscription.price}
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1.5">
                  <Icon name="banknote" size={14} /> Subscription ID
                </div>
                <p className="text-sm font-mono text-slate-700 truncate">
                  {subscription.subscriptionId}
                </p>
              </div>
            </div>
          )}

          {subscription.nextBillingPeriod && (
            <div className="bg-slate-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1.5">
                <Icon name="calendar" size={14} /> Next billing
              </div>
              <p className="text-sm font-semibold text-slate-800">
                {subscription.nextBillingPeriod}
              </p>
            </div>
          )}

          {subscription.resources && (
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(subscription.resources).map(([key, value]) => (
                <div
                  key={key}
                  className="bg-slate-50 rounded-2xl p-3 flex items-center gap-3"
                >
                  <Icon
                    name="checkCircle"
                    size={16}
                    className="text-emerald-500 shrink-0"
                  />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">
                      {key.replace(/([A-Z])/g, " $1")}
                    </p>
                    <p className="text-sm font-medium text-slate-800">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {subscription.type === "email" && (
            <div className="space-y-2">
              <button className="w-full py-3 text-sm font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 transition">
                <Icon name="trendingUp" size={16} className="inline mr-1" />{" "}
                Upgrade to a higher plan
              </button>
              <button className="w-full py-3 text-sm font-semibold text-orange-700 bg-orange-50 border border-orange-200 rounded-xl hover:bg-orange-100 transition">
                <Icon
                  name="trendingUp"
                  size={16}
                  className="inline mr-1 rotate-180"
                />{" "}
                Downgrade your plan
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 space-y-2">
          {subscription.price && (
            <button
              onClick={() => {
                onClose();
                onRenew(subscription);
              }}
              className={`w-full py-3.5 font-bold rounded-xl transition shadow-md text-white ${
                isExpired
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              }`}
            >
              {isExpired ? "Reactivate now" : "Renew now"}
            </button>
          )}
          <button
            onClick={onClose}
            className="w-full py-3.5 border-2 border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(
    <>
      <style>{`
        @keyframes subModalBackdrop {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes subModalPanel {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-subModalBackdrop { animation: subModalBackdrop 0.2s ease-out both; }
        .animate-subModalPanel { animation: subModalPanel 0.25s ease-out both; }
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {modal}
    </>,
    document.body,
  );
};

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════ */
export default function SubscriptionsPage() {
  const navigate = useNavigate();
  const { data: subscriptions, isLoading } = useSubscription();
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [renewingSubscription, setRenewingSubscription] = useState(null);

  const handleRenew = (subscription) => {
    if (subscription?.type === "tally") {
      navigate("/tally-on-cloud");
      return;
    }
    setRenewingSubscription(subscription);
  };

  const summary = {
    total: subscriptions?.length || 0,
    active: subscriptions?.filter((s) => s.status === "Active")?.length || 0,
    expired: subscriptions?.filter((s) => s.status === "Expired")?.length || 0,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-14 w-14 border-4 border-indigo-200 border-t-indigo-600" />
          <p className="text-slate-500 text-sm font-medium">
            Loading subscriptions...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 p-4 sm:p-6 md:p-10">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes subCardIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes subRowIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes subEmptyIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-subCardIn { animation: subCardIn 0.35s ease-out both; }
        .animate-subRowIn { animation: subRowIn 0.35s ease-out both; }
        .animate-subEmptyIn { animation: subEmptyIn 0.35s ease-out both; }
      `}</style>

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <button
          onClick={() => navigate("/")}
          className="hover:text-indigo-600 transition flex items-center gap-1 font-medium"
        >
          <Icon name="home" size={16} />
          <span>Dashboard</span>
        </button>
        <Icon name="chevronRight" size={16} />
        <span className="font-bold text-slate-800">Subscriptions</span>
      </nav>

      {/* Header + Summary */}
      <div className="relative bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-2xl shadow-lg shadow-slate-200/50 p-5 sm:p-6 mb-8 ring-1 ring-white/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
              Subscriptions
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              Manage your active plans, renewals, and plan resources.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 bg-white/70 backdrop-blur-sm border border-slate-200/50 rounded-2xl text-sm font-semibold text-slate-600 shadow-sm flex items-center gap-2">
              <Icon name="layers" size={16} className="text-slate-400" /> Total:{" "}
              <span className="text-slate-800">{summary.total}</span>
            </div>
            <div className="px-4 py-2.5 bg-emerald-50 border border-emerald-100 rounded-2xl text-sm font-semibold text-emerald-700 shadow-sm flex items-center gap-2">
              <Icon name="shield" size={16} /> Active:{" "}
              <span>{summary.active}</span>
            </div>
            {summary.expired > 0 && (
              <div className="px-4 py-2.5 bg-red-50 border border-red-100 rounded-2xl text-sm font-semibold text-red-700 shadow-sm flex items-center gap-2">
                <Icon name="alertCircle" size={16} /> Expired:{" "}
                <span>{summary.expired}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subscriptions List */}
      {subscriptions?.length === 0 ? (
        <div className="text-center py-20 bg-white/80 backdrop-blur-sm border border-slate-200/70 rounded-2xl shadow-lg shadow-slate-200/50 animate-subEmptyIn">
          <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
            <Icon name="creditCard" size={36} className="text-indigo-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">
            No active subscriptions
          </h3>
          <p className="text-slate-500 mb-6 max-w-sm mx-auto">
            You don't have any subscriptions yet. Browse our plans to get
            started.
          </p>
          <button
            onClick={() => navigate("/store")}
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition shadow-lg shadow-indigo-200"
          >
            Browse Plans
          </button>
        </div>
      ) : (
        <>
          {/* Mobile card view */}
          <div className="md:hidden space-y-4">
            {subscriptions?.map((sub, idx) => (
              <SubscriptionCard
                key={sub.id}
                subscription={sub}
                onOpenDetail={setSelectedSubscription}
                onRenew={handleRenew}
                index={idx}
              />
            ))}
          </div>

          {/* Desktop table view */}
          <div className="hidden md:block bg-white/90 backdrop-blur-md border border-slate-200/60 rounded-2xl shadow-lg shadow-slate-200/50 overflow-hidden ring-1 ring-white/50">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50/80 border-b-2 border-slate-200">
                    <th className="py-4 px-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="py-4 px-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="py-4 px-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Expiration
                    </th>
                    <th className="py-4 px-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="py-4 px-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subscriptions?.map((sub, idx) => (
                    <SubscriptionRow
                      key={sub.id}
                      subscription={sub}
                      onOpenDetail={setSelectedSubscription}
                      onRenew={handleRenew}
                      index={idx}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Detail Modal */}
      {selectedSubscription && (
        <SubscriptionDetailModal
          subscription={selectedSubscription}
          onClose={() => setSelectedSubscription(null)}
          onRenew={handleRenew}
        />
      )}

      {/* Renew Modal */}
      {renewingSubscription && (
        <RenewModal
          subscription={renewingSubscription}
          onClose={() => setRenewingSubscription(null)}
        />
      )}
    </div>
  );
}
