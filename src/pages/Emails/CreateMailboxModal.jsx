import React, { useState, memo } from "react";
import { useCreateMailbox } from "../../hooks/useEmailHosting";
import toast from "react-hot-toast";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, style, className = "" }) => {
  const paths = {
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    user: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    loader2: <path d="M21 12a9 9 0 1 1-6.219-8.56" />,
    eye: (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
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
      style={style}
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
});

export default function CreateMailboxModal({
  isOpen,
  onClose,
  orderId,
  domain,
}) {
  const [localPart, setLocalPart] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const createMailboxMutation = useCreateMailbox(orderId);

  const validatePassword = (pass) => {
    const hasMinLength = pass.length >= 8;
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const hasNumber = /\d/.test(pass);
    const hasSpecialChar = /[@$!%*?&]/.test(pass);

    if (!hasMinLength) return "Password must be at least 8 characters";
    if (!hasUpperCase)
      return "Password must contain at least one uppercase letter";
    if (!hasLowerCase)
      return "Password must contain at least one lowercase letter";
    if (!hasNumber) return "Password must contain at least one number";
    if (!hasSpecialChar)
      return "Password must contain at least one special character (@$!%*?&)";

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const passwordValidationError = validatePassword(password);
    if (passwordValidationError) {
      toast.error(passwordValidationError, { style: { zIndex: 20000 } });
      setPasswordError(passwordValidationError);
      return;
    }

    setPasswordError("");

    if (!localPart.trim()) {
      toast.error("Please enter an email address", {
        style: { zIndex: 20000 },
      });
      return;
    }

    if (!password) {
      toast.error("Please enter a password", { style: { zIndex: 20000 } });
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters", {
        style: { zIndex: 20000 },
      });
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._-]+$/;
    if (!emailRegex.test(localPart)) {
      toast.error("Use only letters, numbers, dots, underscores, and hyphens", {
        style: { zIndex: 20000 },
      });
      return;
    }

    try {
      await createMailboxMutation.mutateAsync({
        local_part: localPart,
        name: name || localPart,
        password,
      });

      toast.success(`Mailbox ${localPart}@${domain} created successfully!`, {
        style: { zIndex: 20000 },
      });
      onClose();

      setLocalPart("");
      setName("");
      setPassword("");
      setShowPassword(false);
    } catch (err) {
      // Error handled by mutation
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes mailboxBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes mailboxPanelIn {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes mailboxSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .animate-mailboxBackdrop { animation: mailboxBackdropIn 0.2s ease-out both; }
        .animate-mailboxPanel { animation: mailboxPanelIn 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) both; }
        .animate-mailboxSpin { animation: mailboxSpin 1s linear infinite; }
      `}</style>

      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10000,
          background: "rgba(15,23,42,0.6)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
        }}
        className="animate-mailboxBackdrop"
      >
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            width: "100%",
            maxWidth: 480,
            overflow: "hidden",
            boxShadow: "0 40px 100px rgba(0,0,0,0.25)",
          }}
          className="animate-mailboxPanel"
        >
          <div
            style={{
              padding: "24px 32px",
              borderBottom: "1px solid #F1F5F9",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>
              Create Mailbox
            </h2>
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#64748B",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#4F46E5")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#64748B")}
              aria-label="Close"
            >
              <Icon name="x" size={20} />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {/* Email Address */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#64748B",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <Icon
                  name="mail"
                  size={18}
                  style={{
                    position: "absolute",
                    left: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#94A3B8",
                  }}
                />
                <div style={{ display: "flex", alignItems: "center" }}>
                  <input
                    style={{
                      width: "100%",
                      padding: "12px 16px 12px 44px",
                      borderRadius: 12,
                      border: "1.5px solid #E2E8F0",
                      fontSize: 14,
                      color: "#1E293B",
                      outline: "none",
                      transition: "all 0.2s",
                      paddingRight: "120px",
                    }}
                    type="text"
                    placeholder="john.doe"
                    value={localPart}
                    onChange={(e) => setLocalPart(e.target.value.toLowerCase())}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "#4F46E5")}
                    onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
                  />
                  <span
                    style={{
                      position: "absolute",
                      right: 16,
                      color: "#64748B",
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    @{domain}
                  </span>
                </div>
              </div>
            </div>

            {/* Display Name */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#64748B",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Display Name
              </label>
              <div style={{ position: "relative" }}>
                <Icon
                  name="user"
                  size={18}
                  style={{
                    position: "absolute",
                    left: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#94A3B8",
                  }}
                />
                <input
                  style={{
                    width: "100%",
                    padding: "12px 16px 12px 44px",
                    borderRadius: 12,
                    border: "1.5px solid #E2E8F0",
                    fontSize: 14,
                    color: "#1E293B",
                    outline: "none",
                    transition: "all 0.2s",
                  }}
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  onFocus={(e) => (e.target.style.borderColor = "#4F46E5")}
                  onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#64748B",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <Icon
                  name="lock"
                  size={18}
                  style={{
                    position: "absolute",
                    left: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#94A3B8",
                    zIndex: 1,
                  }}
                />
                <input
                  style={{
                    width: "100%",
                    padding: "12px 50px 12px 44px",
                    borderRadius: 12,
                    border: `1.5px solid ${passwordError ? "#EF4444" : "#E2E8F0"}`,
                    fontSize: 14,
                    color: "#1E293B",
                    outline: "none",
                    transition: "all 0.2s",
                  }}
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError("");
                  }}
                  required
                  onFocus={(e) =>
                    (e.target.style.borderColor = passwordError
                      ? "#EF4444"
                      : "#4F46E5")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = passwordError
                      ? "#EF4444"
                      : "#E2E8F0")
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#94A3B8",
                    display: "flex",
                    alignItems: "center",
                    padding: 4,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#4F46E5")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#94A3B8")
                  }
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
                </button>
              </div>
              {passwordError && (
                <p style={{ fontSize: 12, color: "#EF4444", marginTop: 4 }}>
                  {passwordError}
                </p>
              )}
              <p style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>
                Password must be at least 8 characters and include uppercase,
                lowercase, number, and special character (@$!%*?&)
              </p>
            </div>

            <button
              type="submit"
              disabled={createMailboxMutation.isPending}
              style={{
                marginTop: 10,
                width: "100%",
                padding: "14px",
                borderRadius: 14,
                border: "none",
                background: "linear-gradient(135deg, #4F46E5 0%, #3e38ad 100%)",
                color: "white",
                fontWeight: 700,
                fontSize: 14,
                cursor: createMailboxMutation.isPending
                  ? "not-allowed"
                  : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 10px 25px rgba(79, 70, 229, 0.3)",
                opacity: createMailboxMutation.isPending ? 0.7 : 1,
                transition: "transform 0.15s, opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!createMailboxMutation.isPending) {
                  e.currentTarget.style.transform = "scale(1.02)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
              onMouseDown={(e) => {
                if (!createMailboxMutation.isPending) {
                  e.currentTarget.style.transform = "scale(0.98)";
                }
              }}
              onMouseUp={(e) => {
                if (!createMailboxMutation.isPending) {
                  e.currentTarget.style.transform = "scale(1.02)";
                }
              }}
            >
              {createMailboxMutation.isPending ? (
                <>
                  <Icon
                    name="loader2"
                    size={18}
                    className="animate-mailboxSpin"
                  />
                  Creating...
                </>
              ) : (
                "Create Mailbox"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
