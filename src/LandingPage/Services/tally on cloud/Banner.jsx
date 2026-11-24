import { useState, useCallback, useRef, useEffect, memo } from "react";
import FlagIcon from "../../FlagIcon";
import { COUNTRIES } from "../../countries";
import { VALIDATION_RULES } from "../../validationRules";

const services = [
  "Tally on Cloud",
  "Busy on Cloud",
  "Marg on Cloud",
  "Jwelly on Cloud",
  "Focus on Cloud",
];

/* ─────────────────────────────────────────────
   Shared inline icon component — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 14, className = "" }) => {
  const paths = {
    arrow: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    chevron: <polyline points="6 9 12 15 18 9" />,
    check: <polyline points="20 6 9 17 4 12" />,
    alert: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </>
    ),
    user: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    package: (
      <>
        <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </>
    ),
    message: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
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
});

/* Inline error text — CSS keyframe via Tailwind arbitrary animation */
const ErrorText = memo(({ error, touched }) => {
  if (!error || !touched) return null;
  return (
    <p
      className="text-[10px] text-red-500 mt-0.5 ml-0.5 font-medium"
      style={{ animation: "bannerSlideDown 0.15s ease-out both" }}
    >
      {error}
    </p>
  );
});

const cn = (...args) => args.filter(Boolean).join(" ");

const inputClass =
  "h-11 w-full rounded-lg border bg-slate-50 px-3 text-sm text-slate-900 outline-none transition focus:ring-4";

