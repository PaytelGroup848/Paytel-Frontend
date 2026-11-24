import { useState } from "react";

const faqs = [
  {
    question:
      "What makes Cloudedata the best billing software for restaurant outlets across India?",
    answer:
      "Cloudedata stands out as the ultimate restaurants billing software because it combines ultra-fast offline billing, remote cloud dashboards, multi-region database backups, and deep aggregator integrations into one single, unified subscription plan without costly add-on charges.",
  },
  {
    question:
      "How does the digital kitchen order ticket system improve internal operations?",
    answer:
      "Our kitchen order ticket pipeline automates raw communication. The second a customer or waiter places an order, it flashes on your kitchen display system monitors, removing missing order complaints, cutting wait times, and building perfect coordination between front staff and kitchen chefs.",
  },
  {
    question:
      "Can I use this cloud platform as a standalone billing system for restaurant chains with disconnected sub-brands?",
    answer:
      "Yes. Our enterprise billing system for restaurant chains lets you control different sub-brands (such as fine dining, sweet shops, or fast-food stalls) from a central system while maintaining independent localized legal tax invoices for each separate brand location.",
  },
];

// Tiny inline icons — no lucide-react needed
const ChevronIcon = ({ open }) => (
  <span
    aria-hidden="true"
    className={`flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </span>
);

const HelpIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

function FAQItem({ question, answer, isOpen, onToggle, id }) {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          id={`faq-btn-${id}`}
          className="w-full py-5 flex justify-between items-center text-left group"
        >
          <span className="text-base md:text-lg font-semibold text-gray-800 group-hover:text-red-600 transition-colors pr-6">
            {question}
          </span>
          <ChevronIcon open={isOpen} />
        </button>
      </h3>
      {/* CSS-only collapse — no JS animation library */}
      <div
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-gray-600 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) =>
    setOpenIndex((prev) => (prev === index ? null : index));

  return (
    <section className="bg-gradient-to-b from-white to-red-50/30 py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <HelpIcon />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
            Frequently Asked <span className="text-red-600">Questions</span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Everything you need to know about Cloudedata's restaurant ERP
            software.
          </p>
        </div>

        {/* FAQ list — proper FAQPage schema */}
        <div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="border-b border-gray-100 last:border-0"
            >
              <meta itemProp="name" content={faq.question} />
              <FAQItem
                id={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => toggleFAQ(index)}
              />
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <div itemProp="text" hidden>
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500">
            Still have questions?{" "}
            <a
              href="/contact"
              className="text-red-600 font-semibold hover:underline"
            >
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
