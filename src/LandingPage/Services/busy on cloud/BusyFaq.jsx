import { useState, useCallback } from "react";

/* ─────────────────────────────────────────────
   FAQ DATA — apna pura data yahan paste karo.
   `icon` field mein inline SVG ya JSX element rakho
   (jaise: <svg ...>...</svg>) — lucide-react import
   mat karo, wo heavy hai.
   ───────────────────────────────────────────── */
const faqs = [
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    question: "What is Busy on Cloud?",
    answer:
      "Busy on Cloud is a secure, high-performance cloud hosting solution for Busy accounting software. Aap apna Busy anytime, anywhere, kisi bhi device se access kar sakte ho — koi local installation ki zaroorat nahi.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    question: "Is my data safe on the cloud?",
    answer:
      "Bilkul. Aapka data encrypted rehta hai — both in transit aur at rest. Hum multi-region backups, daily snapshots, aur enterprise-grade security protocols use karte hain taaki aapka accounting data hamesha safe rahe.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    question: "Can I access Busy on Cloud from multiple devices?",
    answer:
      "Haan. Aap ek hi subscription ke saath multiple devices — laptop, desktop, tablet — se apna Busy account access kar sakte ho. Har user ke liye alag credentials milte hain, taaki security bani rahe.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    question: "What happens if my internet goes down?",
    answer:
      "Agar internet down ho jaye, aapka data cloud mein safe rehta hai. Jaise hi connection wapas aayega, aap turant resume kar sakte ho. Hum recommend karte hain ki aap ek backup internet connection rakhein for business continuity.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    question: "How long does setup take?",
    answer:
      "Usually 24-48 hours. Hamari team aapka Busy data migrate karti hai, configuration complete karti hai, aur phir aapko credentials aur training provide karti hai. Enterprise plans ke liye dedicated onboarding bhi available hai.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    question: "Do you provide customer support?",
    answer:
      "Haan, hum 24/7 customer support provide karte hain — phone, email, aur chat ke through. Saath hi, aapko free upgrades aur regular backups bhi milte hain bina kisi extra charge ke.",
  },
];

/* ─────────────────────────────────────────────
   FAQ CARD — memoized component
   Sirf apne isOpen change pe re-render hoga.
   ───────────────────────────────────────────── */
function FaqCard({ faq, isOpen, onToggle }) {
  return (
    <div
      className={`group relative rounded-2xl p-[1.5px] bg-gradient-to-br from-indigo-400/60 via-purple-400/60 to-cyan-400/60 transition-shadow duration-300 ${
        isOpen ? "shadow-faq-open" : "shadow-faq-closed"
      }`}
    >
      <div className="relative rounded-2xl bg-slate-800/80 backdrop-blur-md overflow-hidden h-full">
        <h3>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="w-full flex items-start gap-4 p-5 sm:p-6 text-left"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-300 transition-colors group-hover:bg-indigo-500/20 group-hover:border-indigo-400">
              {faq.icon}
            </div>

            <div className="flex-1">
              <span className="block text-sm sm:text-base font-semibold text-white pr-8 transition-colors group-hover:text-indigo-200">
                {faq.question}
              </span>
            </div>

            <span
              aria-hidden="true"
              className={`flex-shrink-0 w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300 mt-1 transition-transform duration-250 group-hover:bg-indigo-500/40 ${
                isOpen ? "rotate-45" : "rotate-0"
              }`}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </span>
          </button>
        </h3>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-[4.25rem] text-sm text-slate-300 leading-relaxed border-t border-slate-700/50 pt-4">
              {faq.answer}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────── */
export default function BusyFaq() {
  const [openIndexes, setOpenIndexes] = useState(() => new Set());

  const toggle = useCallback((index) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  }, []);

  return (
    <section className="relative py-24 px-4 sm:px-8 bg-[#0f172a] overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-20 w-[36rem] h-[36rem] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] bg-cyan-500/[0.08] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] bg-purple-500/[0.08] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03] bg-dot-pattern" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16 animate-fadeUp">
          <span className="inline-block px-5 py-1.5 bg-white/10 backdrop-blur-sm border border-indigo-300/30 text-indigo-300 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase shadow-sm">
            Get Answers
          </span>
          <h2 className="mt-6 text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Questions
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Everything you need to know about Busy on Cloud. Can't find your
            answer?{" "}
            <a
              href="/contact"
              className="text-indigo-400 underline underline-offset-2"
            >
              Contact support
            </a>
            .
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, index) => (
            <FaqCard
              key={index}
              faq={faq}
              isOpen={openIndexes.has(index)}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
