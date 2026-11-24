import { useState, memo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDbTables, useDbCredentials } from "../../../hooks/useWordPress";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    database: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </>
    ),
    externalLink: (
      <>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </>
    ),
    arrowLeft: (
      <>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    ),
    eye: (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ),
    table: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
      </>
    ),
    refreshCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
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
   phpMyAdmin Modal
   ───────────────────────────────────────────── */
function PmaModal({ instanceId, isOpen, onClose, userData }) {
  const [showPass, setShowPass] = useState(false);
  const { data: creds, isLoading } = useDbCredentials(instanceId, isOpen);

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes pmaModalIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-pmaModalIn { animation: pmaModalIn 0.2s ease-out both; }
      `}</style>

      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-pmaModalIn"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Database Access
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                MySQL Panel for {creds?.domain}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="p-6">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-12 bg-slate-100 rounded-xl animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="bg-slate-900 rounded-xl p-4 space-y-3">
                {/* URL */}
                <div>
                  <label className="text-slate-400 text-xs mb-1 block">
                    phpMyAdmin URL
                  </label>
                  <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2">
                    <a
                      href={creds?.pmaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 text-sm flex-1 truncate hover:underline"
                    >
                      {creds?.pmaUrl}
                    </a>
                    <button
                      onClick={() => copy(creds?.pmaUrl, "URL")}
                      className="text-slate-400 hover:text-white shrink-0"
                    >
                      <Icon name="copy" size={14} />
                    </button>
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className="text-slate-400 text-xs mb-1 block">
                    Username
                  </label>
                  <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2">
                    <span className="text-slate-200 text-sm flex-1">
                      {userData?.dbUser}
                    </span>
                    <button
                      onClick={() => copy(userData?.dbUser, "Username")}
                      className="text-slate-400 hover:text-white shrink-0"
                    >
                      <Icon name="copy" size={14} />
                    </button>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="text-slate-400 text-xs mb-1 block">
                    Password
                  </label>
                  <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2">
                    <span className="text-slate-200 text-sm flex-1 font-mono">
                      {showPass ? userData?.dbPassword : "••••••••••••"}
                    </span>
                    <button
                      onClick={() => setShowPass((v) => !v)}
                      className="text-slate-400 hover:text-white shrink-0"
                    >
                      <Icon name={showPass ? "eyeOff" : "eye"} size={14} />
                    </button>
                    <button
                      onClick={() => copy(userData?.dbPassword, "Password")}
                      className="text-slate-400 hover:text-white shrink-0"
                    >
                      <Icon name="copy" size={14} />
                    </button>
                  </div>
                </div>

                {/* Open Button */}
                <a
                  href={creds?.pmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2"
                >
                  Open phpMyAdmin
                  <Icon name="externalLink" size={14} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   Main Database Page
   ───────────────────────────────────────────── */
export default function DatabasePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pmaOpen, setPmaOpen] = useState(false);

  const { data, isLoading, isError, refetch, isFetching } = useDbTables(id);

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/wordpress/websitedashboard/${id}`)}
            className="w-8 h-8 cursor-pointer flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
          >
            <Icon name="arrowLeft" size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
              <span
                className="cursor-pointer hover:text-indigo-600"
                onClick={() => navigate(`/wordpress/websitedashboard/${id}`)}
              >
                {data?.domain || "Website"}
              </span>
              <span>›</span>
              <span className="text-slate-800 font-medium">Database</span>
            </div>
            <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
              <Icon name="database" size={18} className="text-indigo-600" />
              MySQL Database
            </h1>
          </div>
        </div>

        <button
          onClick={() => setPmaOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all"
        >
          <Icon name="database" size={15} />
          Go to phpMyAdmin
          <Icon name="externalLink" size={13} />
        </button>
      </div>

      <div className="px-6 py-6 max-w-6xl mx-auto">
        {/* DB Info Cards */}
        {!isLoading && data && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
              <p className="text-xs text-slate-500 mb-1">Database Name</p>
              <div className="flex items-center gap-1">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {data.dbName}
                </p>
                <button
                  onClick={() => copy(data.dbName, "DB Name")}
                  className="text-slate-400 hover:text-indigo-600 shrink-0"
                >
                  <Icon name="copy" size={12} />
                </button>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
              <p className="text-xs text-slate-500 mb-1">DB User</p>
              <div className="flex items-center gap-1">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {data.dbUser}
                </p>
                <button
                  onClick={() => copy(data.dbUser, "DB User")}
                  className="text-slate-400 hover:text-indigo-600 shrink-0"
                >
                  <Icon name="copy" size={12} />
                </button>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
              <p className="text-xs text-slate-500 mb-1">Total Tables</p>
              <p className="text-sm font-medium text-slate-800">
                {data.tables?.length || 0}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
              <p className="text-xs text-slate-500 mb-1">Database Size</p>
              <p className="text-sm font-medium text-slate-800">
                {data.dbSize}
              </p>
            </div>
          </div>
        )}

        {/* Tables list */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {/* Table header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Icon name="table" size={16} className="text-indigo-600" />
              Database Tables
            </h2>
            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 transition-colors disabled:opacity-50"
            >
              <Icon
                name="refreshCw"
                size={13}
                className={isFetching ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* Loading skeleton */}
          {isLoading && (
            <div className="divide-y divide-slate-100">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="px-6 py-3 flex items-center gap-4">
                  <div className="h-4 bg-slate-100 rounded animate-pulse w-48" />
                  <div className="h-4 bg-slate-100 rounded animate-pulse w-16 ml-auto" />
                  <div className="h-4 bg-slate-100 rounded animate-pulse w-16" />
                  <div className="h-4 bg-slate-100 rounded animate-pulse w-16" />
                </div>
              ))}
            </div>
          )}

          {/* Error state */}
          {isError && (
            <div className="px-6 py-12 text-center">
              <Icon
                name="database"
                size={32}
                className="text-slate-300 mx-auto mb-3"
              />
              <p className="text-slate-500 text-sm">
                Failed to load database tables.
              </p>
              <button
                onClick={() => refetch()}
                className="mt-3 text-indigo-600 text-sm hover:underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Tables */}
          {!isLoading && !isError && data?.tables && (
            <>
              {/* Column headers */}
              <div className="px-6 py-2 bg-slate-50 border-b border-slate-100 grid grid-cols-4 gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Table Name
                </span>
                <span className="text-xs font-medium text-slate-500 text-right">
                  Rows
                </span>
                <span className="text-xs font-medium text-slate-500 text-right">
                  Size (KB)
                </span>
                <span className="text-xs font-medium text-slate-500 text-right">
                  Engine
                </span>
              </div>

              {/* Rows */}
              <div className="divide-y divide-slate-100">
                {data.tables.map((table, i) => (
                  <div
                    key={table.name}
                    className="px-6 py-3 grid grid-cols-4 gap-4 hover:bg-slate-50 transition-colors animate-dbRowIn"
                    style={{ animationDelay: `${i * 0.03}s` }}
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        name="table"
                        size={14}
                        className="text-indigo-400 shrink-0"
                      />
                      <span className="text-sm text-slate-800 font-mono truncate">
                        {table.name}
                      </span>
                    </div>
                    <span className="text-sm text-slate-600 text-right">
                      {table.rows.toLocaleString()}
                    </span>
                    <span className="text-sm text-slate-600 text-right">
                      {table.sizeKb}
                    </span>
                    <span className="text-xs text-slate-500 text-right">
                      {table.engine}
                    </span>
                  </div>
                ))}
              </div>

              {data.tables.length === 0 && (
                <div className="px-6 py-12 text-center">
                  <p className="text-slate-500 text-sm">No tables found.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* phpMyAdmin Modal */}
      {pmaOpen && (
        <PmaModal
          instanceId={id}
          userData={data}
          isOpen={pmaOpen}
          onClose={() => setPmaOpen(false)}
        />
      )}

      {/* Scoped keyframes for row stagger — no global CSS changes */}
      <style>{`
        @keyframes dbRowIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-dbRowIn { animation: dbRowIn 0.3s ease-out both; }
      `}</style>
    </div>
  );
}
