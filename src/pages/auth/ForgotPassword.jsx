import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react"; // ← Sirf Input ke liye
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";

const Icon = ({ name, size = 16, className = "" }) => {
  const paths = {
    keyRound: (
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    ),
    arrowLeft: (
      <>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    refreshCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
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
};

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: async (emailData) => {
      const res = await api.post("/auth/forgot-password", { email: emailData });
      return res.data;
    },
    onSuccess: () => {
      toast.success("Reset link sent successfully!");
      setSubmitted(true);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return toast.error("Invalid email format");
    mutation.mutate(email);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <style>{`
        @keyframes forgotSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes forgotFormIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes forgotSuccessIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .animate-forgotSlideUp { animation: forgotSlideUp 0.4s ease-out both; }
        .animate-forgotFormIn { animation: forgotFormIn 0.2s ease-out both; }
        .animate-forgotSuccessIn { animation: forgotSuccessIn 0.3s ease-out both; }
      `}</style>

      <div className="w-full max-w-md animate-forgotSlideUp">
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl shadow-2xl shadow-slate-200/50 p-8 md:p-10">
          {!submitted ? (
            <div className="animate-forgotFormIn">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white mb-4 shadow-lg shadow-indigo-200 ring-4 ring-indigo-50">
                  <Icon name="keyRound" size={28} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Reset Password
                </h2>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                  Enter the email associated with your account and we'll send a
                  recovery link.
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-6">
                <div className="group transition-all duration-200">
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={Mail}
                    className="rounded-xl border-slate-200 focus:border-indigo-500 transition-all"
                    autoComplete="email"
                  />
                </div>

                <Button
                  type="submit"
                  loading={mutation.isPending}
                  className="w-full py-3.5 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 transform active:scale-[0.98] transition-all"
                >
                  Send Reset Link
                </Button>

                <div className="text-center">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-all group"
                  >
                    <Icon
                      name="arrowLeft"
                      size={16}
                      className="group-hover:-translate-x-1 transition-transform"
                    />
                    Back to login
                  </Link>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-[12px] text-slate-400">
                <Icon name="shield" size={14} className="text-slate-300" />
                <span className="font-medium">
                  Secure SSL Encrypted Connection
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 animate-forgotSuccessIn">
              <div className="relative inline-flex mb-6">
                <div className="absolute inset-0 rounded-full bg-green-200 animate-ping opacity-25" />
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500 text-white shadow-lg shadow-green-100">
                  <Icon name="checkCircle" size={32} />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                Check your email
              </h2>
              <p className="text-slate-500 mt-3 text-sm leading-relaxed">
                We've sent a password reset link to: <br />
                <span className="font-bold text-slate-800 break-all">
                  {email}
                </span>
              </p>

              <div className="mt-8 space-y-3">
                <Button
                  variant="outline"
                  onClick={() => mutation.mutate(email)}
                  disabled={mutation.isPending}
                  className="w-full flex items-center justify-center gap-2 border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  <Icon
                    name="refreshCw"
                    size={16}
                    className={mutation.isPending ? "animate-spin" : ""}
                  />
                  Resend Email
                </Button>

                <Link
                  to="/login"
                  className="block text-sm font-bold text-indigo-600 hover:text-indigo-700 p-2"
                >
                  Return to login
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
