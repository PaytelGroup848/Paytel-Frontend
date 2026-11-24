import { memo } from "react";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 14, className = "", fill = "none" }) => {
  const paths = {
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    barChart3: (
      <>
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </>
    ),
    cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
    database: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    hardDrive: (
      <>
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        <line x1="6" y1="16" x2="6.01" y2="16" />
        <line x1="10" y1="16" x2="10.01" y2="16" />
      </>
    ),
    monitor: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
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
    shieldCheck: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    shoppingCart: (
      <>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </>
    ),
    users: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    star: (
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        fill={fill}
      />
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
   Data — same as original
   ───────────────────────────────────────────── */
const reviews = [
  {
    name: "Amit Sharma",
    rating: 5,
    text: "Switched to their VPS and saw 2x faster load times. Support is incredibly responsive.",
    avatarUrl: "https://i.pravatar.cc/40?img=1",
  },
  {
    name: "Priya Patel",
    rating: 5,
    text: "Best hosting provider for our e‑commerce store. Zero downtime during Diwali sale!",
    avatarUrl: "https://i.pravatar.cc/40?img=5",
  },
  {
    name: "Rajesh Kumar",
    rating: 5,
    text: "Migrated 12 websites without a hitch. The performance difference is night and day.",
    avatarUrl: "https://i.pravatar.cc/40?img=3",
  },
  {
    name: "Sneha Reddy",
    rating: 5,
    text: "Their VPS handled our AI model training flawlessly. Genuinely impressed.",
    avatarUrl: "https://i.pravatar.cc/40?img=4",
  },
  {
    name: "Vikram Singh",
    rating: 5,
    text: "Superb uptime and speed. Our customers noticed the improvement immediately.",
    avatarUrl: "https://i.pravatar.cc/40?img=2",
  },
];

const marketingFeatures = [
  {
    icon: "shoppingCart",
    title: "E‑Commerce Optimized",
    description:
      "Built for modern online stores. Fast, secure, and stable — even during flash sales and high‑traffic events.",
    accent: "indigo",
  },
  {
    icon: "globe",
    title: "Host Multiple Domains",
    description:
      "One powerful VPS to host unlimited websites, run multiple apps, and allocate resources as needed.",
    accent: "emerald",
  },
  {
    icon: "database",
    title: "Database‑Ready Infrastructure",
    description:
      "Optimized for high I/O and fast query execution. Ideal for MySQL, PostgreSQL, ERP, CRM, and SaaS.",
    accent: "amber",
  },
  {
    icon: "zap",
    title: "Power‑Intensive Workloads",
    description:
      "Game servers, video rendering, big data, AI/ML — get the computing power you need without limits.",
    accent: "purple",
  },
];

const reasons = [
  { icon: "shieldCheck", text: "99.95% uptime SLA" },
  { icon: "zap", text: "SSD NVMe storage" },
  { icon: "users", text: "24/7 expert support" },
  { icon: "hardDrive", text: "Full root access" },
];

/* ─────────────────────────────────────────────
   Main Component
   ───────────────────────────────────────────── */
export default function VpsMarketing() {
  return (
    <section className="w-full overflow-hidden bg-[linear-gradient(180deg,#eef4ff_0%,#f4fbf8_48%,#fff7ed_100%)] py-8 sm:py-10 lg:py-12">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes vpsMarketingScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-vpsMarketingScroll {
          animation: vpsMarketingScroll 25s linear infinite;
        }
      `}</style>

      <div className="mx-auto w-[95vw] max-w-none px-0">
        {/* Outer card */}
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-[#f8fbff] p-3 shadow-[0_24px_60px_rgba(15,23,42,0.1)] sm:p-5 lg:p-6">
          {/* Header gradient card */}
          <div className="rounded-3xl border border-indigo-200 bg-[linear-gradient(135deg,#e0e7ff_0%,#dff7ef_52%,#fff0d6_100%)] p-5 sm:p-7 lg:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase text-indigo-700 shadow-sm">
              <Icon name="cloud" size={15} />
              VPS Hosting
            </div>
            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-indigo-950 sm:text-4xl lg:text-5xl">
              Cloud VPS Hosting Built for Ambitious Businesses
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
              Not just another server. Our premium Cloud VPS hosting plans are
              packed with modern features, offering full control, easy
              customization, and consistently high performance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {reasons.map(({ icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/60 px-3 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur-sm"
                >
                  <Icon name={icon} size={14} className="text-indigo-700" />
                  {text}
                </span>
              ))}
            </div>
          </div>

          {/* Marketing feature cards grid */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {marketingFeatures.map(({ icon, title, description, accent }) => {
              const accentColorMap = {
                indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
                emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
                amber: "bg-amber-50 text-amber-700 border-amber-100",
                purple: "bg-purple-50 text-purple-700 border-purple-100",
              };
              return (
                <article
                  key={title}
                  className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_60px_rgba(15,23,42,0.16)]"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border shadow-sm transition group-hover:scale-105 ${
                      accentColorMap[accent] || accentColorMap.indigo
                    }`}
                  >
                    <Icon name={icon} size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Dark CTA banner */}
          <div className="mt-10 grid gap-4 rounded-2xl border border-slate-800 bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_62%,#134e4a_100%)] p-5 text-white shadow-[0_24px_68px_rgba(15,23,42,0.22)] sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:p-8">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: "shieldCheck", text: "Secure" },
                  { icon: "zap", text: "Fast" },
                  { icon: "users", text: "Scalable" },
                  { icon: "globe", text: "Global" },
                ].map(({ icon, text }) => (
                  <span
                    key={text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100"
                  >
                    <Icon name={icon} size={14} />
                    {text}
                  </span>
                ))}
              </div>
              <h3 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">
                Don't let slow hosting hold you back
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
                Upgrade to high‑performance VPS hosting built for demanding
                workloads, fast applications, and uninterrupted uptime.
              </p>
            </div>
          </div>

          {/* ---------- TRUSTED REVIEWS SECTION ---------- */}
          <div className="mt-10 -mx-3 sm:-mx-5 lg:-mx-6">
            <div className="px-3 sm:px-5 lg:px-6 mb-8 text-center">
              <h3 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Trusted by 1M+ Users
              </h3>
              <p className="mt-2 text-lg text-slate-500">
                Recommended by industry leaders and loved by businesses
                worldwide.
              </p>
            </div>

            {/* Auto-scrolling review carousel — CSS animation */}
            <div className="relative w-full overflow-hidden">
              <div className="flex w-max gap-4 py-2 animate-vpsMarketingScroll">
                {[...reviews, ...reviews].map((review, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0 w-72 sm:w-80 lg:w-96 rounded-2xl border border-slate-200 bg-white p-5 shadow-md transition hover:shadow-lg"
                  >
                    {/* Star rating */}
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Icon
                          key={i}
                          name="star"
                          size={16}
                          fill="currentColor"
                          className="text-amber-400"
                        />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="text-sm text-slate-600 leading-6">
                      "{review.text}"
                    </p>

                    {/* Real avatar + name + Google badge */}
                    <div className="mt-4 flex items-center gap-3">
                      <img
                        src={review.avatarUrl}
                        alt={review.name}
                        className="h-9 w-9 rounded-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      <div>
                        <span className="text-sm font-semibold text-slate-800 block">
                          {review.name}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-slate-400">
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white text-[10px] font-bold">
                            G
                          </span>
                          Reviewed on Google
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Featured use-cases summary banner */}
          <div className="mt-10 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 sm:p-6">
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Built for power‑intensive applications
            </p>
            <p className="mt-2 text-lg leading-7 text-slate-700">
              For tasks that demand serious computing power, you need more than
              standard hosting. Our high‑performance VPS handles game servers,
              video rendering, big data processing, AI & ML workloads — and
              grows with you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
