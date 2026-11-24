export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes modalBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalPanelIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-modalBackdrop { animation: modalBackdropIn 0.2s ease-out both; }
        .animate-modalPanel { animation: modalPanelIn 0.2s ease-out both; }
      `}</style>

      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-modalBackdrop">
        <div
          className="absolute inset-0 bg-black/70"
          onClick={onClose}
          role="button"
          tabIndex={-1}
          aria-label="Close modal backdrop"
        />

        <div className="relative w-full max-w-3xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 animate-modalPanel">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-semibold text-textPrimary">
                {title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-textMuted hover:text-textPrimary transition-colors"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
