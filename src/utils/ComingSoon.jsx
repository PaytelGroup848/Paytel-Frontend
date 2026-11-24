import { Cloud, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-indigo-50 to-purple-50 overflow-hidden font-sans antialiased">
      {/* Static background decorations */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-200/30 rounded-full" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-purple-200/20 rounded-full" />
        <div className="absolute -bottom-10 left-1/4 w-72 h-72 bg-cyan-200/20 rounded-full" />
      </div>

      {/* Central content */}
      <div className="relative z-10 text-center px-6 max-w-xl mx-auto">
        {/* Cloud Logo */}
        <div className="inline-flex items-center justify-center w-24 h-24 bg-white shadow-xl rounded-3xl mb-6 border border-indigo-100">
          <Cloud
            size={48}
            className="text-indigo-600"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
          Coming Soon
        </h1>

        <p className="text-slate-500 text-lg max-w-md mx-auto mb-10">
          We’re working on something exciting. Stay tuned!
        </p>

        {/* Go Back Button */}
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.97] text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 transition-colors duration-200"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Go Back Home
        </button>
      </div>
    </div>
  );
}
