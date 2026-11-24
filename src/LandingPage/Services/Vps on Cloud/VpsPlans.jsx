import React, {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
  memo,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SkeletonCard from "../../../components/ui/skeletons/SkeletonCard";
import { useVpsPlans } from "../../../hooks/useVps";
import RebuildVpsModal from "../../../pages/vps/slidebar/RebuildVpsModal";
import { metaPixel } from "../../../utils/metaPixel";
import MobilePlansList from "./VpsPlansMobile";

const formatINR = (paise) => `₹${(Number(paise || 0) / 100).toLocaleString()}`;

/* ─────────────────────────────────────────────
   Tiny media query hook — unchanged
   ───────────────────────────────────────────── */
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return matches;
};

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 14, className = "", fill = "none" }) => {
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
    star: (
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        fill={fill}
      />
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
    rotateCcw: (
      <>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    arrowLeft: (
      <>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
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
   Plan Card — memoized, CSS-only hover
   ───────────────────────────────────────────── */
const PlanCard = memo(({ plan, isPopular, type, onNavigate }) => {
  const planId = plan.id || plan._id;

  return (
    <div
      className={`relative flex flex-col bg-white rounded-2xl overflow-hidden border transition-all duration-300
        hover:shadow-2xl hover:-translate-y-2 group cursor-pointer
        ${
          isPopular
            ? "border-indigo-300 shadow-lg shadow-indigo-100/70 ring-2 ring-indigo-200"
            : "border-slate-100 shadow-md hover:border-indigo-200"
        }`}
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
        className={`flex flex-col flex-1 p-6 ${isPopular ? "pt-7" : "pt-6"}`}
      >
        <div className="mb-3">
          <h3 className="text-lg font-black text-slate-800 tracking-tight truncate">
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
            <span className="text-3xl font-black text-slate-900 tracking-tight">
              {formatINR(plan.priceMonthly)}
            </span>
            <span className="text-slate-400 text-xs font-medium">/mo</span>
          </div>
        </div>
        <div className="flex flex-col gap-3 flex-1 mb-5">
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
                  <Icon name={icon} size={12} />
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
          className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300
            flex items-center justify-center gap-2 group-hover:gap-3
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


const InfinitePlanCarousel = ({ plans, type, popularIdx, onNavigate }) => {
  const CARDS_PER_PAGE = 4;
  const totalPlans = plans?.length ?? 0;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const [animKey, setAnimKey] = useState(0); // bump to re-trigger CSS animation

  const goNext = useCallback(() => {
    if (totalPlans <= 1) return;
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % totalPlans);
    setAnimKey((k) => k + 1);
  }, [totalPlans]);

  const goPrev = useCallback(() => {
    if (totalPlans <= 1) return;
    setDirection("prev");
    setActiveIndex((prev) => (prev - 1 + totalPlans) % totalPlans);
    setAnimKey((k) => k + 1);
  }, [totalPlans]);

  const visibleCards = useMemo(() => {
    if (!plans || totalPlans === 0) return [];
    const cards = [];
    for (let i = 0; i < CARDS_PER_PAGE; i++) {
      const idx = (activeIndex + i) % totalPlans;
      cards.push({ ...plans[idx], _idx: idx });
    }
    return cards;
  }, [activeIndex, plans, totalPlans]);

  if (!plans || totalPlans === 0) return null;

  // Both directions use same animation name; CSS handles direction via class
  const slideAnimName =
    direction === "next" ? "vpsSlideInRight" : "vpsSlideInLeft";

  return (
    <div className="relative w-full max-w-[90vw] mx-auto">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes vpsSlideInRight {
          from { opacity: 0; transform: translateX(200px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes vpsSlideInLeft {
          from { opacity: 0; transform: translateX(-200px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {totalPlans > 1 && (
        <>
          <button
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md shadow-xl border border-slate-200/60 text-slate-700 hover:bg-white hover:border-indigo-300 hover:text-indigo-600 transition-all duration-300"
            aria-label="Previous plans"
          >
            <Icon name="arrowLeft" size={20} />
          </button>
          <button
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md shadow-xl border border-slate-200/60 text-slate-700 hover:bg-white hover:border-indigo-300 hover:text-indigo-600 transition-all duration-300"
            aria-label="Next plans"
          >
            <Icon name="arrowRight" size={20} />
          </button>
        </>
      )}

      <div className="overflow-hidden rounded-3xl">
        {/* key={animKey} re-mounts the grid on each nav → CSS animation replays */}
        <div
          key={animKey}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 p-1"
          style={{ animation: `${slideAnimName} 0.4s ease-out both` }}
        >
          {visibleCards.map((plan) => (
            <PlanCard
              key={plan.id || plan._id}
              plan={plan}
              isPopular={plan._idx === popularIdx}
              type={type}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>

      {totalPlans > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: totalPlans }, (_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > activeIndex ? "next" : "prev");
                setActiveIndex(i);
                setAnimKey((k) => k + 1);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "bg-indigo-600 w-8"
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────────
   Main VpsPlans Component
   ───────────────────────────────────────────── */
export default function VpsPlans() {
  const location = useLocation();
  const navigate = useNavigate();
  const [type, setType] = useState("linux");
  const { data: plans, isLoading } = useVpsPlans(type);
  const pricingRef = useRef(null);

  const popularIdx = plans ? Math.floor(plans.length / 2) : 0;
  const isDesktop = useMediaQuery("(min-width: 768px)");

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 font-sans text-slate-900 selection:bg-indigo-100 overflow-x-hidden">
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

      <div
        ref={pricingRef}
        className="max-w-[1600px] mx-auto px-4 md:px-6 py-12 md:py-16"
      >
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-5 py-1.5 md:px-6 md:py-2 rounded-full mb-6">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="uppercase text-[10px] md:text-xs font-bold tracking-[2px] text-slate-500">
              Premium Cloud Infrastructure
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-slate-900 mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              VPS Power
            </span>
          </h1>
          <p className="text-base md:text-xl text-slate-600 max-w-2xl mx-auto font-light">
            High-performance NVMe VPS with dedicated resources. Lightning-fast
            deployment in under 60 seconds.
          </p>
        </div>

        <div className="flex justify-center mb-10 md:mb-12">
          <div className="bg-white p-1.5 rounded-3xl shadow-lg shadow-slate-200/80 border border-slate-100 flex">
            <button
              onClick={() => setType("linux")}
              className={`px-6 md:px-10 py-3 md:py-4 cursor-pointer rounded-2xl font-semibold text-xs md:text-sm transition-all duration-300 flex items-center gap-2 md:gap-3 ${
                type === "linux"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon name="terminal" size={18} className="hidden md:block" />
              <Icon name="terminal" size={16} className="md:hidden" />
              LINUX VPS
            </button>
            <button
              onClick={() => setType("windows")}
              className={`px-6 md:px-10 py-3 md:py-4 rounded-2xl cursor-pointer font-semibold text-xs md:text-sm transition-all duration-300 flex items-center gap-2 md:gap-3 ${
                type === "windows"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon name="monitor" size={18} className="hidden md:block" />
              <Icon name="monitor" size={16} className="md:hidden" />
              WINDOWS VPS
            </button>
          </div>
        </div>

        {isDesktop ? (
          <InfinitePlanCarousel
            plans={plans}
            type={type}
            popularIdx={popularIdx}
            onNavigate={(url) => navigate(url)}
          />
        ) : (
          <MobilePlansList
            plans={plans}
            type={type}
            popularIdx={popularIdx}
            onNavigate={(url) => navigate(url)}
          />
        )}

        <RebuildVpsModal type={type} />
      </div>
    </div>
  );
}
