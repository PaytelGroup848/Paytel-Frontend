import {
  Cpu,
  MemoryStick,
  HardDrive,
  Wifi,
  RotateCcw,
  Star,
  ArrowRight,
} from "lucide-react";

const formatINR = (paise) =>
  `₹${(Number(paise || 0) / 100).toLocaleString("en-IN")}`;

const getPlanSpecs = (plan) => [
  { icon: Cpu, label: "vCPU", value: `${plan.vcpu} Cores` },
  { icon: MemoryStick, label: "RAM", value: plan.ram },
  { icon: HardDrive, label: "NVMe", value: plan.storage },
  { icon: Wifi, label: "Speed", value: plan.portSpeed },
  { icon: RotateCcw, label: "Backup", value: plan.backups },
];

const MobilePlansList = ({ plans, type, popularIdx, onNavigate }) => {
  if (!plans?.length) return null;

  return (
    <div className="space-y-5 px-1">
      {plans.map((plan, idx) => {
        const isPopular = idx === popularIdx;

        return (
          <div
            key={plan.id || plan._id || idx}
            className={`relative w-full bg-white rounded-2xl overflow-hidden border transition-shadow duration-200
              hover:shadow-lg
              ${
                isPopular
                  ? "border-amber-300 ring-2 ring-amber-200 shadow-md"
                  : "border-slate-100 shadow-sm"
              }`}
          >
            {/* Popular Badge */}
            {isPopular && (
              <div className="absolute top-0 left-0 right-0 flex justify-center">
                <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-black px-5 py-1 rounded-b-xl flex items-center gap-1.5 shadow-sm">
                  <Star className="w-3 h-3" fill="currentColor" />
                  MOST POPULAR
                </div>
              </div>
            )}

            {/* Top Bar */}
            <div
              className={`h-1 w-full ${
                isPopular
                  ? "bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400"
                  : "bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400"
              }`}
            />

            {/* Card Body */}
            <div className={`p-5 ${isPopular ? "pt-7" : "pt-5"}`}>
              {/* Plan Name */}
              <div className="mb-3">
                <h3 className="text-lg font-black text-slate-800 tracking-tight">
                  {plan.name}
                </h3>

                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />

                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                    Global Deploy
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-4 pb-4 border-b border-slate-100">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900">
                    {formatINR(plan.priceMonthly)}
                  </span>

                  <span className="text-slate-400 text-xs font-medium">
                    /mo
                  </span>
                </div>
              </div>

              {/* Plan Specifications */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-5">
                {getPlanSpecs(plan).map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-2 min-w-0">
                    <div
                      className={`p-1.5 rounded-md shrink-0 ${
                        isPopular
                          ? "bg-amber-50 text-amber-600"
                          : "bg-indigo-50 text-indigo-500"
                      }`}
                    >
                      <Icon size={14} />
                    </div>

                    <div className="min-w-0">
                      <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wide">
                        {label}
                      </span>

                      <span className="block text-xs font-bold text-slate-700 truncate">
                        {value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Deploy Button */}
              <button
                type="button"
                onClick={() =>
                  onNavigate(`/vps/configure/${type}/${plan.id || plan._id}`)
                }
                className={`w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-colors duration-200 flex items-center justify-center gap-2
                  ${
                    isPopular
                      ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-200 hover:brightness-105"
                      : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:brightness-110"
                  }`}
              >
                Deploy
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MobilePlansList;
