import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useRegister } from "../../hooks/useAuth";
import { getUserIp } from "../../utils/ipUtils";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/home";
  const register = useRegister();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [clientIp, setClientIp] = useState(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Fetch client IP for registration
  useEffect(() => {
    let isMounted = true;

    const fetchIp = async () => {
      try {
        const ip = await getUserIp();

        if (isMounted) {
          setClientIp(ip || null);
        }
      } catch (error) {
        console.error("[Register] Failed to get IP:", error);
      }
    };

    fetchIp();

    return () => {
      isMounted = false;
    };
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Google authentication
  const handleGoogleAuth = async () => {
    if (googleLoading) return;

    setGoogleLoading(true);

    try {
      let ip = clientIp;

      // Fetch IP if it was not available during initial load
      if (!ip) {
        try {
          ip = await getUserIp();
        } catch (error) {
          console.error("[GoogleAuth] Failed to get IP:", error);
        }
      }

      if (ip) {
        localStorage.setItem("oauth_client_ip", ip);
      }

      const authUrl = `${
        import.meta.env.VITE_AUTH_URL || "http://localhost:3001"
      }/api/auth/google`;

      window.location.href = authUrl;
    } catch (error) {
      console.error("[GoogleAuth] Failed:", error);

      toast.error("Unable to start Google Sign-In. Please try again.");
      setGoogleLoading(false);
    }
  };

  // Form validation
  const validateForm = () => {
    const nextErrors = {};
    const email = form.email.trim();

    if (!email) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!form.password) {
      nextErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // Registration submit
  const onSubmit = async (e) => {
    e.preventDefault();

    if (register.isPending) return;

    if (!validateForm()) return;

    try {
      const data = await register.mutateAsync({
        email: form.email.trim(),
        password: form.password,
        clientIp,
      });

      toast.success("OTP sent to your email!");

      navigate("/verify-otp", {
        state: {
          userId: data.userId,
          email: data.email,
          from: location.state?.from,
          pendingOrder: location.state?.pendingOrder,
        },
      });
    } catch (error) {
      // Error handling is managed by the useRegister mutation if configured.
      console.error("[Register] Registration failed:", error);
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
        <h1 className="text-2xl font-bold text-slate-900">
          Create your account
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Enter your details to get started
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
          placeholder="At least 8 characters"
          value={form.password}
          onChange={onChange}
          error={errors.password}
          icon={Lock}
          autoComplete="new-password"
        />

        <Button
          type="submit"
          loading={register.isPending}
          disabled={register.isPending}
          className="w-full cursor-pointer py-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm flex items-center justify-center transition-colors disabled:opacity-60"
        >
          {register.isPending ? "Creating account..." : "Create Account"}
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
          Already have an account?{" "}
          <Link
            to="/login"
            state={{ from }}
            className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            Sign in
          </Link>
        </p>

        <p className="text-xs text-center text-slate-400 leading-relaxed">
          By continuing, you agree to our{" "}
          <a
            href="https://cloudedata.com/term-and-conditions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-500 hover:text-indigo-700 hover:underline"
          >
            Terms &amp; Conditions
          </a>
          .
        </p>
      </form>
    </div>
  );
}
