/* ── Custom SVG Illustrations ─────────────────── */

const IconWrapper = ({ children }) => (
  <svg
    viewBox="0 0 64 64"
    width="40"
    height="40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const CloudInfrastructureIcon = () => (
  <IconWrapper>
    <path
      d="M16 50h32a10 10 0 1 0-8-18 12 12 0 1 0-24 4 8 8 0 0 0 0 14z"
      fill="#3B82F6"
    />
    <rect x="24" y="42" width="16" height="8" rx="2" fill="#1E3A5F" />
    <circle cx="32" cy="38" r="3" fill="#1E3A5F" />
    <path d="M28 50h8" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round" />
  </IconWrapper>
);

const SecurityIcon = () => (
  <IconWrapper>
    <path
      d="M32 4L8 14v20c0 15.6 10.2 22.8 24 26 13.8-3.2 24-10.4 24-26V14z"
      fill="#4F46E5"
    />
    <path
      d="M26 32l6 6 10-12"
      stroke="white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </IconWrapper>
);

const UptimeIcon = () => (
  <IconWrapper>
    <circle cx="32" cy="32" r="28" fill="#3B82F6" />
    <polyline
      points="20,42 28,32 36,38 44,24"
      stroke="white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="42" r="3" fill="white" />
    <circle cx="28" cy="32" r="3" fill="white" />
    <circle cx="36" cy="38" r="3" fill="white" />
    <circle cx="44" cy="24" r="3" fill="white" />
  </IconWrapper>
);

const ControlPanelIcon = () => (
  <IconWrapper>
    <rect x="8" y="16" width="48" height="36" rx="4" fill="#4F46E5" />
    <rect
      x="14"
      y="22"
      width="36"
      height="4"
      rx="2"
      fill="white"
      opacity="0.3"
    />
    <rect
      x="14"
      y="30"
      width="28"
      height="4"
      rx="2"
      fill="white"
      opacity="0.6"
    />
    <rect
      x="14"
      y="38"
      width="20"
      height="4"
      rx="2"
      fill="white"
      opacity="0.8"
    />
    <circle cx="48" cy="40" r="6" fill="white" />
    <path
      d="M46 40h4M48 38v4"
      stroke="#4F46E5"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </IconWrapper>
);

const AccessIcon = () => (
  <IconWrapper>
    <circle cx="32" cy="32" r="24" fill="#3B82F6" />
    <path
      d="M20 28h24M20 36h24"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="32" cy="32" r="6" fill="white" />
    <circle cx="32" cy="32" r="3" fill="#3B82F6" />
  </IconWrapper>
);

const SupportIcon = () => (
  <IconWrapper>
    <circle cx="32" cy="32" r="28" fill="#4F46E5" />
    <path d="M24 28a8 8 0 0 1 16 0v4H24z" fill="white" />
    <circle cx="24" cy="40" r="3" fill="white" />
    <circle cx="40" cy="40" r="3" fill="white" />
    <path d="M24 40v8h16v-8" stroke="white" strokeWidth="3" fill="none" />
  </IconWrapper>
);

/* ── Benefits Data ────────────────────────────── */

const benefits = [
  {
    icon: CloudInfrastructureIcon,
    title: "Powerful Cloud Infrastructure",
    description:
      "Run your applications on high-performance cloud servers designed for speed, stability, and seamless scalability.",
  },
  {
    icon: SecurityIcon,
    title: "Enterprise-Grade Security",
    description:
      "Your data is protected with advanced encryption, firewall protection, DDoS mitigation, and Acronis-powered backup security.",
  },
  {
    icon: UptimeIcon,
    title: "99.95% Uptime Guarantee",
    description:
      "We ensure maximum availability so your business stays online, accessible, and operational without interruptions.",
  },
  {
    icon: ControlPanelIcon,
    title: "Easy-to-Manage Control Panel",
    description:
      "Monitor usage, manage users, scale resources, and control services from a simple, intuitive dashboard.",
  },
  {
    icon: AccessIcon,
    title: "Anywhere Access",
    description:
      "Access your cloud servers, Tally, Busy, or Marg from any device—desktop, laptop, tablet, or mobile—without location limits.",
  },
  {
    icon: SupportIcon,
    title: "24/7 Expert Support",
    description:
      "Our dedicated cloud specialists are available around the clock to assist you with setup, migration, and technical support whenever you need it.",
  },
];

/* ── Optimized Benefit Card ───────────────────── */

const BenefitCard = ({ benefit }) => {
  const Icon = benefit.icon;

  return (
    <article
      className="group bg-white border border-slate-100
      rounded-2xl p-6 sm:p-8
      shadow-sm hover:shadow-lg
      hover:border-blue-100
      transition-[transform,box-shadow,border-color]
      duration-200 hover:-translate-y-1
      motion-reduce:transform-none"
    >
      {/* Icon */}
      <div
        className="w-16 h-16 mb-6
        bg-gradient-to-br from-blue-50 to-indigo-100
        rounded-2xl border border-blue-100
        flex items-center justify-center
        transition-transform duration-200
        group-hover:scale-105"
      >
        <Icon />
      </div>

      {/* Title */}
      <h3
        className="text-lg sm:text-xl font-bold
        text-slate-800 mb-3
        group-hover:text-indigo-700
        transition-colors duration-200"
      >
        {benefit.title}
      </h3>

      {/* Description */}
      <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
        {benefit.description}
      </p>
    </article>
  );
};

/* ── Main Component ───────────────────────────── */

export default function BenefitsPlan() {
  return (
    <section
      className="relative w-full overflow-hidden
      bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50
      py-16 md:py-24 px-4"
    >
      {/* Static Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-10 left-10
          w-72 h-72 rounded-full
          bg-blue-400/[0.06]"
        />

        <div
          className="absolute bottom-20 right-20
          w-96 h-96 rounded-full
          bg-indigo-400/[0.06]"
        />

        <div
          className="absolute top-1/2 left-1/4
          w-64 h-64 rounded-full
          bg-sky-400/[0.04]"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <header className="text-center mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold
            text-slate-900 mb-4 leading-tight"
          >
            Included with Every Cloudedata Plan
          </h2>

          <p
            className="text-slate-600 text-base
            md:text-xl max-w-3xl mx-auto"
          >
            All plans come with these essential features to power your business
            without compromise.
          </p>
        </header>

        {/* Benefits Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2
          lg:grid-cols-3 gap-5 md:gap-8"
        >
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  );
}
