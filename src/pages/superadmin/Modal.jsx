import { useEffect, useRef, memo } from "react";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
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

export default function Modal({
  isOpen,
  onClose,
  title,
  size = "md",
  theme = "light",
  children,
}) {
  const overlayRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && isOpen && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const sizeMap = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  const isDark = theme === "dark";

  const styles = isDark
    ? {
        overlay: "bg-black/60 backdrop-blur-sm",
        panel: "bg-[#111] border border-white/10 text-slate-100",
        header: "border-white/10",
        title: "text-white",
        close: "text-slate-400 hover:text-white hover:bg-white/10",
      }
    : {
        overlay: "bg-black/30 backdrop-blur-sm",
        panel: "bg-white border border-slate-200 text-slate-900",
        header: "border-slate-100",
        title: "text-slate-900",
        close: "text-slate-400 hover:text-slate-700 hover:bg-slate-100",
      };

  // Click outside to close
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  // Early return — component unmounted when closed
  if (!isOpen) return null;

  return (
    <>
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes modalOverlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalPanelIn {
          from { opacity: 0; transform: scale(0.96) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modalOverlay { animation: modalOverlayIn 0.18s ease-out both; }
        .animate-modalPanel { animation: modalPanelIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>

      <div
        ref={overlayRef}
        onClick={handleOverlayClick}
        className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${styles.overlay} animate-modalOverlay`}
      >
        <div
          className={`relative w-full ${sizeMap[size]} rounded-2xl shadow-xl overflow-hidden ${styles.panel} animate-modalPanel`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between px-6 py-4 border-b ${styles.header}`}
          >
            <h2 className={`text-base font-semibold ${styles.title}`}>
              {title}
            </h2>
            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors ${styles.close}`}
              aria-label="Close modal"
            >
              <Icon name="x" size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5">{children}</div>
        </div>
      </div>
    </>
  );
}
