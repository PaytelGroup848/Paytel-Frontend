import { useCallback, useEffect, useMemo, useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  useCreateInstance,
  useInstance,
  useVerifyDNS,
} from "../../../hooks/useWordPress";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    shieldCheck: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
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
    loader2: <path d="M21 12a9 9 0 1 1-6.219-8.56" />,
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

export default function DomainEnter() {
  const navigate = useNavigate();
  const createInstance = useCreateInstance();
  const verifyDns = useVerifyDNS();

  const dnsData = verifyDns?.data;

  const [domain, setDomain] = useState("");
  const [createdInstanceId, setCreatedInstanceId] = useState("");
  const [serverIp, setServerIp] = useState("");
  const [showDnsCard, setShowDnsCard] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const lastThree = serverIp ? serverIp?.split(".").pop() : "";

  const { data: instanceStatus } = useInstance(createdInstanceId, {
    enabled: Boolean(createdInstanceId) && isInstalling,
    refetchInterval: isInstalling ? 5000 : false,
  });

  const isValid = useMemo(
    () =>
      /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+$/.test(
        domain,
      ),
    [domain],
  );

  const handleDomainSubmit = async () => {
    if (!isValid) return;
    const data = await createInstance.mutateAsync({ domain });
    const instanceId = data?.instanceId || data?.id || data?._id;
    if (!instanceId) return;
    setCreatedInstanceId(instanceId);
    setServerIp(data?.serverIp || "");
    setShowDnsCard(true);
    setIsInstalling(false);
  };

  const runVerify = useCallback(async () => {
    if (!createdInstanceId) return;
    const data = await verifyDns.mutateAsync({
      instanceId: createdInstanceId,
    });
    if (!data?.verified) {
      toast.error("DNS not propagated yet, try again");
      return;
    }
    setIsInstalling(true);
    toast.success("Installing WordPress...");
  }, [createdInstanceId, verifyDns]);

  useEffect(() => {
    if (!isInstalling || !instanceStatus) return;
    if (instanceStatus.status === "active") {
      navigate(`/wordpress/websitedashboard/${createdInstanceId}`);
    }
  }, [createdInstanceId, instanceStatus, isInstalling, navigate]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes domainEnterIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes domainEnterPulse {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.7; }
        }
        .animate-domainEnterIn { animation: domainEnterIn 0.4s ease-out both; }
        .animate-domainEnterPulse { animation: domainEnterPulse 4s ease-in-out infinite; }
      `}</style>

      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-[120px] -z-10 animate-domainEnterPulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-50/60 rounded-full blur-[100px] -z-10" />

      <div className="w-full max-w-2xl relative z-10 animate-domainEnterIn">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-xl shadow-indigo-100/50 flex items-center justify-center mx-auto mb-6 border border-slate-50">
            <Icon name="globe" size={32} className="text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Custom <span className="text-indigo-600">Domain</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Connect your brand to{" "}
            <span className="text-slate-900 font-bold">CloudeData</span>{" "}
            infrastructure.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(79,70,229,0.05)] relative overflow-hidden">
          <div className="space-y-6">
            <div className="relative group">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                <span className="text-slate-400 font-bold text-sm uppercase tracking-widest">
                  https://
                </span>
              </div>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value.toLowerCase().trim())}
                placeholder="yourdomain.com"
                className="w-full bg-slate-50/50 border-2 border-slate-100 rounded-2xl py-5 pl-24 pr-6 text-lg font-bold outline-none transition-all focus:border-indigo-400 focus:bg-white"
              />
              <div className="absolute inset-y-0 right-6 flex items-center">
                {(createInstance.isPending ||
                  verifyDns.isPending ||
                  isInstalling) && (
                  <Icon
                    name="loader2"
                    size={20}
                    className="text-indigo-500 animate-spin"
                  />
                )}
              </div>
            </div>

            <button
              disabled={!isValid || createInstance.isPending}
              onClick={handleDomainSubmit}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] shadow-lg ${
                !isValid || createInstance.isPending
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : "bg-slate-900 text-white hover:bg-indigo-600 shadow-indigo-100"
              }`}
            >
              {createInstance.isPending
                ? "Submitting..."
                : "Launch with this Domain"}
              <Icon name="arrowRight" size={16} />
            </button>

            {showDnsCard ? (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-4 text-xs text-indigo-900">
                <p className="font-semibold">
                  Add the following A Record in your DNS provider:
                </p>
                <div className="mt-3 overflow-hidden rounded-lg border border-indigo-200 bg-white">
                  <div className="grid grid-cols-3 text-[11px] font-bold uppercase tracking-wide text-indigo-700 bg-indigo-100/60">
                    <div className="px-3 py-2">Type</div>
                    <div className="px-3 py-2">Host/Name</div>
                    <div className="px-3 py-2">Value/Points To</div>
                  </div>
                  <div className="grid grid-cols-3 text-[12px] font-semibold">
                    <div className="px-3 py-2 border-t border-indigo-100">
                      A
                    </div>
                    <div className="px-3 py-2 border-t border-indigo-100">
                      @
                    </div>
                    <div className="px-3 py-2 border-t border-indigo-100 break-all">
                      210.56.147.{lastThree}
                    </div>
                  </div>
                </div>

                {dnsData?.verified === false && (
                  <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-red-500 text-sm font-bold">
                          ✕
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-red-700 font-bold text-xs uppercase tracking-wide mb-1">
                          DNS Mismatch Detected
                        </p>
                        <p className="text-red-600 text-xs leading-relaxed mb-2">
                          Your domain is currently pointing to a different
                          server. Please update your DNS A record.
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-red-100 rounded-lg px-3 py-2">
                            <p className="text-[10px] font-bold uppercase tracking-wide text-red-400 mb-0.5">
                              Current IP
                            </p>
                            <p className="text-red-700 font-mono font-bold text-xs">
                              {dnsData?.currentIp || "N/A"}
                            </p>
                          </div>
                          <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                            <p className="text-[10px] font-bold uppercase tracking-wide text-emerald-500 mb-0.5">
                              Required IP
                            </p>
                            <p className="text-emerald-700 font-mono font-bold text-xs">
                              {dnsData?.expectedIp || "N/A"}
                            </p>
                          </div>
                        </div>
                        <p className="text-red-400 text-[10px] mt-2 italic">
                          DNS changes can take up to 24 hours to propagate. Try
                          verifying again in a few minutes.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-3">
                  <button
                    onClick={runVerify}
                    disabled={verifyDns.isPending || isInstalling}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold disabled:opacity-60"
                  >
                    Verify DNS Configuration
                  </button>
                </div>
              </div>
            ) : null}

            {isInstalling ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
                <Icon name="loader2" size={16} className="animate-spin" />
                Installing WordPress...
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-10 border-t border-slate-50">
            <Feature
              icon={<Icon name="shieldCheck" size={18} />}
              title="Edge SSL"
            />
            <Feature icon={<Icon name="zap" size={18} />} title="Tier-1 CDN" />
            <Feature
              icon={<Icon name="server" size={18} />}
              title="Global IP"
            />
          </div>
        </div>

        <p className="text-center mt-8 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
          Secured by <span className="text-indigo-500">CloudeData Shield</span>
        </p>
      </div>
    </div>
  );
}

function Feature({ icon, title }) {
  return (
    <div className="flex items-center gap-3 justify-center md:justify-start group">
      <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
        {title}
      </span>
    </div>
  );
}
