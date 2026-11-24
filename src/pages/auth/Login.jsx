import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useLogin } from "../../hooks/useAuth";
import { usePendingOrderRestore } from "../../hooks/usePendingOrderRestore";
import { getUserIp } from "../../utils/ipUtils";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from || "/home";

  const login = useLogin();
  const { restoreAndRedirect, getPendingOrder } = usePendingOrderRestore();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [googleLoading, setGoogleLoading] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Google authentication - loaded only when clicked
  const handleGoogleAuth = async () => {
    if (googleLoading) return;

    setGoogleLoading(true);

    try {
      let clientIp = null;

      try {
        clientIp = await getUserIp();
      } catch (error) {
        console.error("[GoogleAuth] Failed to get IP:", error);
      }

      if (clientIp) {
        localStorage.setItem("oauth_client_ip", clientIp);
      }

      const authUrl = `${
        import.meta.env.VITE_AUTH_URL || "http://localhost:3001"
      }/api/auth/google`;

      window.location.href = authUrl;
    } catch (error) {
      console.error("[GoogleAuth] Error:", error);

      toast.error("Unable to start Google Sign-In. Please try again.");
      setGoogleLoading(false);
    }
  };

  // Login submit
  const onSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {};

    if (!form.email.trim()) nextErrors.email = "Required";
    if (!form.password) nextErrors.password = "Required";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    try {
      const res = await login.mutateAsync({
        email: form.email.trim(),
        password: form.password,
      });

      const role = res?.user?.role;

      // Pending order return path
      const pending = getPendingOrder();

      if (pending?.returnPath) {
        navigate(pending.returnPath, { replace: true });
        return;
      }

      // Restore other pending orders
      const restored = restoreAndRedirect();

      if (restored) return;

      // Role-based navigation
      if (role === "superadmin") {
        navigate("/superadmin/servers");
      } else if (role === "support") {
        navigate("/superadmin/support");
      } else {
        navigate(from);
      }
    } catch (err) {
      const response = err?.response?.data;

      if (response?.code === "ACCOUNT_TERMINATED") {
        navigate("/public-support");
        return;
      }

      if (response?.code === "USE_GOOGLE_AUTH") {
        toast.error(
          "This account uses Google Sign-In. Please click 'Continue with Google' below.",
        );
        return;
      }

      if (response?.code === "EMAIL_NOT_VERIFIED") {
        return;
      }
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm px-6 py-8 sm:px-10 sm:py-10">
      {/* Logo */}
      <img
        src="/Cloudedata.svg"
        alt="Cloude Data Logo"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="h-10 w-auto mx-auto mb-6 object-contain"
      />

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to your account to continue
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={onChange}
          error={errors.email}
          icon={Mail}
          autoComplete="email"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={onChange}
          error={errors.password}
          icon={Lock}
          autoComplete="current-password"
        />

        <Button
          type="submit"
          loading={login.isPending}
          className="w-full cursor-pointer py-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm flex items-center justify-center transition-colors"
        >
          {login.isPending ? "Signing in..." : "Sign In"}
        </Button>

        {/* Divider */}
        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-slate-400">or</span>
          </div>
        </div>

        {/* Google */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={googleLoading}
          className="w-full cursor-pointer flex items-center justify-center gap-3 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition-colors font-medium text-slate-700 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="#FFC107"
              d="M43.6 20H24v8h11.3C33.7 33.2 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.1-4z"
            />
            <path
              fill="#FF3D00"
              d="M6.3 14.7l6.6 4.8C14.5 16 19 13 24 13c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34 6.5 29.3 4 24 4 16.2 4 9.4 8.4 6.3 14.7z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 35.5 26.9 36 24 36c-5.3 0-9.7-2.8-11.3-7H6.3C9.4 37.8 16.1 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.6 20H24v8h11.3c-.8 2.2-2.3 4.1-4.2 5.5l6.2 5.2C40.9 35.4 44 30.1 44 24c0-1.3-.1-2.7-.1-4z"
            />
          </svg>
          {googleLoading ? "Connecting..." : "Continue with Google"}
        </button>

        <p className="text-center text-sm text-slate-500 pt-2">
          Don't have an account?{" "}
          <Link
            to="/register"
            state={{ from }}
            className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
