import React, { useState, memo } from "react";
import toast from "react-hot-toast";
import { useRebuildVps } from "../../../hooks/useVps";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 14, className = "" }) => {
  const paths = {
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    alertTriangle: (
      <>
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
    check: <polyline points="20 6 9 17 4 12" />,
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    arrowLeft: (
      <>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </>
    ),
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
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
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
    refreshCcw: (
      <>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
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

/* ─────────────────────────────────────────────
   OS distro SVGs — preserved
   ───────────────────────────────────────────── */
const UbuntuIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="17" stroke="#E95420" strokeWidth="5" />
    <circle cx="24" cy="7" r="4" fill="#E95420" />
    <circle cx="9.3" cy="32.5" r="4" fill="#E95420" />
    <circle cx="38.7" cy="32.5" r="4" fill="#E95420" />
    <path
      d="M24 7v7M9.3 32.5l6.1-3.5M38.7 32.5l-6.1-3.5"
      stroke="#E95420"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const DebianIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <path
      d="M30.7 8.5c-7.9-3.1-17.1 1.3-18.8 9.1-1.2 5.5 1.6 11.1 6.7 13.1 4.1 1.6 8.8-.1 10.3-3.8 1.2-3-.3-6.4-3.3-7.5-2.2-.8-4.6.1-5.3 2.1-.5 1.5.2 3.1 1.6 3.6"
      stroke="#D70A53"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M28.5 39.2c6.7-1.3 11.2-7.3 10.1-13.3"
      stroke="#D70A53"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="31.5" cy="10" r="2" fill="#D70A53" />
  </svg>
);

const AlmaLinuxIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <path d="M24 4 44 24 24 44 4 24 24 4Z" stroke="#0F5D9E" strokeWidth="4" />
    <path
      d="M24 13 35 24 24 35 13 24 24 13Z"
      stroke="#0F5D9E"
      strokeWidth="4"
    />
    <path
      d="M24 4v9M44 24h-9M24 44v-9M4 24h9"
      stroke="#0F5D9E"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const RockyLinuxIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="19" stroke="#10B981" strokeWidth="4" />
    <path
      d="M10.5 24a13.5 13.5 0 0 1 23-9.5L24 24l9.5 9.5A13.5 13.5 0 0 1 10.5 24Z"
      fill="#10B981"
    />
    <path
      d="M24 24 33.5 14.5"
      stroke="white"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

const CentOSIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <path d="M17 5h14v14H17z" fill="#932279" />
    <path d="M29 17h14v14H29z" fill="#262577" />
    <path d="M17 29h14v14H17z" fill="#D49B00" />
    <path d="M5 17h14v14H5z" fill="#3C6EB4" />
    <path d="M17 17h14v14H17z" fill="white" />
    <path
      d="M17 5v12M31 17h12M31 31v12M5 31h12"
      stroke="white"
      strokeWidth="2"
    />
  </svg>
);

const OS_OPTIONS = [
  {
    name: "Ubuntu 22.04",
    template: "ubuntu-22.04-x86_64",
    icon: UbuntuIcon,
    osid: 1199,
  },
  {
    name: "Ubuntu 24.04 LTS",
    template: "ubuntu-24.04-x86_64",
    icon: UbuntuIcon,
    tag: "LTS",
    osid: 1196,
  },
  {
    name: "AlmaLinux 9",
    template: "almalinux-9.7-x86_64",
    icon: AlmaLinuxIcon,
    osid: 1202,
  },
  {
    name: "AlmaLinux 10",
    template: "almalinux-10.1-x86_64",
    icon: AlmaLinuxIcon,
    osid: 1205,
  },
  {
    name: "Debian 11 Bullseye",
    template: "debian-11-x86_64",
    icon: DebianIcon,
    osid: 983,
  },
  {
    name: "Debian 12 Bookworm",
    template: "debian-12-x86_64",
    icon: DebianIcon,
    tag: "Stable",
    osid: 1057,
  },
  {
    name: "CentOS Stream 10",
    template: "centos-10.0-x86_64",
    icon: CentOSIcon,
    osid: 1181,
  },
  {
    name: "Rocky Linux 10",
    template: "rocky-10.1-x86_64",
    icon: RockyLinuxIcon,
    osid: 1208,
  },
];

const StepIndicator = ({ currentStep, steps }) => (
  <div className="flex items-center justify-between mb-8">
    {steps.map((step, index) => (
      <div key={step} className="flex-1 flex items-center">
        <div
          className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
            currentStep > index + 1
              ? "border-green-500 bg-green-500 text-white"
              : currentStep === index + 1
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-slate-300 bg-white text-slate-400"
          }`}
        >
          {currentStep > index + 1 ? (
            <Icon name="check" size={14} />
          ) : (
            index + 1
          )}
        </div>
        {index < steps.length - 1 && (
          <div
            className={`flex-1 h-0.5 mx-2 ${
              currentStep > index + 1 ? "bg-green-500" : "bg-slate-200"
            }`}
          />
        )}
      </div>
    ))}
  </div>
);

const Step1Warning = ({ onNext, hostname, onClose }) => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
        <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
          <Icon name="alertTriangle" size={24} className="text-amber-600" />
        </div>
        <div>
          <h4 className="font-bold text-amber-800 text-sm">
            Destructive Action
          </h4>
          <p className="text-xs text-amber-600 mt-0.5">
            This will permanently delete all data
          </p>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
        <p className="text-sm text-slate-600">
          You will delete all current VPS data and install a new operating
          system on <strong className="text-slate-900">{hostname}</strong>
        </p>
      </div>

      <div className="space-y-3">
        <div className="bg-red-50 rounded-xl p-3 flex gap-2 border border-red-100">
          <Icon
            name="alertTriangle"
            size={14}
            className="text-red-500 shrink-0 mt-0.5"
          />
          <p className="text-xs text-red-700">
            This will also delete any saved VPS snapshots and backups.
          </p>
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={(event) => setIsChecked(event.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-sm text-slate-600">
            I recognize that all my files will be deleted and cannot be restored
          </span>
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          onClick={onClose}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={onNext}
          disabled={!isChecked}
          className="px-6 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Next <Icon name="arrowRight" size={14} />
        </button>
      </div>
    </div>
  );
};

const Step2ChooseOS = ({ selectedOS, onSelectOS, onNext, onBack }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredOS = OS_OPTIONS.filter((os) =>
    os.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <div className="space-y-5">
      <div className="relative">
        <input
          type="text"
          placeholder="Search operating system..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto">
        {filteredOS.length > 0 ? (
          filteredOS.map((os) => {
            const OSIcon = os.icon;
            const isSelected = selectedOS?.template === os.template;
            return (
              <button
                key={os.template}
                type="button"
                onClick={() => onSelectOS(os)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-50/60 shadow-md"
                    : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="shrink-0">
                    <OSIcon className="w-9 h-9" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-slate-800 text-sm">
                        {os.name}
                      </p>
                      {os.tag && (
                        <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">
                          {os.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 break-all">
                      {os.template}
                    </p>
                  </div>
                  {isSelected && (
                    <Icon
                      name="checkCircle"
                      size={18}
                      className="text-indigo-600 shrink-0"
                    />
                  )}
                </div>
              </button>
            );
          })
        ) : (
          <div className="col-span-full py-8 text-center text-sm text-slate-400">
            No operating system found.
          </div>
        )}
      </div>

      <div className="flex justify-between gap-3 pt-4">
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 transition-all flex items-center gap-2"
        >
          <Icon name="arrowLeft" size={14} /> Back
        </button>
        <button
          onClick={onNext}
          disabled={!selectedOS}
          className="px-6 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Next <Icon name="arrowRight" size={14} />
        </button>
      </div>
    </div>
  );
};

const Step3SetPassword = ({ newPassword, setNewPassword, onNext, onBack }) => {
  const [showPassword, setShowPassword] = useState(false);

  const passwordChecks = {
    length: newPassword.length >= 8,
    lowercase: /[a-z]/.test(newPassword),
    uppercase: /[A-Z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
    special: /[$@#&!]/.test(newPassword),
  };
  const passwordStrength = Object.values(passwordChecks).filter(Boolean).length;

  const getStrengthText = () => {
    if (passwordStrength <= 2) return "Weak";
    if (passwordStrength <= 3) return "Fair";
    if (passwordStrength <= 4) return "Good";
    return "Strong";
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 2) return "bg-red-500";
    if (passwordStrength <= 3) return "bg-yellow-500";
    if (passwordStrength <= 4) return "bg-blue-500";
    return "bg-green-500";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
          <Icon name="shield" size={20} className="text-indigo-600" />
        </div>
        <div>
          <p className="font-bold text-slate-800 text-sm">
            Create new root password
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Setting a strong and secure root password ensures the protection of
            your VPS
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          New Root Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            autoComplete="new-password"
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 pr-10"
            placeholder="Enter new root password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <Icon name={showPassword ? "eyeOff" : "eye"} size={16} />
          </button>
        </div>

        {newPassword && (
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getStrengthColor()} transition-all`}
                  style={{ width: `${(passwordStrength / 5) * 100}%` }}
                />
              </div>
              <span className="text-xs font-medium">{getStrengthText()}</span>
            </div>
            <ul className="text-[10px] text-slate-400 mt-2 space-y-0.5">
              <li className={passwordChecks.length ? "text-green-600" : ""}>
                ✓ Minimum 8 characters
              </li>
              <li className={passwordChecks.uppercase ? "text-green-600" : ""}>
                ✓ At least one uppercase letter
              </li>
              <li className={passwordChecks.number ? "text-green-600" : ""}>
                ✓ At least one number
              </li>
              <li className={passwordChecks.special ? "text-green-600" : ""}>
                ✓ At least one special character ($ @ # & !)
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="flex justify-between gap-3 pt-4">
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 transition-all flex items-center gap-2"
        >
          <Icon name="arrowLeft" size={14} /> Back
        </button>
        <button
          onClick={onNext}
          disabled={!newPassword || passwordStrength < 3}
          className="px-6 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Next <Icon name="arrowRight" size={14} />
        </button>
      </div>
    </div>
  );
};

const Step4ConfirmPassword = ({
  confirmPassword,
  setConfirmPassword,
  onConfirm,
  onBack,
  loading,
  newPassword,
}) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
      <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
        <Icon name="alertTriangle" size={20} className="text-amber-600" />
      </div>
      <div>
        <p className="font-bold text-slate-800 text-sm">
          Confirm your password
        </p>
        <p className="text-xs text-slate-500 mt-0.5">
          Please re-enter the password to confirm
        </p>
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        Retype New Password
      </label>
      <input
        type="password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        autoComplete="new-password"
        className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
        placeholder="Re-enter new root password"
      />
      {confirmPassword && newPassword !== confirmPassword && (
        <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
      )}
    </div>

    <div className="flex justify-between gap-3 pt-4">
      <button
        onClick={onBack}
        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 transition-all flex items-center gap-2"
      >
        <Icon name="arrowLeft" size={14} /> Back
      </button>
      <button
        onClick={onConfirm}
        disabled={
          loading || !confirmPassword || newPassword !== confirmPassword
        }
        className="px-6 py-2.5 rounded-xl text-sm font-bold bg-red-600 text-white hover:bg-red-700 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {loading ? (
          <Icon name="refreshCcw" size={14} className="animate-spin" />
        ) : (
          <Icon name="server" size={14} />
        )}
        Reinstall Virtual Server
      </button>
    </div>
  </div>
);

