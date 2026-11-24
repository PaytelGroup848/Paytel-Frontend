import { useEffect, useState } from "react";
import {
  Cpu,
  HardDrive,
  Monitor,
  Terminal,
  RotateCcw,
  Star,
  MemoryStick,
  Wifi,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import SkeletonCard from "../../components/ui/skeletons/SkeletonCard";
import { useVpsPlans } from "../../hooks/useVps";
import RebuildVpsModal from "../../pages/vps/slidebar/RebuildVpsModal";
import { metaPixel } from "../../utils/metaPixel";

const formatINR = (paise) =>
  `₹${(Number(paise || 0) / 100).toLocaleString("en-IN")}`;

const getGridClass = (count) => {
  if (count <= 3) return "grid-cols-1 md:grid-cols-3";
  if (count === 4) return "grid-cols-2 lg:grid-cols-4";
  if (count === 5) return "grid-cols-2 md:grid-cols-3 lg:grid-cols-5";
  return "grid-cols-2 md:grid-cols-3 xl:grid-cols-6";
};

const PlanCard = ({ plan, index, isPopular, type, navigate }) => {
  const features = [
    {
      icon: Cpu,
      label: "vCPU",
      value: `${plan.vcpu} Cores`,
    },
    {
      icon: MemoryStick,
      label: "RAM",
      value: plan.ram,
    },
    {
      icon: HardDrive,
      label: "NVMe",
      value: plan.storage,
    },
    {
      icon: Wifi,
      label: "Speed",
      value: plan.portSpeed,
    },
    {
      icon: RotateCcw,
      label: "Backup",
      value: plan.backups,
    },
  ];

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-md transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-xl ${
        isPopular
          ? "border-indigo-300 shadow-lg shadow-indigo-100/70 ring-2 ring-indigo-200"
          : "border-slate-100 hover:border-indigo-200"
      }`}
    >
      {isPopular && (
        <div className="absolute left-0 right-0 top-0 flex justify-center">
          <div className="flex items-center gap-1.5 rounded-b-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-1 text-[10px] font-black text-white shadow-md">
            <Star className="h-3 w-3" fill="currentColor" />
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
        className={`flex flex-1 flex-col p-5 ${isPopular ? "pt-7" : "pt-5"}`}
      >
        {/* Plan Name */}
        <div className="mb-3">
          <h3 className="truncate text-base font-black tracking-tight text-slate-800">
            {plan.name}
          </h3>

          <div className="mt-1 flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
              Global Deploy
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4 border-b border-slate-100 pb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black tracking-tight text-slate-900">
              {formatINR(plan.priceMonthly)}
            </span>

            <span className="text-xs font-medium text-slate-400">/mo</span>
          </div>
        </div>

        {/* Plan Features */}
        <div className="mb-5 flex flex-1 flex-col gap-2.5">
          {features.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <div
                  className={`flex-shrink-0 rounded-md p-1 ${
                    isPopular
                      ? "bg-amber-50 text-amber-600"
                      : "bg-indigo-50 text-indigo-500"
                  }`}
                >
                  <Icon size={11} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {label}
                </span>
              </div>

              <span className="truncate text-right text-xs font-bold text-slate-700">
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Deploy Button */}
        <button
          type="button"
          onClick={() =>
            navigate(`/vps/configure/${type}/${plan.id || plan._id}`)
          }
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black uppercase tracking-widest transition-[box-shadow,background] duration-200 hover:shadow-lg active:scale-[0.98] ${
            isPopular
              ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-200 hover:shadow-orange-300"
              : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:shadow-indigo-300"
          }`}
        >
          Deploy
          <ArrowRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
};

export default function CloudePlans() {
  const navigate = useNavigate();

  const [type, setType] = useState("linux");

  const { data: plans, isLoading } = useVpsPlans(type);

  useEffect(() => {
    metaPixel.pageView();
  }, []);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex justify-center">
          <div className="flex rounded-xl bg-bgLighter p-1">
            <div className="h-10 w-32 animate-pulse rounded-lg bg-bgLight" />
            <div className="h-10 w-32 animate-pulse rounded-lg" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <SkeletonCard height={400} />
          <SkeletonCard height={400} />
          <SkeletonCard height={400} />
        </div>
      </div>
    );
  }

  const planCount = plans?.length ?? 0;
  const popularIdx = Math.floor(planCount / 2);

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 font-sans text-slate-900 selection:bg-indigo-100">
      <div className="mx-auto max-w-[1600px] px-6 py-16">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-100 bg-white px-6 py-2 shadow-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />

            <span className="text-xs font-bold uppercase tracking-[2px] text-slate-500">
              Premium Cloud Infrastructure
            </span>
          </div>

          <h1 className="mb-4 text-5xl font-bold tracking-tighter text-slate-900 md:text-6xl">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              VPS Power
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-xl font-light text-slate-600">
            High-performance NVMe VPS with dedicated resources. Lightning-fast
            deployment in under 60 seconds.
          </p>
        </div>

        {/* OS Toggle */}
        <div className="mb-12 flex justify-center">
          <div className="flex rounded-3xl border border-slate-100 bg-white p-1.5 shadow-lg shadow-slate-200/80">
            <button
              type="button"
              onClick={() => setType("linux")}
              aria-pressed={type === "linux"}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl px-10 py-4 text-sm font-semibold transition-colors duration-200 ${
                type === "linux"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Terminal size={20} />
              LINUX VPS
            </button>

            <button
              type="button"
              onClick={() => setType("windows")}
              aria-pressed={type === "windows"}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl px-10 py-4 text-sm font-semibold transition-colors duration-200 ${
                type === "windows"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Monitor size={20} />
              WINDOWS VPS
            </button>
          </div>
        </div>

        {/* VPS Plans */}
        {planCount > 0 ? (
          <div className={`grid ${getGridClass(planCount)} gap-4`}>
            {plans.map((plan, index) => (
              <PlanCard
                key={plan.id || plan._id}
                plan={plan}
                index={index}
                isPopular={index === popularIdx}
                type={type}
                navigate={navigate}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center shadow-sm">
            <p className="text-slate-500">
              No VPS plans available for this operating system right now.
            </p>
          </div>
        )}

        <RebuildVpsModal type={type} />
      </div>
    </div>
  );
}
