import {
  ArrowRight,
  CalendarCheck,
  Compass,
  Heart,
  MapPin,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import {
  CUSTOMER_BOOKINGS,
  CUSTOMER_WISHLIST,
  formatDate,
  formatINR,
} from "./customerData";

const STATUS_STYLES = {
  Upcoming: "bg-blue-50 text-[#073b82]",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-red-600",
};

const CustomerOverview = () => {
  const user = useAppSelector((state) => state.auth?.user);
  const firstName =
    user?.firstName ||
    user?.name?.split(" ")[0] ||
    "Traveller";

  const upcomingTrip = CUSTOMER_BOOKINGS.find((b) => b.status === "Upcoming");
  const upcomingCount = CUSTOMER_BOOKINGS.filter(
    (b) => b.status === "Upcoming"
  ).length;
  const completedCount = CUSTOMER_BOOKINGS.filter(
    (b) => b.status === "Completed"
  ).length;
  const totalSpent = CUSTOMER_BOOKINGS.filter(
    (b) => b.status !== "Cancelled"
  ).reduce((sum, b) => sum + b.amount + b.taxes, 0);

  const stats = [
    {
      label: "Upcoming Trips",
      value: upcomingCount,
      hint: "Ready to explore",
      icon: Compass,
      accent: "bg-orange-50 text-[#ff5f18]",
    },
    {
      label: "Total Bookings",
      value: CUSTOMER_BOOKINGS.length,
      hint: `${completedCount} completed`,
      icon: CalendarCheck,
      accent: "bg-blue-50 text-[#0876dd]",
    },
    {
      label: "Saved Stays",
      value: CUSTOMER_WISHLIST.length,
      hint: "In your wishlist",
      icon: Heart,
      accent: "bg-rose-50 text-rose-500",
    },
    {
      label: "Total Travel Spend",
      value: formatINR(totalSpent),
      hint: "Across all stays",
      icon: Wallet,
      accent: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="animate-fade-up relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#073b82] via-[#05295d] to-[#031d42] p-6 text-white shadow-xl shadow-blue-950/15 sm:p-8">
        <img
          src="/haridwar_ganga_ghat_view.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#ff922d]/25 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-orange-200 backdrop-blur-sm">
              <Sparkles size={12} className="text-[#ffad2d]" />
              Haridwar Kumbh 2027 Ready
            </span>
            <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
              Welcome back, {firstName}
              <span className="text-[#ffad2d]">!</span>
            </h1>
            <p className="mt-2 text-xs leading-6 text-blue-100/80 sm:text-sm">
              Track your upcoming trips, manage bookings, view saved stays and
              explore new destinations with RaahiTrip.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/hotels"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 sm:text-sm"
            >
              Explore Stays <ArrowRight size={16} />
            </Link>
            <Link
              to="/customer/bookings"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-sm"
            >
              My Bookings
            </Link>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, hint, icon: Icon, accent }, idx) => (
          <div
            key={label}
            className="animate-fade-up rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md sm:p-5"
            style={{ animationDelay: `${idx * 70}ms` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${accent}`}
              >
                <Icon size={20} />
              </span>
            </div>
            <p className="mt-4 text-xs font-medium text-slate-500">{label}</p>
            <p className="mt-1 text-xl font-extrabold text-[#073b82] sm:text-2xl">
              {value}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">{hint}</p>
          </div>
        ))}
      </section>

      {/* Upcoming Trip + Quick Links */}
      <section className="grid gap-5 lg:grid-cols-[1.45fr_0.95fr]">
        {/* Upcoming Trip */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-[#073b82]">
                Next Upcoming Trip
              </h2>
              <p className="text-xs text-slate-500">
                Your confirmed stay details
              </p>
            </div>
            <Link
              to="/customer/bookings"
              className="text-xs font-bold text-[#ff5f18] hover:underline"
            >
              View All →
            </Link>
          </div>

          {upcomingTrip ? (
            <div className="grid gap-4 overflow-hidden rounded-2xl border border-slate-100 bg-[#f8fafc] p-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:p-4">
              <img
                src={upcomingTrip.image}
                alt={upcomingTrip.hotel}
                className="h-44 w-full rounded-xl object-cover sm:h-full"
              />
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold text-[#ff5f18]">
                      {upcomingTrip.id}
                    </span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-[#073b82]">
                      {upcomingTrip.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-[#073b82]">
                    {upcomingTrip.hotel}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={14} className="text-[#ff5f18]" />
                    {upcomingTrip.location}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-600">
                    {upcomingTrip.room} • {upcomingTrip.guests}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-slate-200 pt-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-slate-400">
                      Check-in / Check-out
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#073b82]">
                      {formatDate(upcomingTrip.checkIn)} –{" "}
                      {formatDate(upcomingTrip.checkOut)}
                    </p>
                  </div>
                  <p className="text-lg font-extrabold text-[#ff5f18]">
                    {formatINR(upcomingTrip.amount + upcomingTrip.taxes)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <p className="text-sm font-bold text-[#073b82]">
                No upcoming trips yet
              </p>
              <Link
                to="/hotels"
                className="mt-3 inline-flex rounded-full bg-[#ff5f18] px-5 py-2 text-xs font-bold text-white"
              >
                Plan Your Next Stay
              </Link>
            </div>
          )}
        </div>

        {/* Saved Stays Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-[#073b82]">
                Saved Stays
              </h2>
              <p className="text-xs text-slate-500">Pick up where you left off</p>
            </div>
            <Link
              to="/customer/wishlist"
              className="text-xs font-bold text-[#ff5f18] hover:underline"
            >
              See All →
            </Link>
          </div>

          <div className="space-y-3">
            {CUSTOMER_WISHLIST.slice(0, 3).map((stay) => (
              <Link
                key={stay.id}
                to={`/hotels?destination=${encodeURIComponent(stay.city)}`}
                className="group flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 transition hover:border-orange-200 hover:bg-orange-50/40"
              >
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="h-14 w-16 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#073b82] group-hover:text-[#ff5f18]">
                    {stay.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">
                    <MapPin size={11} className="text-[#ff5f18]" />
                    {stay.city}
                    <span className="ml-1 inline-flex items-center gap-0.5 text-amber-500">
                      <Star size={10} fill="currentColor" />
                      {stay.rating}
                    </span>
                  </p>
                </div>
                <p className="shrink-0 text-xs font-extrabold text-[#073b82]">
                  {formatINR(stay.price)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Bookings Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#073b82]">
              Recent Bookings
            </h2>
            <p className="text-xs text-slate-500">
              Latest reservations on your account
            </p>
          </div>
          <Link
            to="/customer/bookings"
            className="text-xs font-bold text-[#ff5f18] hover:underline"
          >
            Manage Bookings →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-[#f8fafc] text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Booking ID</th>
                <th className="px-5 py-3.5">Property</th>
                <th className="px-5 py-3.5">Dates</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {CUSTOMER_BOOKINGS.map((b) => (
                <tr key={b.id} className="transition hover:bg-orange-50/30">
                  <td className="px-5 py-4 font-bold text-[#073b82]">{b.id}</td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-[#073b82]">{b.hotel}</p>
                    <p className="text-[11px] text-slate-400">
                      {b.room} • {b.city}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {formatDate(b.checkIn)} – {formatDate(b.checkOut)}
                  </td>
                  <td className="px-5 py-4 font-extrabold text-[#073b82]">
                    {formatINR(b.amount + b.taxes)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold ${
                        STATUS_STYLES[b.status] || "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default CustomerOverview;
