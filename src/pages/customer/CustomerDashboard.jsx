import {
  Bell,
  CalendarCheck,
  Compass,
  CreditCard,
  Heart,
  HelpCircle,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { logout } from "../../features/auth/authSlice";

const SIDEBAR_LINKS = [
  { to: "/customer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/customer/bookings", label: "My Bookings", icon: CalendarCheck },
  { to: "/customer/wishlist", label: "Saved Stays", icon: Heart },
  { to: "/customer/payments", label: "Payments", icon: CreditCard },
  { to: "/customer/profile", label: "My Profile", icon: UserRound },
  { to: "/customer/support", label: "Help & Support", icon: HelpCircle },
];

const CustomerDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth?.user);

  const displayName =
    user?.name ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "Raahi Traveller";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const target = searchQuery.trim();
    if (!target) {
      navigate("/hotels");
      return;
    }
    navigate(`/hotels?destination=${encodeURIComponent(target)}`);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header */}
      <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">
        <Link to="/" className="inline-flex items-center">
          <img
            src="/RaahiTrip_Full_logo.png"
            alt="RaahiTrip"
            className="h-11 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
          className="rounded-lg p-2 text-[#073b82] hover:bg-slate-100 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3.5 py-5">
        <p className="mb-2.5 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          My Account
        </p>

        <nav className="space-y-1">
          {SIDEBAR_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#ff922d] to-[#ff5f18] text-white shadow-md shadow-orange-500/20"
                    : "text-[#073b82] hover:bg-orange-50 hover:text-[#ff5f18]"
                }`
              }
            >
              <Icon size={18} strokeWidth={2.2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="my-5 h-px bg-slate-100" />

        <p className="mb-2.5 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Explore
        </p>

        <div className="space-y-1">
          <Link
            to="/hotels"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#073b82] transition hover:bg-blue-50 hover:text-[#0876dd]"
          >
            <Compass size={18} strokeWidth={2.2} />
            Explore Stays
          </Link>
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#073b82] transition hover:bg-blue-50 hover:text-[#0876dd]"
          >
            <Home size={18} strokeWidth={2.2} />
            Back to Website
          </Link>
        </div>
      </div>

      {/* User Footer */}
      <div className="border-t border-slate-100 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-2xl bg-[#f4f7fc] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#073b82] to-[#0876dd] text-sm font-bold text-white shadow-sm">
            {initials || "RT"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-[#073b82]">
              {displayName}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              {user?.email || "Customer Account"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50/70 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-500 hover:text-white"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fc] font-[Poppins] text-[#073b82]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200/80 lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#073b82]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-fade-in absolute inset-y-0 left-0 w-[275px] max-w-[85vw] shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-h-screen flex-col lg:ml-64">
        {/* Sticky Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#073b82] hover:bg-orange-50 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <form
              onSubmit={handleQuickSearch}
              className="hidden items-center gap-2 rounded-full border border-slate-200 bg-[#f8fafc] px-4 py-2 focus-within:border-[#ff5f18] focus-within:bg-white sm:flex md:w-[290px] lg:w-[340px]"
            >
              <Search size={16} className="shrink-0 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination (Haridwar, Manali...)"
                className="w-full bg-transparent text-xs font-medium text-[#073b82] outline-none placeholder:text-slate-400"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/hotels"
              className="btn-shine hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-orange-500/20 transition hover:-translate-y-0.5 sm:inline-flex"
            >
              <Compass size={15} />
              Book a Stay
            </Link>

            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#073b82] transition hover:border-orange-300 hover:text-[#ff5f18]"
            >
              <Bell size={18} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#ff5f18]" />
            </button>

            <Link
              to="/customer/profile"
              className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 transition hover:border-orange-200"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#073b82] to-[#0876dd] text-xs font-bold text-white">
                {initials || "RT"}
              </span>
              <span className="hidden text-xs font-bold text-[#073b82] sm:inline">
                {displayName.split(" ")[0]}
              </span>
            </Link>
          </div>
        </header>

        {/* Active Sub-page */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboard;
