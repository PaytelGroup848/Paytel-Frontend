import React, { useState, useEffect, useMemo, useCallback, memo } from "react";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    plus: (
      <>
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </>
    ),
    edit2: (
      <>
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      </>
    ),
    trash2: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>
    ),
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    save: (
      <>
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
      </>
    ),
    users: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    eye: (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    list: (
      <>
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </>
    ),
    alertTriangle: (
      <>
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    toggleLeft: (
      <>
        <rect x="1" y="5" width="22" height="14" rx="7" ry="7" />
        <circle cx="8" cy="12" r="3" />
      </>
    ),
    toggleRight: (
      <>
        <rect x="1" y="5" width="22" height="14" rx="7" ry="7" />
        <circle cx="16" cy="12" r="3" />
      </>
    ),
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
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

/* Helper for unique IDs */
const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now() + "-" + Math.random().toString(36).substr(2, 9);
};

const initialFirewalls = [
  {
    id: 1,
    name: "web-server",
    status: "Active",
    createdAt: "2024-07-30",
    updatedAt: "2024-12-06",
    rules: [
      {
        id: 101,
        protocol: "TCP",
        port: "22",
        source: "0.0.0.0/0",
        action: "ALLOW",
        description: "SSH access",
      },
      {
        id: 102,
        protocol: "TCP",
        port: "80,443",
        source: "0.0.0.0/0",
        action: "ALLOW",
        description: "HTTP/HTTPS",
      },
    ],
  },
  {
    id: 2,
    name: "database",
    status: "Active",
    createdAt: "2024-12-06",
    updatedAt: "2024-12-06",
    rules: [
      {
        id: 201,
        protocol: "TCP",
        port: "3306",
        source: "10.0.0.0/8",
        action: "ALLOW",
        description: "MySQL internal",
      },
    ],
  },
];

/* ─────────────────────────────────────────────
   Modal Components — CSS only
   ───────────────────────────────────────────── */
const ModalBackdrop = ({ children, onClose }) => (
  <div
    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-firewallBackdrop"
    onClick={onClose}
  >
    {children}
  </div>
);

const ModalContent = ({
  children,
  title,
  icon,
  onClose,
  maxWidth = "max-w-md",
}) => (
  <div
    className={`bg-white rounded-2xl shadow-2xl w-full ${maxWidth} max-h-[90vh] overflow-y-auto animate-firewallPanel`}
    onClick={(e) => e.stopPropagation()}
  >
    <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center z-10">
      <h2 className="text-xl font-bold flex items-center gap-2">
        {icon} {title}
      </h2>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-slate-600"
        aria-label="Close"
      >
        <Icon name="x" size={20} />
      </button>
    </div>
    <div className="p-6">{children}</div>
  </div>
);

const TeamModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <ModalBackdrop onClose={onClose}>
      <ModalContent
        title="Team Access"
        icon={<Icon name="users" size={24} className="text-indigo-600" />}
        onClose={onClose}
      >
        <p className="text-slate-600 mb-4">
          Manage team members who can configure firewalls.
        </p>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <div>
              <p className="font-medium">admin@cloudedata.com</p>
              <p className="text-xs text-slate-400">Owner</p>
            </div>
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
              Full access
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <div>
              <p className="font-medium">devops@cloudedata.com</p>
              <p className="text-xs text-slate-400">Can edit rules</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full">
              Editor
            </span>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <input
            type="email"
            placeholder="Enter email address"
            className="flex-1 px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
          <button className="px-5 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">
            Invite
          </button>
        </div>
      </ModalContent>
    </ModalBackdrop>
  );
};

