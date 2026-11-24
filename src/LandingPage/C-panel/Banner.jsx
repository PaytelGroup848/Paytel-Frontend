import { useState, useRef, useEffect } from "react";
import axios from "axios";
import clsx from "clsx";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  ShieldCheck,
  Server,
  Zap,
  Headphones,
  Lock,
  Cpu,
  Globe,
  Phone,
  Search,
  ChevronDown,
  Check,
  AlertCircle,
  User,
  Mail,
  Package,
  MessageSquare,
} from "lucide-react";
import FlagIcon from "../FlagIcon";
import { COUNTRIES } from "../countries";
import { VALIDATION_RULES } from "../validationRules";

const benefits = [
  "Free cPanel & WHM included",
  "1‑click app installer (WordPress, Joomla, etc.)",
  "Free SSL certificates & daily backups",
  "24/7 expert support via chat & ticket",
];

const stats = [
  { value: "99.99%", label: "Uptime Guarantee" },
  { value: "450+", label: "Apps 1‑Click Install" },
  { value: "24/7", label: "Technical Support" },
];

const hostingPlans = [
  "cPanel Starter",
  "cPanel Business",
  "cPanel Pro",
  "Reseller Hosting",
  "WordPress Hosting",
];

const INPUT_CLASS =
  "w-full rounded-lg border bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:ring-4";

