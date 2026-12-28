import { CheckCircle2, Mail, MapPin, Phone, Save, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { updateUser } from "../../features/auth/authSlice";

const CustomerProfile = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth?.user);

  const [form, setForm] = useState({
    name:
      user?.name ||
      [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
      "Raahi Traveller",
    email: user?.email || "customer@raahitrip.com",
    phone: user?.phoneNumber || "+91 98765 43210",
    city: user?.city || "New Delhi, India",
    gender: user?.gender || "Prefer not to say",
    stayPreference: "Hotels & Riverside Stays",
  });

  const [savedMsg, setSavedMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setSavedMsg("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (user) {
      dispatch(updateUser({ ...user, name: form.name, city: form.city }));
    }
    setSavedMsg("Profile details updated (demo mode).");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  const initials = form.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#073b82] sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Update your personal details and travel preferences.
        </p>
      </div>

      {/* Profile Header Card */}
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#073b82] to-[#0876dd] text-2xl font-extrabold text-white shadow-lg">
          {initials || "RT"}
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-extrabold text-[#073b82]">{form.name}</h2>
          <p className="mt-0.5 text-xs text-slate-500">{form.email}</p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">
            <ShieldCheck size={12} /> Verified Traveller Account
          </span>
        </div>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 size={16} />
          {savedMsg}
        </div>
      )}

      {/* Editable Form */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-7"
      >
        <h3 className="mb-5 text-base font-extrabold text-[#073b82]">
          Personal Information
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
              Full Name
            </label>
            <div className="relative">
              <UserRound
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-10 pr-4 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
              Email Address
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                name="email"
                value={form.email}
                disabled
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-100 pl-10 pr-4 text-sm text-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
              Phone Number
            </label>
            <div className="relative">
              <Phone
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-10 pr-4 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
              City / Location
            </label>
            <div className="relative">
              <MapPin
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-10 pr-4 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
              Gender
            </label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
            >
              <option>Prefer not to say</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
              Preferred Stay Type
            </label>
            <select
              name="stayPreference"
              value={form.stayPreference}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
            >
              <option>Hotels & Riverside Stays</option>
              <option>Budget Dharamshalas</option>
              <option>Tents & Glamping</option>
              <option>Family Resorts</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
          <button
            type="submit"
            className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-6 py-3 text-xs font-bold text-white shadow-md shadow-orange-500/20 sm:text-sm"
          >
            <Save size={16} /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerProfile;
