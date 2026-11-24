import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Mail, ArrowLeft, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import { useVerifyOtp, useResendOtp } from "../../hooks/useAuth";
import { useAuthStore } from "../../store/authStore";
import { usePendingOrderRestore } from "../../hooks/usePendingOrderRestore";

const OTP_LENGTH = 4;
const RESEND_TIME = 60;

export default function OtpVerify() {
  const location = useLocation();
  const navigate = useNavigate();

  const { userId, email, from } = location.state || {};

  const setAuth = useAuthStore((s) => s.setAuth);

  const { restoreAndRedirect, getPendingOrder } = usePendingOrderRestore();

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [shake, setShake] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_TIME);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef([]);
  const shakeTimeoutRef = useRef(null);

  const verifyOtp = useVerifyOtp();
  const resendOtp = useResendOtp();

  // Redirect when userId is missing
  useEffect(() => {
    if (!userId) {
      navigate("/register", { replace: true });
    }
  }, [userId, navigate]);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  // Cleanup timeout
  useEffect(() => {
    return () => {
      if (shakeTimeoutRef.current) {
        clearTimeout(shakeTimeoutRef.current);
      }
    };
  }, []);

  const resetOtp = () => {
    setOtp(["", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  const handleChange = (index, value) => {
    const digits = value.replace(/\D/g, "");

    if (!digits) {
      setOtp((prev) => {
        const updated = [...prev];
        updated[index] = "";
        return updated;
      });
      return;
    }

    const digit = digits.slice(-1);

    setOtp((prev) => {
      const updated = [...prev];
      updated[index] = digit;
      return updated;
    });

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (e.key === "Enter") {
      handleVerify();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;

    const updated = Array.from(
      { length: OTP_LENGTH },
      (_, index) => pasted[index] || "",
    );

    setOtp(updated);

    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);

    inputRefs.current[focusIndex]?.focus();
  };

  const triggerShake = () => {
    setShake(true);

    if (shakeTimeoutRef.current) {
      clearTimeout(shakeTimeoutRef.current);
    }

    shakeTimeoutRef.current = setTimeout(() => {
      setShake(false);
    }, 450);
  };

  const handleVerify = async () => {
    const otpString = otp.join("");

    if (otpString.length !== OTP_LENGTH) {
      toast.error("Please enter all 4 digits");
      return;
    }

    if (verifyOtp.isPending) return;

    try {
      const data = await verifyOtp.mutateAsync({
        userId,
        otp: otpString,
      });

      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        user: data.user,
      });

      toast.success("Email verified! Welcome to CloudeData");

      const pending = getPendingOrder();

      if (pending?.returnPath) {
        navigate(pending.returnPath, { replace: true });
        return;
      }

      const restored = restoreAndRedirect();

      if (!restored) {
        navigate(from || "/home", { replace: true });
      }
    } catch (err) {
      triggerShake();
      resetOtp();
    }
  };

  const handleResend = async () => {
    if (resendOtp.isPending || !canResend) return;

    try {
      await resendOtp.mutateAsync({ userId });

      setCountdown(RESEND_TIME);
      setCanResend(false);

      resetOtp();

      toast.success("OTP sent successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to resend OTP");
    }
  };

  const otpString = otp.join("");
  const isOtpComplete = otpString.length === OTP_LENGTH;

  return (
    <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm px-6 py-8 sm:px-10 sm:py-10">
      {/* Icon */}
      <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-5">
        <Mail className="w-7 h-7 text-indigo-600" />
      </div>

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Verify your email</h1>
        <p className="mt-1 text-sm text-slate-500">We sent a 4-digit code to</p>
        <p className="text-sm font-semibold text-slate-800 truncate">{email}</p>
      </div>

      {/* OTP Inputs */}
      <div
        className={`flex justify-center gap-3 mb-8 ${shake ? "otp-shake" : ""}`}
        onPaste={handlePaste}
      >
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            aria-label={`OTP digit ${index + 1}`}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-14 h-14 text-2xl font-bold text-center rounded-xl border outline-none transition-colors
              ${
                digit
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-slate-300 text-slate-800"
              }
              focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100`}
          />
        ))}
      </div>

      {/* Verify Button */}
      <button
        type="button"
        onClick={handleVerify}
        disabled={verifyOtp.isPending || !isOtpComplete}
        className="w-full py-3 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-4"
      >
        {verifyOtp.isPending ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Verifying...
          </>
        ) : (
          "Verify Email"
        )}
      </button>

      {/* Resend OTP */}
      <div className="text-center mb-4">
        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            disabled={resendOtp.isPending}
            className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center gap-1.5 mx-auto transition disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={resendOtp.isPending ? "animate-spin" : ""}
            />
            {resendOtp.isPending ? "Sending..." : "Resend OTP"}
          </button>
        ) : (
          <p className="text-slate-400 text-sm">
            Resend OTP in{" "}
            <span className="text-slate-700 font-semibold tabular-nums">
              0:{countdown.toString().padStart(2, "0")}
            </span>
          </p>
        )}
      </div>

      {/* Back Link */}
      <Link
        to="/register"
        className="text-slate-500 hover:text-slate-700 text-sm flex items-center gap-1 justify-center transition"
      >
        <ArrowLeft size={14} />
        Back to Register
      </Link>

      <style>{`
        .otp-shake { animation: otpShake 0.4s ease-in-out; }
        @keyframes otpShake {
          0%, 100% { transform: translateX(0); }
          15%, 45%, 75% { transform: translateX(-7px); }
          30%, 60%, 90% { transform: translateX(7px); }
        }
      `}</style>
    </div>
  );
}
