import { useState, useEffect, lazy, Suspense, memo } from "react";
import { useNavigate } from "react-router-dom";
import {
  IndianRupee,
  Database,
  Globe,
  TrendingUp,
  Headphones,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../LandingPageNavbar";

// Floating enquiry widget is not needed for first paint -> load it separately
const EnquiryFloatingButton = lazy(
  () => import("../../components/enquiryIcon"),
);

// Only transform-based (GPU composited) animations are kept.
// Entrance fade-ins were removed on purpose: they keep content invisible
// for ~1.5s which hurts LCP and Speed Index.
const HERO_KEYFRAMES = `
@keyframes cdUnderlineGrow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes cdWordCycle {
  0%, 20%   { transform: translateY(0); }
  25%, 45%  { transform: translateY(-1.15em); }
  50%, 70%  { transform: translateY(-2.3em); }
  75%, 95%  { transform: translateY(-3.45em); }
  100%      { transform: translateY(-4.6em); }
}
.cd-cycle { animation: cdWordCycle 8.8s ease-in-out infinite; will-change: transform; }
.cd-underline {
  width: 72px;
  transform-origin: left center;
  animation: cdUnderlineGrow 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
}
@media (prefers-reduced-motion: reduce) {
  .cd-cycle, .cd-underline { animation: none !important; }
}
`;

const CYCLING_WORDS = [
  { text: "Ease", color: "from-indigo-500 to-blue-500" },
  { text: "Our Platform", color: "from-violet-500 to-purple-500" },
  { text: "In Minutes", color: "from-sky-500 to-cyan-500" },
  { text: "Fully Scalable", color: "from-indigo-600 to-blue-400" },
];

const CYCLING_LIST = [...CYCLING_WORDS, CYCLING_WORDS[0]];

const FEATURES = [
  { text: "Free SSL Certificate & Domain", icon: Globe },
  { text: "24/7 Premium Support", icon: Headphones },
  { text: "99.99% Uptime SLA", icon: TrendingUp },
  { text: "Daily Automated Backups", icon: Database },
];

const STATS = [
  { val: "2,000+", lbl: "Active Businesses" },
  { val: "99.99%", lbl: "Uptime Guarantee" },
  { val: "24/7", lbl: "Premium Support" },
];

const CyclingWord = memo(function CyclingWord() {
  return (
    <span
      className="inline-block relative overflow-hidden align-bottom"
      style={{ minWidth: "11ch", height: "1.15em" }}
    >
      <div className="flex flex-col cd-cycle">
        {CYCLING_LIST.map((w, i) => (
          <span
            key={i}
            className={`bg-gradient-to-r ${w.color} bg-clip-text text-transparent whitespace-nowrap`}
            style={{ height: "1.15em", lineHeight: "1.15em" }}
          >
            {w.text}
          </span>
        ))}
      </div>
    </span>
  );
});

function AnimatedUnderline() {
  return (
    <div className="mt-3 flex items-center gap-2">
      <div className="cd-underline h-[3px] rounded-full bg-gradient-to-r from-indigo-500 via-blue-400 to-transparent" />
      <div className="h-[3px] w-2 rounded-full bg-indigo-300/50" />
      <div className="h-[3px] w-1 rounded-full bg-indigo-200/40" />
    </div>
  );
}

function SceneBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#fafafc] via-[#f6f6fa] to-[#f9f9fb]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-900/10" />
    </div>
  );
}

// LCP element: no animation, high priority, explicit width/height (no CLS)
const HeroImage = memo(function HeroImage() {
  return (
    <div className="w-full relative flex justify-center">
      <img
        src="/mainBanner.webp"
        alt="Cloud Infrastructure Dashboard"
        className="w-full h-auto object-contain relative z-10 scale-110 lg:scale-125"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        width="720"
        height="480"
      />
    </div>
  );
});