const RulesModal = ({
  firewall,
  onClose,
  onUpdateRule,
  onDeleteRule,
  onAddRule,
}) => {
  if (!firewall) return null;
  return (
    <ModalBackdrop onClose={onClose}>
      <ModalContent
        title={`Rules for ${firewall.name}`}
        icon={<Icon name="shield" size={20} className="text-indigo-600" />}
        onClose={onClose}
        maxWidth="max-w-4xl"
      >
        <button
          onClick={onAddRule}
          className="mb-5 flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          <Icon name="plus" size={16} /> Add Rule
        </button>
        <div className="space-y-3">
          {firewall.rules.map((rule) => (
            <div
              key={rule.id}
              className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={rule.protocol}
                      onChange={(e) =>
                        onUpdateRule(rule.id, "protocol", e.target.value)
                      }
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white"
                    >
                      <option>TCP</option>
                      <option>UDP</option>
                      <option>ICMP</option>
                    </select>
                    <input
                      type="text"
                      value={rule.port}
                      onChange={(e) =>
                        onUpdateRule(rule.id, "port", e.target.value)
                      }
                      placeholder="Port"
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 w-24"
                    />
                    <input
                      type="text"
                      value={rule.source}
                      onChange={(e) =>
                        onUpdateRule(rule.id, "source", e.target.value)
                      }
                      placeholder="Source (CIDR)"
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 w-36"
                    />
                    <select
                      value={rule.action}
                      onChange={(e) =>
                        onUpdateRule(rule.id, "action", e.target.value)
                      }
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1"
                    >
                      <option value="ALLOW">Allow</option>
                      <option value="DENY">Deny</option>
                    </select>
                    <input
                      type="text"
                      value={rule.description || ""}
                      onChange={(e) =>
                        onUpdateRule(rule.id, "description", e.target.value)
                      }
                      placeholder="Description"
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 flex-1"
                    />
                  </div>
                </div>
                <button
                  onClick={() => onDeleteRule(rule.id)}
                  className="text-slate-400 hover:text-red-600 p-1 ml-2"
                  aria-label="Delete rule"
                >
                  <Icon name="trash" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
        {firewall.rules.length === 0 && (
          <div className="text-center py-8 text-slate-400">
            <Icon name="shield" size={48} className="mx-auto mb-2 opacity-40" />
            No rules added yet.
          </div>
        )}
      </ModalContent>
    </ModalBackdrop>
  );
};

const FirewallFormModal = ({
  isOpen,
  onClose,
  editingFirewall,
  initialForm,
  onSave,
}) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (isOpen) {
      setForm(initialForm);
    }
  }, [isOpen, initialForm]);

  const addRuleToForm = () => {
    setForm((prev) => ({
      ...prev,
      rules: [
        ...prev.rules,
        {
          id: generateId(),
          protocol: "TCP",
          port: "",
          source: "",
          action: "ALLOW",
          description: "",
        },
      ],
    }));
  };

  const updateRuleInForm = (ruleId, field, value) => {
    setForm((prev) => ({
      ...prev,
      rules: prev.rules.map((rule) =>
        rule.id === ruleId ? { ...rule, [field]: value } : rule,
      ),
    }));
  };

  const removeRuleFromForm = (ruleId) => {
    setForm((prev) => ({
      ...prev,
      rules: prev.rules.filter((rule) => rule.id !== ruleId),
    }));
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    onSave(form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <ModalBackdrop onClose={onClose}>
      <ModalContent
        title={editingFirewall ? "Edit Firewall" : "Create New Firewall"}
        icon={<Icon name="shield" size={20} className="text-indigo-600" />}
        onClose={onClose}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Firewall Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., web-server, database"
                className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Status
              </label>
              <div className="flex items-center gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, status: true })}
                  className={`px-4 py-2 rounded-xl font-semibold transition ${
                    form.status
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  Active
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, status: false })}
                  className={`px-4 py-2 rounded-xl font-semibold transition ${
                    !form.status
                      ? "bg-slate-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  Inactive
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-slate-700">
                Firewall Rules
              </label>
              <button
                type="button"
                onClick={addRuleToForm}
                className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                <Icon name="plus" size={14} /> Add Rule
              </button>
            </div>
            <div className="space-y-3">
              {form.rules.map((rule, idx) => (
                <div
                  key={rule.id}
                  className="bg-slate-50 p-4 rounded-xl border border-slate-200"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-400">
                      Rule {idx + 1}
                    </span>
                    <button
                      onClick={() => removeRuleFromForm(rule.id)}
                      className="text-slate-400 hover:text-red-600"
                      aria-label="Remove rule"
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={rule.protocol}
                      onChange={(e) =>
                        updateRuleInForm(rule.id, "protocol", e.target.value)
                      }
                      className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    >
                      <option>TCP</option>
                      <option>UDP</option>
                      <option>ICMP</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Port (e.g., 80, 443, 3000-4000)"
                      value={rule.port}
                      onChange={(e) =>
                        updateRuleInForm(rule.id, "port", e.target.value)
                      }
                      className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Source IP/CIDR (e.g., 0.0.0.0/0)"
                      value={rule.source}
                      onChange={(e) =>
                        updateRuleInForm(rule.id, "source", e.target.value)
                      }
                      className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                    <select
                      value={rule.action}
                      onChange={(e) =>
                        updateRuleInForm(rule.id, "action", e.target.value)
                      }
                      className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    >
                      <option value="ALLOW">Allow</option>
                      <option value="DENY">Deny</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Description (optional)"
                      value={rule.description}
                      onChange={(e) =>
                        updateRuleInForm(rule.id, "description", e.target.value)
                      }
                      className="px-3 py-2 border border-slate-300 rounded-lg text-sm sm:col-span-2"
                    />
                  </div>
                </div>
              ))}
              {form.rules.length === 0 && (
                <p className="text-center text-slate-400 text-sm py-4">
                  No rules added. Click "Add Rule" to create one.
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2"
          >
            <Icon name="save" size={18} />{" "}
            {editingFirewall ? "Update Firewall" : "Create Firewall"}
          </button>
        </div>
      </ModalContent>
    </ModalBackdrop>
  );
};

/* ─────────────────────────────────────────────
   Main Component
   ───────────────────────────────────────────── */
const FirewallManager = () => {
  const [firewalls, setFirewalls] = useState(initialFirewalls);
  const [fwModalOpen, setFwModalOpen] = useState(false);
  const [editingFw, setEditingFw] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [selectedFirewall, setSelectedFirewall] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const initialForm = useMemo(
    () => ({
      name: editingFw ? editingFw.name : "",
      status: editingFw ? editingFw.status === "Active" : true,
      rules: editingFw
        ? editingFw.rules.map((r) => ({ ...r }))
        : [
            {
              id: generateId(),
              protocol: "TCP",
              port: "",
              source: "",
              action: "ALLOW",
              description: "",
            },
          ],
    }),
    [editingFw],
  );

  const openAddFirewall = () => {
    setEditingFw(null);
    setFwModalOpen(true);
  };

  const openEditFirewall = (fw) => {
    setEditingFw(fw);
    setFwModalOpen(true);
  };

  const saveFirewall = (formData) => {
    const today = new Date().toISOString().split("T")[0];
    const statusText = formData.status ? "Active" : "Inactive";
    const cleanedRules = formData.rules.filter((r) => r.port && r.source);

    if (editingFw) {
      setFirewalls((prev) =>
        prev.map((fw) =>
          fw.id === editingFw.id
            ? {
                ...fw,
                name: formData.name,
                status: statusText,
                rules: cleanedRules,
                updatedAt: today,
              }
            : fw,
        ),
      );
    } else {
      setFirewalls((prev) => [
        ...prev,
        {
          id: generateId(),
          name: formData.name,
          status: statusText,
          createdAt: today,
          updatedAt: today,
          rules: cleanedRules,
        },
      ]);
    }
    setFwModalOpen(false);
  };

  const toggleFirewallStatus = (fwId, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";
    setFirewalls((prev) =>
      prev.map((fw) =>
        fw.id === fwId
          ? {
              ...fw,
              status: newStatus,
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : fw,
      ),
    );
  };

  const confirmDeleteFirewall = (fw) => setDeleteConfirm(fw);
  const deleteFirewall = () => {
    setFirewalls((prev) => prev.filter((fw) => fw.id !== deleteConfirm.id));
    setDeleteConfirm(null);
  };

  const updateRuleInFirewall = (ruleId, field, value) => {
    setFirewalls((prev) =>
      prev.map((fw) =>
        fw.id === selectedFirewall.id
          ? {
              ...fw,
              rules: fw.rules.map((rule) =>
                rule.id === ruleId ? { ...rule, [field]: value } : rule,
              ),
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : fw,
      ),
    );
  };

  const deleteRuleFromFirewall = (ruleId) => {
    setFirewalls((prev) =>
      prev.map((fw) =>
        fw.id === selectedFirewall.id
          ? {
              ...fw,
              rules: fw.rules.filter((rule) => rule.id !== ruleId),
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : fw,
      ),
    );
  };

  const addRuleToFirewall = () => {
    const newRule = {
      id: generateId(),
      protocol: "TCP",
      port: "",
      source: "",
      action: "ALLOW",
      description: "",
    };
    setFirewalls((prev) =>
      prev.map((fw) =>
        fw.id === selectedFirewall.id
          ? {
              ...fw,
              rules: [...fw.rules, newRule],
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : fw,
      ),
    );
  };

  const filteredFirewalls = firewalls.filter((fw) =>
    fw.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/30 py-8 px-4 sm:px-6 lg:px-8">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes firewallBackdrop {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes firewallPanel {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes firewallCardIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-firewallBackdrop { animation: firewallBackdrop 0.2s ease-out both; }
        .animate-firewallPanel { animation: firewallPanel 0.25s ease-out both; }
        .animate-firewallCardIn { animation: firewallCardIn 0.4s ease-out both; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 flex items-center gap-3">
              <Icon name="shield" size={32} className="text-indigo-600" />
              Firewall Configuration
            </h1>
            <p className="text-slate-500 mt-1">
              Manage security groups, inbound rules, and team access
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setTeamModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold rounded-xl transition shadow-sm"
            >
              <Icon name="users" size={18} /> Team
            </button>
            <button
              onClick={openAddFirewall}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-lg shadow-indigo-200 active:scale-95"
            >
              <Icon name="plus" size={18} /> Add Firewall
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Icon name="server" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">
                Total Firewalls
              </p>
              <p className="text-2xl font-extrabold text-slate-800">
                {firewalls.length}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Icon name="activity" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">
                Active
              </p>
              <p className="text-2xl font-extrabold text-slate-800">
                {firewalls.filter((f) => f.status === "Active").length}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Icon name="list" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">
                Total Rules
              </p>
              <p className="text-2xl font-extrabold text-slate-800">
                {firewalls.reduce((sum, f) => sum + f.rules.length, 0)}
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mb-8">
          <Icon
            name="search"
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search firewalls..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Firewall Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFirewalls.map((fw) => (
            <div
              key={fw.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden animate-firewallCardIn"
            >
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-md">
                      <Icon name="shield" size={20} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {fw.name}
                    </h3>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => openEditFirewall(fw)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg transition"
                      aria-label="Edit firewall"
                    >
                      <Icon name="edit2" size={16} />
                    </button>
                    <button
                      onClick={() => confirmDeleteFirewall(fw)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition"
                      aria-label="Delete firewall"
                    >
                      <Icon name="trash2" size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 mt-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Status</span>
                    <button
                      onClick={() => toggleFirewallStatus(fw.id, fw.status)}
                      className={`flex items-center gap-2 px-2 py-1 rounded-full text-xs font-bold transition ${
                        fw.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon
                        name={
                          fw.status === "Active" ? "toggleRight" : "toggleLeft"
                        }
                        size={16}
                      />
                      {fw.status}
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Rules</span>
                    <span className="font-semibold text-slate-700">
                      {fw.rules.length} rules
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <Icon
                      name="calendar"
                      size={12}
                      className="text-slate-400"
                    />
                    <span className="text-slate-500">
                      Created: {fw.createdAt}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedFirewall(fw)}
                  className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 bg-slate-50 hover:bg-indigo-50 text-indigo-600 font-semibold rounded-xl transition"
                >
                  <Icon name="eye" size={16} /> Manage Rules{" "}
                  <Icon name="chevronRight" size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredFirewalls.length === 0 && (
          <div className="text-center py-20">
            <Icon name="shield" size={48} className="mx-auto text-slate-300" />
            <h3 className="mt-4 text-lg font-semibold text-slate-700">
              No firewalls found
            </h3>
          </div>
        )}

        {/* Modals */}
        <TeamModal
          isOpen={teamModalOpen}
          onClose={() => setTeamModalOpen(false)}
        />
        {selectedFirewall && (
          <RulesModal
            firewall={selectedFirewall}
            onClose={() => setSelectedFirewall(null)}
            onUpdateRule={updateRuleInFirewall}
            onDeleteRule={deleteRuleFromFirewall}
            onAddRule={addRuleToFirewall}
          />
        )}
        {fwModalOpen && (
          <FirewallFormModal
            isOpen={fwModalOpen}
            onClose={() => setFwModalOpen(false)}
            editingFirewall={editingFw}
            initialForm={initialForm}
            onSave={saveFirewall}
          />
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <ModalBackdrop onClose={() => setDeleteConfirm(null)}>
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-firewallPanel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-red-600 mb-4">
                <Icon name="alertTriangle" size={24} />
                <h3 className="text-xl font-bold">Delete Firewall</h3>
              </div>
              <p className="text-slate-600 mb-6">
                Are you sure you want to delete{" "}
                <strong>{deleteConfirm.name}</strong>? This action cannot be
                undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={deleteFirewall}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </ModalBackdrop>
        )}
      </div>
    </div>
  );
};

export default FirewallManager;
