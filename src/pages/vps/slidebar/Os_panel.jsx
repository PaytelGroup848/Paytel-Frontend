import React, { useState, useEffect, memo } from "react";
import {
  usePoweroffVps,
  useRebootVps,
  useStartVps,
  useStopVps,
  useVpsInstance,
  useVpsMetrics,
  useVpsStats,
  useVpsStatus,
  useOsTemplates,
} from "../../../hooks/useVps";
import { useNavigate, useParams } from "react-router-dom";
import RebuildVpsModal from "./RebuildVpsModal";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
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
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    terminal: (
      <>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </>
    ),
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    power: (
      <>
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
        <line x1="12" y1="2" x2="12" y2="12" />
      </>
    ),
    refreshCcw: (
      <>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    alertCircle: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </>
    ),
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
    save: (
      <>
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
      </>
    ),
    monitor: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    box: (
      <>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    alertTriangle: (
      <>
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    rotateCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </>
    ),
    circleDot: (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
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
   Reusable components
   ───────────────────────────────────────────── */
const StatusBadge = ({ status }) => {
  const config = {
    running: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
      label: "Running",
    },
    stopped: {
      bg: "bg-rose-50",
      text: "text-rose-700",
      border: "border-rose-200",
      dot: "bg-rose-500",
      label: "Stopped",
    },
    restarting: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
      dot: "bg-amber-500",
      label: "Restarting",
    },
    changing: {
      bg: "bg-indigo-50",
      text: "text-indigo-700",
      border: "border-indigo-200",
      dot: "bg-indigo-500",
      label: "Changing OS",
    },
  };
  const s = config[status] || config.running;
  return (
    <div
      className={`${s.bg} ${s.text} ${s.border} border px-3 py-1.5 rounded-full flex items-center gap-2 text-[11px] font-black uppercase tracking-wider shadow-sm`}
    >
      <div
        className={`w-1.5 h-1.5 rounded-full ${s.dot} ${
          status === "running" ? "animate-pulse" : ""
        }`}
      />
      {s.label}
    </div>
  );
};

const ActionCard = ({
  icon,
  label,
  sub,
  variant = "default",
  onClick,
  loading,
  disabled,
}) => {
  const styles = {
    danger:
      "hover:border-rose-300 hover:bg-rose-50/70 hover:shadow-rose-100 text-rose-600",
    primary:
      "hover:border-indigo-300 hover:bg-indigo-50/70 hover:shadow-indigo-100 text-indigo-600",
    default: "hover:border-slate-300 hover:bg-slate-50 text-slate-600",
  };
  const iconBg = {
    danger: "bg-rose-50 border-rose-100",
    primary: "bg-indigo-50 border-indigo-100",
    default: "bg-slate-50 border-slate-200",
  };
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className={`p-4 bg-white border border-slate-200 rounded-2xl flex flex-col gap-3 text-left transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97] ${styles[variant]} ${
        loading || disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${iconBg[variant]}`}
      >
        {loading ? (
          <Icon name="refreshCcw" size={18} className="animate-spin" />
        ) : (
          <Icon name={icon} size={19} />
        )}
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800">{label}</p>
        <p className="text-[11px] text-slate-400 font-medium mt-0.5">{sub}</p>
      </div>
    </button>
  );
};

