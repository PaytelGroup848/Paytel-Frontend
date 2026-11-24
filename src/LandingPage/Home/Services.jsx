import {
  Server,
  Globe,
  Code,
  Mail,
  LifeBuoy,
  Shield,
  ArrowRight,
  Tally5,
} from "lucide-react";

const services = [
  {
    title: "VPS Hosting",
    desc: "Dedicated virtual private servers with full root access, scalable resources, and enterprise-grade DDoS protection. Ideal for growing businesses and high-traffic applications.",
    icon: Server,
    gradient: "from-violet-500 to-indigo-600",
  },
  {
    title: "WordPress & cPanel Hosting",
    desc: "Optimized WordPress hosting with cPanel control panel, one-click installer, free SSL, and automatic updates. Perfect for blogs, portfolios, and business websites.",
    icon: Globe,
    gradient: "from-sky-500 to-indigo-600",
  },
  {
    title: "PHP Hosting",
    desc: "High-performance PHP hosting with support for PHP 8.x, MySQL, and easy deployment. Built for developers and dynamic web applications.",
    icon: Code,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Business Email Hosting",
    desc: "Professional email hosting with your own domain, advanced spam protection, and large mailboxes. Trusted communication for your brand.",
    icon: Mail,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Managed Cloud Services",
    desc: "Let our experts handle setup, monitoring, and maintenance of your cloud infrastructure. Focus on your business while we manage the tech.",
    icon: LifeBuoy,
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    title: "Tally on Cloud Hosting",
    desc: "Access your Tally data securely from anywhere, anytime. Enjoy high-speed cloud infrastructure, multi-user access, and seamless business operations without local server limitations.",
    icon: Tally5,
    gradient: "from-rose-500 to-pink-600",
  },
];

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <article
      className="group relative rounded-2xl sm:rounded-3xl p-px overflow-hidden
      bg-gradient-to-br from-white/15 via-white/[0.03] to-white/10
      transition-transform duration-200 hover:-translate-y-1
      motion-reduce:transform-none"
    >
      <div
        className="relative h-full rounded-[15px] sm:rounded-[23px]
        flex flex-col overflow-hidden
        bg-slate-900/90"
      >
        {/* Gradient accent */}
        <div
          className={`h-[3px] w-full bg-gradient-to-r ${service.gradient}`}
        />

        {/* Hover glow */}
        <div
          className={`absolute -top-10 -right-10 w-32 h-32
          rounded-full bg-gradient-to-br ${service.gradient}
          opacity-0 group-hover:opacity-10
          pointer-events-none`}
        />

        <div className="relative p-4 sm:p-7 flex flex-col flex-1">
          {/* Icon */}
          <div
            className={`w-10 h-10 sm:w-14 sm:h-14
            bg-gradient-to-br ${service.gradient}
            rounded-xl sm:rounded-2xl
            flex items-center justify-center
            text-white mb-3 sm:mb-5
            shadow-lg
            transition-transform duration-200
            group-hover:scale-105`}
          >
            <Icon size={18} className="sm:hidden" strokeWidth={1.8} />

            <Icon size={26} className="hidden sm:block" strokeWidth={1.8} />
          </div>

          {/* Title */}
          <h3
            className="text-[13.5px] sm:text-xl text-white
            mb-1.5 sm:mb-3 leading-snug font-semibold"
          >
            {service.title}
          </h3>

          {/* Description */}
          <p
            className="text-[11.5px] sm:text-sm
            text-slate-300/85 leading-relaxed
            flex-1 font-normal
            line-clamp-4 sm:line-clamp-none"
          >
            {service.desc}
          </p>

          {/* Learn More */}
          <div
            className="mt-3 sm:mt-5 pt-3 sm:pt-4
            border-t border-white/10 hidden sm:flex
            items-center gap-1.5 text-xs font-medium
            text-white/60
            group-hover:text-white transition-colors"
          >
            <span>Learn more</span>
            <ArrowRight size={13} />
          </div>
        </div>
      </div>
    </article>
  );
};

export default function Services() {
  return (
    <section
      className="relative w-full overflow-hidden
      bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950
      py-14 md:py-24 px-3 sm:px-6 lg:px-8"
    >
      {/* Static background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-32 -left-20
          w-[30rem] h-[30rem]
          bg-indigo-600/10 rounded-full blur-3xl"
        />

        <div
          className="absolute bottom-0 right-0
          w-[24rem] h-[24rem]
          bg-purple-600/10 rounded-full blur-3xl"
        />

        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <div
            className="inline-flex items-center gap-2
            bg-white/[0.06] border border-white/10
            text-white/70 text-[10.5px] font-semibold
            px-3.5 py-1.5 rounded-full mb-4 sm:mb-6
            tracking-[0.16em] uppercase"
          >
            <Shield size={11} className="text-indigo-300" strokeWidth={2} />
            What we offer
          </div>

          <h2
            className="text-[1.7rem] sm:text-4xl md:text-5xl
            text-white mb-4 sm:mb-5 leading-[1.12]
            font-semibold tracking-tight"
          >
            Our Core{" "}
            <span
              className="italic bg-gradient-to-r
              from-indigo-300 via-violet-300 to-purple-300
              bg-clip-text text-transparent"
            >
              Services
            </span>
          </h2>

          <p
            className="text-[13px] sm:text-base md:text-lg
            text-slate-300/80 leading-relaxed
            font-normal px-2"
          >
            Enterprise-grade cloud solutions built for Indian businesses — from
            powerful VPS hosting to managed cloud services and secure business
            email, engineered for performance, reliability, and scale.
          </p>
        </header>

        {/* Services Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-2
          lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
