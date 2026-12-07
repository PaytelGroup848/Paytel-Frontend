import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  RefreshCw,
  Calendar,
  Shield,
  ChevronRight,
  ArrowRight,
  Globe,
  Server,
  CheckCircle2,
  AlertTriangle,
  CreditCard,
  Loader2,
} from "lucide-react";

import {
  useRenewalDetails,
  useCreateRenewalOrder,
  useVerifyRenewalPayment,
} from "../hooks/useBilling";

import { useAuthStore } from "../store/authStore";
import { useProfile } from "../hooks/useProfile";
import toast from "react-hot-toast";

/* ── Razorpay script loader ── */
const RAZORPAY_SRC = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);

    const existing = document.querySelector(`script[src="${RAZORPAY_SRC}"]`);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.src = RAZORPAY_SRC;
    script.async = true;
    script.onload = () => resolve(!!window.Razorpay);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

/* ── Portal wrapper: always renders modal directly in <body> ── */
const ModalPortal = ({ children }) => {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
};

export default function RenewModal({ subscription, onClose }) {
  const [selectedOption, setSelectedOption] = useState(null);

  const { user } = useAuthStore();

  const { data: profile } = useProfile({
    enabled: !!user,
  });

  const subscriptionId = subscription?.id || subscription?._id;

  const {
    data: renewalData,
    isLoading: isLoadingRenewal,
    error: renewalError,
  } = useRenewalDetails(subscriptionId);

  const createRenewalOrder = useCreateRenewalOrder();
  const verifyRenewalPayment = useVerifyRenewalPayment();

  const isProcessing =
    createRenewalOrder.isPending || verifyRenewalPayment.isPending;

  // Preload Razorpay script
  useEffect(() => {
    loadRazorpay();
  }, []);

  // Lock background scroll + close on Escape
  useEffect(() => {
    if (!subscription) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [subscription, onClose]);

  // Set default renewal option when data loads
  useEffect(() => {
    if (renewalData?.renewalOptions?.length > 0) {
      const defaultOption =
        renewalData.renewalOptions.find(
          (option) => option.period === "1 Month",
        ) || renewalData.renewalOptions[0];

      setSelectedOption(defaultOption);
    }
  }, [renewalData]);

  // All hooks must execute before conditional returns
  if (!subscription) return null;

  const isSuspended =
    subscription.status === "suspended" ||
    subscription.status === "Suspended" ||
    subscription.status === "Expired";

  const currentExpiry =
    subscription.expiresAt ||
    subscription.expirationDate ||
    subscription.endDate;

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleRenew = async () => {
    if (!selectedOption) {
      toast.error("Please select a renewal period");
      return;
    }

    try {
      const loaded = await loadRazorpay();
      if (!loaded || !window.Razorpay) {
        toast.error(
          "Payment gateway load nahi ho paya. Internet / ad-blocker check karke dobara try karo.",
        );
        return;
      }

      const orderData = await createRenewalOrder.mutateAsync({
        subscriptionId,
        tenureMonths: selectedOption.months,
        selectedPeriod: selectedOption.period,
      });

      const options = {
        key: orderData.keyId || import.meta.env?.VITE_RAZORPAY_KEY_ID,

        amount: Math.round(orderData.amount * 100),
        currency: orderData.currency || "INR",

        name: "Paytel Hosting",

        description: `Renewal — ${
          subscription.planName || subscription.identifier
        } (${selectedOption.period})`,

        order_id: orderData.orderId,

        handler: async (response) => {
          try {
            await verifyRenewalPayment.mutateAsync({
              subscriptionId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              tenureMonths: selectedOption.months,
            });

            onClose();
          } catch (err) {
            console.error("Verify error:", err);
            toast.error(
              "Payment verify nahi ho paya. Agar paisa kat gaya hai to support se contact karo.",
            );
          }
        },

        prefill: {
          name: profile
            ? `${profile.firstName} ${profile.lastName}`
            : user?.name || "",

          email: user?.email || "",

          contact: profile?.phone || user?.phone || "",
        },

        theme: {
          color: "#4F46E5",
        },

        modal: {
          ondismiss: () => toast.error("Payment cancelled"),
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error("Renewal error:", err);
    }
  };

  // Loading state
  if (isLoadingRenewal) {
    return (
      <ModalPortal>
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close renewal modal"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <div className="relative z-10 flex flex-col items-center rounded-3xl bg-white p-8 shadow-2xl">
            <Loader2 size={40} className="animate-spin text-indigo-600" />

            <p className="mt-4 font-medium text-slate-600">
              Loading renewal details...
            </p>
          </div>
        </div>
      </ModalPortal>
    );
  }

  // Error state
  if (renewalError) {
    return (
      <ModalPortal>
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close renewal modal"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="renew-error-title"
            className="relative z-10 w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
          >
            <div className="text-center">
              <AlertTriangle size={48} className="mx-auto mb-4 text-red-500" />

              <h3
                id="renew-error-title"
                className="text-lg font-bold text-slate-800"
              >
                Failed to load renewal
              </h3>

              <p className="mt-2 text-slate-500">
                {renewalError.message || "Please try again later"}
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-4 rounded-xl bg-indigo-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </ModalPortal>
    );
  }

  // No renewal data
  if (!renewalData) return null;

  const {
    subscription: subDetails,
    renewalOptions = [],
    gstRate,
  } = renewalData;

  const expiryBase = currentExpiry || subDetails?.currentExpiry || Date.now();

  const getNewExpiry = () => {
    if (!selectedOption) return "—";

    const date = new Date(expiryBase);

    date.setMonth(date.getMonth() + selectedOption.months);

    return formatDate(date);
  };

  return (
    <ModalPortal>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4">
        {/* Modal backdrop */}
        <button
          type="button"
          aria-label="Close renewal modal"
          className="absolute inset-0 cursor-default bg-slate-900/50 backdrop-blur-[2px]"
          onClick={onClose}
        />

        {/* Modal content */}
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="renew-modal-title"
          className="relative z-10 max-h-[92vh] max-h-[92dvh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 scrollbar-hide"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-20 rounded-full bg-white/80 p-2 text-slate-400 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-white hover:text-slate-700"
          >
            <X size={18} />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
            {/* LEFT PANEL */}
            <div
              className={`relative px-6 py-8 sm:px-8 lg:py-10 ${
                isSuspended
                  ? "bg-gradient-to-br from-orange-50 via-white to-white"
                  : "bg-gradient-to-br from-indigo-50 via-violet-50/40 to-white"
              }`}
            >
              {/* Header */}
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${
                    isSuspended
                      ? "bg-orange-100 text-orange-600"
                      : "bg-indigo-100 text-indigo-600"
                  }`}
                >
                  <RefreshCw size={22} />
                </div>

                <div>
                  <h2
                    id="renew-modal-title"
                    className="text-lg font-bold text-slate-800"
                  >
                    {isSuspended
                      ? "Reactivate your site"
                      : "Renew your hosting"}
                  </h2>

                  <p className="flex items-center gap-1.5 font-mono text-sm text-slate-500">
                    <Globe size={13} />

                    {subscription.domain ||
                      subscription.identifier ||
                      subDetails?.planName}
                  </p>
                </div>
              </div>

              {/* Suspended warning */}
              {isSuspended && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50 p-3.5">
                  <AlertTriangle
                    size={16}
                    className="mt-0.5 shrink-0 text-orange-500"
                  />

                  <p className="text-sm font-medium text-orange-800">
                    This site is currently suspended. Renewing restores access
                    immediately.
                  </p>
                </div>
              )}

              {/* Expiry timeline */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  {isSuspended
                    ? "New expiry after reactivation"
                    : "Your hosting timeline"}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <div className="text-left">
                    <p className="text-[11px] font-medium text-slate-400">
                      {isSuspended ? "Suspended on" : "Current expiry"}
                    </p>

                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                      <Calendar size={14} className="text-slate-400" />

                      {formatDate(currentExpiry || subDetails?.currentExpiry)}
                    </p>
                  </div>

                  <div className="flex flex-1 items-center px-2">
                    <div className="h-px w-full border-t-2 border-dashed border-slate-200" />

                    <ArrowRight
                      size={16}
                      className="mx-1 shrink-0 text-indigo-400"
                    />
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] font-medium text-emerald-500">
                      New expiry
                    </p>

                    <p className="mt-0.5 flex items-center justify-end gap-1.5 text-sm font-bold text-emerald-600">
                      <Calendar size={14} />

                      {getNewExpiry()}
                    </p>
                  </div>
                </div>

                {selectedOption && (
                  <div className="mt-3 rounded-lg bg-emerald-50 px-3 py-1.5 text-center text-xs font-semibold text-emerald-600">
                    +{selectedOption.months}{" "}
                    {selectedOption.months === 1 ? "month" : "months"} added
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="mt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  What's included
                </p>

                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {Array.isArray(subscription.features) &&
                    subscription.features.map((feature, index) => (
                      <li
                        key={`${feature}-${index}`}
                        className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 ring-1 ring-slate-100"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500">
                          <Server size={14} />
                        </span>

                        <span className="text-sm font-medium text-slate-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            {/* RIGHT PANEL - PRICING */}
            <div className="flex flex-col px-6 py-8 sm:px-8 lg:py-10">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Choose renewal period
              </p>

              {/* Renewal options */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {renewalOptions.map((option) => {
                  const active = selectedOption?.months === option.months;

                  const isBestValue = option.period === "4 Years";

                  return (
                    <button
                      type="button"
                      key={option.months}
                      aria-pressed={active}
                      onClick={() => setSelectedOption(option)}
                      className={`relative flex flex-col rounded-2xl border-2 px-4 py-3 text-left transition-colors duration-200 ${
                        active
                          ? "border-indigo-500 bg-indigo-50/70 shadow-sm"
                          : "border-slate-200 hover:border-indigo-200 hover:bg-slate-50"
                      }`}
                    >
                      {isBestValue && (
                        <span
                          className={`absolute -top-2.5 right-3 rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                            active ? "bg-indigo-500" : "bg-emerald-500"
                          }`}
                        >
                          Best Value
                        </span>
                      )}

                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm font-bold ${
                            active ? "text-indigo-700" : "text-slate-700"
                          }`}
                        >
                          {option.period}
                        </span>

                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            active
                              ? "border-indigo-600 bg-indigo-600"
                              : "border-slate-300"
                          }`}
                        >
                          {active && (
                            <CheckCircle2 size={12} className="text-white" />
                          )}
                        </span>
                      </div>

                      <div className="mt-2">
                        <span
                          className={`text-lg font-black ${
                            active ? "text-indigo-600" : "text-slate-800"
                          }`}
                        >
                          ₹{Number(option.total || 0).toLocaleString("en-IN")}
                        </span>

                        <div className="mt-1 flex flex-col gap-0.5">
                          <span className="text-[10px] text-slate-400">
                            Subtotal: ₹
                            {Number(option.subtotal || 0).toLocaleString(
                              "en-IN",
                            )}
                          </span>

                          <span className="text-[10px] text-slate-400">
                            GST ({gstRate}%): ₹
                            {Number(option.gst || 0).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Price Summary */}
              {selectedOption && (
                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>Subtotal</span>

                    <span className="font-semibold">
                      ₹
                      {Number(selectedOption.subtotal || 0).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-sm text-slate-600">
                    <span>GST ({gstRate}%)</span>

                    <span className="font-semibold">
                      ₹{Number(selectedOption.gst || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                    <span className="text-sm font-bold text-slate-800">
                      Total due today
                    </span>

                    <span className="text-2xl font-black text-indigo-600">
                      ₹
                      {Number(selectedOption.total || 0).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={handleRenew}
                  disabled={isProcessing || !selectedOption}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white shadow-lg transition-colors duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
                    isSuspended
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-200 hover:from-amber-600 hover:to-orange-600"
                      : "bg-gradient-to-r from-indigo-600 to-violet-600 shadow-indigo-200 hover:from-indigo-700 hover:to-violet-700"
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw size={15} className="animate-spin" />
                      Processing…
                    </>
                  ) : (
                    <>
                      <CreditCard size={15} />
                      {isSuspended ? "Reactivate now" : "Renew now"} —{" "}
                      {selectedOption
                        ? `₹${Number(selectedOption.total || 0).toLocaleString(
                            "en-IN",
                          )}`
                        : "Select a period"}
                      <ChevronRight size={15} />
                    </>
                  )}
                </button>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400">
                  <Shield size={12} />
                  Secured by Razorpay · 256-bit SSL
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
