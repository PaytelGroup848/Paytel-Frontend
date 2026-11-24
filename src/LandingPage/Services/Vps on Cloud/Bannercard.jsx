import { useState, useCallback, useRef, useEffect, memo } from "react";

/* ─────────────────────────────────────────────
   Fonts — REMOVED dynamic injection.
   DM Sans / JetBrains Mono ko root layout ya
   index.html ke <head> me load karo (preconnect +
   preload ke saath). Ab fallback system fonts
   use ho rahe hain — zero render-blocking.
   ───────────────────────────────────────────── */
const FONT = "'DM Sans', 'Inter', system-ui, -apple-system, sans-serif";
const MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

/* ─────────────────────────────────────────────
   Data
   ───────────────────────────────────────────── */
const COUNTRIES = [
  {
    name: "India",
    code: "+91",
    countryCode: "IN",
    length: 10,
    pattern: /^[6-9]/,
  },
  { name: "USA", code: "+1", countryCode: "US", length: 10, pattern: /^[2-9]/ },
  { name: "UK", code: "+44", countryCode: "GB", length: 10, pattern: /^[1-9]/ },
  { name: "UAE", code: "+971", countryCode: "AE", length: 9, pattern: /^5/ },
  {
    name: "Australia",
    code: "+61",
    countryCode: "AU",
    length: 9,
    pattern: /^[2-9]/,
  },
  {
    name: "Canada",
    code: "+1",
    countryCode: "CA",
    length: 10,
    pattern: /^[2-9]/,
  },
  {
    name: "Germany",
    code: "+49",
    countryCode: "DE",
    length: 10,
    pattern: /^[1-9]/,
  },
  {
    name: "Singapore",
    code: "+65",
    countryCode: "SG",
    length: 8,
    pattern: /^[3689]/,
  },
  {
    name: "Bangladesh",
    code: "+880",
    countryCode: "BD",
    length: 10,
    pattern: /^1/,
  },
  { name: "Nepal", code: "+977", countryCode: "NP", length: 10, pattern: /^9/ },
  {
    name: "Sri Lanka",
    code: "+94",
    countryCode: "LK",
    length: 9,
    pattern: /^7/,
  },
  {
    name: "Pakistan",
    code: "+92",
    countryCode: "PK",
    length: 10,
    pattern: /^3/,
  },
  {
    name: "Saudi Arabia",
    code: "+966",
    countryCode: "SA",
    length: 9,
    pattern: /^5/,
  },
  {
    name: "France",
    code: "+33",
    countryCode: "FR",
    length: 9,
    pattern: /^[1-9]/,
  },
  {
    name: "Japan",
    code: "+81",
    countryCode: "JP",
    length: 10,
    pattern: /^[0-9]/,
  },
  {
    name: "Malaysia",
    code: "+60",
    countryCode: "MY",
    length: 9,
    pattern: /^[1-9]/,
  },
  {
    name: "South Africa",
    code: "+27",
    countryCode: "ZA",
    length: 9,
    pattern: /^[1-9]/,
  },
];

const SERVICE_OPTIONS = [
  "Vps on Cloud",
  "wordpress",
  "Busy on Cloud",
  "Marg on Cloud",
  "Tally on Cloud",
  "School CRM",
  "Restaurant Management",
];