const HealthProgress = ({ label, value, color }) => (
  <div>
    <div className="flex justify-between text-xs font-bold mb-2">
      <span className="text-slate-500 uppercase tracking-wider">{label}</span>
      <span className="text-slate-800">{value}%</span>
    </div>
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full ${color} animate-healthProgress`}
        style={{
          width: `${value}%`,
          animationDelay: "0.1s",
        }}
      />
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   OS Selection Modal — memoized
   ───────────────────────────────────────────── */
const OSSelectionModal = memo(
  ({ isOpen, onClose, onConfirm, currentOSId, loading, osTemplates }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOSId, setSelectedOSId] = useState(currentOSId);
    const [categoryFilter, setCategoryFilter] = useState("all");

    const osCatalog = Object.values(osTemplates || {}).map((template) => ({
      id: template.osid,
      label: template.name,
      category:
        template.distro?.charAt(0)?.toUpperCase() + template.distro?.slice(1) ||
        "Linux",
      version: template.name?.split("-").pop() || "Latest",
      icon: getIconForDistro(template.distro),
      popularity: 85,
      recommended: String(template.distro || "")
        .toLowerCase()
        .includes("ubuntu"),
    }));

    useEffect(() => {
      if (isOpen) {
        setSelectedOSId(currentOSId);
        setSearchTerm("");
        setCategoryFilter("all");
      }
    }, [isOpen, currentOSId]);

    const categories = ["all", ...new Set(osCatalog.map((os) => os.category))];
    const filteredOS = osCatalog.filter((os) => {
      const matchSearch =
        os.label?.toLowerCase().includes(searchTerm?.toLowerCase()) ||
        os.version?.toLowerCase().includes(searchTerm?.toLowerCase());
      const matchCat =
        categoryFilter === "all" || os.category === categoryFilter;
      return matchSearch && matchCat;
    });
    const selectedOS = osCatalog.find((os) => os.id === selectedOSId);

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          onClick={onClose}
          className="absolute inset-0 bg-slate-800/40 backdrop-blur-sm animate-modalOverlayIn"
        />
        <div className="bg-white rounded-3xl max-w-4xl w-full relative z-10 shadow-2xl border border-slate-200 overflow-hidden animate-modalPanelIn">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-indigo-50/80 to-white">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-100 rounded-xl">
                <Icon name="box" size={20} className="text-indigo-600" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Change Operating System
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Select a new OS for your virtual server
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-700"
            >
              <Icon name="x" size={18} />
            </button>
          </div>

          <div className="p-6 space-y-5 max-h-[58vh] overflow-y-auto">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
              <Icon
                name="alertTriangle"
                size={16}
                className="text-amber-600 flex-shrink-0 mt-0.5"
              />
              <div>
                <p className="text-sm font-bold text-amber-800">
                  Data will be permanently erased
                </p>
                <p className="text-xs text-amber-600 mt-0.5">
                  Changing the OS wipes all data on your VPS. Back up files
                  before proceeding.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Icon
                  name="search"
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search OS…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                      categoryFilter === cat
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredOS.map((os) => (
                <div
                  key={os.id}
                  onClick={() => setSelectedOSId(os.id)}
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all hover:scale-[1.01] active:scale-[0.99] ${
                    selectedOSId === os.id
                      ? "border-indigo-500 bg-indigo-50/60 shadow-md shadow-indigo-100"
                      : "border-slate-200 hover:border-indigo-300 bg-white hover:bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl leading-none">{os.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-slate-800 text-sm">
                          {os.label}
                        </p>
                        {os.recommended && (
                          <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wider">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {os.category}
                      </p>
                    </div>
                    {selectedOSId === os.id && (
                      <Icon
                        name="checkCircle"
                        size={20}
                        className="text-indigo-600 flex-shrink-0"
                      />
                    )}
                  </div>
                </div>
              ))}
              {filteredOS.length === 0 && (
                <div className="col-span-2 text-center py-10 text-slate-400 text-sm">
                  No operating systems match your search.
                </div>
              )}
            </div>
          </div>

          <div className="p-5 border-t border-slate-100 bg-slate-50/80 flex justify-between items-center">
            <div className="text-xs text-slate-400">
              Selected:{" "}
              <span className="font-bold text-slate-700">
                {selectedOS?.label || "None"}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => onConfirm(selectedOSId)}
                disabled={!selectedOSId || loading}
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <Icon name="refreshCcw" size={14} className="animate-spin" />
                ) : (
                  <Icon name="rotateCw" size={14} />
                )}
                Change OS
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
OSSelectionModal.displayName = "OSSelectionModal";

/* ─────────────────────────────────────────────
   Reinstall Modal — memoized
   ───────────────────────────────────────────── */
const ReinstallModal = memo(
  ({ isOpen, onClose, onConfirm, currentOSLabel, loading }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          onClick={onClose}
          className="absolute inset-0 bg-slate-800/40 backdrop-blur-sm animate-modalOverlayIn"
        />
        <div className="bg-white rounded-3xl p-8 max-w-md w-full relative z-10 shadow-2xl border border-slate-200 animate-modalPanelIn">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center mb-5">
            <Icon name="alertCircle" size={28} className="text-rose-500" />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">
            Reinstall {currentOSLabel}?
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-5">
            A fresh installation of{" "}
            <span className="font-bold text-slate-700">{currentOSLabel}</span>{" "}
            will be performed. All existing data will be permanently erased.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6 flex gap-2">
            <Icon
              name="alertTriangle"
              size={14}
              className="text-amber-500 shrink-0 mt-0.5"
            />
            <p className="text-xs text-amber-700 font-medium">
              This action is irreversible. Ensure backups are complete.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onClose}
              className="py-3 rounded-xl font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all text-sm"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="py-3 rounded-xl font-bold bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all text-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <Icon name="refreshCcw" size={14} className="animate-spin" />
              ) : (
                <Icon name="trash" size={14} />
              )}
              Confirm Reinstall
            </button>
          </div>
        </div>
      </div>
    );
  },
);
ReinstallModal.displayName = "ReinstallModal";

/* ─────────────────────────────────────────────
   Simple Confirm Modal — memoized
   ───────────────────────────────────────────── */
const SimpleConfirmModal = memo(
  ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    loading,
    variant = "danger",
  }) => {
    const isDanger = variant === "danger";
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          onClick={onClose}
          className="absolute inset-0 bg-slate-800/40 backdrop-blur-sm animate-modalOverlayIn"
        />
        <div className="bg-white rounded-3xl p-8 max-w-md w-full relative z-10 shadow-2xl border border-slate-200 animate-modalPanelIn">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
              isDanger
                ? "bg-rose-50 border border-rose-100"
                : "bg-indigo-50 border border-indigo-100"
            }`}
          >
            <Icon
              name="power"
              size={28}
              className={isDanger ? "text-rose-500" : "text-indigo-500"}
            />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">{title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            {message}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onClose}
              className="py-3 rounded-xl font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all text-sm"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className={`py-3 rounded-xl font-bold text-white transition-all text-sm flex items-center justify-center gap-2 shadow-lg ${
                isDanger
                  ? "bg-rose-600 hover:bg-rose-700 shadow-rose-200"
                  : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
              }`}
            >
              {loading ? (
                <Icon name="refreshCcw" size={14} className="animate-spin" />
              ) : (
                <Icon name="checkCircle" size={14} />
              )}
              {isDanger ? "Confirm Shutdown" : "Confirm Restart"}
            </button>
          </div>
        </div>
      </div>
    );
  },
);
SimpleConfirmModal.displayName = "SimpleConfirmModal";