export default function CpanelBanner() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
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

  // Close country dropdown when clicking outside
  useEffect(() => {
    const closeDropdown = (event) => {
      if (
        countryDropRef.current &&
        !countryDropRef.current.contains(event.target)
      ) {
        setCountryOpen(false);
        setCountrySearch("");
      }
    };

    document.addEventListener("mousedown", closeDropdown);

    return () => {
      document.removeEventListener("mousedown", closeDropdown);
    };
  }, []);

  // Filter countries
  const searchValue = countrySearch.toLowerCase();

  const filteredCountries = COUNTRIES.filter(
    (country) =>
      country.name.toLowerCase().includes(searchValue) ||
      country.code.includes(countrySearch),
  );

  // Field validation
  const validateField = (name, value) => {
    const rules = VALIDATION_RULES[name];

    if (!rules) return "";

    if (name === "phone") {
      if (!value) return rules.messages.required;

      if (!selectedCountry.pattern.test(value)) {
        return rules.messages.invalid;
      }

      return "";
    }

    if (name === "plan") {
      if (!value) return "Please select a hosting plan";
      return "";
    }

    const trimmedValue = value.trim();

    if (rules.required && !trimmedValue) {
      return rules.messages.required;
    }

    if (rules.minLength && trimmedValue.length < rules.minLength) {
      return rules.messages.minLength;
    }

    if (rules.maxLength && trimmedValue.length > rules.maxLength) {
      return rules.messages.maxLength;
    }

    if (rules.pattern && !rules.pattern.test(trimmedValue)) {
      return rules.messages.pattern;
    }

    return "";
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    let updatedValue = value;

    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "");

      if (updatedValue.length <= selectedCountry.length) {
        setForm((prev) => ({
          ...prev,
          [name]: updatedValue,
        }));
      }
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: updatedValue,
      }));
    }

    if (success) setSuccess("");
    if (error) setError("");

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    const errorMessage = validateField(name, updatedValue);

    setErrors((prev) => ({
      ...prev,
      [name]: errorMessage,
    }));
  };

  // Validate on blur
  const handleBlur = (event) => {
    const { name, value } = event.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    const errorMessage = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: errorMessage,
    }));
  };

  // Handle country selection
  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setCountryOpen(false);
    setCountrySearch("");

    setForm((prev) => ({
      ...prev,
      phone: "",
    }));

    setErrors((prev) => ({
      ...prev,
      phone: "",
    }));
  };

  // Validate complete form
  const validateForm = () => {
    const newErrors = {};
    const newTouched = {};

    ["name", "email", "phone", "plan"].forEach((key) => {
      newTouched[key] = true;

      const errorMessage = validateField(key, form[key]);

      if (errorMessage) {
        newErrors[key] = errorMessage;
      }
    });

    setErrors(newErrors);
    setTouched(newTouched);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await axios.post(
        "https://api.marketing.cloudedata.com/api/public/submit",
        {
          name: form.name,
          email: form.email,
          phone: `${selectedCountry.code}${form.phone}`,
          product: form.plan,
          message: form.message || "No additional message",
          country: selectedCountry.name,
        },
      );

      if (response.data.success) {
        setSuccess(
          "Thank you! Our hosting experts will contact you shortly with a tailored cPanel solution.",
        );

        setForm({
          name: "",
          email: "",
          phone: "",
          plan: "",
          message: "",
        });

        setErrors({});
        setTouched({});
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Input border styling
  const getBorderClass = (fieldName) => {
    if (errors[fieldName] && touched[fieldName]) {
      return "border-red-400 focus:border-red-500 focus:ring-red-100";
    }

    if (touched[fieldName] && !errors[fieldName] && form[fieldName]) {
      return "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-100";
    }

    return "border-slate-300 focus:border-blue-500 focus:ring-blue-100";
  };

  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/20" />

      <div className="relative mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase text-blue-600 shadow-sm">
              <Cloud size={16} />
              <span>cPanel Hosting</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Managed cPanel Hosting
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Built for Speed & Simplicity
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-slate-600">
              Deploy your website on blazing‑fast NVMe servers with
              pre-installed cPanel, free SSL, automatic backups, and 1-click app
              installs. Perfect for freelancers, agencies, and small businesses.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={18} className="shrink-0 text-blue-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid max-w-md grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-extrabold text-slate-800">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <a
                href="/pricing"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition-all hover:shadow-xl"
              >
                View Hosting Plans
                <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex flex-col gap-6">
            {/* Hero illustration placeholder */}
            <div className="relative mx-auto w-full max-w-xs overflow-hidden rounded-2xl shadow-2xl lg:max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />

              <div className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-sm font-bold text-white">
                Easy cPanel Management
              </div>
            </div>

            {/* Lead capture form */}
            <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/60 sm:p-8">
              {/* Form heading */}
              <div className="mb-2 flex items-center gap-3">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Get Your Free cPanel Demo
                  </h3>
                </div>
              </div>

              <p className="mb-6 mt-1 text-sm text-slate-600">
                Fill in the details and a hosting specialist will reach out
                within 1 business hour.
              </p>

              {/* Success message */}
              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800"
                >
                  <Check size={16} className="mt-0.5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {/* Error message */}
              {error && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Name */}
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
                    <User size={13} />
                    Full Name *
                  </label>

                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John Doe"
                      className={clsx(
                        INPUT_CLASS,
                        getBorderClass("name"),
                        "pr-10",
                      )}
                      autoComplete="name"
                    />

                    {touched.name && !errors.name && form.name && (
                      <Check
                        size={15}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500"
                      />
                    )}

                    {errors.name && touched.name && (
                      <AlertCircle
                        size={15}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-red-400"
                      />
                    )}
                  </div>

                  {errors.name && touched.name && (
                    <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
                    <Mail size={13} />
                    Work Email *
                  </label>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="john@company.com"
                      className={clsx(
                        INPUT_CLASS,
                        getBorderClass("email"),
                        "pr-10",
                      )}
                      autoComplete="email"
                    />

                    {touched.email && !errors.email && form.email && (
                      <Check
                        size={15}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500"
                      />
                    )}

                    {errors.email && touched.email && (
                      <AlertCircle
                        size={15}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-red-400"
                      />
                    )}
                  </div>

                  {errors.email && touched.email && (
                    <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone with country code */}
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
                    <Phone size={13} />
                    Phone Number *
                  </label>

                  <div className="flex gap-2">
                    {/* Country selector */}
                    <div className="relative" ref={countryDropRef}>
                      <button
                        type="button"
                        onClick={() => {
                          setCountryOpen((prev) => !prev);
                          setCountrySearch("");
                        }}
                        aria-expanded={countryOpen}
                        aria-haspopup="listbox"
                        aria-label="Select country code"
                        className={clsx(
                          "flex h-[42px] flex-shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium transition-colors",
                          "bg-slate-50",
                          countryOpen
                            ? "border-blue-500 ring-2 ring-blue-100"
                            : "border-slate-300 hover:border-slate-400",
                        )}
                        style={{ minWidth: "90px" }}
                      >
                        <FlagIcon countryCode={selectedCountry.countryCode} />

                        <span className="hidden text-xs text-slate-700 sm:inline">
                          {selectedCountry.code}
                        </span>

                        <ChevronDown
                          size={12}
                          className={clsx(
                            "text-slate-400 transition-transform",
                            countryOpen && "rotate-180",
                          )}
                        />
                      </button>

                      {countryOpen && (
                        <div className="absolute left-0 z-50 mt-1.5 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
                          <div className="border-b border-slate-100 p-2">
                            <div className="relative">
                              <Search
                                size={12}
                                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                              />

                              <input
                                type="text"
                                value={countrySearch}
                                onChange={(event) =>
                                  setCountrySearch(event.target.value)
                                }
                                placeholder="Search country..."
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-7 pr-2.5 text-xs text-slate-700 focus:border-blue-300 focus:outline-none"
                                autoFocus
                              />
                            </div>
                          </div>

                          <div
                            className="max-h-48 overflow-y-auto p-1"
                            role="listbox"
                            aria-label="Countries"
                          >
                            {filteredCountries.map((country) => {
                              const isSelected =
                                selectedCountry.code === country.code &&
                                selectedCountry.name === country.name;

                              return (
                                <button
                                  key={`${country.code}-${country.name}`}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => handleCountrySelect(country)}
                                  className={clsx(
                                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors",
                                    isSelected
                                      ? "bg-blue-50 text-blue-700"
                                      : "text-slate-600 hover:bg-slate-50",
                                  )}
                                >
                                  <FlagIcon countryCode={country.countryCode} />

                                  <span className="flex-1 truncate">
                                    {country.name}
                                  </span>

                                  <span className="font-mono text-xs text-slate-400">
                                    {country.code}
                                  </span>

                                  {isSelected && (
                                    <Check
                                      size={13}
                                      className="flex-shrink-0 text-blue-600"
                                    />
                                  )}
                                </button>
                              );
                            })}

                            {filteredCountries.length === 0 && (
                              <div className="px-3 py-4 text-center text-xs text-slate-400">
                                No countries found
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Phone input */}
                    <div className="relative flex-1">
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={`${selectedCountry.length} digits`}
                        className={clsx(
                          "w-full rounded-lg border bg-slate-50 py-3 pr-10 text-sm text-slate-900 outline-none transition focus:ring-4",
                          getBorderClass("phone"),
                        )}
                        autoComplete="tel"
                        maxLength={selectedCountry.length}
                      />

                      {touched.phone && !errors.phone && form.phone && (
                        <Check
                          size={15}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
                        />
                      )}

                      {errors.phone && touched.phone && (
                        <AlertCircle
                          size={15}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400"
                        />
                      )}
                    </div>
                  </div>

                  {errors.phone && touched.phone && (
                    <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Hosting plan */}
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
                    <Package size={13} />
                    Select Hosting Plan *
                  </label>

                  <div className="relative">
                    <select
                      name="plan"
                      value={form.plan}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={clsx(
                        "w-full appearance-none rounded-lg border bg-slate-50 px-4 py-3 text-sm outline-none transition focus:ring-4",
                        getBorderClass("plan"),
                        form.plan ? "text-slate-900" : "text-slate-400",
                      )}
                    >
                      <option value="" disabled>
                        Choose your plan
                      </option>

                      {hostingPlans.map((plan) => (
                        <option key={plan} value={plan}>
                          {plan}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    {touched.plan && !errors.plan && form.plan && (
                      <Check
                        size={15}
                        className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-emerald-500"
                      />
                    )}
                  </div>

                  {errors.plan && touched.plan && (
                    <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
                      {errors.plan}
                    </p>
                  )}
                </div>

                {/* Additional message */}
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
                    <MessageSquare size={13} />
                    Additional Requirements
                  </label>

                  <div className="relative">
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={3}
                      placeholder="E.g., number of websites, expected traffic, special needs..."
                      className="w-full resize-none rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />

                    {form.message && (
                      <span className="absolute bottom-2 right-3 font-mono text-[10px] text-slate-400">
                        {form.message.length}/500
                      </span>
                    )}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-slate-300 transition-colors hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      Request My Demo
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              </form>

              {/* Trust badges */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-slate-200 pt-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-blue-600" />
                  <span>256‑bit SSL</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Zap size={15} className="text-blue-600" />
                  <span>NVMe Storage</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Headphones size={15} className="text-blue-600" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom feature ribbon */}
      <div className="border-t border-slate-200 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 py-4 text-sm font-semibold text-slate-700 sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Server size={17} className="text-blue-600" />
            Instant cPanel Setup
          </div>

          <div className="flex items-center gap-2">
            <Lock size={17} className="text-blue-600" />
            Free SSL & Backups
          </div>

          <div className="flex items-center gap-2">
            <Globe size={17} className="text-blue-600" />
            30‑Day Money‑Back
          </div>

          <div className="flex items-center gap-2">
            <Cpu size={17} className="text-blue-600" />
            Unlimited Bandwidth
          </div>
        </div>
      </div>
    </section>
  );
}
