import React, { useState, useEffect, memo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import EmailSidebar from "./EmailSidebar";
import {
  useEmailOrder,
  useMailboxes,
  useDeleteMailbox,
  useEmailOrders,
} from "../../hooks/useEmailHosting";
import CreateMailboxModal from "./CreateMailboxModal";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "", fill = "none" }) => {
  const paths = {
    home: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    ),
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    circle: <circle cx="12" cy="12" r="10" fill={fill} />,
    refreshCw: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </>
    ),
    plusCircle: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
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
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    arrowLeft: (
      <>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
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
    copy: (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    ),
    check: <polyline points="20 6 9 17 4 12" />,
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
   Enhanced Plan Detail Card
   ───────────────────────────────────────────── */
const PlanDetailCard = ({ order }) => (
  <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/80 hover:shadow-2xl transition-shadow duration-300 animate-mailboxPageIn">
    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Icon name="shield" size={24} className="text-indigo-500" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            {order.planId?.name} Email
          </h2>
        </div>
        <p className="text-sm text-slate-500 font-mono bg-slate-50 px-3 py-1 rounded-lg inline-block">
          {order.domain}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
            order.status === "active"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-emerald-100/50"
              : "bg-amber-50 text-amber-700 border border-amber-200"
          }`}
        >
          <Icon
            name="circle"
            size={8}
            className="inline mr-1.5"
            fill="currentColor"
          />
          {order.status.toUpperCase()}
        </span>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-3 flex items-center gap-3 border border-slate-100">
        <div className="p-2 bg-indigo-100 rounded-lg">
          <Icon name="calendar" size={16} className="text-indigo-600" />
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
            Expires on
          </p>
          <p className="text-sm font-semibold text-slate-800">
            {new Date(order.expiresAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
      <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-3 flex items-center gap-3 border border-slate-100">
        <div className="p-2 bg-emerald-100 rounded-lg">
          <Icon name="server" size={16} className="text-emerald-600" />
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
            Billing
          </p>
          <p className="text-sm font-semibold text-slate-800 capitalize">
            {order.billingTenure}
          </p>
        </div>
      </div>
      <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-3 flex items-center gap-3 border border-slate-100">
        <div className="p-2 bg-violet-100 rounded-lg">
          <Icon name="users" size={16} className="text-violet-600" />
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
            Mailboxes
          </p>
          <p className="text-sm font-semibold text-slate-800">
            Up to {order?.mailboxCount} Mailboxes
          </p>
        </div>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   Enhanced Mailbox Table
   ───────────────────────────────────────────── */
const MailboxTable = ({ domain, mailboxes, onDelete, onRefresh }) => {
  const [showPasswords, setShowPasswords] = useState({});
  const [copiedField, setCopiedField] = useState("");

  const copyToClipboard = async (text, fieldKey) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldKey);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopiedField(""), 2000);
    } catch (err) {
      toast.error("Failed to copy");
    }
  };

  const togglePassword = (email) => {
    setShowPasswords((prev) => ({
      ...prev,
      [email]: !prev[email],
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/80 animate-mailboxPageIn">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Mailboxes</h3>
          <p className="text-sm text-slate-500 mt-1">
            Manage your email accounts
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
          title="Refresh"
        >
          <Icon name="refreshCw" size={18} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b-2 border-slate-200">
            <tr className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="pb-4 pr-4">Email Address</th>
              <th className="pb-4 pr-4">Display Name</th>
              <th className="pb-4 pr-4">Password</th>
              <th className="pb-4 pr-4">Status</th>
              <th className="pb-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mailboxes?.map((mb, idx) => (
              <tr
                key={idx}
                className="hover:bg-slate-50/80 transition-colors group animate-mailboxRowIn"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-2">
                    <Icon
                      name="mail"
                      size={14}
                      className="text-slate-400 group-hover:text-indigo-500 transition-colors"
                    />
                    <span className="font-medium text-slate-800">
                      {mb.username}@{domain}
                    </span>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          `${mb.username}@${domain}`,
                          `email-${idx}`,
                        )
                      }
                      className="p-1 cursor-pointer rounded-md hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"
                      title="Copy Email"
                    >
                      <Icon
                        name={copiedField === `email-${idx}` ? "check" : "copy"}
                        size={14}
                        className={
                          copiedField === `email-${idx}` ? "text-green-600" : ""
                        }
                      />
                    </button>
                  </div>
                </td>
                <td className="py-4 pr-4 text-slate-600">{mb.name || "—"}</td>
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 min-w-[100px] inline-block">
                      {showPasswords[mb.email] ? mb.password : "••••••••"}
                    </span>
                    <button
                      onClick={() => togglePassword(mb.email)}
                      className="p-1 text-slate-400 cursor-pointer hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                      title={
                        showPasswords[mb.email]
                          ? "Hide Password"
                          : "Show Password"
                      }
                    >
                      <Icon
                        name={showPasswords[mb.email] ? "eyeOff" : "eye"}
                        size={14}
                      />
                    </button>
                    <button
                      onClick={() =>
                        copyToClipboard(mb.password, `password-${idx}`)
                      }
                      className="p-1 rounded-md cursor-pointer hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"
                      title="Copy Password"
                    >
                      <Icon
                        name={
                          copiedField === `password-${idx}` ? "check" : "copy"
                        }
                        size={14}
                        className={
                          copiedField === `password-${idx}`
                            ? "text-green-600"
                            : ""
                        }
                      />
                    </button>
                  </div>
                </td>
                <td className="py-4 pr-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                      mb.active === 1
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    <Icon name="circle" size={6} fill="currentColor" />
                    {mb.active === 1 ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="py-4 text-right space-x-2">
                  <button
                    onClick={() =>
                      window.open(`https://cloudewebmail.com`, "_blank")
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 transition-all duration-200 hover:scale-105 active:scale-95"
                  >
                    <Icon name="globe" size={12} /> Webmail
                  </button>
                  <button
                    onClick={() => onDelete(mb.username + "@" + domain)}
                    className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 transition-all duration-200 active:scale-95"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Main Mailbox Page
   ───────────────────────────────────────────── */
export default function EmailMailboxPage({ totalMailBox }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    data: order,
    isLoading: isOrderLoading,
    refetch: refetchOrder,
  } = useEmailOrder(id);
  const {
    data: mailboxes,
    isLoading: isMailboxesLoading,
    refetch: refetchMailboxes,
  } = useMailboxes(id);
  const deleteMailboxMutation = useDeleteMailbox(id);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleDelete = async (email) => {
    if (window.confirm(`Are you sure you want to delete mailbox ${email}?`)) {
      try {
        await deleteMailboxMutation.mutateAsync(email);
        refetchMailboxes();
      } catch (error) {
        toast.error("Failed to delete mailbox", { id: "delete" });
      }
    }
  };

  const handleRefresh = () => {
    refetchOrder();
    refetchMailboxes();
    toast.success("Refreshed successfully");
  };

  if (isOrderLoading || isMailboxesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Loading mailbox data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes mailboxPageIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes mailboxRowIn {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes mailboxEmptyIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-mailboxPageIn { animation: mailboxPageIn 0.4s ease-out both; }
        .animate-mailboxRowIn { animation: mailboxRowIn 0.35s ease-out both; }
        .animate-mailboxEmptyIn { animation: mailboxEmptyIn 0.35s ease-out both; }
      `}</style>

      <div className="max-w-7xl mx-auto p-6 md:p-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 transition-colors group hover:-translate-x-0.5"
          >
            <Icon
              name="home"
              size={16}
              className="group-hover:scale-105 transition-transform"
            />
            <span>Dashboard</span>
          </button>
          <Icon name="chevronRight" size={14} className="text-slate-300" />
          <button
            onClick={() => navigate("/emails")}
            className="text-slate-500 hover:text-indigo-600 transition-colors hover:-translate-x-0.5"
          >
            Emails
          </button>
          <Icon name="chevronRight" size={14} className="text-slate-300" />
          <span className="font-semibold text-slate-800 bg-white px-3 py-1 rounded-lg shadow-sm">
            {order?.domain}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 space-y-6">
            {!order ? (
              <div className="text-center p-12 bg-white rounded-2xl border-2 border-slate-200 animate-mailboxPageIn">
                <Icon
                  name="mail"
                  size={64}
                  className="mx-auto text-slate-300 mb-4"
                />
                <p className="text-slate-600 font-medium">Order not found</p>
                <button
                  onClick={() => navigate("/emails")}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                  <Icon name="arrowLeft" size={16} /> Back to Emails
                </button>
              </div>
            ) : (
              <>
                <PlanDetailCard order={order} />

                {/* Create Mailbox Button */}
                <div className="flex justify-end animate-mailboxPageIn">
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="group cursor-pointer relative inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-600/40 transition-all duration-300 overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Icon
                      name="plusCircle"
                      size={18}
                      className="transition-transform group-hover:rotate-90 duration-300"
                    />
                    <span>Create New Mailbox</span>
                    <span className="absolute inset-0 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></span>
                    </span>
                  </button>
                </div>

                {mailboxes && mailboxes.length > 0 ? (
                  <MailboxTable
                    domain={order.domain}
                    mailboxes={mailboxes}
                    onDelete={handleDelete}
                    onRefresh={handleRefresh}
                  />
                ) : (
                  <div className="bg-white rounded-2xl p-16 text-center border-2 border-dashed border-slate-200 animate-mailboxEmptyIn">
                    <div className="max-w-sm mx-auto">
                      <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon
                          name="mail"
                          size={40}
                          className="text-indigo-400"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">
                        No mailboxes yet
                      </h3>
                      <p className="text-slate-500 mb-6">
                        Create your first mailbox to start sending and receiving
                        emails
                      </p>
                      <button
                        onClick={() => setShowCreateModal(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-md hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Icon name="plusCircle" size={16} />
                        Create First Mailbox
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Create Mailbox Modal */}
      {showCreateModal && (
        <CreateMailboxModal
          isOpen={showCreateModal}
          onClose={() => {
            setShowCreateModal(false);
            refetchMailboxes();
          }}
          orderId={id}
          domain={order?.domain}
        />
      )}
    </div>
  );
}
