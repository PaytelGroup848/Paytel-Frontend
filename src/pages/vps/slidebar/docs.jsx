import React, { useState, memo } from "react";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 16, className = "" }) => {
  const paths = {
    server: (
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>
    ),
    terminal: (
      <>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    shieldCheck: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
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
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    bookOpen: (
      <>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    ),
    externalLink: (
      <>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    command: (
      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    ),
    checkCircle: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
    sparkles: (
      <>
        <path d="M12 3l1.9 5.8L20 10l-5.8 1.9L12 18l-1.9-5.8L4 10l5.8-1.9L12 3z" />
        <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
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

const DocumentationPage = () => {
  const [activeSection, setActiveSection] = useState("intro");

  const sections = [
    { id: "intro", title: "What is VPS?", icon: "server" },
    { id: "setup", title: "Getting Started", icon: "terminal" },
    { id: "management", title: "Managing Servers", icon: "settings" },
    { id: "security", title: "Security Best Practices", icon: "shieldCheck" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-600 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes docPanelIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes docSpinSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes docPulseGlow {
          0%, 100% { opacity: 0.2; }
          50%      { opacity: 0.35; }
        }
        .animate-docPanelIn { animation: docPanelIn 0.5s ease-out both; }
        .animate-docSpinSlow { animation: docSpinSlow 8s linear infinite; }
        .animate-docPulseGlow { animation: docPulseGlow 2s ease-in-out infinite; }
        .no-sb::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[30%] bg-indigo-200/40 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-blue-100/50 blur-[120px] rounded-full" />
      </div>

      {/* Top Search Bar / Breadcrumb */}
      <div className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200/60 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
            <span className="hover:text-indigo-600 cursor-pointer">
              CloudeData
            </span>
            <Icon name="chevronRight" size={14} />
            <span className="text-slate-900">Documentation</span>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-400 text-sm w-64"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-16 relative z-10">
        {/* Sidebar */}
        <aside className="md:w-64 shrink-0">
          <div className="sticky top-28 space-y-8">
            <div>
              <h3 className="text-slate-900 font-bold flex items-center gap-2.5 mb-6 px-4 uppercase text-xs tracking-widest">
                Main Guide
              </h3>
              <nav className="space-y-1.5">
                {sections.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      document
                        .getElementById(item.id)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeSection === item.id
                        ? "bg-white text-indigo-600 shadow-sm border border-slate-200/60"
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={
                        activeSection === item.id
                          ? "text-indigo-600"
                          : "text-slate-400"
                      }
                    >
                      <Icon name={item.icon} size={18} />
                    </span>
                    {item.title}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-4 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl shadow-lg shadow-indigo-200">
              <Icon
                name="sparkles"
                size={20}
                className="text-indigo-200 mb-2"
              />
              <p className="text-white text-xs font-bold mb-1">Join the Beta</p>
              <p className="text-indigo-100 text-[10px] leading-relaxed mb-3">
                Get access to our new Mumbai region servers.
              </p>
              <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold rounded-lg transition-all border border-white/20">
                Learn More
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 max-w-3xl">
          <div className="animate-docPanelIn">
            {/* Section: Intro */}
            <section id="intro" className="mb-24 scroll-mt-32">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold uppercase tracking-wider mb-6">
                <Icon name="checkCircle" size={12} /> Introduction
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Understanding{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                  VPS Hosting
                </span>
              </h1>
              <p className="text-[17px] text-slate-500 leading-relaxed mb-8">
                A Virtual Private Server (VPS) acts as an isolated, virtual
                environment on a physical server. It offers dedicated resources
                and full root access, giving you the power of a dedicated server
                at a fraction of the cost.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-10">
                <div className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:border-indigo-300">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                    <Icon name="cpu" size={20} />
                  </div>
                  <h4 className="text-slate-900 font-bold mb-2">
                    Dedicated Resources
                  </h4>
                  <p className="text-sm text-slate-500">
                    Your CPU and RAM are yours alone—no "noisy neighbors"
                    slowing you down.
                  </p>
                </div>
                <div className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:border-blue-300">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                    <Icon name="globe" size={20} />
                  </div>
                  <h4 className="text-slate-900 font-bold mb-2">Scalability</h4>
                  <p className="text-sm text-slate-500">
                    Upgrade your storage or processing power instantly as your
                    traffic grows.
                  </p>
                </div>
              </div>
            </section>

            {/* Section: Setup */}
            <section id="setup" className="mb-24 scroll-mt-32">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Icon name="terminal" size={28} className="text-indigo-600" />{" "}
                Getting Started
              </h2>
              <div className="space-y-6">
                <p className="text-slate-500">
                  To connect to your new VPS, you will primarily use SSH (Secure
                  Shell). Open your terminal and run:
                </p>

                <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl group relative">
                  <div className="flex items-center gap-2 mb-3 border-b border-slate-800 pb-3">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-slate-500 text-[10px] font-mono ml-2">
                      ssh-terminal — 80x24
                    </span>
                  </div>
                  <code className="text-indigo-300 font-mono text-sm">
                    <span className="text-emerald-400">root@local:~$</span> ssh
                    root@your_server_ip
                  </code>
                  <button className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors">
                    <Icon name="copy" size={16} />
                  </button>
                </div>

                <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100">
                  <h5 className="text-indigo-900 font-bold text-sm mb-4">
                    Post-Setup Recommendations:
                  </h5>
                  <ul className="space-y-4">
                    {[
                      {
                        step: "1",
                        text: "Update your system:",
                        cmd: "apt update && apt upgrade",
                      },
                      {
                        step: "2",
                        text: "Create a non-root user for better security.",
                        cmd: "",
                      },
                    ].map((item) => (
                      <li key={item.step} className="flex gap-4">
                        <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                          {item.step}
                        </span>
                        <div>
                          <p className="text-sm text-slate-700 font-medium">
                            {item.text}
                          </p>
                          {item.cmd && (
                            <code className="text-xs text-indigo-600 font-bold mt-1 inline-block">
                              {item.cmd}
                            </code>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Section: Management */}
            <section id="management" className="mb-24 scroll-mt-32">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Icon name="settings" size={28} className="text-indigo-600" />{" "}
                Management
              </h2>
              <div className="relative group overflow-hidden rounded-[2rem] bg-white border border-slate-200 shadow-xl shadow-slate-200/50">
                <div className="p-8 pb-0">
                  <h3 className="text-slate-900 text-xl font-bold mb-2">
                    CloudeData hPanel
                  </h3>
                  <p className="text-sm text-slate-500 mb-6">
                    Real-time monitoring and instant power actions at your
                    fingertips.
                  </p>
                </div>
                <div className="px-8 pb-8">
                  <div className="aspect-video bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center group-hover:bg-indigo-50/30 transition-colors">
                    <div className="relative">
                      <div className="absolute inset-0 bg-indigo-500 blur-2xl animate-docPulseGlow" />
                      <Icon
                        name="settings"
                        size={48}
                        className="relative text-indigo-600 animate-docSpinSlow"
                      />
                    </div>
                    <p className="mt-4 text-xs font-bold text-indigo-400 uppercase tracking-tighter italic text-center px-12">
                      "Manage VPS power states, automated backups, and private
                      networking from our custom dashboard."
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA / Footer Note */}
            <footer className="pt-12 border-t border-slate-200 text-center pb-20">
              <p className="text-[14px] text-slate-400">
                Still have questions?
                <span className="text-indigo-600 font-bold cursor-pointer hover:underline mx-1.5 flex inline-flex items-center gap-1">
                  Join Developer Discord <Icon name="externalLink" size={12} />
                </span>
                or check our
                <span className="text-indigo-600 font-bold cursor-pointer hover:underline mx-1.5">
                  API Reference
                </span>
                .
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DocumentationPage;
