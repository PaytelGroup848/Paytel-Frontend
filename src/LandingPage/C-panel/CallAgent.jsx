import { PhoneCall, ArrowRight, Headphones } from "lucide-react";

export default function HelpBanner() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <style>{`
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInScale { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .help-slide-left { animation: slideInLeft 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .help-slide-scale { animation: slideInScale 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards; opacity: 0; }
      `}</style>

      <div className="absolute -right-24 top-0 h-full w-1/2 bg-gradient-to-l from-blue-600/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:flex lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        <div className="help-slide-left lg:flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-200">
            <Headphones size={14} />
            <span>Need Assistance?</span>
          </div>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Can’t find what you’re looking for?
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Our experts are ready to help.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Get instant guidance on choosing the right plan, technical setup, or
            pricing. Talk to a real cloud specialist — no bots, no waiting.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-500/40 transition hover:shadow-xl hover:from-blue-700 hover:to-cyan-700"
            >
              <PhoneCall size={18} />
              <span>Call Agent Now</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <p className="flex items-center gap-1 text-sm text-slate-400">
              <span className="hidden sm:inline">Or dial</span>
              <span className="font-mono text-white">+91 93114 72355</span>
            </p>
          </div>
        </div>

        <div className="help-slide-scale mt-10 flex justify-center lg:mt-0 lg:flex-1 lg:justify-end">
          <div className="relative">
            <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-3xl bg-blue-600/20 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80"
              alt="Support agent ready to help"
              className="w-full max-w-sm rounded-2xl object-cover shadow-2xl shadow-slate-900/50 ring-1 ring-white/10"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute -bottom-3 -left-3 rounded-xl bg-slate-900/90 px-4 py-2 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10">
              <span className="flex items-center gap-1.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Available now
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
