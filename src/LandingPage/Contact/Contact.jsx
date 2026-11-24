import { useState, useRef, useEffect } from "react";
import axios from "axios";
import clsx from "clsx";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Building,
  ShieldCheck,
  User,
  Briefcase,
  FileText,
  CheckCircle,
  AlertCircle,
  Search,
  ChevronDown,
  Check,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

import Navbar from "../LandingPageNavbar";
import Footer from "../Footer";
import FlagIcon from "../FlagIcon";
import { COUNTRIES } from "../countries";
import { VALIDATION_RULES } from "../validationRules";
import { Helmet } from "react-helmet-async";

const DEPARTMENTS = [
  "Enterprise Sales",
  "Technical Infrastructure",
  "Billing & Accounting",
  "General Inquiry",
];

const DEPARTMENT_CONTACTS = [
  { label: "Enterprise Sales", email: "sales@cloudedata.com" },
  { label: "Technical Support", email: "support@cloudedata.com" },
  { label: "Billing & Accounting", email: "billing@cloudedata.com" },
  { label: "Corporate Inquiries", email: "info@cloudedata.com" },
];

const INPUT_CLASS =
  "w-full pl-10 pr-10 py-3 rounded-lg text-sm text-gray-800 placeholder:text-gray-400 bg-white border transition-all duration-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 hover:border-gray-300";

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    department: "",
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

  // Close country dropdown on outside click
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

  // Validate individual field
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

    const trimmedValue = (value || "").trim();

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

      if (updatedValue.length > selectedCountry.length) {
        return;
      }
    }

    setForm((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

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

  // Validate field on blur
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

    Object.keys(VALIDATION_RULES).forEach((key) => {
      newTouched[key] = true;

      const errorMessage = validateField(key, form[key] || "");

      if (errorMessage) {
        newErrors[key] = errorMessage;
      }
    });

    setErrors(newErrors);
    setTouched(newTouched);

    return Object.keys(newErrors).length === 0;
  };

  // Submit contact form
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setSuccess("");
    setError("");

    const extraInfo = [
      form.company && `Company: ${form.company}`,
      form.department && `Department: ${form.department}`,
      form.phone && `Phone: ${selectedCountry.code}${form.phone}`,
      `Country: ${selectedCountry.name}`,
    ]
      .filter(Boolean)
      .join(" | ");

    const fullMessage = form.message
      ? `${extraInfo} | Message: ${form.message}`
      : extraInfo || "No additional message";

    try {
      const response = await axios.post(
        "https://api.marketing.cloudedata.com/api/public/submit",
        {
          name: form.name,
          email: form.email,
          phone: `${selectedCountry.code}${form.phone}`,
          product: "Contact Inquiry",
          message: fullMessage,
          country: selectedCountry.name,
        },
      );

      if (response.data.success) {
        setSuccess(
          "Thank you! Your inquiry has been submitted. Our team will respond within 1 business day.",
        );

        setForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          department: "",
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

  // Input border styling
  const getBorderClass = (fieldName) => {
    if (errors[fieldName] && touched[fieldName]) {
      return "border-red-400";
    }

    if (touched[fieldName] && !errors[fieldName] && form[fieldName]) {
      return "border-emerald-400";
    }

    return "border-gray-200";
  };

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-100/50 sm:p-8">
      {/* Header */}
      <div className="mb-2 flex items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Service Request Portal
          </h2>
        </div>
      </div>

      <p className="mb-6 text-sm text-gray-500">
        Fill in your details and our team will respond shortly.
      </p>

      {/* Success message */}
      {success && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle size={18} className="mt-0.5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
        noValidate
      >
        {/* Full Name */}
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
              placeholder="Enter Full Name"
              className={clsx(INPUT_CLASS, getBorderClass("name"))}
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

        {/* Work Email */}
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
              placeholder="name@company.com"
              className={clsx(INPUT_CLASS, getBorderClass("email"))}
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

        {/* Phone Number */}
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
                  "flex h-[42px] flex-shrink-0 items-center gap-1.5 rounded-lg border bg-white px-2.5 text-sm font-medium transition-colors",
                  countryOpen
                    ? "border-blue-600 ring-2 ring-blue-100"
                    : "border-gray-200 hover:border-gray-300",
                )}
                style={{ minWidth: "90px" }}
              >
                <FlagIcon countryCode={selectedCountry.countryCode} />

                <span className="hidden text-xs text-gray-700 sm:inline">
                  {selectedCountry.code}
                </span>

                <ChevronDown
                  size={12}
                  className={clsx(
                    "text-gray-400 transition-transform",
                    countryOpen && "rotate-180",
                  )}
                />
              </button>

              {countryOpen && (
                <div className="absolute left-0 z-50 mt-1.5 w-60 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
                  {/* Country search */}
                  <div className="border-b border-gray-100 p-2">
                    <div className="relative">
                      <Search
                        size={12}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        value={countrySearch}
                        onChange={(event) =>
                          setCountrySearch(event.target.value)
                        }
                        placeholder="Search country..."
                        className="w-full rounded-lg border border-gray-100 bg-gray-50 py-1.5 pl-7 pr-2.5 text-xs text-gray-700 focus:border-blue-300 focus:outline-none"
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Country list */}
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
                              : "text-gray-600 hover:bg-gray-50",
                          )}
                        >
                          <FlagIcon countryCode={country.countryCode} />

                          <span className="flex-1 truncate">
                            {country.name}
                          </span>

                          <span className="font-mono text-xs text-gray-400">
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
                      <div className="px-3 py-4 text-center text-xs text-gray-400">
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
                  "w-full rounded-lg border bg-white py-3 pr-10 text-sm text-gray-800 placeholder:text-gray-400 transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100",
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

        {/* Company */}
        <div>
          <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
            <Briefcase size={13} />
            Company/Org
          </label>

          <div className="relative">
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Organization Name"
              className={clsx(INPUT_CLASS, getBorderClass("company"))}
              autoComplete="organization"
            />
          </div>

          {errors.company && touched.company && (
            <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
              {errors.company}
            </p>
          )}
        </div>

        {/* Department */}
        <div className="md:col-span-2">
          <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
            <FileText size={13} />
            Department Route *
          </label>

          <div className="relative">
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              onBlur={handleBlur}
              className={clsx(
                "w-full appearance-none rounded-lg border bg-white px-3 py-3 text-sm transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100",
                getBorderClass("department"),
                form.department ? "text-gray-800" : "text-gray-400",
              )}
            >
              <option value="" disabled>
                Select department
              </option>

              {DEPARTMENTS.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            {touched.department && !errors.department && form.department && (
              <Check
                size={15}
                className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-emerald-500"
              />
            )}
          </div>

          {errors.department && touched.department && (
            <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
              {errors.department}
            </p>
          )}
        </div>

        {/* Project Requirements */}
        <div className="md:col-span-2">
          <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
            <MessageSquare size={13} />
            Project Requirements
          </label>

          <div className="relative">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              rows={5}
              maxLength={1000}
              placeholder="Describe your technical requirements or support issue..."
              className={clsx(
                "w-full resize-none rounded-lg border bg-white px-3 py-3 text-sm text-gray-800 placeholder:text-gray-400 transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100",
                getBorderClass("message"),
              )}
            />

            {form.message && (
              <span className="absolute bottom-2 right-3 font-mono text-[10px] text-gray-400">
                {form.message.length}/1000
              </span>
            )}
          </div>

          {errors.message && touched.message && (
            <p className="ml-1 mt-1 text-[11px] font-medium text-red-500">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row md:col-span-2">
          <p className="flex items-center gap-1.5 text-[10px] text-gray-400">
            <ShieldCheck size={12} />
            Secure 256-bit Encrypted Transmission
          </p>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-gray-900/10 transition-colors hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <span>Sending...</span>
            ) : (
              <>
                Submit Inquiry
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ContactUs() {
  return (
    <>
      <Helmet>
        <title>Contact Cloudedata | Get Expert Cloud Hosting Support</title>

        <meta
          name="description"
          content="Contact Cloudedata for cloud hosting, VPS, Tally on Cloud, ERP hosting, and business IT solutions. Get expert assistance and quick support today."
        />

        <link rel="canonical" href="https://cloudedata.com/contact" />
      </Helmet>

      <div className="flex min-h-screen flex-col bg-gradient-to-b from-gray-50 to-white font-sans">
        <Navbar />

        {/* Banner Section */}
        <section className="bg-gray-900 px-6 py-16 text-center sm:py-20">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:mb-6 sm:text-4xl md:text-5xl">
              How can we assist your business today?
            </h1>

            <p className="mx-auto max-w-2xl text-base font-light text-gray-400 sm:text-lg">
              Whether you're looking to scale your infrastructure or need
              technical support, our team is ready to provide enterprise-grade
              solutions.
            </p>
          </div>
        </section>

        {/* Main Contact Layout */}
        <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {/* Left Column */}
            <div className="space-y-6 sm:space-y-8 lg:col-span-1">
              {/* Headquarters */}
              <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                    <Building className="h-4 w-4 text-blue-600" />
                  </div>

                  <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900">
                    Corporate HQ
                  </h2>
                </div>

                <p className="text-sm font-semibold leading-relaxed text-gray-800">
                  Paytel Financial Technologies Pvt. Ltd.
                </p>

                <div className="mt-2 flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-gray-400" />

                  <p className="text-sm leading-relaxed text-gray-500">
                    A 212, First Floor, Okhla Industrial Estate Phase-3, New
                    Delhi, 110020, India
                  </p>
                </div>
              </section>

              {/* Departmental Lines */}
              <section className="space-y-5 rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="border-b border-gray-100 pb-3 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Departmental Lines
                </h2>

                {DEPARTMENT_CONTACTS.map((department) => (
                  <div key={department.email} className="flex flex-col">
                    <p className="text-xs font-semibold text-gray-900">
                      {department.label}
                    </p>

                    <a
                      href={`mailto:${department.email}`}
                      className="text-sm text-blue-600 transition-colors hover:text-blue-700 hover:underline"
                    >
                      {department.email}
                    </a>
                  </div>
                ))}

                <div>
                  <p className="text-xs font-semibold text-gray-900">
                    Direct Phone Line
                  </p>

                  <div className="flex items-center gap-1.5">
                    <Phone size={13} className="text-gray-400" />

                    <p className="text-sm font-medium text-gray-700">
                      +91-9311472355
                    </p>
                  </div>
                </div>
              </section>

              {/* Service Availability */}
              <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-100 bg-amber-50">
                    <Clock className="h-4 w-4 text-amber-600" />
                  </div>

                  <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900">
                    Service Hours
                  </h2>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>Mon-Fri: 09:00 - 18:00 IST</p>

                  <p className="font-semibold text-gray-800">
                    Technical Support: 24/7/365
                  </p>
                </div>
              </section>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