const Step5Loading = ({ selectedOS, progress }) => (
  <div className="text-center space-y-6 py-8">
    <div className="relative w-24 h-24 mx-auto">
      <div className="w-24 h-24 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon name="server" size={32} className="text-indigo-600" />
      </div>
    </div>
    <div>
      <h4 className="text-lg font-black text-slate-800">
        Reinstalling {selectedOS?.name}
      </h4>
      <p className="text-sm text-slate-500 mt-1">
        This may take a few minutes...
      </p>
    </div>
    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
      <div
        className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
    <p className="text-xs text-slate-400">{progress}% completed</p>
  </div>
);

const Step6Success = ({ selectedOS, hostname, onClose }) => (
  <div className="text-center space-y-6 py-8">
    <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
      <Icon name="checkCircle" size={40} className="text-green-600" />
    </div>
    <div>
      <h4 className="text-xl font-black text-slate-800">Rebuild Complete!</h4>
      <p className="text-sm text-slate-500 mt-1">
        {selectedOS?.name} has been successfully installed on{" "}
        <strong>{hostname}</strong>
      </p>
    </div>
    <button
      onClick={onClose}
      className="px-6 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-all"
    >
      Done
    </button>
  </div>
);

export default function RebuildVpsModal({
  isOpen,
  onClose,
  instance,
  onRebuildComplete,
  type,
}) {
  const [step, setStep] = useState(1);
  const [selectedOS, setSelectedOS] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [progress, setProgress] = useState(0);
  const [isRebuilding, setIsRebuilding] = useState(false);
  const rebuildVps = useRebuildVps();

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleConfirmRebuild = async () => {
    const instanceId = instance?.id || instance?._id;
    if (!instanceId) {
      toast.error(
        "Instance information is missing. Please refresh the page and try again.",
      );
      console.error("Instance is missing or has no id:", instance);
      return;
    }
    if (!selectedOS || !newPassword || !confirmPassword) {
      toast.error("Please complete all steps");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsRebuilding(true);
    setProgress(5);
    setStep(5);

    let progressValue = 5;
    const progressInterval = setInterval(() => {
      progressValue = Math.min(progressValue + 5, 90);
      setProgress(progressValue);
    }, 1500);

    try {
      await rebuildVps.mutateAsync({
        id: instanceId,
        osId: selectedOS.osid,
        newPassword,
        confirmPassword,
      });
      clearInterval(progressInterval);
      setProgress(100);
      setTimeout(() => {
        setStep(6);
        setIsRebuilding(false);
        if (onRebuildComplete) onRebuildComplete();
      }, 500);
    } catch (error) {
      clearInterval(progressInterval);
      console.error("Rebuild failed:", error);
      toast.error(
        "Rebuild failed: " +
          (error?.response?.data?.message ||
            error?.message ||
            "Please try again."),
      );
      setIsRebuilding(false);
      setStep(4);
    }
  };

  const handleClose = () => {
    if (isRebuilding) {
      toast.error("Please wait until the VPS rebuild request finishes.");
      return;
    }
    setStep(1);
    setSelectedOS(null);
    setNewPassword("");
    setConfirmPassword("");
    setProgress(0);
    setIsRebuilding(false);
    onClose?.();
  };

  if (!isOpen || !instance) return null;

  return (
    <>
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes rebuildOverlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes rebuildPanelIn {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-rebuildOverlay { animation: rebuildOverlayIn 0.2s ease-out both; }
        .animate-rebuildPanel { animation: rebuildPanelIn 0.25s ease-out both; }
      `}</style>

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          onClick={handleClose}
          className="absolute inset-0 bg-slate-800/40 backdrop-blur-sm animate-rebuildOverlay"
        />

        <div className="bg-white rounded-3xl max-w-2xl w-full relative z-10 shadow-2xl border border-slate-200 overflow-hidden animate-rebuildPanel">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-red-50/80 to-white">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-red-100 rounded-xl">
                <Icon name="refreshCcw" size={20} className="text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Rebuild Operating System
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {instance?.hostname}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={isRebuilding}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors disabled:opacity-40"
              aria-label="Close rebuild dialog"
            >
              <Icon name="x" size={18} />
            </button>
          </div>

          <div className="p-6">
            {step <= 4 && (
              <StepIndicator
                currentStep={step}
                steps={["Warning", "Choose OS", "Set Password", "Confirm"]}
              />
            )}

            {step === 1 && (
              <Step1Warning
                onNext={handleNext}
                hostname={instance?.hostname}
                onClose={handleClose}
              />
            )}
            {step === 2 && (
              <Step2ChooseOS
                selectedOS={selectedOS}
                onSelectOS={setSelectedOS}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {step === 3 && (
              <Step3SetPassword
                newPassword={newPassword}
                setNewPassword={setNewPassword}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {step === 4 && (
              <Step4ConfirmPassword
                confirmPassword={confirmPassword}
                setConfirmPassword={setConfirmPassword}
                onConfirm={handleConfirmRebuild}
                onBack={handleBack}
                loading={isRebuilding}
                newPassword={newPassword}
              />
            )}
            {step === 5 && (
              <Step5Loading selectedOS={selectedOS} progress={progress} />
            )}
            {step === 6 && (
              <Step6Success
                selectedOS={selectedOS}
                hostname={instance?.hostname}
                onClose={handleClose}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