const IMAGE_HOLD_MS = 4500;
const CARD_HOLD_MS = 12000;

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 14, className = "" }) => {
  const paths = {
    arrow: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    headphones: (
      <path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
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
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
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

/* ─────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────── */
function FlagEmoji({ code = "IN" }) {
  const emoji = code
    .toUpperCase()
    .split("")
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join("");
  return <span style={{ fontSize: 15, lineHeight: 1 }}>{emoji}</span>;
}

function validateField(name, value, country) {
  switch (name) {
    case "name":
      if (!value.trim()) return "Full name is required";
      if (value.trim().length < 2) return "At least 2 characters";
      if (value.trim().length > 80) return "Too long";
      return "";
    case "email":
      if (!value.trim()) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Enter a valid email";
      return "";
    case "mobile":
      if (!value) return "Phone number is required";
      if (value.length !== country.length)
        return `Enter a ${country.length}-digit number for ${country.name}`;
      if (!country.pattern.test(value))
        return "Invalid number for this country";
      return "";
    case "service":
      if (!value) return "Please select a service";
      return "";
    default:
      return "";
  }
}

const cn = (...args) => args.filter(Boolean).join(" ");


const ErrorText = memo(({ error, touched }) => {
  if (!error || !touched) return null;
  return (
    <p
      className="mt-0.5 text-[10px] font-medium text-red-500"
      style={{ animation: "quoteFormSlideDown 0.15s ease-out both" }}
    >
      {error}
    </p>
  );
});

/* ─────────────────────────────────────────────
   Image view
   ───────────────────────────────────────────── */
function ImageView({ onShowForm }) {
  return (
    <button
      type="button"
      aria-label="Open quote form"
      onClick={onShowForm}
      className="h-full w-full block focus:outline-none"
    >
      <img
        src="/vpsWEB.webp"
        alt="Global data center server racks"
        className="h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
    </button>
  );
}

/* ─────────────────────────────────────────────
   Form card
   ───────────────────────────────────────────── */
function FormCard({ onShowImage, onInteract }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "",
    message: "",
  });
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setCountryOpen(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.includes(countrySearch),
  );

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      onInteract();
      let val = value;
      if (name === "mobile")
        val = value.replace(/\D/g, "").slice(0, country.length);
      setForm((p) => ({ ...p, [name]: val }));
      setSuccess("");
      setApiError("");
      setTouched((p) => ({ ...p, [name]: true }));
      setErrors((p) => ({
        ...p,
        [name]: validateField(name, val, country),
      }));
    },
    [country, onInteract],
  );

  const handleBlur = useCallback(
    (e) => {
      const { name, value } = e.target;
      setTouched((p) => ({ ...p, [name]: true }));
      setErrors((p) => ({
        ...p,
        [name]: validateField(name, value, country),
      }));
    },
    [country],
  );

  const handleCountrySelect = useCallback(
    (c) => {
      setCountry(c);
      setCountryOpen(false);
      setCountrySearch("");
      setForm((p) => ({ ...p, mobile: "" }));
      setErrors((p) => ({ ...p, mobile: "" }));
      onInteract();
    },
    [onInteract],
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    onInteract();
    const fields = ["name", "email", "mobile", "service"];
    const newErrors = {};
    const newTouched = {};
    fields.forEach((k) => {
      newTouched[k] = true;
      const err = validateField(k, form[k], country);
      if (err) newErrors[k] = err;
    });
    setErrors(newErrors);
    setTouched(newTouched);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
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
            phone: `${country.code}${form.mobile}`,
            product: form.service,
            message: form.message || "No message provided",
            country: country.name,
          }),
        },
      );
      const data = await response.json();
      if (data.success) {
        setSuccess("Thank you! Our experts will reach you shortly.");
        setForm({ name: "", email: "", mobile: "", service: "", message: "" });
        setErrors({});
        setTouched({});
      } else {
        setApiError("Submission failed. Please try again.");
      }
    } catch {
      setApiError("Network error. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const state = (f) => {
    if (errors[f] && touched[f]) return "err";
    if (touched[f] && !errors[f] && form[f]) return "ok";
    return "idle";
  };

  const borderCls = (f) =>
    cn(
      "border transition-all duration-150",
      state(f) === "err" && "border-red-400 ring-2 ring-red-100",
      state(f) === "ok" && "border-emerald-400 ring-2 ring-emerald-100",
      state(f) === "idle" &&
        "border-slate-200 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100",
    );

  const baseInput =
    "h-11 w-full rounded-xl bg-slate-50 px-3 pr-9 text-[13px] font-medium text-slate-900 outline-none placeholder:text-slate-400 focus:bg-white transition-colors duration-150";

  return (
    <form
      className="flex h-full flex-col overflow-y-auto rounded-2xl bg-white/95 backdrop-blur-md p-4 sm:p-6 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-900/5 banner-form-scrollbar"
      style={{ fontFamily: FONT }}
      onSubmit={handleSubmit}
      onFocus={onInteract}
      onPointerDown={onInteract}
    >
      {/* Header */}
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
            Free Consultation
          </span>
        </div>
        <button
          type="button"
          onClick={onShowImage}
          className="text-[11px] font-semibold text-slate-400 transition hover:text-slate-600"
        >
          View image
        </button>
      </div>

      <h2 className="mt-4 text-[clamp(1.1rem,2.5vw,1.55rem)] font-bold leading-tight text-slate-900">
        Find your perfect VPS
      </h2>
      <p className="mt-1.5 mb-3 text-[12.5px] font-normal leading-relaxed text-slate-500">
        Share your requirements and our team will recommend the best plan.
      </p>

      {/* Alerts — plain conditional, inline CSS animation */}
      {success && (
        <div
          className="mb-3 flex gap-2.5 rounded-xl border border-green-200 bg-green-50 p-2.5 text-[12.5px] text-green-800"
          style={{ animation: "quoteFormFadeIn 0.2s ease-out both" }}
        >
          <Icon name="check" size={15} className="mt-0.5 shrink-0" />
          {success}
        </div>
      )}
      {apiError && (
        <div
          className="mb-3 flex gap-2.5 rounded-xl border border-red-200 bg-red-50 p-2.5 text-[12.5px] text-red-800"
          style={{ animation: "quoteFormFadeIn 0.2s ease-out both" }}
        >
          <Icon name="alert" size={15} className="mt-0.5 shrink-0" />
          {apiError}
        </div>
      )}

      {/* Fields */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Name */}
        <div className="min-w-0">
          <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <Icon name="user" size={11} /> Full name *
          </label>
          <div className={cn("relative rounded-xl", borderCls("name"))}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Aryan Sharma"
              autoComplete="name"
              className={baseInput}
            />
            {state("name") === "ok" && (
              <Icon
                name="check"
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
              />
            )}
            {state("name") === "err" && (
              <Icon
                name="alert"
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400"
              />
            )}
          </div>
          <ErrorText error={errors.name} touched={touched.name} />
        </div>

        {/* Email */}
        <div className="min-w-0">
          <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <Icon name="mail" size={11} /> Email *
          </label>
          <div className={cn("relative rounded-xl", borderCls("email"))}>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="aryan@company.com"
              autoComplete="email"
              className={baseInput}
            />
            {state("email") === "ok" && (
              <Icon
                name="check"
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
              />
            )}
            {state("email") === "err" && (
              <Icon
                name="alert"
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400"
              />
            )}
          </div>
          <ErrorText error={errors.email} touched={touched.email} />
        </div>

        {/* Phone + Country */}
        <div className="min-w-0">
          <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <Icon name="phone" size={11} /> Phone *
          </label>
          <div className="flex gap-1.5">
            <div className="relative flex-shrink-0" ref={dropRef}>
              <button
                type="button"
                onClick={() => {
                  setCountryOpen((o) => !o);
                  setCountrySearch("");
                  onInteract();
                }}
                className={cn(
                  "flex h-11 items-center gap-1.5 rounded-xl border bg-slate-50 px-2.5 text-[12px] font-semibold text-slate-700 transition",
                  countryOpen
                    ? "border-indigo-400 bg-white ring-2 ring-indigo-100"
                    : "border-slate-200 hover:border-slate-300",
                )}
                style={{ minWidth: 78 }}
                aria-expanded={countryOpen}
                aria-haspopup="listbox"
              >
                <FlagEmoji code={country.countryCode} />
                <span className="hidden font-mono text-[11px] text-slate-600 sm:inline">
                  {country.code}
                </span>
                <Icon
                  name="chevron"
                  size={10}
                  className={cn(
                    "text-slate-400 transition-transform",
                    countryOpen && "rotate-180",
                  )}
                />
              </button>

              {/* Dropdown — plain conditional + inline CSS animation */}
              {countryOpen && (
                <div
                  className="absolute left-0 top-[calc(100%+6px)] z-50 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                  style={{ animation: "quoteFormFadeIn 0.12s ease-out both" }}
                >
                  <div className="border-b border-slate-100 p-2">
                    <div className="relative">
                      <Icon
                        name="search"
                        size={11}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        autoFocus
                        type="text"
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        placeholder="Search..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-7 pr-2.5 text-[12px] outline-none focus:border-indigo-300"
                        style={{ fontFamily: FONT }}
                      />
                    </div>
                  </div>
                  <div className="max-h-44 overflow-y-auto p-1 banner-custom-scrollbar">
                    {filteredCountries.map((c) => (
                      <button
                        key={`${c.code}-${c.name}`}
                        type="button"
                        onClick={() => handleCountrySelect(c)}
                        className={cn(
                          "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition",
                          country.name === c.name
                            ? "bg-indigo-50 text-indigo-700"
                            : "text-slate-600 hover:bg-slate-50",
                        )}
                        style={{ fontFamily: FONT }}
                      >
                        <FlagEmoji code={c.countryCode} />
                        <span className="flex-1 truncate">{c.name}</span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {c.code}
                        </span>
                        {country.name === c.name && (
                          <Icon
                            name="check"
                            size={10}
                            className="text-indigo-600"
                          />
                        )}
                      </button>
                    ))}
                    {filteredCountries.length === 0 && (
                      <p className="py-3 text-center text-[12px] text-slate-400">
                        No results
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div
              className={cn("relative flex-1 rounded-xl", borderCls("mobile"))}
            >
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={`${country.length} digits`}
                inputMode="numeric"
                maxLength={country.length}
                className={cn(baseInput, "pr-14")}
              />
              {state("mobile") === "ok" && (
                <Icon
                  name="check"
                  size={13}
                  className="absolute right-8 top-1/2 -translate-y-1/2 text-emerald-500"
                />
              )}
              {state("mobile") === "err" && (
                <Icon
                  name="alert"
                  size={13}
                  className="absolute right-8 top-1/2 -translate-y-1/2 text-red-400"
                />
              )}
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-slate-400"
                style={{ fontFamily: MONO }}
              >
                {form.mobile.length}/{country.length}
              </span>
            </div>
          </div>
          <ErrorText error={errors.mobile} touched={touched.mobile} />
        </div>

        {/* Service */}
        <div className="min-w-0">
          <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <Icon name="package" size={11} /> Service *
          </label>
          <div className={cn("relative rounded-xl", borderCls("service"))}>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(
                baseInput,
                "appearance-none pr-8",
                !form.service && "text-slate-400",
              )}
              style={{ fontFamily: FONT }}
            >
              <option value="" disabled>
                Select a service
              </option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <Icon
              name="chevron"
              size={13}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            {state("service") === "ok" && (
              <Icon
                name="check"
                size={13}
                className="absolute right-7 top-1/2 -translate-y-1/2 text-emerald-500"
              />
            )}
          </div>
          <ErrorText error={errors.service} touched={touched.service} />
        </div>

        {/* Message */}
        <div className="min-w-0 sm:col-span-2">
          <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <Icon name="message" size={11} />
            Message
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <div className="relative">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={2}
              maxLength={500}
              placeholder="Describe your workload or requirements..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-[13px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              style={{ fontFamily: FONT }}
            />
            {form.message && (
              <span
                className="absolute bottom-2 right-3 text-[9px] text-slate-400"
                style={{ fontFamily: MONO }}
              >
                {form.message.length}/500
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 text-[13.5px] font-bold text-white shadow-lg shadow-indigo-200/60 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl hover:shadow-indigo-300/50 active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        style={{ fontFamily: FONT }}
      >
        {loading ? (
          <span className="animate-pulse">Submitting...</span>
        ) : (
          <>
            Request a free quote <Icon name="arrow" size={16} />
          </>
        )}
      </button>

      {/* Trust badges */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
        {[
          { icon: "globe", text: "Global DCs" },
          { icon: "lock", text: "Encrypted" },
          { icon: "headphones", text: "24/7 Support" },
        ].map(({ icon, text }) => (
          <div
            key={text}
            className="flex flex-col items-center gap-1.5 text-center"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-slate-50">
              <Icon name={icon} size={13} className="text-slate-500" />
            </div>
            <span
              className="text-[10px] font-semibold text-slate-500"
              style={{ fontFamily: FONT }}
            >
              {text}
            </span>
          </div>
        ))}
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────
   Main export — CSS-only image/form transition
   ───────────────────────────────────────────── */
export default function BannerCard() {
  const [view, setView] = useState("image");
  const [userActive, setUserActive] = useState(false);

  const showImage = useCallback(() => {
    setView("image");
    setUserActive(false);
  }, []);

  const showForm = useCallback(() => {
    setView("form");
    setUserActive(false);
  }, []);

  const handleInteract = useCallback(() => {
    setUserActive(true);
  }, []);

  useEffect(() => {
    if (view !== "image") return undefined;
    const timer = window.setTimeout(() => {
      setView("form");
      setUserActive(false);
    }, IMAGE_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [view]);

  useEffect(() => {
    if (view !== "form" || userActive) return undefined;
    const timer = window.setTimeout(() => {
      setView("image");
    }, CARD_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [view, userActive]);

  return (
    <div
      className="relative w-full max-w-[500px] mx-auto h-[540px] sm:h-[600px] rounded-2xl overflow-hidden border border-white/40 bg-white shadow-sm"
      style={{ fontFamily: FONT }}
    >
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes quoteFormSlideDown {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes quoteFormFadeIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes quoteFormViewIn {
          from { opacity: 0; transform: scale(1.03); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes quoteFormFormIn {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .banner-custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .banner-custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .banner-custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 10px;
        }
        .banner-form-scrollbar::-webkit-scrollbar { width: 4px; }
        .banner-form-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .banner-form-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.08);
          border-radius: 10px;
        }
      `}</style>

      {/* Both views mounted; opacity/visibility toggles. No AnimatePresence. */}
      <div
        className="absolute inset-0"
        style={{
          opacity: view === "image" ? 1 : 0,
          transform: view === "image" ? "scale(1)" : "scale(0.97)",
          transition: "opacity 400ms ease-in-out, transform 400ms ease-in-out",
          pointerEvents: view === "image" ? "auto" : "none",
          animation:
            view === "image" ? "quoteFormViewIn 0.5s ease-in-out both" : "none",
        }}
      >
        <ImageView onShowForm={showForm} />
      </div>

      <div
        className="absolute inset-0"
        style={{
          opacity: view === "form" ? 1 : 0,
          transform: view === "form" ? "translateY(0)" : "translateY(-14px)",
          transition: "opacity 400ms ease-in-out, transform 400ms ease-in-out",
          pointerEvents: view === "form" ? "auto" : "none",
          animation:
            view === "form" ? "quoteFormFormIn 0.45s ease-in-out both" : "none",
        }}
      >
        <FormCard onShowImage={showImage} onInteract={handleInteract} />
      </div>
    </div>
  );
}