function HeroContent({ onEnquiryOpen }) {
  const navigate = useNavigate();

  return (
    <div className="mt-15 pt-5 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-8 xl:gap-12 items-center">
      {/* LEFT */}
      <div className="flex flex-col max-w-xl mx-auto lg:mx-0">
        {/* Heading */}
        <h1
          className="mt-5 pt-2 text-slate-800 leading-[1.08]"
          style={{
            fontWeight: 550,
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            letterSpacing: "-0.025em",
          }}
        >
          Build Your Website
          <br />
          <span className="text-slate-700">with </span>
          <CyclingWord />
        </h1>
        <AnimatedUnderline />

        {/* Sub */}
        <div className="mt-5">
          <span className="text-slate-500 text-lg leading-relaxed font-normal">
            Get{" "}
            <span className="font-semibold text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded-lg">
              80% Off On Hosting
            </span>{" "}
            with Free Support — Launch in Minutes
          </span>
        </div>

        {/* Pricing */}
        <div className="mt-7 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold text-slate-800 line-through">
              ₹305/mo
            </span>
            <span className="text-base font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
              Save 80%
            </span>
          </div>
        </div>
        <div className="mt-7 flex items-end gap-4">
          <div className="flex items-baseline gap-1">
            <IndianRupee
              size={20}
              className="text-slate-400 mb-1"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span
              className="text-slate-800 font-semibold tracking-tight"
              style={{
                fontWeight: 650,
                fontSize: "clamp(2.8rem, 7vw, 5rem)",
                lineHeight: 1,
                letterSpacing: "-0.025em",
              }}
            >
              61
            </span>
            <span className="text-slate-500 text-3xl mb-1 ml-0.5">/mo</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            onClick={() =>
              navigate(`/wordpress/configure/6a23edc795c7e866727cbe38`)
            }
            className="inline-flex cursor-pointer items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-indigo-300/40 hover:shadow-xl hover:from-indigo-700 hover:to-blue-700 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
          >
            Buy Now{" "}
            <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
          </button>

          <button
            onClick={() =>
              navigate("/wordpress-hosting", { state: { scrollToPlans: true } })
            }
            className="inline-flex items-center cursor-pointer gap-2 px-5 py-3.5 text-slate-600 text-sm font-medium rounded-xl border border-slate-200 bg-white/70 hover:bg-white hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
          >
            View Plans
          </button>

          <button
            onClick={onEnquiryOpen}
            className="inline-flex cursor-pointer items-center gap-2 px-5 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-900 text-sm font-semibold rounded-xl shadow-md shadow-yellow-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
          >
            Enquiry Now
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {FEATURES.map((feature) => (
            <div
              key={feature.text}
              className="flex items-center gap-2.5 group cursor-default"
            >
              <CheckCircle2
                size={15}
                className="text-indigo-400 flex-shrink-0 group-hover:text-indigo-600 transition-colors duration-200"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-[16px] text-slate-500 font-normal group-hover:text-slate-700 transition-colors">
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        {/* Trust stats */}
        <div className="mt-2 flex flex-wrap items-center gap-5 sm:gap-8 pt-7 border-t border-slate-900/[0.06]">
          {STATS.map(({ val, lbl }, i) => (
            <div key={lbl} className="relative">
              {i > 0 && (
                <div className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 w-px h-7 bg-slate-900/10 hidden sm:block" />
              )}
              <span
                className="text-slate-800 font-semibold block text-xl sm:text-3xl"
                style={{ fontWeight: 650, letterSpacing: "-0.015em" }}
              >
                {val}
              </span>
              <span className="text-[13px] text-slate-500 font-medium mt-0.5 block tracking-wide">
                {lbl}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative flex justify-center lg:justify-end w-full min-h-[200px] lg:min-h-[400px]">
        <div className="w-full max-w-[720px] pl-4">
          <HeroImage />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Banner
// ─────────────────────────────────────────────────────────────────────────────
export default function ProfessionalBanner() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryReady, setEnquiryReady] = useState(false);

  // Mount the enquiry widget only after the browser is idle
  useEffect(() => {
    const mount = () => setEnquiryReady(true);

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(mount, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }

    const t = setTimeout(mount, 2000);
    return () => clearTimeout(t);
  }, []);

  const openEnquiry = () => {
    setEnquiryReady(true);
    setEnquiryOpen(true);
  };

  return (
    <div className="relative">
      <style>{HERO_KEYFRAMES}</style>
      <Navbar />
      <div className="relative">
        <SceneBg />
        <section className="relative z-10 pt-8 pb-16 sm:pt-12 sm:pb-20 px-4 sm:px-6">
          <div className="max-w-[92vw] mx-auto">
            <HeroContent onEnquiryOpen={openEnquiry} />
          </div>
        </section>

        {enquiryReady && (
          <Suspense fallback={null}>
            <EnquiryFloatingButton
              externalOpen={enquiryOpen}
              onExternalClose={() => setEnquiryOpen(false)}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}