/* Helper: OS distro icons */
const getIconForDistro = (distro) => {
  const icons = {
    ubuntu: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <circle cx="32" cy="32" r="20" stroke="#E95420" strokeWidth="7" />
        <circle cx="32" cy="8" r="5" fill="#E95420" />
        <circle cx="11" cy="44" r="5" fill="#E95420" />
        <circle cx="53" cy="44" r="5" fill="#E95420" />
        <path
          d="M32 13V22M15 41L23 36M49 41L41 36"
          stroke="#E95420"
          strokeWidth="5"
        />
      </svg>
    ),
    debian: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <path
          d="M38 12C22 7 13 21 19 34C24 45 38 49 46 38C53 27 42 18 33 23C25 28 30 38 37 35"
          stroke="#A80030"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M38 12C46 14 51 20 51 27"
          stroke="#A80030"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
    centos: (
      <svg viewBox="0 0 64 64" className="w-9 h-9">
        <rect x="8" y="8" width="21" height="21" fill="#932279" />
        <rect x="35" y="8" width="21" height="21" fill="#932279" />
        <rect x="8" y="35" width="21" height="21" fill="#932279" />
        <rect x="35" y="35" width="21" height="21" fill="#932279" />
        <path d="M29 8H35V29H56V35H35V56H29V35H8V29H29Z" fill="#fff" />
      </svg>
    ),
    rocky: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <path d="M7 48L25 15L35 31L42 20L58 48H7Z" fill="#10B981" />
        <path d="M25 15L35 31L29 28L25 34L20 28Z" fill="#D1FAE5" />
        <path d="M42 20L58 48H45L38 34Z" fill="#047857" />
      </svg>
    ),
    almalinux: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <circle cx="32" cy="32" r="24" stroke="#0075B9" strokeWidth="7" />
        <path
          d="M19 39L32 17L45 39H19Z"
          stroke="#0075B9"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="5" fill="#F15A24" />
      </svg>
    ),
    fedora: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <path
          d="M32 9C18 9 9 19 9 33V47C9 53 13 57 20 57H32C46 57 55 47 55 33V23C55 15 49 9 41 9H32Z"
          fill="#294172"
        />
        <path
          d="M39 20C32 20 27 25 27 32V43C27 46 25 48 22 48C19 48 17 46 17 43"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M27 32H44"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
    arch: (
      <svg viewBox="0 0 64 64" className="w-9 h-9">
        <path
          d="M32 5C25 21 17 39 9 57H22L32 34L42 57H55C47 39 39 21 32 5Z"
          fill="#1793D1"
        />
        <path d="M32 34L25 48H39L32 34Z" fill="white" />
      </svg>
    ),
    alpine: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <path d="M5 52L23 19L31 34L40 12L59 52H5Z" fill="#0D597F" />
        <path d="M23 19L28 28L23 26L19 32L23 19Z" fill="white" />
        <path d="M40 12L47 34L40 28L34 35L40 12Z" fill="#BFE7F8" />
      </svg>
    ),
    opensuse: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <path
          d="M46 13C34 5 17 12 13 27C9 42 20 54 35 52C47 50 53 38 48 28"
          stroke="#73BA25"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="42" cy="27" r="9" fill="#73BA25" />
        <circle cx="42" cy="27" r="4" fill="white" />
        <path
          d="M42 27L53 17"
          stroke="#73BA25"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    ),
    windows: (
      <svg viewBox="0 0 64 64" className="w-9 h-9">
        <path d="M5 13L29 9V30H5V13Z" fill="#0078D4" />
        <path d="M34 8L59 4V30H34V8Z" fill="#0078D4" />
        <path d="M5 35H29V56L5 52V35Z" fill="#0078D4" />
        <path d="M34 35H59V60L34 56V35Z" fill="#0078D4" />
      </svg>
    ),
    kali: (
      <svg viewBox="0 0 64 64" className="w-9 h-9" fill="none">
        <path
          d="M9 43C19 16 36 8 53 18C42 18 34 27 32 37C29 48 18 52 9 43Z"
          fill="#2684C7"
        />
        <path
          d="M13 46C23 51 37 48 45 37"
          stroke="#2684C7"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M21 35L30 25L37 35"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };
  const normalizedDistro = String(distro || "")
    .toLowerCase()
    .replace(/[\s_-]+/g, "");
  if (normalizedDistro.includes("ubuntu")) return icons.ubuntu;
  if (normalizedDistro.includes("debian")) return icons.debian;
  if (normalizedDistro.includes("centos")) return icons.centos;
  if (normalizedDistro.includes("rocky")) return icons.rocky;
  if (normalizedDistro.includes("alma")) return icons.almalinux;
  if (normalizedDistro.includes("fedora")) return icons.fedora;
  if (normalizedDistro.includes("arch")) return icons.arch;
  if (normalizedDistro.includes("alpine")) return icons.alpine;
  if (
    normalizedDistro.includes("opensuse") ||
    normalizedDistro.includes("suse")
  )
    return icons.opensuse;
  if (normalizedDistro.includes("windows")) return icons.windows;
  if (normalizedDistro.includes("kali")) return icons.kali;
  return icons.ubuntu;
};

