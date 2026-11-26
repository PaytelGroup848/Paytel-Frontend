import { useState } from "react";
import { Search, Plus, Minus, HelpCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

const faqs = [
  {
    category: "General",
    question: "What makes CloudeData different from other cloud providers?",
    answer:
      "We combine enterprise NVMe storage, 3+ redundant data centres, and a 99.99% uptime SLA with affordable pricing and 24/7 Indian support. Over 11k clients already trust us for Tally on Cloud, VPS, and more.",
  },
  {
    category: "General",
    question: "Can I scale my resources as my business grows?",
    answer:
      "Absolutely! All our plans are flexible – you can upgrade VPS, add email accounts, or expand your cloud infrastructure instantly without any downtime.",
  },
  {
    category: "Security",
    question: "How secure is my data on CloudeData?",
    answer:
      "We follow industry‑best security practices: encrypted storage, DDoS protection, regular backups, and isolated environments. Your data is completely safe with us.",
  },
  {
    category: "Billing",
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, credit/debit cards, net banking, and NEFT. Invoices are GST compliant for Indian businesses.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");

  const normalizedSearch = search.trim().toLowerCase();

  const filteredFaqs = faqs
    .map((faq, originalIndex) => ({
      ...faq,
      originalIndex,
    }))
    .filter(
      (faq) =>
        faq.question.toLowerCase().includes(normalizedSearch) ||
        faq.answer.toLowerCase().includes(normalizedSearch),
    );

  const toggle = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is Cloudedata?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Cloudedata is a secure cloud hosting provider offering VPS, WordPress hosting, Tally on Cloud, and ERP solutions.",
                },
              },
              {
                "@type": "Question",
                name: "Do you offer 24/7 support?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, Cloudedata provides 24/7 premium support via phone, email, and chat.",
                },
              },
            ],
          })}
        </script>
      </Helmet>
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.08),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/60 px-4 py-1.5 shadow-sm">
              <HelpCircle size={18} className="text-indigo-500" />
              <span className="text-sm font-semibold text-indigo-600">
                Need Help?
              </span>
            </div>

            <h2 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
              Can't find what you're looking for? Reach out to our 24/7 support
              team.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mx-auto mb-10 max-w-md">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <Search size={20} className="text-slate-400" />
            </div>

            <input
              type="search"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(null);
              }}
              aria-label="Search frequently asked questions"
              className="w-full rounded-2xl border border-white/50 bg-white/80 py-4 pl-12 pr-4 text-slate-700 shadow-md transition-shadow placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {filteredFaqs.length === 0 ? (
              <p className="py-8 text-center text-slate-500" role="status">
                No questions found. Try a different search.
              </p>
            ) : (
              filteredFaqs.map((faq) => {
                const isActive = activeIndex === faq.originalIndex;
                const answerId = `faq-answer-${faq.originalIndex}`;

                return (
                  <div key={faq.originalIndex} className="group relative">
                    <div
                      className={`relative rounded-2xl border bg-white/70 transition-[border-color,box-shadow] duration-200 ${
                        isActive
                          ? "border-indigo-200/70 shadow-xl ring-1 ring-indigo-100/50"
                          : "border-white/40 shadow-md hover:border-white/60 hover:shadow-lg"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(faq.originalIndex)}
                        aria-expanded={isActive}
                        aria-controls={answerId}
                        className="flex w-full items-center justify-between px-6 py-5 text-left"
                      >
                        <span className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                              isActive
                                ? "bg-indigo-500 text-white"
                                : "bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600"
                            }`}
                          >
                            {isActive ? (
                              <Minus size={14} />
                            ) : (
                              <Plus size={14} />
                            )}
                          </span>

                          <span className="text-base font-semibold text-slate-800 md:text-lg">
                            {faq.question}
                          </span>
                        </span>
                      </button>

                      <div
                        id={answerId}
                        role="region"
                        aria-label={faq.question}
                        hidden={!isActive}
                      >
                        <div className="px-6 pb-5 pl-16 leading-relaxed text-slate-600">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="mb-3 text-sm text-slate-500">Still have questions?</p>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition-[box-shadow,background] duration-200 hover:from-indigo-600 hover:to-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Contact Support
              <HelpCircle size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
