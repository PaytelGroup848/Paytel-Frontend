import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ChevronDown,
  LogOut,
  CreditCard,
  ShieldCheck,
  Menu,
  User,
} from "lucide-react";

import Avatar from "../ui/Avatar";
import { useAuthStore } from "../../store/authStore";
import { useLogout } from "../../hooks/useAuth";

export default function Navbar({ isSidebarOpen, onMenuClick }) {
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const logout = useLogout();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuRef = useRef(null);

  // Optimize scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleNavigate = (path) => {
    setOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    setOpen(false);
    logout.mutate();
  };

  return (
    <header
      className={`
        sticky top-0 z-50 w-full
        bg-gradient-to-r from-white/90 via-indigo-50/40 to-white/90
        border-b border-white/80
        shadow-[0_8px_30px_rgba(0,0,0,0.08)]
        transition-shadow duration-200
        ${scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.12)]" : ""}
      `}
    >
      <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-4 py-3 sm:px-10">
        {/* LEFT: Mobile menu + Brand */}
        <div className="flex min-w-[140px] items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-xl border border-white/60 bg-white/80 p-2 text-slate-600 transition-colors hover:text-indigo-600 md:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={22} />
          </button>

          {/* Brand Logo */}
          {!isSidebarOpen && (
            <button
              type="button"
              onClick={() => navigate("/")}
              aria-label="Go to homepage"
              className="group flex select-none items-center gap-3"
            >
              <img
                src="/Cloudedata.svg"
                alt="CloudeData Logo"
                width="auto"
                height="40"
                fetchPriority="high"
                decoding="async"
                className="h-10 object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
              />
            </button>
          )}
        </div>

        {/* RIGHT: Profile */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative" ref={menuRef}>
            {/* Profile Button */}
            <button
              type="button"
              onClick={() => setOpen((previous) => !previous)}
              aria-expanded={open}
              aria-haspopup="true"
              aria-label="Open profile menu"
              className={`
                flex cursor-pointer items-center gap-2.5 rounded-[1.25rem]
                border border-white/60 bg-white/70 p-1.5 pr-3
                transition-colors duration-200
                ${
                  open
                    ? "border-indigo-300 bg-white shadow-lg ring-4 ring-indigo-500/5"
                    : "shadow-sm hover:border-slate-200 hover:bg-white"
                }
              `}
            >
              <div className="relative shrink-0">
                <Avatar
                  name={user?.name}
                  size="sm"
                  src={user?.avatar}
                  className="h-9 w-9 rounded-xl border-2 border-white shadow-sm"
                />
              </div>

              <div className="hidden flex-col items-start text-left leading-tight lg:flex">
                <span className="max-w-[100px] truncate text-[12px] font-bold text-slate-900">
                  {user?.name}
                </span>
              </div>

              <ChevronDown
                size={14}
                className={`
                  shrink-0 text-slate-400 transition-transform duration-200
                  ${open ? "rotate-180 text-indigo-600" : ""}
                `}
              />
            </button>

            {/* Profile Dropdown */}
            {open && (
              <div
                role="menu"
                className="
                  absolute right-0 z-50 mt-3 w-64 overflow-hidden
                  rounded-2xl border border-slate-200 bg-white
                  p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.1)]
                  animate-in fade-in slide-in-from-top-2 duration-150
                "
              >
                {/* Profile Header */}
                <div className="mb-2 flex items-center gap-3 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white shadow-md">
                  <Avatar
                    name={user?.name}
                    size="md"
                    src={user?.avatar}
                    className="shrink-0 rounded-xl border-2 border-white/20"
                  />

                  <div className="flex min-w-0 flex-col">
                    <p className="truncate text-sm font-bold">{user?.name}</p>

                    <p className="truncate text-[10px] font-medium text-indigo-100">
                      {user?.email}
                    </p>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="space-y-0.5">
                  <DropdownItem
                    icon={<User size={16} />}
                    label="Profile"
                    onClick={() => handleNavigate("/settings")}
                  />

                  <DropdownItem
                    icon={<ShieldCheck size={16} />}
                    label="Security & Keys"
                    onClick={() => handleNavigate("/settings/security")}
                  />

                  <DropdownItem
                    icon={<CreditCard size={16} />}
                    label="Billing & Plan"
                    onClick={() => handleNavigate("/billing/subscriptions")}
                  />

                  <div className="mx-2 my-1.5 h-px bg-slate-200/60" />

                  {/* Logout */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    disabled={logout.isPending}
                    className="
                      group flex w-full items-center gap-3
                      rounded-xl px-3.5 py-3 text-[12px]
                      font-bold text-red-500 transition-colors
                      hover:bg-red-50 disabled:cursor-not-allowed
                      disabled:opacity-50
                    "
                  >
                    <div className="rounded-lg bg-red-50 p-1.5 transition-colors group-hover:bg-red-500 group-hover:text-white">
                      <LogOut size={14} />
                    </div>

                    {logout.isPending ? "Signing Out..." : "Sign Out"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function DropdownItem({ icon, label, onClick }) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className="
        group flex w-full items-center gap-3
        rounded-xl px-3.5 py-3 text-left
        text-[12px] font-bold text-slate-600
        transition-colors duration-150
        hover:bg-indigo-50 hover:text-indigo-700
      "
    >
      <span className="shrink-0 text-slate-400 transition-colors group-hover:text-indigo-500">
        {icon}
      </span>

      {label}
    </button>
  );
}
