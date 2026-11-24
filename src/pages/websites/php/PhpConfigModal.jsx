import React, { useEffect, useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateOrder, useVerifyPayment } from "../../../hooks/useBilling";
import {
  useCreatePhpOrder,
  useVerifyPhpPayment,
} from "../../../hooks/usePhpHosting";
import { useAuthStore } from "../../../store/authStore";
import { useProfile } from "../../../hooks/useProfile";
import { loadRazorpay } from "../../../utils/razorpay";
import toast from "react-hot-toast";
import Spinner from "../../../components/ui/Spinner";
import {
  savePendingOrder,
  getPendingOrder,
  clearPendingOrder,
} from "../../../utils/pendingOrder";

const TAX_RATE = 0.18;

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(
  ({ name, size = 16, className = "", strokeWidth = 2, fill = "none" }) => {
    const paths = {
      x: (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ),
      check: <polyline points="20 6 9 17 4 12" />,
      sparkles: (
        <>
          <path d="M12 3l1.9 5.8L20 10l-5.8 1.9L12 18l-1.9-5.8L4 10l5.8-1.9L12 3z" />
          <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
        </>
      ),
      shield: (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </>
      ),
      star: (
        <polygon
          points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          fill={fill}
        />
      ),
      arrowRight: (
        <>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </>
      ),
      calendar: (
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </>
      ),
      clock: (
        <>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </>
      ),
      creditCard: (
        <>
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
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
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        {paths[name]}
      </svg>
    );
  },
);

export default function PhpConfigModal({ plan, onClose }) {
  const [duration, setDuration] = useState(1);
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const { data: profile } = useProfile({ enabled: !!user });

  const createOrder = useCreateOrder();
  const verifyPayment = useVerifyPayment();

  const isProcessing = createOrder.isPending || verifyPayment.isPending;

  useEffect(() => {
    if (!isAuthenticated) return;
    const pending = getPendingOrder();
    if (!pending || pending.service !== "php") return;
    if (pending.duration) setDuration(pending.duration);
    clearPendingOrder();
  }, [isAuthenticated, plan]);

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      savePendingOrder({
        service: "php",
        planId: plan.id || plan._id,
        planName: plan.name,
        duration: duration,
      });
      navigate("/register", {
        state: { from: "/php-hosting", pendingOrder: true },
      });
      return;
    }

    try {
      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        toast.error("Razorpay SDK failed to load");
        return;
      }

      const orderData = await createOrder.mutateAsync({
        planId: plan._id,
        duration: duration,
        planType: "php",
      });

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: "INR",
        name: "CloudeData",
        description: `Hosting: ${plan.name} - ${duration} Months`,
        order_id: orderData.orderId,
        handler: async (response) => {
          try {
            await verifyPayment.mutateAsync({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              planType: "php",
            });
            toast.success("Payment successful!");
            onClose();
            navigate("/php-hosting/paid");
          } catch (err) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: profile
            ? `${profile.firstName} ${profile.lastName}`
            : user?.name || "User",
          email: user?.email || "",
          contact: profile?.phone || "",
        },
        theme: { color: "#6366F1" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
    }
  };

  const durations = [
    { months: 12, label: "Standard", save: "Save 20%" },
    { months: 1, label: "Monthly", save: "" },
  ];

  const getMonthlyBase = (m) => {
    const basePrice = plan.price / 100;
    if (m === 12) return Math.round(basePrice * 0.8);
    return basePrice;
  };

  const currentMonthlyBase = getMonthlyBase(duration);
  const subtotal = currentMonthlyBase * duration;
  const taxes = subtotal * TAX_RATE;
  const grandTotal = subtotal + taxes;

  return (
    <div className="fixed inset-0 z-[999] mt-10 flex items-center justify-center p-4 bg-gradient-to-br from-slate-900/60 via-indigo-900/40 to-purple-900/60 backdrop-blur-md">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes phpModalIn {
          from { opacity: 0; transform: scale(0.96) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes phpShimmerSlide {
          from { transform: translateX(-100%); }
          to   { transform: translateX(100%); }
        }
        .animate-phpModalIn { animation: phpModalIn 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) both; }
        .group:hover .animate-phpShimmerSlide { animation: phpShimmerSlide 1s ease-in-out; }
      `}</style>

      <div className="relative bg-white/95 backdrop-blur-sm w-full max-w-4xl rounded-3xl shadow-2xl shadow-indigo-500/20 border border-white/80 overflow-hidden animate-phpModalIn">
        {/* Premium gradient top bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Header */}
        <div className="px-8 pt-6 pb-4 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-white via-indigo-50/30 to-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600 shadow-sm">
              <Icon name="sparkles" size={18} />
            </div>
            <div>
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-0.5">
                Configure Your Plan
              </p>
              <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                {plan.name}
                <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded-full text-slate-600">
                  PHP Hosting
                </span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 transition text-slate-400 hover:text-slate-900 hover:scale-105 active:scale-95 hover:rotate-90"
            style={{ transition: "all 0.2s" }}
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left - Duration selector */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2">
              <Icon name="calendar" size={14} className="text-indigo-500" />
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Select tenure
              </p>
            </div>
            <div className="space-y-3">
              {durations.map((item) => {
                const price = getMonthlyBase(item.months);
                const isSelected = duration === item.months;
                return (
                  <div
                    key={item.months}
                    onClick={() => setDuration(item.months)}
                    className={`group relative p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex items-center justify-between hover:scale-[1.01] hover:translate-x-1 active:scale-[0.99] ${
                      isSelected
                        ? "border-indigo-500 bg-gradient-to-r from-indigo-50/80 to-white shadow-lg shadow-indigo-100/50"
                        : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50/50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? "border-indigo-600 bg-indigo-600"
                            : "border-slate-300 group-hover:border-indigo-400"
                        }`}
                      >
                        {isSelected && (
                          <Icon
                            name="check"
                            size={12}
                            strokeWidth={3}
                            className="text-white"
                          />
                        )}
                      </div>
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            isSelected ? "text-slate-900" : "text-slate-700"
                          }`}
                        >
                          {item.months} {item.months === 1 ? "Month" : "Months"}
                        </p>
                        {item.save && (
                          <div className="flex items-center gap-1 mt-0.5">
                            <Icon
                              name="star"
                              size={10}
                              fill="currentColor"
                              className="text-emerald-500"
                            />
                            <p className="text-[10px] font-black text-emerald-600 tracking-tight">
                              {item.save}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-xl font-black tracking-tight ${
                          isSelected ? "text-indigo-600" : "text-slate-800"
                        }`}
                      >
                        ₹{price.toLocaleString()}
                        <span className="text-[11px] font-medium ml-0.5 text-slate-400">
                          /mo
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional info */}
            <div className="mt-6 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
              <Icon name="shield" size={14} className="text-indigo-400" />
              <p className="text-[10px] font-medium text-slate-500">
                Free SSL • Daily Backups • 99.9% Uptime • 24/7 Support
              </p>
            </div>
          </div>

          {/* Right - Price summary */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-5 border border-slate-200 shadow-lg shadow-slate-200/50 sticky top-4">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-200">
                <Icon name="creditCard" size={16} className="text-indigo-500" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Payment Summary
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Plan</span>
                  <span className="font-medium text-slate-800">
                    {plan.name}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-medium text-slate-800">
                    {duration} month(s)
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-1">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold text-slate-800">
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">GST (18%)</span>
                  <span className="font-semibold text-emerald-600">
                    ₹{taxes.toLocaleString()}
                  </span>
                </div>
                <div className="pt-3 mt-2 border-t-2 border-dashed border-slate-200 flex justify-between items-center">
                  <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">
                    Total
                  </span>
                  <span className="text-2xl font-black bg-gradient-to-r from-slate-800 to-indigo-800 bg-clip-text text-transparent">
                    ₹{grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-1 text-[9px] text-slate-400">
                <Icon name="shield" size={10} />
                <span>256-bit SSL encrypted</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full mx-1" />
                <span>Razorpay secure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="px-8 pb-8 pt-2">
          <button
            onClick={handleCheckout}
            disabled={isProcessing}
            className="relative w-full py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] hover:bg-right text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-200 transition-all duration-700 active:scale-[0.98] hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 overflow-hidden group"
          >
            {/* Shimmer effect on hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <Spinner size="sm" /> Processing...
              </span>
            ) : (
              <>
                Proceed to Payment
                <Icon
                  name="arrowRight"
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </button>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Icon name="clock" size={10} className="text-slate-300" />
            <p className="text-[9px] text-slate-400 font-medium">
              Secure checkout • No hidden charges • Instant provisioning
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
