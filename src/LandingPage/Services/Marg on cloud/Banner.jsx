import { useState, useCallback, useRef, useEffect, memo } from "react";
import FlagIcon from "../../FlagIcon";
import { COUNTRIES } from "../../countries";
import { VALIDATION_RULES } from "../../validationRules";

const SERVICE_OPTIONS = [
  "Busy on Cloud",
  "Marg on Cloud",
  "Tally on Cloud",
  "School CRM",
  "Restaurant Management",
];

const benefits = [
  "Secure cloud access",
  "Multi-user ERP performance",
  "Daily backup support",
  "Quick setup assistance",
];

const featureCards = [
  {
    icon: "file",
    title: "Billing & GST",
    text: "Run invoicing, reports and tax workflows from a secure cloud setup.",
  },
  {
    icon: "database",
    title: "Inventory Control",
    text: "Access stock, sales and purchase data across office and branch teams.",
  },
  {
    icon: "shield",
    title: "Protected Data",
    text: "Reduce local-system dependency with managed access and backup support.",
  },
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
    file: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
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

/* Shared error text — CSS animation, no AnimatePresence */
const ErrorText = memo(({ error, touched }) => {
  if (!error || !touched) return null;
  return (
    <p className="text-[10px] text-red-400 mt-0.5 ml-0.5 font-medium animate-slideDown">
      {error}
    </p>
  );
});

/* Class helper — replaces clsx */
const cn = (...args) => args.filter(Boolean).join(" ");

const inputClass =
  "w-full px-4 py-2 rounded-xl border bg-slate-800/70 text-white placeholder:text-slate-500 focus:ring-2 transition outline-none text-sm font-medium";

export default function Banner() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "Marg on Cloud",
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

      if (name === "mobile" || name === "phone") {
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

      if (name === "mobile" || name === "phone") {
        const numericValue = value.replace(/\D/g, "");
        if (numericValue.length <= selectedCountry.length) {
          setForm((prev) => ({ ...prev, [name]: numericValue }));
        }
      } else {
        setForm((prev) => ({ ...prev, [name]: value }));
      }

      if (success) setSuccess("");
      if (error) setError("");

      setTouched((prev) => {
        const newTouched = { ...prev, [name]: true };
        const errorMsg = validateField(
          name,
          name === "mobile" || name === "phone"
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
    setForm((prev) => ({ ...prev, mobile: "" }));
    setErrors((prev) => ({ ...prev, mobile: "" }));
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    const newTouched = {};
    ["name", "email", "mobile", "service"].forEach((key) => {
      newTouched[key] = true;
      const errorMsg = validateField(key, form[key]);
      if (errorMsg) newErrors[key] = errorMsg;
    });
    setErrors(newErrors);
    setTouched(newTouched);
    return Object.keys(newErrors).length === 0;
  }, [form, validateField]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      // fetch — replaces axios (~13KB saved)
      const response = await fetch(
        "https://api.marketing.cloudedata.com/api/public/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: `${selectedCountry.code}${form.mobile}`,
            product: form.service,
            message: form.message || "No message provided",
            country: selectedCountry.name,
          }),
        },
      );
      const data = await response.json();

      if (data.success) {
        setSuccess(
          "Thank you! Your demo request has been submitted. Our team will contact you soon.",
        );
        setForm({
          name: "",
          email: "",
          mobile: "",
          service: "Marg on Cloud",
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
      return "border-red-400/60 focus:border-red-400 focus:ring-red-400/20";
    if (touched[fieldName] && !errors[fieldName] && form[fieldName])
      return "border-emerald-400/60 focus:border-emerald-400 focus:ring-emerald-400/20";
    return "border-slate-600/50 focus:border-indigo-400 focus:ring-indigo-400/20";
  };

  return (
    <section className="relative flex items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 px-4 py-12 md:py-24 overflow-hidden">
      {/* Shiny overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-20 w-[36rem] h-[36rem] bg-indigo-800/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] bg-cyan-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[48rem] h-[16rem] bg-gradient-to-r from-indigo-300/10 via-cyan-200/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.05] bg-dot-pattern" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ─── Left Content ─── */}
        <div className="text-center lg:text-left animate-fadeUp">
          <div className="inline-block px-5 py-1.5 bg-white/5 backdrop-blur-md border border-indigo-400/20 text-indigo-300 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase mb-6 shadow-sm">
            Marg on Cloud
          </div>

          <p className="text-lg sm:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 mb-4 leading-relaxed">
            Take control of your accounting with secure, high‑performance cloud
            hosting.
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-4">
            Power Your Business —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Marg on Cloud.
            </span>
          </h1>

          <p className="text-sm text-slate-400 font-medium mb-6">
            Access your Marg software anytime, anywhere, on any device — no
            local installation needed.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-2 gap-3 mb-8 max-w-md mx-auto lg:mx-0">
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs font-semibold text-slate-300"
              >
                <Icon
                  name="checkCircle"
                  size={14}
                  className="shrink-0 text-indigo-400"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <p className="text-sm text-slate-500 font-medium">Starting from</p>
            <div className="flex items-baseline gap-1 justify-center lg:justify-start">
              <span className="text-4xl font-black text-white">₹299.00</span>
              <span className="text-slate-400 font-medium">/user/month</span>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 max-w-2xl mx-auto lg:mx-0">
            {featureCards.map(({ icon, title, text }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-3 backdrop-blur-sm"
              >
                <Icon name={icon} size={18} className="text-indigo-400" />
                <h4 className="mt-2 text-xs font-bold text-white">{title}</h4>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-400">
                  {text}
                </p>
              </div>
            ))}
          </div>

          <a
            href="/contact"
            className="relative inline-flex items-center justify-center px-10 py-4 font-bold text-sm text-slate-800 bg-white rounded-2xl shadow-[0_10px_30px_-5px_rgba(99,102,241,0.4)] transition-all duration-200 hover:shadow-[0_15px_40px_-5px_rgba(99,102,241,0.6)] hover:scale-105 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Now
              <Icon name="arrow" size={16} />
            </span>
          </a>
        </div>

        {/* ─── Right Card — Demo Form ─── */}
        <div className="w-full max-w-sm lg:ml-40 animate-fadeUp animation-delay-200">
          <div className="relative bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

            <div className="relative p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Book a Free Demo
                </h3>
              </div>

              {/* Success / Error — plain conditional, no AnimatePresence */}
              {success && (
                <div className="mb-4 flex items-start gap-2 rounded-xl bg-green-500/20 border border-green-400/50 p-3 text-sm text-green-300 animate-slideDown">
                  <Icon name="check" size={16} className="shrink-0 mt-0.5" />
                  <span>{success}</span>
                </div>
              )}
              {error && (
                <div className="mb-4 flex items-start gap-2 rounded-xl bg-red-500/20 border border-red-400/50 p-3 text-sm text-red-300 animate-slideDown">
                  <Icon name="alert" size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {!success && (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  {/* Name */}
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">
                      <Icon name="user" size={10} /> Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="John Doe"
                        className={cn(
                          inputClass,
                          getBorderClass("name"),
                          "pr-8",
                        )}
                        autoComplete="name"
                      />
                      {touched.name && !errors.name && form.name && (
                        <Icon
                          name="check"
                          size={14}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-400"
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
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">
                      <Icon name="mail" size={10} /> Email Address *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="john@company.com"
                        className={cn(
                          inputClass,
                          getBorderClass("email"),
                          "pr-8",
                        )}
                        autoComplete="email"
                      />
                      {touched.email && !errors.email && form.email && (
                        <Icon
                          name="check"
                          size={14}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-400"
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

                  {/* Mobile with Country Code */}
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">
                      <Icon name="phone" size={10} /> Phone Number *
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
                            "h-[42px] px-2 rounded-xl text-xs font-medium flex items-center gap-1 transition-all duration-200 flex-shrink-0 bg-slate-800/70 border",
                            countryOpen
                              ? "border-indigo-400 ring-2 ring-indigo-400/20"
                              : "border-slate-600/50 hover:border-slate-500",
                          )}
                          style={{ minWidth: "82px" }}
                          aria-expanded={countryOpen}
                          aria-haspopup="listbox"
                        >
                          <FlagIcon countryCode={selectedCountry.countryCode} />
                          <span className="text-slate-300 hidden sm:inline text-[11px]">
                            {selectedCountry.code}
                          </span>
                          <Icon
                            name="chevron"
                            size={10}
                            className={cn(
                              "text-slate-500 transition-transform duration-200",
                              countryOpen && "rotate-180",
                            )}
                          />
                        </button>

                        {/* Dropdown — conditional render, CSS slideDown */}
                        {countryOpen && (
                          <div className="absolute z-50 left-0 mt-1.5 w-56 rounded-xl overflow-hidden border border-slate-600/50 shadow-2xl bg-slate-900 animate-slideDown">
                            <div className="p-1.5 border-b border-slate-700/50">
                              <div className="relative">
                                <Icon
                                  name="search"
                                  size={11}
                                  className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500"
                                />
                                <input
                                  type="text"
                                  value={countrySearch}
                                  onChange={(e) =>
                                    setCountrySearch(e.target.value)
                                  }
                                  placeholder="Search..."
                                  className="w-full pl-6 pr-2 py-1.5 rounded-md text-xs text-white bg-slate-800 border border-slate-600/50 focus:outline-none focus:border-indigo-400 placeholder:text-slate-600"
                                  autoFocus
                                />
                              </div>
                            </div>
                            <div className="p-1 max-h-40 overflow-y-auto custom-scrollbar">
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
                                        ? "bg-indigo-500/20 text-indigo-300"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-slate-200",
                                    )}
                                  >
                                    <FlagIcon
                                      countryCode={country.countryCode}
                                    />
                                    <span className="flex-1 truncate">
                                      {country.name}
                                    </span>
                                    <span className="text-slate-600 text-[10px] font-mono">
                                      {country.code}
                                    </span>
                                    {isSelected && (
                                      <Icon
                                        name="check"
                                        size={11}
                                        className="text-indigo-400 flex-shrink-0"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                              {filteredCountries.length === 0 && (
                                <div className="px-2 py-3 text-center text-slate-500 text-xs">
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
                          name="mobile"
                          value={form.mobile}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder={`${selectedCountry.length} digits`}
                          className={cn(
                            inputClass,
                            "pr-8",
                            getBorderClass("mobile"),
                          )}
                          autoComplete="tel"
                          maxLength={selectedCountry.length}
                        />
                        {touched.mobile && !errors.mobile && form.mobile && (
                          <Icon
                            name="check"
                            size={14}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-400"
                          />
                        )}
                        {errors.mobile && touched.mobile && (
                          <Icon
                            name="alert"
                            size={14}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-red-400"
                          />
                        )}
                      </div>
                    </div>
                    <ErrorText error={errors.mobile} touched={touched.mobile} />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">
                      <Icon name="package" size={10} /> Choose Service *
                    </label>
                    <div className="relative">
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={cn(
                          inputClass,
                          "appearance-none pr-8",
                          getBorderClass("service"),
                        )}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-slate-800 text-white"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                      <Icon
                        name="chevron"
                        size={14}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                      />
                      {touched.service && !errors.service && form.service && (
                        <Icon
                          name="check"
                          size={14}
                          className="absolute right-7 top-1/2 -translate-y-1/2 text-emerald-400"
                        />
                      )}
                    </div>
                    <ErrorText
                      error={errors.service}
                      touched={touched.service}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">
                      <Icon name="message" size={10} /> Message (optional)
                    </label>
                    <div className="relative">
                      <textarea
                        name="message"
                        rows={3}
                        value={form.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Tell us about your requirements..."
                        className="w-full px-4 py-2 rounded-xl border bg-slate-800/70 text-white placeholder:text-slate-500 focus:ring-2 transition outline-none text-sm font-medium resize-none border-slate-600/50 focus:border-indigo-400 focus:ring-indigo-400/20"
                      />
                      {form.message && (
                        <span className="absolute bottom-2 right-3 text-[10px] text-slate-600 font-mono">
                          {form.message.length}/500
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] hover:bg-right text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-500 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {loading ? "Submitting..." : "Submit Demo Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
