export default function Banner() {
  return (
    <div className="relative w-full min-h-[50%] lg:min-h-[50%] flex items-center overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50/80 to-pink-50/70 selection:bg-cyan-500/30">
      <style>{`
        @keyframes bannerFadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .banner-animate-up {
          animation: bannerFadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
      `}</style>

      <div className="relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-8 pt-30 pb-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <h1 className="banner-animate-up text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[1.1] tracking-tight mb-8 px-4">
            <span className="inline-block bg-gradient-to-b from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent pb-2">
              Cloudedata
            </span>{" "}
            <span className="pb-3 inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-xl">
              Blogs
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
}