export default function Banner() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const countryDropRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (
        countryDropRef.current &&
        !countryDropRef.current.contains(e.target)
      ) {
        setCountryOpen(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.includes(countrySearch),
  );

  const validateField = useCallback(
    (name, value) => {
      const rules = VALIDATION_RULES[name];
      if (!rules) return "";

      if (name === "phone" || name === "mobile") {
        if (!value) return VALIDATION_RULES.phone.messages.required;
        if (!selectedCountry.pattern.test(value))
          return VALIDATION_RULES.phone.messages.invalid;
        return "";
      }

      if (name === "service") return value ? "" : "Please select a service";

      if (rules.required && !value.trim()) return rules.messages.required;
      if (rules.minLength && value.trim().length < rules.minLength)
        return rules.messages.minLength;
      if (rules.maxLength && value.trim().length > rules.maxLength)
        return rules.messages.maxLength;
      if (rules.pattern && !rules.pattern.test(value.trim()))
        return rules.messages.pattern;

      return "";
    },
    [selectedCountry],
  );

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;

      if (name === "phone" || name === "mobile") {
        const numericValue = value.replace(/\D/g, "");
        if (numericValue.length <= selectedCountry.length) {
          setFormData((prev) => ({ ...prev, [name]: numericValue }));
        }
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }

      if (success) setSuccess("");
      if (error) setError("");

      setTouched((prev) => {
        const newTouched = { ...prev, [name]: true };
        const errorMsg = validateField(
          name,
          name === "phone" || name === "mobile"
            ? value.replace(/\D/g, "")
            : value,
        );
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: newTouched[name] ? errorMsg : prevErrors[name],
        }));
        return newTouched;
      });
    },
    [success, error, selectedCountry, validateField],
  );

  const handleBlur = useCallback(
    (e) => {
      const { name, value } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    },
    [validateField],
  );

  const handleCountrySelect = useCallback((country) => {
    setSelectedCountry(country);
    setCountryOpen(false);
    setCountrySearch("");
    setFormData((prev) => ({ ...prev, phone: "" }));
    setErrors((prev) => ({ ...prev, phone: "" }));
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    const newTouched = {};
    ["name", "email", "phone", "service"].forEach((key) => {
      newTouched[key] = true;
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) newErrors[key] = errorMsg;
    });
    setErrors(newErrors);
    setTouched(newTouched);
    return Object.keys(newErrors).length === 0;
  }, [formData, validateField]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch(
        "https://api.marketing.cloudedata.com/api/public/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: `${selectedCountry.code}${formData.phone}`,
            product: formData.service,
            message: formData.message || "No message provided",
            country: selectedCountry.name,
          }),
        },
      );
      const data = await response.json();

      if (data.success) {
        setSuccess(
          "Thank you! Your demo request has been submitted. Our team will contact you soon.",
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
        setErrors({});
        setTouched({});
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError(
        "Network error. Please check your connection or try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  const getBorderClass = (fieldName) => {
    if (errors[fieldName] && touched[fieldName])
      return "border-red-400 focus:border-red-500 focus:bg-white focus:ring-red-100";
    if (touched[fieldName] && !errors[fieldName] && formData[fieldName])
      return "border-emerald-400 focus:border-emerald-500 focus:bg-white focus:ring-emerald-100";
    return "border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-indigo-100";
  };

  return (
    <section className="relative isolate w-full overflow-hidden bg-slate-950">
      {/* Keyframes injected once via <style> — scoped names, no global CSS edit */}
      <style>{`
        @keyframes bannerSlideDown {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bannerFadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .banner-custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .banner-custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .banner-custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 10px;
        }
      `}</style>

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-35"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=80")',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(34,197,94,0.28),transparent_32%),linear-gradient(120deg,rgba(15,23,42,0.98),rgba(15,23,42,0.84)_45%,rgba(30,64,175,0.8))]" />

      <div className="mx-auto grid min-h-[680px] w-full max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        {/* Left Content */}
        <div className="min-w-0 text-white">
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-100 shadow-sm backdrop-blur">
            <Icon name="cloud" size={15} className="shrink-0" />
            <span className="truncate">Secure Tally access from anywhere</span>
          </div>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
            Tally on Cloud for fast, secure and always-ready business accounting
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            Run TallyPrime on high-performance cloud servers with multi-user
            access, automatic backups and expert support, so your team can work
            smoothly from office, home or branch locations.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-xl border border-emerald-300/30 bg-emerald-400/15 px-4 py-3 backdrop-blur">
              <p className="text-xs font-semibold uppercase text-emerald-100">
                Starting from
              </p>
              <p className="mt-1 text-3xl font-extrabold text-white">
                Rs.299
                <span className="text-sm font-semibold text-emerald-100">
                  {" "}
                  / month
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm text-slate-100 sm:flex sm:flex-wrap">
              {[
                "99.9% uptime",
                "Daily backup",
                "Bank-grade security",
                "Quick setup",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Icon
                    name="checkCircle"
                    size={15}
                    className="shrink-0 text-emerald-300"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <Icon name="server" size={22} className="text-emerald-300" />
              <p className="mt-3 text-sm font-semibold">Cloud Server</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                Optimized for TallyPrime performance.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <Icon name="shield" size={22} className="text-sky-300" />
              <p className="mt-3 text-sm font-semibold">Data Protection</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                Encrypted access with regular backups.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <Icon name="lock" size={22} className="text-amber-300" />
              <p className="mt-3 text-sm font-semibold">Any Device</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                Use Tally from desktop or laptop.
              </p>
            </div>
          </div>
        </div>

        {/* Right Card – Demo Form */}
        <div className="ms-5 min-w-0 lg:justify-self-end">
          <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-xl rounded-2xl border border-white/20 bg-white p-4 shadow-2xl shadow-slate-950/30 sm:p-6 lg:p-7"
            noValidate
          >
            <div className="flex items-center gap-3 mb-4">
              <div>
                <p className="text-sm font-semibold uppercase text-indigo-600">
                  Book a Free Demo
                </p>
              </div>
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Get your Tally cloud plan
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 mb-5">
              Share your details and our cloud expert will help you choose the
              right setup.
            </p>

            {/* Feedback — plain conditional, inline animation */}
            {success && (
              <div
                className="mb-4 flex items-start gap-2 rounded-xl bg-green-50 border border-green-200 p-3 text-sm text-green-800"
                style={{ animation: "bannerFadeIn 0.2s ease-out both" }}
              >
                <Icon name="check" size={16} className="shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}
            {error && (
              <div
                className="mb-4 flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-800"
                style={{ animation: "bannerFadeIn 0.2s ease-out both" }}
              >
                <Icon name="alert" size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Name */}
              <div className="min-w-0">
                <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold text-slate-600">
                  <Icon name="user" size={12} /> Full name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    className={cn(inputClass, getBorderClass("name"), "pr-8")}
                    autoComplete="name"
                  />
                  {touched.name && !errors.name && formData.name && (
                    <Icon
                      name="check"
                      size={14}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-500"
                    />
                  )}
                  {errors.name && touched.name && (
                    <Icon
                      name="alert"
                      size={14}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-red-400"
                    />
                  )}
                </div>
                <ErrorText error={errors.name} touched={touched.name} />
              </div>

              {/* Email */}
              <div className="min-w-0">
                <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold text-slate-600">
                  <Icon name="mail" size={12} /> Email address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@company.com"
                    className={cn(inputClass, getBorderClass("email"), "pr-8")}
                    autoComplete="email"
                  />
                  {touched.email && !errors.email && formData.email && (
                    <Icon
                      name="check"
                      size={14}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-500"
                    />
                  )}
                  {errors.email && touched.email && (
                    <Icon
                      name="alert"
                      size={14}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-red-400"
                    />
                  )}
                </div>
                <ErrorText error={errors.email} touched={touched.email} />
              </div>

              {/* Phone */}
              <div className="min-w-0">
                <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold text-slate-600">
                  <Icon name="phone" size={12} /> Phone number *
                </label>
                <div className="flex gap-1.5">
                  <div className="relative" ref={countryDropRef}>
                    <button
                      type="button"
                      onClick={() => {
                        setCountryOpen(!countryOpen);
                        setCountrySearch("");
                      }}
                      className={cn(
                        "h-11 px-2 rounded-lg text-xs font-medium flex items-center gap-1 transition-all duration-200 flex-shrink-0 bg-slate-50 border",
                        countryOpen
                          ? "border-indigo-500 bg-white ring-2 ring-indigo-100"
                          : "border-slate-200 hover:border-slate-300",
                      )}
                      style={{ minWidth: "82px" }}
                      aria-expanded={countryOpen}
                      aria-haspopup="listbox"
                    >
                      <FlagIcon countryCode={selectedCountry.countryCode} />
                      <span className="text-slate-700 hidden sm:inline text-[11px]">
                        {selectedCountry.code}
                      </span>
                      <Icon
                        name="chevron"
                        size={10}
                        className={cn(
                          "text-slate-400 transition-transform duration-200",
                          countryOpen && "rotate-180",
                        )}
                      />
                    </button>

                    {countryOpen && (
                      <div
                        className="absolute z-50 left-0 mt-1.5 w-56 rounded-xl overflow-hidden border border-slate-200 shadow-2xl bg-white"
                        style={{
                          animation: "bannerFadeIn 0.15s ease-out both",
                        }}
                      >
                        <div className="p-1.5 border-b border-slate-100">
                          <div className="relative">
                            <Icon
                              name="search"
                              size={11}
                              className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                              type="text"
                              value={countrySearch}
                              onChange={(e) => setCountrySearch(e.target.value)}
                              placeholder="Search..."
                              className="w-full pl-6 pr-2 py-1.5 rounded-md text-xs text-slate-700 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-300"
                              autoFocus
                            />
                          </div>
                        </div>
                        <div className="p-1 max-h-40 overflow-y-auto banner-custom-scrollbar">
                          {filteredCountries.map((country) => {
                            const isSelected =
                              selectedCountry.code === country.code &&
                              selectedCountry.name === country.name;
                            return (
                              <button
                                key={`${country.code}-${country.name}`}
                                type="button"
                                onClick={() => handleCountrySelect(country)}
                                className={cn(
                                  "w-full text-left px-2 py-1.5 rounded-md text-xs transition-all duration-150 font-medium flex items-center gap-2",
                                  isSelected
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-600 hover:bg-slate-50",
                                )}
                              >
                                <FlagIcon countryCode={country.countryCode} />
                                <span className="flex-1 truncate">
                                  {country.name}
                                </span>
                                <span className="text-slate-400 text-[10px] font-mono">
                                  {country.code}
                                </span>
                                {isSelected && (
                                  <Icon
                                    name="check"
                                    size={11}
                                    className="text-indigo-600 flex-shrink-0"
                                  />
                                )}
                              </button>
                            );
                          })}
                          {filteredCountries.length === 0 && (
                            <div className="px-2 py-3 text-center text-slate-400 text-xs">
                              No countries found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative flex-1">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={`${selectedCountry.length} digits`}
                      className={cn(
                        "h-11 w-full rounded-lg border bg-slate-50 px-3 pr-8 text-sm text-slate-900 outline-none transition focus:ring-4",
                        getBorderClass("phone"),
                      )}
                      autoComplete="tel"
                      maxLength={selectedCountry.length}
                    />
                    {touched.phone && !errors.phone && formData.phone && (
                      <Icon
                        name="check"
                        size={14}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-500"
                      />
                    )}
                    {errors.phone && touched.phone && (
                      <Icon
                        name="alert"
                        size={14}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-red-400"
                      />
                    )}
                  </div>
                </div>
                <ErrorText error={errors.phone} touched={touched.phone} />
              </div>

              {/* Service */}
              <div className="min-w-0">
                <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold text-slate-600">
                  <Icon name="package" size={12} /> Choose service *
                </label>
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={cn(
                      "h-11 w-full rounded-lg border bg-slate-50 px-3 pr-8 text-sm outline-none transition appearance-none focus:ring-4",
                      getBorderClass("service"),
                      formData.service ? "text-slate-900" : "text-slate-400",
                    )}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevron"
                    size={14}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                  {touched.service && !errors.service && formData.service && (
                    <Icon
                      name="check"
                      size={14}
                      className="absolute right-7 top-1/2 -translate-y-1/2 text-emerald-500"
                    />
                  )}
                </div>
                <ErrorText error={errors.service} touched={touched.service} />
              </div>

              {/* Message */}
              <div className="min-w-0 sm:col-span-2">
                <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold text-slate-600">
                  <Icon name="message" size={12} /> Message (optional)
                </label>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={4}
                    placeholder="Tell us about users, branches or current Tally setup"
                    className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 pr-12 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                  {formData.message && (
                    <span className="absolute bottom-2 right-3 text-[10px] text-slate-400 font-mono">
                      {formData.message.length}/500
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="animate-pulse">Submitting...</span>
              ) : (
                <>
                  Submit Demo Request
                  <Icon name="arrow" size={17} />
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              No commitment required. We usually respond within business hours.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
