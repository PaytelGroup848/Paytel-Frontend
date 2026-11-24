import React, { useState, useEffect, memo } from "react";
import { Check, ArrowRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import EmailConfigModal from "./EmailConfigModal";
import { useAuthStore } from "../../store/authStore";
import { getPendingOrder } from "../../utils/pendingOrder";
import { useEmailPlans } from "../../hooks/useEmailHosting";

const PlanCard = memo(function PlanCard({ plan, onSelect }) {
  const isPopular = plan.name === "Pro";
  const displayPrice = Math.floor(Number(plan.price || 0) / 100);
  const features = Array.isArray(plan.features) ? plan.features : [];

  return (
    <div
      className={`relative bg-white/80 backdrop-blur-md border rounded-3xl p-6 flex flex-col transition-shadow duration-300 hover:shadow-xl ${
        plan.slug === "business"
          ? "border-indigo-300 shadow-md ring-1 ring-indigo-100"
          : "border-slate-200/80 hover:border-indigo-200"
      }`}
    >
      {isPopular && (
        <div className="absolute -top-px left-0 right-0 z-20 flex justify-center">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-black px-5 py-1 rounded-b-xl flex items-center gap-1.5 shadow-md">
            <Star className="w-3 h-3" fill="currentColor" />
            MOST POPULAR
          </div>
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-2xl font-black text-slate-800">{plan.name}</h3>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-slate-900">
            ₹ {displayPrice}
          </span>
          <span className="text-sm text-slate-500">/mo</span>
        </div>

        <p className="text-xs text-slate-400 mt-1">Price per mailbox</p>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feat, idx) => (
          <li
            key={`${plan.id || plan._id}-${idx}`}
            className="flex items-start gap-2 text-sm text-slate-700"
          >
            <Check
              size={16}
              className="text-emerald-500 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect(plan)}
        className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 flex cursor-pointer items-center justify-center gap-2 hover:gap-3 ${
          isPopular
            ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300"
            : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300"
        }`}
      >
        Select Plan
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
});

export default function EmailPlanPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const { data: plans, isLoading } = useEmailPlans();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated || !Array.isArray(plans)) return;

    const pending = getPendingOrder();

    if (!pending || pending.service !== "email" || !pending.planId) {
      return;
    }

    const matchingPlan = plans.find(
      (plan) => String(plan.id || plan._id) === String(pending.planId),
    );

    if (matchingPlan) {
      setSelectedPlan(matchingPlan);
    }
  }, [isAuthenticated, plans]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div
          className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-indigo-600"
          role="status"
          aria-label="Loading email plans"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-[1.06] mb-1">
            Pick the email plan that fits{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
              in your business
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto font-normal">
            Pick the perfect plan for your business. Upgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans?.map((plan) => (
            <PlanCard
              key={plan.id || plan._id}
              plan={plan}
              onSelect={setSelectedPlan}
            />
          ))}
        </div>

        {selectedPlan && (
          <EmailConfigModal
            plan={selectedPlan}
            isOpen={true}
            onClose={() => setSelectedPlan(null)}
          />
        )}
      </div>
    </div>
  );
}
