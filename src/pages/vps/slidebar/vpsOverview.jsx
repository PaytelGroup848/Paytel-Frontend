import { useState, useEffect, useRef, memo } from "react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import SnapShot from "./SnapShot";
import OSPanel from "./Os_panel";
import DocumentationPage from "./docs";
import VpsSettings from "./setting";
import firewall from "./security/firewall";
import {
  useVpsInstance,
  useVpsStats,
  useStartVps,
  useStopVps,
  useRebootVps,
  useVpsStatus,
  usePoweroffVps,
  useVpsMetrics,
  useVpsInstances,
} from "../../../hooks/useVps";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import Docker from "../Docker";
import { api } from "../../../services/api";
import { useQuery, useQueryClient } from "@tanstack/react-query";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    layoutDashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </>
    ),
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
    hardDrive: (
      <>
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        <line x1="6" y1="16" x2="6.01" y2="16" />
        <line x1="10" y1="16" x2="10.01" y2="16" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    bell: (
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
    ),
    chevronDown: <polyline points="6 9 12 15 18 9" />,
    chevronRight: <polyline points="9 18 15 12 9 6" />,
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
    key: (
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    container: (
      <>
        <path d="M22 8H2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8z" />
        <path d="M6 8V4h12v4" />
        <line x1="2" y1="13" x2="22" y2="13" />
      </>
    ),
    bookOpen: (
      <>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </>
    ),
    rss: (
      <>
        <path d="M4 11a9 9 0 0 1 9 9" />
        <path d="M4 4a16 16 0 0 1 16 16" />
        <circle cx="5" cy="19" r="1" />
      </>
    ),
    archive: (
      <>
        <polyline points="21 8 21 21 3 21 3 8" />
        <rect x="1" y="3" width="22" height="5" />
        <line x1="10" y1="12" x2="14" y2="12" />
      </>
    ),
    lifeBuoy: (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
        <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
        <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
        <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
      </>
    ),
    terminalSquare: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="2" ry="2" />
        <polyline points="7 9 10 12 7 15" />
        <line x1="13" y1="15" x2="17" y2="15" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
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
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    refreshCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </>
    ),
    power: (
      <>
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
        <line x1="12" y1="2" x2="12" y2="12" />
      </>
    ),
    trendingUp: (
      <>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </>
    ),
    barChart3: (
      <>
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </>
    ),
    rocket: (
      <>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </>
    ),
    construction: (
      <>
        <rect x="2" y="6" width="20" height="8" rx="1" />
        <path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14v-4M14 14v-4M10 3v3M14 3v3" />
      </>
    ),
    upload: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </>
    ),
    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </>
    ),
    externalLink: (
      <>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </>
    ),
    rotateCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </>
    ),
    folderArchive: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 10h20" />
        <path d="M8 4v6M16 4v6" />
      </>
    ),
    pause: (
      <>
        <rect x="6" y="4" width="4" height="16" />
        <rect x="14" y="4" width="4" height="16" />
      </>
    ),
    play: <polygon points="5 3 19 12 5 21 5 3" />,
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
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    panelRightClose: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="15" y1="3" x2="15" y2="21" />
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

const fetchBackups = (id) =>
  api
    .get(`/vps/instances/${id}/backups`)
    .then((r) => r.data?.data?.backups || []);

