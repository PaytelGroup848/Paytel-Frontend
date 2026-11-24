import { ArrowRight } from "lucide-react";

export default function PricingService() {
  return (
    <section
      className="relative w-full overflow-hidden
      bg-gradient-to-br from-[#0b1121] via-[#131d3a] to-[#0f2b5c]
      pt-24 pb-20 md:pt-32 md:pb-28"
    >
      {/* Static Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 -left-40
          w-96 h-96 rounded-full bg-blue-600/10"
        />

        <div
          className="absolute -bottom-40 -right-40
          w-96 h-96 rounded-full bg-indigo-600/10"
        />

        <div
          className="absolute top-1/3 left-1/4
          w-72 h-72 rounded-full bg-purple-600/[0.06]"
        />
      </div>

      {/* Lightweight Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main Content */}
      <div
        className="relative max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-8
        flex flex-col lg:flex-row
        items-center gap-10 lg:gap-16"
      >
        {/* Left Side - Image */}
        <div className="flex-1 flex justify-center">
          <div
            className="relative w-72 h-72
            md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]"
          >
            <img
              src="/price.webp"
              alt="Cloudedata pricing and cloud hosting services"
              width="450"
              height="450"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right Side - Text */}
        <div className="flex-1 text-center lg:text-left">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl
            font-extrabold text-white leading-tight mb-6"
          >
            <span
              className="bg-gradient-to-r from-blue-400 to-indigo-400
              bg-clip-text text-transparent"
            >
              Choose a service
            </span>
            <br />
            and get started today
          </h1>

          <p
            className="text-blue-200/80 text-lg md:text-xl
            mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Affordable cloud infrastructure, VPS, and ERP hosting solutions
            built for Indian businesses. No hidden fees, scale as you grow.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2
              border border-white/30 text-white font-semibold
              px-7 py-3.5 rounded-full
              hover:bg-white/10 hover:border-white/60
              transition-colors duration-200"
            >
              Talk to Sales
            </a>
          </div>
        </div>
      </div>

      {/* Static Bottom Decoration */}
      <div
        className="absolute left-1/2 -translate-x-1/2
        bottom-0 translate-y-1/2
        w-[85%] max-w-3xl h-14
        bg-white/[0.04] rounded-2xl
        border border-white/[0.06]
        pointer-events-none"
      />
    </section>
  );
}
