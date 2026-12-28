import { ArrowDownLeft, ArrowUpRight, CreditCard, RotateCcw, Wallet } from "lucide-react";
import { useState } from "react";
import { CUSTOMER_PAYMENTS, formatDate, formatINR } from "./customerData";

const CustomerPayments = () => {
  const [filter, setFilter] = useState("All");

  const filtered = CUSTOMER_PAYMENTS.filter(
    (p) => filter === "All" || p.type === filter
  );

  const totalPaid = CUSTOMER_PAYMENTS.filter((p) => p.type === "Payment").reduce(
    (s, p) => s + p.amount,
    0
  );
  const totalRefunded = CUSTOMER_PAYMENTS.filter(
    (p) => p.type === "Refund"
  ).reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#073b82] sm:text-3xl">
          Payments & Refunds
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Track your transactions, payment methods and refund status.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0876dd]">
            <Wallet size={20} />
          </span>
          <p className="mt-4 text-xs text-slate-500">Total Paid</p>
          <p className="mt-1 text-2xl font-extrabold text-[#073b82]">
            {formatINR(totalPaid)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <RotateCcw size={20} />
          </span>
          <p className="mt-4 text-xs text-slate-500">Total Refunded</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-600">
            {formatINR(totalRefunded)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#ff5f18]">
            <CreditCard size={20} />
          </span>
          <p className="mt-4 text-xs text-slate-500">Transactions</p>
          <p className="mt-1 text-2xl font-extrabold text-[#073b82]">
            {CUSTOMER_PAYMENTS.length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <h2 className="text-lg font-extrabold text-[#073b82]">
            Transaction History
          </h2>
          <div className="flex gap-2">
            {["All", "Payment", "Refund"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  filter === tab
                    ? "bg-[#073b82] text-white"
                    : "bg-slate-50 text-[#073b82] hover:bg-orange-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-[#f8fafc] text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Transaction</th>
                <th className="px-5 py-3.5">Booking</th>
                <th className="px-5 py-3.5">Method</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((txn) => (
                <tr key={txn.id} className="hover:bg-orange-50/30">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          txn.type === "Refund"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-orange-50 text-[#ff5f18]"
                        }`}
                      >
                        {txn.type === "Refund" ? (
                          <ArrowDownLeft size={15} />
                        ) : (
                          <ArrowUpRight size={15} />
                        )}
                      </span>
                      <span className="font-bold text-[#073b82]">{txn.id}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-[#073b82]">{txn.hotel}</p>
                    <p className="text-[10px] text-slate-400">{txn.bookingId}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{txn.method}</td>
                  <td className="px-5 py-4 text-slate-600">
                    {formatDate(txn.date)}
                  </td>
                  <td
                    className={`px-5 py-4 font-extrabold ${
                      txn.type === "Refund"
                        ? "text-emerald-600"
                        : "text-[#073b82]"
                    }`}
                  >
                    {txn.type === "Refund" ? "+" : "-"}
                    {formatINR(txn.amount)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        txn.status === "Refunded"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-[#073b82]"
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerPayments;
