import { useEffect, useMemo, useState, memo } from "react";
import toast from "react-hot-toast";

import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import SkeletonCard from "../../components/ui/skeletons/SkeletonCard";

import { useProfile, useUpdateProfile } from "../../hooks/useProfile";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

/* ─────────────────────────────────────────────
   Shared inline icon — no lucide-react
   ───────────────────────────────────────────── */
const Icon = memo(({ name, size = 14, className = "" }) => {
  const paths = {
    user: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    save: (
      <>
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
      </>
    ),
    mapPin: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    check: <polyline points="20 6 9 17 4 12" />,
    alert: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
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

export default function Profile() {
  const profile = useProfile();
  const update = useUpdateProfile();
  const [hasChanges, setHasChanges] = useState(false);

  const initial = useMemo(
    () => ({
      firstName: profile.data?.firstName || "",
      lastName: profile.data?.lastName || "",
      phone: profile.data?.phone || "",
      address: {
        line1: profile.data?.address?.line1 || "",
        line2: profile.data?.address?.line2 || "",
        city: profile.data?.address?.city || "",
        state: profile.data?.address?.state || "",
        postalCode: profile.data?.address?.postalCode || "",
        country: profile.data?.address?.country || "",
      },
    }),
    [profile.data],
  );

  const [form, setForm] = useState(initial);

  useEffect(() => {
    setForm(initial);
    setHasChanges(false);
  }, [initial]);

  useEffect(() => {
    const changed = JSON.stringify(form) !== JSON.stringify(initial);
    setHasChanges(changed);
  }, [form, initial]);

  if (profile.isLoading) return <SkeletonCard height={260} />;

  const onSave = async () => {
    try {
      await update.mutateAsync(form);
      toast.success("Profile updated successfully");
      setHasChanges(false);
    } catch (_) {
      // toast handled in hook
    }
  };

  const onDiscard = () => {
    setForm(initial);
    setHasChanges(false);
  };

  const fullName = `${form.firstName} ${form.lastName}`.trim() || "User";
  const userEmail = profile?.data?.email || "";

  const updateField = (field, value) => {
    setForm((s) => ({ ...s, [field]: value }));
  };

  const updateAddress = (field, value) => {
    setForm((s) => ({ ...s, address: { ...s.address, [field]: value } }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/20 to-indigo-50/20">
      {/* Scoped keyframes — no global CSS changes */}
      <style>{`
        @keyframes profileHeaderIn {
          from { transform: translateY(-100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        @keyframes profileFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes profileFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes profileMobileIn {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        .animate-profileHeader { animation: profileHeaderIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .animate-profileFadeUp { animation: profileFadeUp 0.4s ease-out both; }
        .animate-profileFadeUp-1 { animation: profileFadeUp 0.4s ease-out 0.1s both; }
        .animate-profileFadeUp-2 { animation: profileFadeUp 0.4s ease-out 0.2s both; }
        .animate-profileFadeUp-3 { animation: profileFadeUp 0.4s ease-out 0.3s both; }
        .animate-profileFadeIn { animation: profileFadeIn 0.4s ease-out 0.4s both; }
        .animate-profileMobileIn { animation: profileMobileIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
      `}</style>

      {/* Header Bar with Save Actions */}
      {hasChanges && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-lg animate-profileHeader">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-50">
                  <Icon name="alert" size={20} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Unsaved Changes
                  </p>
                  <p className="text-xs text-slate-500">
                    You have unsaved modifications
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={onDiscard}
                  disabled={update.isPending}
                  className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50"
                >
                  Discard
                </button>
                <button
                  onClick={onSave}
                  disabled={update.isPending}
                  className="group relative px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all disabled:opacity-60 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-center gap-2">
                    {update.isPending ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Icon name="check" size={16} />
                    )}
                    {update.isPending ? "Saving..." : "Save Changes"}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Profile Overview Card */}
        <div className="relative mb-8 overflow-hidden animate-profileFadeUp">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 opacity-[0.03]" />
          <div className="relative bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* User Info */}
              <div className="flex-1 min-w-0">
                <div className="mb-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                    {fullName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3"></div>
                </div>

                {/* Contact Quick Info */}
                <div className="flex flex-wrap gap-4 text-sm">
                  {userEmail && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <div className="p-1.5 rounded-md bg-slate-100">
                        <Icon
                          name="mail"
                          size={14}
                          className="text-slate-500"
                        />
                      </div>
                      <span className="font-medium">{userEmail}</span>
                    </div>
                  )}
                  {form.phone && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <div className="p-1.5 rounded-md bg-slate-100">
                        <Icon
                          name="phone"
                          size={14}
                          className="text-slate-500"
                        />
                      </div>
                      <span className="font-medium">{form.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Sections Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          {/* Personal Information Section */}
          <div className="xl:col-span-1 animate-profileFadeUp-1">
            <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden h-full">
              {/* Section Header */}
              <div className="relative px-6 py-5 border-b border-slate-100 bg-gradient-to-br from-slate-50/50 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-100 to-violet-100">
                    <Icon name="user" size={18} className="text-purple-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Personal Details
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Basic information
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    First Name
                  </label>
                  <Input
                    name="firstName"
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    placeholder="Enter first name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Last Name
                  </label>
                  <Input
                    name="lastName"
                    value={form.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    placeholder="Enter last name"
                    className="w-full"
                  />
                </div>

                <div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>

                    <PhoneInput
                      defaultCountry="in"
                      forceDialCode
                      value={form.phone}
                      onChange={(phone) => updateField("phone", phone)}
                      style={{
                        "--react-international-phone-border-radius": "0.75rem",
                        "--react-international-phone-border-color": "#e2e8f0",
                        "--react-international-phone-background-color":
                          "#ffffff",
                        "--react-international-phone-text-color": "#1e293b",
                        "--react-international-phone-selected-dropdown-item-background-color":
                          "#eef2ff",
                        "--react-international-phone-font-size": "14px",
                        "--react-international-phone-height": "44px",
                        width: "100%",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="xl:col-span-2 animate-profileFadeUp-2">
            <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden h-full">
              {/* Section Header */}
              <div className="relative px-6 py-5 border-b border-slate-100 bg-gradient-to-br from-slate-50/50 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-100 to-violet-100">
                    <Icon name="mapPin" size={18} className="text-purple-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Address Information
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Location and mailing details
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Address Line 1 */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Street Address
                    </label>
                    <Input
                      name="line1"
                      value={form.address.line1}
                      onChange={(e) => updateAddress("line1", e.target.value)}
                      placeholder="House/Building number and street name"
                      className="w-full"
                    />
                  </div>

                  {/* Address Line 2 */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Address Line 2{" "}
                      <span className="text-slate-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <Input
                      name="line2"
                      value={form.address.line2}
                      onChange={(e) => updateAddress("line2", e.target.value)}
                      placeholder="Apartment, suite, unit, floor, etc."
                      className="w-full"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      City
                    </label>
                    <Input
                      name="city"
                      value={form.address.city}
                      onChange={(e) => updateAddress("city", e.target.value)}
                      placeholder="New Delhi"
                      className="w-full"
                    />
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      State / Province
                    </label>
                    <Input
                      name="state"
                      value={form.address.state}
                      onChange={(e) => updateAddress("state", e.target.value)}
                      placeholder="Delhi"
                      className="w-full"
                    />
                  </div>

                  {/* Postal Code */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Postal Code
                    </label>
                    <Input
                      name="postalCode"
                      value={form.address.postalCode}
                      onChange={(e) =>
                        updateAddress("postalCode", e.target.value)
                      }
                      placeholder="110020"
                      className="w-full"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Country
                    </label>
                    <Input
                      name="country"
                      value={form.address.country}
                      onChange={(e) => updateAddress("country", e.target.value)}
                      placeholder="India"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar - Desktop */}
        {!hasChanges && (
          <div className="hidden sm:flex items-center justify-between mt-8 p-6 bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-2xl animate-profileFadeIn">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-100 to-violet-100">
                <Icon name="check" size={20} className="text-purple-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  All changes saved
                </p>
                <p className="text-xs text-slate-500">
                  Your profile is up to date
                </p>
              </div>
            </div>
            <div className="text-xs text-slate-400">
              Last updated: {new Date().toLocaleDateString()}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Fixed Action Button */}
      {hasChanges && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent backdrop-blur-sm pointer-events-none z-40 animate-profileMobileIn">
          <div className="flex gap-3 pointer-events-auto">
            <button
              onClick={onDiscard}
              disabled={update.isPending}
              className="flex-1 py-3.5 text-sm font-semibold text-slate-700 bg-white border-2 border-slate-200 hover:border-slate-300 rounded-xl transition-colors disabled:opacity-50"
            >
              Discard
            </button>
            <button
              onClick={onSave}
              disabled={update.isPending}
              className="group relative flex-[2] py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all disabled:opacity-60 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center gap-2">
                {update.isPending ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Icon name="save" size={16} />
                )}
                {update.isPending ? "Saving..." : "Save Changes"}
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Spacing */}
      <div className="sm:hidden h-24" />
    </div>
  );
}
