// src/pages/vps/VpsSettings.jsx
import { useState, memo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useVpsInstance, useChangeRootPassword } from "../../../hooks/useVps";
import toast from "react-hot-toast";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    key: (
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    cpu: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </>
    ),
    hardDrive: (
      <>
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        <line x1="6" y1="16" x2="6.01" y2="16" />
        <line x1="10" y1="16" x2="10.01" y2="16" />
      </>
    ),
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    alertCircle: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </>
    ),
    save: (
      <>
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
      </>
    ),
    creditCard: (
      <>
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </>
    ),
    eyeOff: (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ),
    eye: (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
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

// ------------------- MOCK DATA & HELPERS -------------------
const mockIPInfo = {
  ipv4: "195.35.21.221",
  ipv6: "2a03:2880:2130:cf07:face:b00c:0:1",
  device: "KVM Virtual Server",
  location: "Mumbai, India",
  isp: "CloudData Networks",
  ptrRecord: "server.cloudeata.com",
};

// ------------------- MAIN COMPONENT -------------------
export default function VpsSettings() {
  const [activeTab, setActiveTab] = useState("settings");
  const { id } = useParams();

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes settingsTabFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-settingsTabFadeIn { animation: settingsTabFadeIn 0.2s ease-out both; }
      `}</style>

      {/* Header with logo */}
      <div className="flex items-center gap-3 border-b border-slate-200 pb-6">
        <div className="p-3 bg-indigo-100 rounded-2xl">
          <Icon name="settings" size={32} className="text-indigo-600" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
            Server Settings
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage root password, IP configuration, and SSH keys
          </p>
        </div>
      </div>

      {/* Toggle Buttons */}
      <div className="flex flex-wrap gap-3 border-b border-slate-200 pb-4">
        <TabButton
          active={activeTab === "settings"}
          onClick={() => setActiveTab("settings")}
          icon={<Icon name="settings" size={18} />}
          label="Settings"
        />
        <TabButton
          active={activeTab === "ip"}
          onClick={() => setActiveTab("ip")}
          icon={<Icon name="globe" size={18} />}
          label="IP Address"
        />
      </div>

      {/* Dynamic Content Area — CSS fade via key */}
      <div key={activeTab} className="mt-6 animate-settingsTabFadeIn">
        {activeTab === "settings" && <SettingsSection />}
        {activeTab === "ip" && <IPSection />}
        {activeTab === "ssh" && <SSHSection />}
      </div>
    </div>
  );
}

// ------------------- TAB BUTTON -------------------
const TabButton = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
      active
        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
        : "bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200"
    }`}
  >
    {icon}
    {label}
  </button>
);