function useBreakpoint() {
  const [w, setW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return {
    isMobile: w < 768,
    isTablet: w >= 768 && w < 1024,
    isDesktop: w >= 1024,
  };
}

/* ─── MetricGraph ─────────────────────────────────────────────────────── */
const MetricGraph = ({ title, icon, unit, currentValue, data }) => (
  <div className="bg-white rounded-xl border border-black/20 shadow-sm p-4 transition-all hover:shadow-md">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-blue-50">
          <Icon name={icon} size={14} className="text-blue-600" />
        </div>
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
      </div>
      <span className="text-xl font-black text-slate-800">
        {currentValue}
        {unit}
      </span>
    </div>
    <div className="h-12 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Area
            type="monotone"
            dataKey="value"
            stroke="#3B82F6"
            strokeWidth={2}
            fill="transparent"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

/* ─── DetailItem ─────────────────────────────────────────────────────────── */
const DetailItem = ({ label, value, icon, action, valueClassName = "" }) => (
  <div className="flex flex-wrap justify-between items-center py-3 border-b border-gray-100 last:border-0 gap-2">
    <span className="text-slate-500 text-[13px] font-medium">{label}:</span>
    <div className="flex items-center gap-2 flex-wrap">
      <span
        className={`text-slate-800 text-sm font-semibold flex items-center gap-1 ${valueClassName}`}
      >
        {icon} {value}
      </span>
      {action && action}
    </div>
  </div>
);

/* ─── SecurityCard ───────────────────────────────────────────────────────── */
const SecurityCard = ({ title, value, icon, status, bgColor }) => (
  <div className="bg-white rounded-xl border border-black/10 shadow-sm p-4 flex items-center justify-between w-full">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${bgColor}`}>
        <Icon name={icon} size={18} className="text-indigo-600" />
      </div>
      <div>
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </p>
        <p className="text-lg font-black text-slate-800">{value}</p>
      </div>
    </div>
    <div
      className={`text-xs font-semibold px-2 py-1 rounded-full ${
        status === "Active"
          ? "bg-emerald-100 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </div>
  </div>
);

/* ─── Dashboard ───────────────────────────────────────────────────────── */
function Dashboard({ setActive }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: instance, isLoading: isInstanceLoading } = useVpsInstance(id);
  const { data: statsData } = useVpsStats(id);
  const { data: metricsData } = useVpsMetrics(id, 5000);
  const {
    data: statusData,
    isLoading: isStatusLoading,
    refetch: refetchStatus,
  } = useVpsStatus(id);
  const queryClient = useQueryClient();

  const {
    data: backups = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["vps", "backups", id],
    queryFn: () => fetchBackups(id),
    enabled: !!id,
  });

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

  const [cpuHistory, setCpuHistory] = useState([]);
  const [ramHistory, setRamHistory] = useState([]);
  const [diskHistory, setDiskHistory] = useState([]);
  const [incomingHistory, setIncomingHistory] = useState([]);
  const [outgoingHistory, setOutgoingHistory] = useState([]);
  const [bandwidthHistory, setBandwidthHistory] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [currentMetrics, setCurrentMetrics] = useState({
    cpu: 0,
    ram: 0,
    disk: 0,
    incoming: 0,
    outgoing: 0,
    bandwidth: 0,
  });

  const timeCounter = useRef(0);

  useEffect(() => {
    const init = Array.from({ length: 12 }, (_, i) => ({ time: i, value: 0 }));
    setCpuHistory(init);
    setRamHistory(init);
    setDiskHistory(init);
    setIncomingHistory(init);
    setOutgoingHistory(init);
    setBandwidthHistory(init);
  }, []);

  useEffect(() => {
    if (!metricsData) return;
    const nm = {
      cpu: metricsData.cpu || 0,
      ram: metricsData.ram || 0,
      disk: metricsData.disk || 0,
      incoming: metricsData.incoming || 0,
      outgoing: metricsData.outgoing || 0,
      bandwidth: metricsData.bandwidth || 0,
    };
    setCurrentMetrics(nm);
    const t = ++timeCounter.current;
    setCpuHistory((p) => [...p.slice(-11), { time: t, value: nm.cpu }]);
    setRamHistory((p) => [...p.slice(-11), { time: t, value: nm.ram }]);
    setDiskHistory((p) => [...p.slice(-11), { time: t, value: nm.disk }]);
    setIncomingHistory((p) => [
      ...p.slice(-11),
      { time: t, value: nm.incoming },
    ]);
    setOutgoingHistory((p) => [
      ...p.slice(-11),
      { time: t, value: nm.outgoing },
    ]);
    setBandwidthHistory((p) => [
      ...p.slice(-11),
      { time: t, value: nm.bandwidth },
    ]);
  }, [metricsData]);

  const fm = {
    cpu: currentMetrics.cpu.toFixed(1),
    ram: (currentMetrics.ram / 1024).toFixed(2),
    disk: currentMetrics.disk.toFixed(1),
    incoming: (currentMetrics.incoming / 1024).toFixed(1),
    outgoing: (currentMetrics.outgoing / 1024).toFixed(1),
    bandwidth: (currentMetrics.bandwidth / 1024).toFixed(3),
  };

  const getStatusConfig = () => {
    if (isStatusLoading)
      return { color: "bg-yellow-500", text: "Checking...", pulse: true };
    return vpsStatus === "running"
      ? { color: "bg-green-500", text: "Running", pulse: true }
      : { color: "bg-red-500", text: "Stopped", pulse: false };
  };
  const statusConfig = getStatusConfig();

  const handleToggleVPS = async () => {
    vpsStatus === "running"
      ? await stopVps.mutateAsync(id)
      : await startVps.mutateAsync(id);
    setTimeout(() => refetchStatus(), 3000);
  };
  const handleReboot = async () => {
    await rebootVps.mutateAsync(id);
    setTimeout(() => refetchStatus(), 5000);
  };
  const handlePowerOff = () => {
    if (
      window.confirm(
        "Are you sure you want to power off the VPS? This may cause data loss.",
      )
    ) {
      poweroffVps.mutate(id, {
        onSuccess: () => setTimeout(() => refetchStatus(), 3000),
      });
    }
  };

  if (isInstanceLoading)
    return <div className="p-8 text-center">Loading instance details...</div>;
  if (!instance)
    return (
      <div className="p-8 text-center text-red-500">Instance not found.</div>
    );

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto w-full space-y-5 bg-gradient-to-br from-slate-50 to-white">
      {/* Page header */}
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-800">
            VPS
          </span>
          <span className="text-slate-300 text-xl font-light">/</span>
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            Overview
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">VPS management</p>
      </div>

      {/* Status card */}
      <div className="bg-white rounded-2xl border border-black/10 shadow-lg overflow-hidden">
        <div className="p-4 sm:p-5 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-3 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <Icon
                    name="globe"
                    size={18}
                    className="text-indigo-500 shrink-0"
                  />
                  <span className="font-bold text-slate-800 text-base sm:text-lg truncate">
                    {instance?.os}
                  </span>
                </div>
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                    vpsStatus === "running"
                      ? "bg-green-50 text-green-700 border-green-200"
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${statusConfig.color} ${
                      statusConfig.pulse ? "animate-pulse" : ""
                    }`}
                  />
                  {statusConfig.text}
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Icon
                  name="key"
                  size={14}
                  className="text-indigo-500 shrink-0"
                />
                <span className="text-xs font-medium text-slate-500">
                  SSH Access:
                </span>
                <code className="text-xs bg-slate-100 px-2 py-1 rounded font-mono break-all">
                  ssh root@{instance?.publicIp}
                </code>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Icon
                  name="lock"
                  size={14}
                  className="text-amber-500 shrink-0"
                />
                <span className="text-xs font-medium text-slate-500">
                  Root password:
                </span>
                <div className="flex items-center gap-2 bg-slate-100 px-2 py-1 rounded-lg">
                  <code className="text-xs font-mono">
                    {showPassword
                      ? instance.rootPassword
                      : "•".repeat(instance?.rootPassword?.length || 8)}
                  </code>
                  <button
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-slate-500 hover:text-indigo-600 transition-colors"
                  >
                    <Icon name={showPassword ? "eyeOff" : "eye"} size={14} />
                  </button>
                </div>
                <button
                  onClick={() => setActive("setting")}
                  className="text-sm font-semibold cursor-pointer text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  Change <Icon name="externalLink" size={12} />
                </button>
              </div>
            </div>

            <div className="flex flex-row sm:flex-col gap-2 flex-wrap sm:flex-nowrap shrink-0">
              <button
                onClick={handleToggleVPS}
                disabled={isActionLoading || isStatusLoading}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  vpsStatus === "running"
                    ? "bg-red-50 border border-red-200 hover:bg-red-100 text-red-700"
                    : "bg-green-50 border border-green-200 hover:bg-green-100 text-green-700"
                } ${
                  isActionLoading || isStatusLoading
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {startVps.isPending || stopVps.isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    {vpsStatus === "running" ? "Stopping..." : "Starting..."}
                  </>
                ) : (
                  <>
                    <Icon
                      name={vpsStatus === "running" ? "pause" : "play"}
                      size={14}
                    />
                    {vpsStatus === "running" ? "Stop VPS" : "Start VPS"}
                  </>
                )}
              </button>

              {vpsStatus === "running" && (
                <button
                  onClick={handleReboot}
                  disabled={isActionLoading}
                  className={`flex items-center gap-1.5 px-4 py-2 bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-700 text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    isActionLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {rebootVps.isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Rebooting...
                    </>
                  ) : (
                    <>
                      <Icon name="rotateCw" size={14} />
                      Restart VPS
                    </>
                  )}
                </button>
              )}

              <button
                onClick={handlePowerOff}
                disabled={
                  isActionLoading || isStatusLoading || vpsStatus !== "running"
                }
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  poweroffVps.isPending
                    ? "bg-gray-100 text-gray-500 border border-gray-200"
                    : "bg-emerald-100 border border-emerald-300 hover:bg-emerald-200 text-black"
                } ${
                  isActionLoading || isStatusLoading || vpsStatus !== "running"
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {poweroffVps.isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                    Powering Off...
                  </>
                ) : (
                  <>
                    <Icon name="power" size={14} />
                    Power Off
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metric graphs */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricGraph
          title="CPU Usage"
          icon="cpu"
          unit="%"
          currentValue={fm.cpu}
          data={cpuHistory}
        />
        <MetricGraph
          title="RAM Used"
          icon="database"
          unit=" GB"
          currentValue={fm.ram}
          data={ramHistory}
        />
        <MetricGraph
          title="Disk Used"
          icon="hardDrive"
          unit=" GB"
          currentValue={fm.disk}
          data={diskHistory}
        />
        <MetricGraph
          title="Incoming Traffic"
          icon="download"
          unit=" MB"
          currentValue={fm.incoming}
          data={incomingHistory}
        />
        <MetricGraph
          title="Outgoing Traffic"
          icon="upload"
          unit=" MB"
          currentValue={fm.outgoing}
          data={outgoingHistory}
        />
        <MetricGraph
          title="Bandwidth"
          icon="wifi"
          unit=" GB"
          currentValue={fm.bandwidth}
          data={bandwidthHistory}
        />
      </div>

      {/* Expiry + Snapshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-wrap gap-3 justify-between items-center bg-white/80 rounded-xl p-4 border border-black/10 shadow-sm">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-500 text-sm font-medium">
              Expiration date:
            </span>
            <span className="text-sm font-semibold text-red-500/90">
              {instance?.expiresAt
                ? new Date(instance.expiresAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "N/A"}
            </span>
          </div>
          <button
            onClick={() => navigate("/vps")}
            className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold rounded-lg border border-blue-200 transition-all"
          >
            <Icon name="trendingUp" size={14} /> Upgrade
          </button>
        </div>

        <button
          onClick={() => setActive("SnapShot")}
          className="text-left w-full"
        >
          <SecurityCard
            title="Snapshot & backups"
            value={backups?.length}
            icon="folderArchive"
            status="Active"
            bgColor="bg-purple-50"
          />
        </button>
      </div>

      {/* VPS details + Plan details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-black/10 shadow-lg overflow-hidden">
          <div className="border-b border-gray-200 px-5 py-4 bg-gray-50/50">
            <div className="flex items-center gap-2">
              <Icon name="server" size={18} className="text-indigo-500" />
              <h3 className="font-extrabold text-slate-800">VPS details</h3>
            </div>
          </div>
          <div className="p-5">
            <DetailItem
              label="Server location"
              value={instance?.location}
              icon={<Icon name="globe" size={12} />}
            />
            <DetailItem label="OS" value={instance?.os} />
            <DetailItem label="Hostname" value={instance?.hostname} />
            <DetailItem
              label="SSH username"
              value={instance?.sshUsername || "root"}
            />
            <DetailItem label="IPv4" value={instance?.ip} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-black/10 shadow-lg overflow-hidden">
          <div className="border-b border-gray-200 px-5 py-4 bg-gray-50/50 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Icon name="database" size={18} className="text-indigo-500" />
              <h3 className="font-extrabold text-slate-800">Plan details</h3>
            </div>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">
              {instance?.planId?.name}
            </span>
          </div>
          <div className="p-5 space-y-1">
            <DetailItem
              label="Current plan"
              value={instance?.planId?.name}
              action={
                <button
                  onClick={() => navigate("/vps")}
                  className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md hover:bg-indigo-100"
                >
                  Upgrade
                </button>
              }
            />
            <DetailItem
              label="Expiration date"
              value={
                instance?.expiresAt
                  ? new Date(instance.expiresAt).toLocaleDateString()
                  : "N/A"
              }
            />
            <DetailItem
              label="CPU core"
              value={`${instance?.planId?.vcpu || 1} vCPU`}
              icon={<Icon name="cpu" size={12} />}
            />
            <DetailItem
              label="Memory"
              value={instance?.planId?.ram}
              icon={<Icon name="database" size={12} />}
            />
            <DetailItem
              label="Disk space"
              value={instance?.planId?.storage}
              icon={<Icon name="hardDrive" size={12} />}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Menu config ──────────────────────────────────────────────────── */
const MENU_ITEMS = [
  { id: "overview", label: "Overview", icon: "layoutDashboard" },
  { id: "docker", label: "Docker", icon: "container" },
  { id: "backupmgr", label: "Backup Manager", icon: "archive" },
  { id: "ospanel", label: "OS & Control Panels", icon: "barChart3" },
  { id: "firewall", label: "Firewall", icon: "shield" },
  { id: "tutorials", label: "Tutorials", icon: "bookOpen" },
  { id: "blog", label: "Blog", icon: "rss" },
  { id: "setting", label: "Setting", icon: "key" },
];

const SUB_ITEMS = {
  backupmgr: [
    { id: "SnapShot", label: "Backup", icon: "folderArchive" },
    { id: "latestaction", label: "Latest Action", icon: "clock" },
  ],
};

/* ─── Sidebar ─────────────────────────────────────────────────────── */
function Sidebar({ active, setActive, onClose }) {
  const [openGroups, setOpenGroups] = useState({
    infrastructure: true,
    apps: true,
  });
  const [openSubMenus, setOpenSubMenus] = useState({});

  const toggleGroup = (g) => setOpenGroups((p) => ({ ...p, [g]: !p[g] }));
  const toggleSubMenu = (id) =>
    setOpenSubMenus((p) => ({ ...p, [id]: !p[id] }));

  const grouped = {
    infrastructure: ["docker", "backupmgr", "ospanel", "setting"],
    apps: ["tutorials", "blog"],
  };

  const handleNav = (id, hasSub) => {
    if (hasSub) toggleSubMenu(id);
    setActive(id);
    if (!hasSub && onClose) onClose();
  };

  const renderMenuItem = (item) => {
    const hasSub = !!SUB_ITEMS[item.id];
    const isOpen = openSubMenus[item.id];
    const isActive = active === item.id;

    return (
      <div key={item.id} className="mb-0.5">
        <button
          onClick={() => handleNav(item.id, hasSub)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-150 text-left ${
            isActive
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-300/40"
              : "text-slate-500 hover:bg-white/70 hover:text-indigo-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Icon
              name={item.icon}
              size={16}
              className={isActive ? "text-white/90" : "text-slate-400"}
            />
            <span
              className={`text-[13px] ${isActive ? "font-bold" : "font-medium"}`}
            >
              {item.label}
            </span>
          </div>
          {hasSub && (
            <Icon
              name="chevronDown"
              size={12}
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          )}
        </button>

        {hasSub && isOpen && (
          <div className="overflow-hidden ml-2 animate-subMenuIn">
            {SUB_ITEMS[item.id].map((sub) => (
              <button
                key={sub.id}
                onClick={() => {
                  setActive(sub.id);
                  if (onClose) onClose();
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl mb-0.5 transition-all duration-150 text-left pl-8 ${
                  active === sub.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-300/40"
                    : "text-slate-500 hover:bg-white/70 hover:text-indigo-700"
                }`}
              >
                <Icon
                  name={sub.icon}
                  size={14}
                  className={
                    active === sub.id ? "text-white/90" : "text-slate-400"
                  }
                />
                <span className="text-[12px] font-medium">{sub.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="glass w-60 h-full flex flex-col flex-shrink-0 border-r border-white/50">
      {onClose && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100/60 lg:hidden">
          <span className="text-sm font-bold text-slate-700">
            Cloude Data VPS
          </span>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Icon name="x" size={18} />
          </button>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto no-sb py-3 px-2.5">
        {MENU_ITEMS.filter((i) => i.id === "overview").map(renderMenuItem)}

        {Object.entries(grouped).map(([group, ids]) => (
          <div key={group} className="mb-1">
            <button
              onClick={() => toggleGroup(group)}
              className="w-full flex items-center justify-between px-3 py-2 text-slate-400 hover:text-slate-600"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.14em]">
                {group}
              </span>
              <Icon
                name="chevronDown"
                size={12}
                className={`transition-transform duration-200 ${
                  openGroups[group] ? "rotate-180" : ""
                }`}
              />
            </button>
            {openGroups[group] && (
              <div className="animate-groupIn">
                {ids.map((id) => {
                  const item = MENU_ITEMS.find((i) => i.id === id);
                  return item && renderMenuItem(item);
                })}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

/* ─── Placeholder pages ──────────────────────────────────────────── */
const LatestActionPlaceholder = () => (
  <div className="flex flex-col items-center justify-center min-h-[72vh] text-center p-6">
    <div className="w-20 h-20 rounded-3xl bg-indigo-50 flex items-center justify-center mb-6">
      <Icon name="clock" size={34} className="text-indigo-400" />
    </div>
    <h2 className="text-2xl font-extrabold text-slate-800 mb-2">
      Latest Actions
    </h2>
    <p className="text-slate-400 max-w-sm">
      Recent activities and task history.
    </p>
  </div>
);

/* ══════════════════════════════════════════════════════════════════
   App
════════════════════════════════════════════════════════════════ */
export default function App() {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  const { data: instances } = useVpsInstances();

  let MainComponent;
  switch (active) {
    case "overview":
      MainComponent = () => <Dashboard setActive={setActive} />;
      break;
    case "docker":
      MainComponent = () => <Docker setActive={setActive} />;
      break;
    case "backupmgr":
      MainComponent = SnapShot;
      break;
    case "ospanel":
      MainComponent = OSPanel;
      break;
    case "blog":
      MainComponent = DocumentationPage;
      break;
    case "setting":
      MainComponent = VpsSettings;
      break;
    case "firewall":
      MainComponent = firewall;
      break;
    case "SnapShot":
      MainComponent = SnapShot;
      break;
    case "latestaction":
      MainComponent = LatestActionPlaceholder;
      break;
    default:
      MainComponent = () => (
        <div className="flex flex-col items-center justify-center min-h-[72vh] text-center">
          <div className="w-20 h-20 rounded-3xl bg-indigo-50 flex items-center justify-center mb-6">
            <Icon name="construction" size={34} className="text-indigo-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">
            Coming Soon
          </h2>
          <p className="text-slate-400 max-w-sm">
            This feature is under development.
          </p>
        </div>
      );
  }

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#EEF2FF 0%,#F8FAFF 60%,#F5F0FF 100%)",
      }}
    >
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes sidebarDrawerIn {
          from { transform: translateX(-256px); }
          to   { transform: translateX(0); }
        }
        @keyframes sidebarBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes mainContentIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes subMenuIn {
          from { opacity: 0; transform: translateY(-4px); max-height: 0; }
          to   { opacity: 1; transform: translateY(0); max-height: 200px; }
        }
        @keyframes groupIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-sidebarDrawer { animation: sidebarDrawerIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .animate-sidebarBackdrop { animation: sidebarBackdropIn 0.2s ease-out both; }
        .animate-mainContent { animation: mainContentIn 0.22s ease-out both; }
        .animate-subMenuIn { animation: subMenuIn 0.2s ease-out both; }
        .animate-groupIn { animation: groupIn 0.2s ease-out both; }
      `}</style>

      {!isSmall && <Sidebar active={active} setActive={setActive} />}

      {isSmall && sidebarOpen && (
        <>
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm animate-sidebarBackdrop"
          />
          <div
            className="fixed inset-y-0 left-0 z-50 w-60 animate-sidebarDrawer"
            style={{
              background:
                "linear-gradient(135deg,#EEF2FF 0%,#F8FAFF 60%,#F5F0FF 100%)",
            }}
          >
            <Sidebar
              active={active}
              setActive={setActive}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {isSmall && (
          <header className="flex items-center gap-3 px-4 py-3 border-b border-white/50 bg-white/60 backdrop-blur-sm shrink-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-colors"
            >
              <Icon name="panelRightClose" size={16} />
            </button>
            <span className="font-bold text-slate-800 text-sm">
              VPS Dashboard
            </span>
          </header>
        )}

        <main className="flex-1 overflow-y-auto no-sb">
          <div key={active} className="animate-mainContent">
            <MainComponent />
          </div>
        </main>
      </div>
    </div>
  );
}