/* ════════════════════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════════════════════ */
export default function OSPanel() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: instance, isLoading: isInstanceLoading } = useVpsInstance(id);
  const { data: statsData, isLoading: isStatsLoading } = useVpsStats(id);
  const { data: metricsData, isLoading: isMetricsLoading } = useVpsMetrics(
    id,
    5000,
  );
  const {
    data: statusData,
    isLoading: isStatusLoading,
    refetch: refetchStatus,
  } = useVpsStatus(id);
  const { data: osTemplates, isLoading: isOsLoading } = useOsTemplates();
  const [showRebuildModal, setShowRebuildModal] = useState(false);

  const poweroffVps = usePoweroffVps();
  const startVps = useStartVps();
  const stopVps = useStopVps();
  const rebootVps = useRebootVps();

  const vpsStatus = statusData?.status === "running" ? "running" : "stopped";
  const isActionLoading =
    startVps.isPending ||
    stopVps.isPending ||
    rebootVps.isPending ||
    poweroffVps.isPending;

  const currentOS = {
    id: instance?.osTemplate || "ubuntu-24.04-x86_64",
    label: instance?.os || "Ubuntu 24.04 LTS",
    category: "Linux",
    version: instance?.os?.split(" ")[1] || "Latest",
    icon: getIconForDistro(instance?.os?.toLowerCase()),
    popularity: 90,
  };

  const metrics = {
    cpu: metricsData?.cpu || 0,
    ram: metricsData?.ram || 0,
    disk: metricsData?.disk || 0,
    bandwidth: metricsData?.bandwidth || 0,
  };

  const [modalState, setModalState] = useState({ type: null, open: false });
  const [loading, setLoading] = useState(false);
  const [systemLogs, setSystemLogs] = useState([]);

  const addLog = (type, message) =>
    setSystemLogs((prev) => [
      { time: new Date().toLocaleTimeString(), type, message },
      ...prev.slice(0, 9),
    ]);

  const handlePowerAction = async (action) => {
    setLoading(true);
    setModalState({ type: null, open: false });
    addLog("info", `Initiating ${action} sequence…`);
    try {
      if (action === "shutdown") {
        await poweroffVps.mutateAsync(id);
        addLog("ok", "System shutdown complete. Server is offline.");
      }
      if (action === "start") {
        await startVps.mutateAsync(id);
        addLog("ok", "Boot sequence completed. All services online.");
      }
      if (action === "restart") {
        await rebootVps.mutateAsync(id);
        addLog("ok", "Restart sequence completed. System rebooting.");
      }
      setTimeout(() => refetchStatus(), 3000);
    } catch (error) {
      addLog("error", `${action} failed: ${error.message}`);
    }
    setLoading(false);
  };

  const handleReinstall = async () => {
    setLoading(true);
    setModalState({ type: null, open: false });
    addLog("warn", `Reinstalling ${currentOS.label}… All data will be erased.`);
    await new Promise((r) => setTimeout(r, 2500));
    addLog("ok", `${currentOS.label} reinstalled successfully.`);
    setLoading(false);
  };

  const handleOSChange = async (newOSId) => {
    setLoading(true);
    setModalState({ type: null, open: false });
    addLog("warn", `Changing OS to ${newOSId}…`);
    await new Promise((r) => setTimeout(r, 3000));
    addLog("ok", `OS successfully changed. System rebooted.`);
    setLoading(false);
  };

  const openModal = (type) => setModalState({ type, open: true });
  const closeModal = () => setModalState({ type: null, open: false });

  const handleOpenRebuildModal = () => setShowRebuildModal(true);

  if (isInstanceLoading) {
    return <div className="p-8 text-center">Loading instance details...</div>;
  }

  if (!instance) {
    return (
      <div className="p-8 text-center text-red-500">Instance not found.</div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-4 md:p-10 font-sans text-slate-900">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes modalOverlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalPanelIn {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes healthProgress {
          from { width: 0; }
          /* to handled inline via style width */
        }
        .animate-modalOverlayIn { animation: modalOverlayIn 0.2s ease-out both; }
        .animate-modalPanelIn { animation: modalPanelIn 0.25s cubic-bezier(0.34, 1.2, 0.64, 1) both; }
        .animate-healthProgress { animation: healthProgress 0.7s ease-out both; }
      `}</style>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h1 className="text-2xl font-black tracking-tight text-slate-900">
              OS Management
            </h1>
          </div>
          <p className="text-slate-400 text-sm ml-4 font-medium">
            Control and configure your virtual environment
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          <StatusBadge status={vpsStatus} />
          <div className="h-4 w-px bg-slate-200 mx-1" />
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-600 px-2">
            <Icon name="globe" size={13} className="text-indigo-500" />{" "}
            {instance?.publicIp || instance?.ip}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Current OS Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.025] pointer-events-none select-none">
              <Icon name="monitor" size={200} />
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-6 relative z-10">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-100 flex items-center justify-center text-4xl shadow-inner flex-shrink-0">
                {currentOS.icon}
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h2 className="text-xl font-black text-slate-900">
                    {currentOS.label}
                  </h2>
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2.5 py-0.5 rounded-full font-black tracking-widest uppercase border border-emerald-200">
                    Active
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-4">
                  {instance?.osTemplate}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      CPU
                    </span>
                    <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                      <Icon name="cpu" size={13} className="text-indigo-600" />
                      {instance?.planId?.vcpu || 1} vCPU
                    </span>
                  </div>
                  <div className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      RAM
                    </span>
                    <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                      <Icon
                        name="database"
                        size={13}
                        className="text-cyan-600"
                      />
                      {instance?.planId?.ram || 4} GB
                    </span>
                  </div>
                  <div className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      Storage
                    </span>
                    <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                      <Icon
                        name="hardDrive"
                        size={13}
                        className="text-emerald-600"
                      />
                      {instance?.planId?.storage || 80} GB
                    </span>
                  </div>
                  <div className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      Location
                    </span>
                    <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                      <Icon name="globe" size={13} className="text-amber-600" />
                      {instance?.location || "Mumbai, IN"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ActionCard
              icon="refreshCcw"
              label="Rebuild"
              sub="Fresh OS wipe"
              variant="danger"
              onClick={handleOpenRebuildModal}
              loading={loading}
              disabled={loading}
            />
            <ActionCard
              icon="rotateCw"
              label="Restart"
              sub="Reboot server"
              variant="primary"
              onClick={() => openModal("restart")}
              loading={isActionLoading}
              disabled={isActionLoading}
            />
            {vpsStatus === "running" ? (
              <ActionCard
                icon="power"
                label="Shutdown"
                sub="Power off"
                variant="danger"
                onClick={() => openModal("shutdown")}
                loading={isActionLoading}
                disabled={isActionLoading}
              />
            ) : (
              <ActionCard
                icon="zap"
                label="Start"
                sub="Power on"
                variant="primary"
                onClick={() => handlePowerAction("start")}
                loading={isActionLoading}
                disabled={isActionLoading}
              />
            )}
            <ActionCard
              icon="save"
              label="Snapshot"
              sub="Backup disk"
              variant="default"
              disabled={loading}
            />
          </div>

          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-50 rounded-lg">
                  <Icon name="globe" size={15} className="text-indigo-600" />
                </div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Data Center Locations
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-600">
                  3 Active Regions
                </span>
              </div>
            </div>

            <div className="relative w-full mt-[80px] h-[300px]">
              <img
                src="/paytel map.jpg"
                alt="Data Center Locations"
                className="w-full h-auto object-contain block"
                loading="lazy"
              />
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex flex-wrap gap-3">
              {[
                { city: "Delhi", latency: "2ms" },
                { city: "Hyderabad", latency: "4ms" },
                { city: "Mumbai", latency: "3ms" },
              ].map(({ city, latency }) => (
                <div
                  key={city}
                  className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-1.5 shadow-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-xs font-bold text-slate-700">
                    {city}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {latency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Live Health */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-lg">
            <h3 className="font-black text-slate-800 mb-6 flex items-center gap-2 text-sm">
              <Icon name="activity" size={17} className="text-indigo-600" />{" "}
              Live Health Metrics
            </h3>
            <div className="space-y-5">
              <HealthProgress
                label="CPU Load"
                value={Math.min(metrics.cpu, 100)}
                color="bg-indigo-500"
              />
              <HealthProgress
                label="RAM Used"
                value={Math.min((metrics.ram / 4096) * 100, 100)}
                color="bg-cyan-500"
              />
              <HealthProgress
                label="Disk Used"
                value={Math.min((metrics.disk / 80) * 100, 100)}
                color="bg-emerald-500"
              />
              <HealthProgress
                label="Bandwidth"
                value={Math.min(metrics.bandwidth, 100)}
                color="bg-amber-500"
              />
            </div>
          </div>

          {/* Security Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-500 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 w-24 h-24 rounded-full border-2 border-white" />
              <div className="absolute top-8 right-8 w-14 h-14 rounded-full border border-white" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Icon name="shield" size={18} />
                </div>
                <span className="font-bold text-sm">Security Status</span>
              </div>
              <p className="text-xl font-black mb-1">Active Protection</p>
              <p className="text-indigo-100 text-xs">
                DDoS mitigation · Firewall active
              </p>
              <div className="mt-4 flex gap-2">
                <span className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1 text-[10px] font-bold">
                  SSL/TLS
                </span>
                <span className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1 text-[10px] font-bold">
                  WAF
                </span>
                <span className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1 text-[10px] font-bold">
                  DDoS
                </span>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h3 className="font-black text-slate-800 text-sm mb-4">
              Server Info
            </h3>
            <div className="space-y-3">
              {[
                { label: "Hostname", value: instance?.hostname },
                {
                  label: "IP Address",
                  value: instance?.publicIp || instance?.ip,
                },
                { label: "Plan", value: instance?.planId?.name },
                {
                  label: "Expires",
                  value: instance?.expiresAt
                    ? new Date(instance.expiresAt).toLocaleDateString()
                    : "N/A",
                },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0"
                >
                  <span className="text-xs text-slate-400 font-medium">
                    {label}
                  </span>
                  <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <OSSelectionModal
        isOpen={modalState.type === "change"}
        onClose={closeModal}
        onConfirm={handleOSChange}
        currentOSId={currentOS.id}
        loading={loading}
        osTemplates={osTemplates}
      />
      <ReinstallModal
        isOpen={modalState.type === "reinstall"}
        onClose={closeModal}
        onConfirm={handleReinstall}
        currentOSLabel={currentOS.label}
        loading={loading}
      />
      <SimpleConfirmModal
        isOpen={modalState.type === "shutdown"}
        onClose={closeModal}
        onConfirm={() => handlePowerAction("shutdown")}
        title="Shutdown Server"
        message="This will power off your VPS. All running services will be terminated. You can start it again from the dashboard."
        loading={isActionLoading}
        variant="danger"
      />
      <SimpleConfirmModal
        isOpen={modalState.type === "restart"}
        onClose={closeModal}
        onConfirm={() => handlePowerAction("restart")}
        title="Restart Server"
        message="This will reboot your VPS. Services will be temporarily unavailable during the restart process."
        loading={isActionLoading}
        variant="primary"
      />
      <RebuildVpsModal
        isOpen={showRebuildModal}
        onClose={() => setShowRebuildModal(false)}
        instance={instance}
        onRebuildComplete={() => {
          refetchStatus();
        }}
      />
    </div>
  );
}