// ------------------- SETTINGS SECTION -------------------
const SettingsSection = () => {
  const [step, setStep] = useState(1);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();
  const { data: instance } = useVpsInstance(id);
  const changePassword = useChangeRootPassword();

  const handleCurrentPasswordSubmit = (e) => {
    e.preventDefault();
    if (!currentPassword) {
      toast.error("Please enter current password");
      return;
    }
    setStep(2);
  };

  const handleNewPasswordSubmit = (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }
    setStep(3);
  };

  const handleConfirmPasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setIsLoading(true);
    try {
      await changePassword.mutateAsync({
        id: id,
        currentPassword: currentPassword,
        newPassword: newPassword,
      });
      setStep(1);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password changed successfully!");
    } catch (err) {
      console.error("Password change error:", err);
      toast.error(err.response?.data?.message || "Failed to change password");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[$@#&!]/)) strength++;

    if (strength <= 2) return { text: "Weak", color: "text-red-500" };
    if (strength <= 3) return { text: "Fair", color: "text-yellow-500" };
    if (strength <= 4) return { text: "Good", color: "text-blue-500" };
    return { text: "Strong", color: "text-green-500" };
  };

  return (
    <div className="space-y-6">
      {/* Change Root Password Card */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-100 rounded-xl">
            <Icon name="lock" size={24} className="text-amber-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Root Password</h3>
            <p className="text-sm text-slate-500">
              Change the administrator password for your VPS
            </p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  step >= s
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white text-slate-400"
                }`}
              >
                {step > s ? <Icon name="checkCircle" size={16} /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-0.5 mx-2 ${
                    step > s ? "bg-indigo-600" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Current Password */}
        {step === 1 && (
          <form onSubmit={handleCurrentPasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your current root password"
                  autoFocus
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  <Icon
                    name={showCurrentPassword ? "eyeOff" : "eye"}
                    size={16}
                  />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-5 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
            >
              Continue <Icon name="arrowRight" size={16} />
            </button>
          </form>
        )}

        {/* Step 2: New Password */}
        {step === 2 && (
          <form onSubmit={handleNewPasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter new root password"
                  autoFocus
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  <Icon name={showNewPassword ? "eyeOff" : "eye"} size={16} />
                </button>
              </div>
              {newPassword && (
                <p
                  className={`text-xs mt-1 ${getPasswordStrength(newPassword).color}`}
                >
                  Password strength: {getPasswordStrength(newPassword).text}
                </p>
              )}
              <p className="text-xs text-slate-400 mt-1">
                Minimum 6 characters
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 px-5 py-2 border border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 px-5 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
              >
                Continue <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirm Password */}
        {step === 3 && (
          <form onSubmit={handleConfirmPasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Re-enter new root password"
                  autoFocus
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  <Icon
                    name={showConfirmPassword ? "eyeOff" : "eye"}
                    size={16}
                  />
                </button>
              </div>
              {confirmPassword && newPassword !== confirmPassword && (
                <p className="text-xs text-red-500 mt-1">
                  Passwords do not match
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 px-5 py-2 border border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isLoading || newPassword !== confirmPassword}
                className="flex-1 px-5 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Icon name="save" size={16} />
                    Update Password
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </Card>

      {/* VPS Configuration Card */}
      <Card>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-xl">
              <Icon name="server" size={24} className="text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">VPS Configuration</h3>
              <p className="text-sm text-slate-500">
                Upgrade or downgrade your resources
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/vps")}
            className="px-4 py-2 text-sm font-semibold text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition"
          >
            Change Configuration
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
          <ConfigStat
            icon={<Icon name="cpu" size={18} />}
            label="vCPU Cores"
            value={`${instance?.planId?.vcpu || 1}`}
          />
          <ConfigStat
            icon={<Icon name="activity" size={18} />}
            label="RAM"
            value={`${instance?.planId?.ram}`}
          />
          <ConfigStat
            icon={<Icon name="hardDrive" size={18} />}
            label="Disk"
            value={`${instance?.planId?.storage}`}
          />
          <ConfigStat
            icon={<Icon name="creditCard" size={18} />}
            label="Current plan"
            value={`${instance?.planId?.name}`}
          />
        </div>
      </Card>
    </div>
  );
};

// ------------------- IP ADDRESS SECTION -------------------
const IPSection = () => {
  const { id } = useParams();
  const { data: instance } = useVpsInstance(id);

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
          <Icon name="globe" size={20} /> IP Address Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoRow label="IPv4" value={instance?.publicIp} copyable />
          <InfoRow label="Device" value={instance?.os} />
          <InfoRow label="Location" value={instance?.location} />
          <InfoRow label="ISP" value="Jio" />
        </div>
      </Card>
    </div>
  );
};

// ------------------- SSH KEY SECTION (preserved for future) -------------------
const SSHSection = () => {
  const [keys, setKeys] = useState([
    {
      id: 1,
      name: "Work Laptop",
      fingerprint: "SHA256:abc123...",
      publicKey: "ssh-rsa AAAAB3...",
    },
    {
      id: 2,
      name: "Home Desktop",
      fingerprint: "SHA256:def456...",
      publicKey: "ssh-rsa AAAAC3...",
    },
  ]);

  const handleDeleteKey = (id) => {
    if (confirm("Remove this SSH key?")) {
      setKeys(keys.filter((k) => k.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="font-bold text-slate-800 text-xl">SSH Keys</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {keys.map((key) => (
          <Card key={key.id}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-slate-800">{key.name}</h4>
                <p className="text-xs text-slate-500 font-mono mt-1">
                  {key.fingerprint}
                </p>
                <p className="text-xs text-slate-400 mt-2">{key.publicKey}</p>
              </div>
              <button
                onClick={() => handleDeleteKey(key.id)}
                className="text-red-500 hover:text-red-700 p-1"
              >
                <Icon name="trash" size={18} />
              </button>
            </div>
          </Card>
        ))}
      </div>
      {keys.length === 0 && (
        <div className="text-center py-10 text-slate-400">
          No SSH keys added.
        </div>
      )}
    </div>
  );
};

// ------------------- REUSABLE COMPONENTS -------------------
const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-2xl border border-slate-200 shadow-sm p-5 ${className}`}
  >
    {children}
  </div>
);

const InfoRow = ({ label, value, copyable = false }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex justify-between items-center border-b border-slate-100 pb-2">
      <span className="text-sm text-slate-500">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-mono font-medium text-slate-700">
          {value}
        </span>
        {copyable && (
          <button
            onClick={handleCopy}
            className="text-slate-400 hover:text-indigo-600"
          >
            {copied ? (
              <Icon name="checkCircle" size={14} />
            ) : (
              <Icon name="copy" size={14} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

const ConfigStat = ({ icon, label, value }) => (
  <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl">
    {icon}
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="font-bold text-slate-800">{value}</p>
    </div>
  </div>
);
