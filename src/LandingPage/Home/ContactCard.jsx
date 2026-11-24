import { Headphones, ArrowRight } from "lucide-react";

export default function PlanHelp() {
  return (
    <section className="mt-0 mb-0 w-full bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <style>{`
        @keyframes helpSlideLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes helpScaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .help-slide-left { animation: helpSlideLeft 0.5s ease-out forwards; opacity: 0; }
        .help-scale-in { animation: helpScaleIn 0.5s ease-out 0.1s forwards; opacity: 0; }
      `}</style>

      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-400 via-transparent to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #818cf8 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Glass card */}
        <div className="relative bg-white rounded-3xl shadow-2xl shadow-purple-500/10 border border-white/60 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
            {/* Left Content */}
            <div className="help-slide-left p-8 md:p-10 lg:p-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Not sure which plan to choose?
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our smart Agent is here to help you find the best package for
                your business.
              </p>
              <a href="/contact">
                <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm rounded-2xl shadow-xl shadow-indigo-200 hover:shadow-indigo-300/50 transition-all group hover:scale-[1.02] active:scale-[0.98]">
                  <Headphones size={20} />
                  Talk to Our Agent
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </a>
            </div>

            {/* Right Video */}
            <div className="help-scale-in relative flex justify-center me-5 lg:justify-end p-6 lg:p-0">
              <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md">
                <video
                  className="w-full h-auto rounded-2xl shadow-md"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata" // Changed from auto to metadata to save initial load time
                >
                  <source src="/intro%20video_1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              {/* Decorative blobs */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full blur-3xl opacity-40" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
