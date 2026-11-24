import React, { useState, memo } from "react";
import { Check, ArrowRight, Star } from "lucide-react";
import { usePhpPlans } from "../../../hooks/usePhpHosting";
import PhpConfigModal from "./PhpConfigModal";

const discountLabels = ["20% off", "45% off", "64% off", "70% off"];

const PlanCard = memo(function PlanCard({ plan, index, onSelect }) {
  const isPopular = index === 1;

  const monthlyPrice = Number(plan.price || 0) / 100;

  const discountLabel = discountLabels[index] || "20% off";

  const features = Array.isArray(plan.features) ? plan.features : [];

  const checkBackground = isPopular ? "#eef2ff" : "#f0fdf4";
  const checkColor = isPopular ? "#6366f1" : "#22c55e";

  const planType =
    plan.type === "html"
      ? "HTML Hosting"
      : plan.type === "mysql"
        ? "PHP + MySQL Hosting"
        : "PHP Hosting";

  return (
    <div className="relative group flex flex-col transition-transform duration-300 hover:-translate-y-1.5">
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-px left-0 right-0 z-20 flex justify-center">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-black px-5 py-1 rounded-b-xl flex items-center gap-1.5 shadow-md">
            <Star className="w-3 h-3" fill="currentColor" aria-hidden="true" />
            MOST POPULAR
          </div>
        </div>
      )}

      {/* Card */}
      <div
        className={`relative flex flex-col h-full rounded-2xl border transition-all duration-300 overflow-hidden ${
          isPopular
            ? "border-indigo-400 shadow-xl shadow-indigo-100/60 bg-white"
            : "border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-200 bg-white"
        }`}
      >
        {/* Top Accent */}
        <div
          className={`h-1 w-full ${
            isPopular
              ? "bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400"
              : "bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400"
          }`}
        />

        <div className="flex flex-col flex-1 p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {plan.name}
              </h3>

              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                {planType}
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
                {monthlyPrice.toLocaleString("en-IN")}
              </span>

              <span className="text-sm text-slate-400 font-medium">/mo</span>
            </div>

            <p className="text-[11px] text-slate-400 mt-1">
              Billed monthly · incl. taxes
            </p>
          </div>

          <div className="h-px bg-slate-100 mb-5" />

          {/* Features */}
          <ul className="flex-1 space-y-3 mb-6">
            <li className="flex items-start gap-2.5">
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                style={{ background: checkBackground }}
              >
                <Check
                  size={10}
                  strokeWidth={3.5}
                  style={{ color: checkColor }}
                  aria-hidden="true"
                />
              </span>

              <span className="text-[13px] text-slate-600 font-medium leading-snug">
                {plan.storage} Storage
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                style={{ background: checkBackground }}
              >
                <Check
                  size={10}
                  strokeWidth={3.5}
                  style={{ color: checkColor }}
                  aria-hidden="true"
                />
              </span>

              <span className="text-[13px] text-slate-600 font-medium leading-snug">
                {plan.bandwidth} Bandwidth
              </span>
            </li>

            {features.map((feature, i) => (
              <li
                key={`${plan.id || plan._id}-feature-${i}`}
                className="flex items-start gap-2.5"
              >
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                  style={{ background: checkBackground }}
                >
                  <Check
                    size={10}
                    strokeWidth={3.5}
                    style={{ color: checkColor }}
                    aria-hidden="true"
                  />
                </span>

                <span className="text-[13px] text-slate-600 font-medium leading-snug">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            type="button"
            onClick={() => onSelect(plan)}
            className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 active:scale-[0.97] flex items-center justify-center gap-2 hover:gap-3 ${
              isPopular
                ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300"
                : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300"
            }`}
          >
            Get {plan.name}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
});

export default function PhpPlans() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const { data: plans, isLoading } = usePhpPlans();

  // Loading Skeleton
  if (isLoading) {
    return (
      <div className="flex flex-wrap justify-center gap-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-full max-w-sm h-[480px] bg-white rounded-2xl animate-pulse border border-slate-100 shadow-sm"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative z-10 px-4 sm:px-6 lg:px-10 py-5 md:py-5">
      {/* Header */}
      <div className="text-center mb-14">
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

      {/* Plans Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
        {plans?.map((plan, index) => (
          <PlanCard
            key={plan._id || plan.id || index}
            plan={plan}
            index={index}
            onSelect={setSelectedPlan}
          />
        ))}
      </div>

      {/* Configuration Modal */}
      {selectedPlan && (
        <PhpConfigModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </div>
  );
}
