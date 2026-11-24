import React, { useState, useEffect, memo } from "react";
import { useNavigate } from "react-router-dom";
import EmailSidebar from "./EmailSidebar";
import { useEmailPlans } from "../../hooks/useEmailHosting";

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
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    arrowLeft: (
      <>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </>
    ),
    externalLink: (
      <>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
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
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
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
   Hook – fetch email server configuration
   ───────────────────────────────────────────── */
const useEmailConfig = (planId, domain) => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch(`/api/email-config?planId=${planId}`);
        const ct = res.headers.get("content-type") || "";
        if (!res.ok || ct.includes("text/html")) throw new Error();
        const json = await res.json();
        setConfig(json);
      } catch {
        const cleanDomain = domain
          ? domain.replace("@", "")
          : "cloudedata.info";
        setConfig({
          domain: cleanDomain,
          protocols: [
            {
              name: "Incoming server (IMAP)",
              hostname: `imap.${cleanDomain}`,
              port: 993,
              ssl: true,
            },
            {
              name: "Outgoing server (SMTP)",
              hostname: `smtp.${cleanDomain}`,
              port: 465,
              ssl: true,
            },
            {
              name: "Incoming server (POP)",
              hostname: `pop.${cleanDomain}`,
              port: 995,
              ssl: true,
            },
          ],
        });
      } finally {
        setLoading(false);
      }
    };
    if (domain) {
      fetchConfig();
    }
  }, [planId, domain]);

  return { config, loading };
};

/* ─────────────────────────────────────────────
   Connect Apps & Devices Page
   ───────────────────────────────────────────── */
export default function ConnectAppsPage() {
  const navigate = useNavigate();
  const { selectedPlanId } = useEmailPlans();
  const [planDomain, setPlanDomain] = useState("");

  useEffect(() => {
    const domains = {
      1: "@cloudedata.info",
      2: "@news.cloudedata.info",
      3: "@enterprise.cloudedata.info",
    };
    setPlanDomain(domains[selectedPlanId] || "");
  }, [selectedPlanId]);

  const { config, loading } = useEmailConfig(selectedPlanId, planDomain);
  const hasPlan = !!selectedPlanId;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin h-8 w-8 border-2 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 p-6 md:p-10">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes connectPageIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-connectPageIn { animation: connectPageIn 0.3s ease-out both; }
      `}</style>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <button
          onClick={() => navigate("/")}
          className="hover:text-indigo-600 transition flex items-center gap-1"
        >
          <Icon name="home" size={16} />
          <span className="font-medium">Dashboard</span>
        </button>
        <Icon name="chevronRight" size={16} />
        <button
          onClick={() => navigate("/emails")}
          className="hover:text-indigo-600 transition"
        >
          {hasPlan ? config?.domain : "Emails"}
        </button>
        <Icon name="chevronRight" size={16} />
        <span className="font-bold text-slate-800">Connect Apps & Devices</span>
      </div>

      <div className="flex gap-6">
        <EmailSidebar />
        <div className="flex-1">
          {!hasPlan ? (
            /* No plan selected */
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-slate-200/80 animate-connectPageIn">
              <Icon
                name="mail"
                size={48}
                className="mx-auto text-slate-300 mb-4"
              />
              <h3 className="text-lg font-bold text-slate-700 mb-2">
                Select a plan
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                Please choose an email plan to view configuration settings.
              </p>
              <button
                onClick={() => navigate("/emails")}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition shadow-md"
              >
                <Icon name="arrowLeft" size={16} /> Go to Emails
              </button>
            </div>
          ) : !config ? (
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-slate-200/80 animate-connectPageIn">
              <Icon
                name="server"
                size={48}
                className="mx-auto text-slate-300 mb-4"
              />
              <h3 className="text-lg font-bold text-slate-700 mb-2">
                Configuration not available
              </h3>
              <p className="text-sm text-slate-500">
                Server details are loading or unavailable for this plan.
              </p>
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-sm border-2 border-slate-200/80 animate-connectPageIn">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">
                  Configuration Settings
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Configure your email client using the server details below.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b-2 border-slate-200">
                    <tr className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      <th className="pb-3 pr-4">Protocol</th>
                      <th className="pb-3 pr-4">Hostname</th>
                      <th className="pb-3 pr-4">Port</th>
                      <th className="pb-3 pr-4">SSL/TLS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-slate-100">
                    {config.protocols.map((proto, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition">
                        <td className="py-4 pr-4 font-medium text-slate-800">
                          {proto.name}
                        </td>
                        <td className="py-4 pr-4 font-mono text-slate-700">
                          {proto.hostname}
                        </td>
                        <td className="py-4 pr-4 text-slate-700">
                          {proto.port}
                        </td>
                        <td className="py-4 pr-4">
                          {proto.ssl ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                              <Icon
                                name="checkCircle"
                                size={14}
                                className="text-emerald-500"
                              />
                              Enabled
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  Learn more
                  <Icon name="externalLink" size={14} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
