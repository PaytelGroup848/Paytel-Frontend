import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

import {
  ChevronRight,
  CreditCard,
  Globe,
  Settings,
  X,
  Zap,
  LayoutDashboard,
  LogOut,
  Mails,
  Cloud,
  Headset,
} from "lucide-react";

import { useSubscription } from "../../hooks/useBilling";
import { useLogout, useMe } from "../../hooks/useAuth";

export default function Sidebar({
  mobileOpen = false,
  onMobileClose = () => {},
}) {
  const [hovered, setHovered] = useState(false);

  const [openMenu, setOpenMenu] = useState(null);

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth > 768 : true,
  );

  const subscription = useSubscription();
  const logout = useLogout();
  const userRoles = useMe();

  // Detect desktop/mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    window.addEventListener("resize", handleResize, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const subscriptions = Array.isArray(subscription?.data)
    ? subscription.data
    : [];

  const hasWordPress = subscriptions.some(
    (item) => item.type === "wordpress" && item.status === "Active",
  );

  const hasVps = subscriptions.some(
    (item) => item.type === "vps" && item.status === "Active",
  );

  const Roles = userRoles?.data?.role;
  const isSuperAdmin = Roles === "superadmin";

  const isExpanded = isDesktop ? hovered || mobileOpen : mobileOpen;

  const sidebarWidth = mobileOpen ? "280px" : isExpanded ? "260px" : "84px";

  const sidebarVisible = mobileOpen || isDesktop;

  // Navigation items
  const navItems = [
    {
      label: "Home",
      to: "/home",
      icon: LayoutDashboard,
    },
    {
      label: "Websites",
      icon: Globe,
      children: [
        {
          label: "Buy WordPress",
          to: "/wordpress",
        },
        ...(hasWordPress
          ? [
              {
                label: "WordPress Dashboard",
                to: "/websites/wordpress/paid",
              },
            ]
          : []),
        {
          label: "PHP Hosting",
          to: "/php-hosting",
        },
        {
          label: "My PHP Sites",
          to: "/php-hosting/paid",
        },
      ],
    },
    {
      label: "Cloud VPS",
      icon: Cloud,
      children: [
        {
          label: "VPS Plans",
          to: "/vps",
        },
        ...(hasVps
          ? [
              {
                label: "VPS Dashboard",
                to: "/vps/paid",
              },
            ]
          : []),
      ],
    },
    {
      label: "Emails",
      icon: Mails,
      children: [
        {
          label: "Buy Emails",
          to: "/email/plan",
        },
        {
          label: "Email Dashboard",
          to: "/emails",
        },
      ],
    },
    {
      label: "Billing",
      icon: CreditCard,
      children: [
        {
          label: "Subscriptions",
          to: "/billing/subscriptions",
        },
        {
          label: "Payment-history",
          to: "/payment-history",
        },
      ],
    },
    ...(isSuperAdmin
      ? [
          {
            label: "SuperAdmin",
            icon: Zap,
            children: [
              {
                label: "Servers",
                to: "/superadmin/servers",
              },
              {
                label: "Instances",
                to: "/superadmin/instances",
              },
              {
                label: "Support",
                to: "/superadmin/support",
              },
              {
                label: "User Management",
                to: "/superadmin/users",
              },
              {
                label: "Products",
                to: "/superadmin/products",
              },
              {
                label: "Invoices",
                to: "/superadmin/invoices",
              },
            ],
          },
        ]
      : []),
    {
      label: "Settings",
      to: "/settings",
      icon: Settings,
    },
    {
      label: "Support",
      to: "/support",
      icon: Headset,
    },
  ];

  const handleMouseEnter = () => {
    if (isDesktop) {
      setHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (isDesktop) {
      setHovered(false);
      setOpenMenu(null);
    }
  };

  const handleNavigation = () => {
    if (!isDesktop && mobileOpen) {
      onMobileClose();
    }
  };

  const handleLogout = () => {
    logout.mutate();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onMobileClose}
          className="fixed inset-0 z-[60] bg-slate-900/60 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          width: sidebarWidth,
          transform: sidebarVisible ? "translateX(0)" : "translateX(-100%)",
        }}
        className="
          fixed left-0 top-0 z-[70]
          flex h-screen flex-col
          border-r border-slate-100
          bg-white
          shadow-2xl shadow-slate-200/50
          md:sticky
          transition-[width,transform] duration-200 ease-in-out
          will-change-[width,transform]
        "
      >
        {/* Brand Section */}
        <div className="flex h-20 shrink-0 items-center justify-between overflow-hidden border-b border-slate-100/80 px-5">
          <div className="flex min-w-max items-center gap-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <img
                src="/Cloudedatalogo.svg"
                alt="Cloude Data Logo"
                width="40"
                height="40"
                loading="eager"
                decoding="async"
                className="
                  h-10 w-10 object-contain drop-shadow-sm
                  transition-transform duration-200
                  hover:scale-105
                "
              />
            </div>

            {isExpanded && (
              <div className="flex flex-col">
                <span className="whitespace-nowrap text-lg font-black tracking-tight text-[#17a0fe]">
                  Cloude<span className="text-[#17a0fe]">Data</span>
                </span>
              </div>
            )}
          </div>

          {/* Mobile Close Button */}
          {mobileOpen && (
            <button
              type="button"
              onClick={onMobileClose}
              className="
                rounded-lg p-2 text-slate-500
                transition-colors
                hover:bg-slate-100 hover:text-slate-800
                md:hidden
              "
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6 scrollbar-thin scrollbar-thumb-slate-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = !!item.children;
            const isMenuOpen = openMenu === item.label;

            return (
              <div key={item.label} className="relative">
                {/* Parent Menu */}
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isMenuOpen ? null : item.label)}
                    aria-expanded={isMenuOpen}
                    className={`
                      flex w-full items-center gap-3
                      rounded-xl px-3 py-2.5
                      text-sm font-semibold
                      transition-colors duration-150
                      ${
                        isMenuOpen
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                      }
                    `}
                  >
                    <Icon size={20} className="shrink-0" />

                    {isExpanded && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>

                        <ChevronRight
                          size={14}
                          className={`
                            text-slate-400 transition-transform duration-200
                            ${isMenuOpen ? "rotate-90 text-indigo-500" : ""}
                          `}
                        />
                      </>
                    )}
                  </button>
                ) : (
                  /* Single Navigation Link */
                  <NavLink
                    to={item.to}
                    onClick={handleNavigation}
                    className={({ isActive }) => `
                      relative flex items-center gap-3
                      rounded-xl px-3 py-2.5
                      text-sm font-semibold
                      transition-colors duration-150
                      ${
                        isActive
                          ? "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-200"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                      }
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={20} className="shrink-0" />

                        {isExpanded && <span>{item.label}</span>}

                        {isActive && isExpanded && (
                          <span
                            aria-hidden="true"
                            className="absolute right-3 h-1.5 w-1.5 rounded-full bg-white shadow-sm"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                )}

                {/* Child Navigation */}
                {hasChildren && isMenuOpen && isExpanded && (
                  <div className="ml-11 mt-1 space-y-1 border-l border-slate-100 pl-2">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        onClick={handleNavigation}
                        className={({ isActive }) => `
                          block rounded-lg px-3 py-2
                          text-[12px] font-medium
                          transition-colors duration-150
                          ${
                            isActive
                              ? "bg-indigo-50/70 text-indigo-700"
                              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                          }
                        `}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="mt-auto shrink-0 border-t border-slate-100/80 p-3">
          <button
            type="button"
            onClick={handleLogout}
            disabled={logout.isPending}
            className={`
              group flex w-full cursor-pointer items-center gap-3
              rounded-xl
              bg-gradient-to-r from-red-600 to-red-700
              shadow-lg transition-colors duration-200
              hover:from-red-700 hover:to-red-800
              disabled:cursor-not-allowed disabled:opacity-50
              ${!isExpanded ? "justify-center p-2" : "px-4 py-3"}
            `}
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
              <LogOut size={14} className="text-white/90" />
            </div>

            {isExpanded && (
              <div className="flex flex-col items-start text-left">
                <span className="text-xs font-semibold text-white/90">
                  {logout.isPending ? "Logging out..." : "Logout"}
                </span>

                <span className="text-[9px] text-slate-300 transition-colors group-hover:text-red-200">
                  End your session
                </span>
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
