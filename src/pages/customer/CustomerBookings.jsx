import {
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  MapPin,
  Search,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CUSTOMER_BOOKINGS, formatDate, formatINR } from "./customerData";

const TABS = ["All", "Upcoming", "Completed", "Cancelled"];

const STATUS_BADGE = {
  Upcoming: "bg-blue-50 text-[#073b82]",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-red-600",
};

const CustomerBookings = () => {
  const [bookings, setBookings] = useState(CUSTOMER_BOOKINGS);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchTab = activeTab === "All" || b.status === activeTab;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        `${b.id} ${b.hotel} ${b.city} ${b.room}`.toLowerCase().includes(q);
      return matchTab && matchSearch;
    });
  }, [bookings, activeTab, search]);

  const cancelBooking = (booking) => {
    if (!window.confirm(`Cancel booking ${booking.id} at ${booking.hotel}?`)) {
      return;
    }
    setBookings((prev) =>
      prev.map((b) =>
        b.id === booking.id
          ? { ...b, status: "Cancelled", paymentStatus: "Refund Initiated" }
          : b
      )
    );
    setSelected((prev) =>
      prev?.id === booking.id
        ? { ...prev, status: "Cancelled", paymentStatus: "Refund Initiated" }
        : prev
    );
    setToast(`Booking ${booking.id} cancelled. Demo refund status updated.`);
    setTimeout(() => setToast(""), 3500);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#073b82] sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            View, manage and download invoices for your trips.
          </p>
        </div>

        <Link
          to="/hotels"
          className="btn-shine inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/20 sm:text-sm"
        >
          + Book New Stay
        </Link>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 size={16} />
          {toast}
        </div>
      )}

      {/* Search + Tabs */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {TABS.map((tab) => {
            const count =
              tab === "All"
                ? bookings.length
                : bookings.filter((b) => b.status === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeTab === tab
                    ? "bg-[#073b82] text-white shadow-sm"
                    : "bg-slate-50 text-[#073b82] hover:bg-orange-50 hover:text-[#ff5f18]"
                }`}
              >
                {tab}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    activeTab === tab
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hotel, city or ID..."
            className="h-10 w-full rounded-full border border-slate-200 bg-[#f8fafc] pl-10 pr-4 text-xs text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
          />
        </div>
      </div>

      {/* Booking Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((booking) => (
            <article
              key={booking.id}
              className="animate-fade-up grid overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:border-orange-200 hover:shadow-md md:grid-cols-[220px_minmax(0,1fr)_185px]"
            >
              <img
                src={booking.image}
                alt={booking.hotel}
                className="h-44 w-full object-cover md:h-full"
              />

              <div className="flex flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#ff5f18]">
                      {booking.id}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        STATUS_BADGE[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                      {booking.type}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-lg font-extrabold text-[#073b82]">
                    {booking.hotel}
                  </h2>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={13} className="text-[#ff5f18]" />
                    {booking.location}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={13} className="text-[#0876dd]" />
                      {formatDate(booking.checkIn)} –{" "}
                      {formatDate(booking.checkOut)} ({booking.nights}N)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={13} className="text-[#0876dd]" />
                      {booking.guests} • {booking.rooms} Room
                      {booking.rooms > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-slate-100 bg-[#f8fafc] p-4 md:border-l md:border-t-0 md:text-right">
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    Total Paid
                  </p>
                  <p className="mt-0.5 text-xl font-extrabold text-[#073b82]">
                    {formatINR(booking.amount + booking.taxes)}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-emerald-600">
                    {booking.paymentStatus}
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(booking);
                      setShowInvoice(false);
                    }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#073b82] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#ff5f18]"
                  >
                    <Eye size={14} /> View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(booking);
                      setShowInvoice(true);
                    }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#073b82] transition hover:border-orange-200 hover:text-[#ff5f18]"
                  >
                    <FileText size={14} /> Invoice
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <CalendarDays size={36} className="mx-auto text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-[#073b82]">
            No bookings found
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Try changing your filter or search query.
          </p>
        </div>
      )}

      {/* Details Modal */}
      {selected && !showInvoice && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#073b82]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-scale-in max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#ff5f18]">
                  {selected.id}
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#073b82]">
                  {selected.hotel}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#f8fafc] p-4">
                <div>
                  <p className="text-slate-400">Check-in</p>
                  <p className="mt-0.5 font-bold text-[#073b82]">
                    {formatDate(selected.checkIn)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Check-out</p>
                  <p className="mt-0.5 font-bold text-[#073b82]">
                    {formatDate(selected.checkOut)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Room Type</p>
                  <p className="mt-0.5 font-bold text-[#073b82]">
                    {selected.room}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Guests</p>
                  <p className="mt-0.5 font-bold text-[#073b82]">
                    {selected.guests}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Stay Price</span>
                  <span className="font-bold">{formatINR(selected.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Taxes & Fees</span>
                  <span className="font-bold">{formatINR(selected.taxes)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2 text-sm">
                  <span className="font-extrabold text-[#073b82]">Total</span>
                  <span className="font-extrabold text-[#ff5f18]">
                    {formatINR(selected.amount + selected.taxes)}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 p-4">
                <p className="font-bold text-[#073b82]">Special Request</p>
                <p className="mt-1 text-slate-500">{selected.specialRequest}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-4">
              {selected.status === "Upcoming" ? (
                <button
                  type="button"
                  onClick={() => cancelBooking(selected)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50"
                >
                  <XCircle size={15} /> Cancel Booking
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => setShowInvoice(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#073b82] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#ff5f18]"
              >
                <FileText size={15} /> View Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {selected && showInvoice && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#073b82]/50 p-4 backdrop-blur-xs"
          onClick={() => setShowInvoice(false)}
        >
          <div
            className="animate-scale-in w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#073b82]">
                  Raahi<span className="text-[#ff5f18]">Trip</span>
                </h2>
                <p className="text-[11px] text-slate-400">
                  Demo Booking Invoice • {selected.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowInvoice(false)}
                className="rounded-lg bg-slate-100 p-2 text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Property</span>
                <strong className="text-right text-[#073b82]">
                  {selected.hotel}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Dates</span>
                <strong>
                  {formatDate(selected.checkIn)} – {formatDate(selected.checkOut)}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method</span>
                <strong>{selected.paymentMethod}</strong>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-3">
                <span className="text-slate-500">Room Charges</span>
                <strong>{formatINR(selected.amount)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Taxes</span>
                <strong>{formatINR(selected.taxes)}</strong>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-sm">
                <strong className="text-[#073b82]">Total</strong>
                <strong className="text-[#ff5f18]">
                  {formatINR(selected.amount + selected.taxes)}
                </strong>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={() => setShowInvoice(false)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-[#073b82]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#073b82] py-2.5 text-xs font-bold text-white hover:bg-[#ff5f18]"
              >
                <Download size={14} /> Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerBookings;
