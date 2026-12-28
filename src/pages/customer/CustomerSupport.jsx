import {
  CheckCircle2,
  Headphones,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import { CUSTOMER_FAQS } from "./customerData";

const CustomerSupport = () => {
  const [form, setForm] = useState({
    subject: "Booking Assistance",
    bookingId: "",
    message: "",
  });
  const [tickets, setTickets] = useState([
    {
      id: "TKT-3021",
      subject: "Early check-in request",
      status: "Resolved",
      date: "19 Dec 2026",
    },
  ]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) return;
    setTickets((prev) => [
      {
        id: `TKT-${Math.floor(3100 + Math.random() * 899)}`,
        subject: form.subject,
        status: "Open",
        date: "Just now",
      },
      ...prev,
    ]);
    setForm({ subject: "Booking Assistance", bookingId: "", message: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#073b82] sm:text-3xl">
          Help & Support
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          We&apos;re here to make every RaahiTrip stay smooth and stress-free.
        </p>
      </div>

      {/* Contact Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Phone, title: "Call Support", value: "+91 88407 57589" },
          { icon: Mail, title: "Email Us", value: "info@raahitrip.com" },
          { icon: Headphones, title: "Availability", value: "24/7 Booking Help" },
        ].map(({ icon: Icon, title, value }) => (
          <div
            key={title}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#ff5f18]">
              <Icon size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#073b82]">{title}</p>
              <p className="truncate text-xs text-slate-500">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Support Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <MessageSquare size={20} className="text-[#ff5f18]" />
            <h2 className="text-lg font-extrabold text-[#073b82]">
              Raise a Support Request
            </h2>
          </div>

          {submitted && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
              <CheckCircle2 size={16} />
              Demo ticket created successfully!
            </div>
          )}

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                  Topic
                </label>
                <select
                  value={form.subject}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, subject: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-3 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
                >
                  <option>Booking Assistance</option>
                  <option>Refund Query</option>
                  <option>Kumbh 2027 Inquiry</option>
                  <option>Account & Login</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                  Booking ID (optional)
                </label>
                <input
                  value={form.bookingId}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, bookingId: e.target.value }))
                  }
                  placeholder="e.g. RT-C2026-8841"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-3 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                Describe your issue *
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                placeholder="Tell us how we can help..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-sm text-[#073b82] outline-none focus:border-[#ff5f18] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-6 py-3 text-xs font-bold text-white shadow-md shadow-orange-500/20 sm:w-auto sm:text-sm"
            >
              <Send size={15} /> Submit Request
            </button>
          </div>
        </form>

        {/* Tickets + FAQs */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h2 className="mb-3 text-base font-extrabold text-[#073b82]">
              Recent Tickets
            </h2>
            <div className="space-y-2.5">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-[#f8fafc] p-3"
                >
                  <div>
                    <p className="text-xs font-bold text-[#073b82]">
                      {t.subject}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {t.id} • {t.date}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      t.status === "Resolved"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-orange-50 text-[#ff5f18]"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h2 className="mb-3 text-base font-extrabold text-[#073b82]">
              Quick FAQs
            </h2>
            <div className="space-y-2.5">
              {CUSTOMER_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-slate-100 bg-[#f8fafc] p-3.5 open:border-orange-200 open:bg-white"
                >
                  <summary className="cursor-pointer list-none text-xs font-bold text-[#073b82]">
                    {faq.q}
                  </summary>
                  <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-5 text-slate-500">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerSupport;
