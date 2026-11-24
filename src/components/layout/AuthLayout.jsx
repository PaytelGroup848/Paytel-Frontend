import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({ children }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-slate-50">
      {/* Base gradient (light) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-indigo-50 to-sky-100" />

      {/* Soft colour blobs (slow drift) */}
      <div className="auth-blob-a absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-indigo-300/50 blur-[120px] pointer-events-none" />
      <div className="auth-blob-b absolute -bottom-40 -right-32 w-[520px] h-[520px] rounded-full bg-sky-300/50 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] rounded-full bg-violet-200/50 blur-[140px] pointer-events-none" />

      {/* Fading grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
        }}
      />

      {/* Back button */}
      <button
        type="button"
        onClick={handleBack}
        className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 cursor-pointer flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium text-slate-700 bg-white/80 hover:bg-white border border-slate-200 shadow-sm backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Content: always centered, never scrolls (shrinks on short screens) */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-4">
        <div className="auth-content w-full flex items-center justify-center">
          {children}
        </div>
      </div>

      <style>{`
        /* Short screens: shrink the card so it always fits without scrolling */
        @media (max-height: 740px) { .auth-content { zoom: 0.92; } }
        @media (max-height: 680px) { .auth-content { zoom: 0.84; } }
        @media (max-height: 600px) { .auth-content { zoom: 0.74; } }
        @media (max-height: 520px) { .auth-content { zoom: 0.62; } }

        @media (prefers-reduced-motion: no-preference) {
          .auth-blob-a { animation: authDriftA 18s ease-in-out infinite alternate; }
          .auth-blob-b { animation: authDriftB 22s ease-in-out infinite alternate; }
        }
        @keyframes authDriftA {
          from { transform: translate(0, 0); }
          to   { transform: translate(60px, 40px); }
        }
        @keyframes authDriftB {
          from { transform: translate(0, 0); }
          to   { transform: translate(-50px, -40px); }
        }
      `}</style>
    </div>
  );
}
