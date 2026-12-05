"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Calendar, Info } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import RevenueAreaChart from "@/components/charts/RevenueAreaChart";
import TransactionLineChart from "@/components/charts/TransactionLineChart";
import PaymentMethodsDonut from "@/components/charts/PaymentMethodsDonut";
import TransactionBarChart from "@/components/charts/TransactionBarChart";
import { overviewCards, paymentStatus } from "@/lib/dashboard-data";

const ranges = ["Weekly", "Monthly", "Yearly"] as const;

function Panel({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-softgrey bg-white p-5 shadow-soft ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-bold text-charcoal">{title}</h3>
          {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const [range, setRange] = useState<(typeof ranges)[number]>("Monthly");

  return (
    <section className="relative overflow-hidden bg-charcoal py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,rgba(17,148,71,0.22),transparent_60%)]" />
      <div className="container-px relative">
        <SectionHeading
          onDark
          eyebrow="Analytics & Dashboard"
          title="Turn Payment Data Into Business Insights."
          description="A clear, structured view of payment activity — so you can understand performance and make confident decisions."
        />

        {/* Dashboard window */}
        <Reveal delay={0.1}>
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-offwhite shadow-float">
            {/* Toolbar */}
            <div className="flex flex-col gap-3 border-b border-softgrey bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-lime-400" />
                <p className="font-display text-sm font-bold text-charcoal">
                  Payment Analytics Dashboard
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <Info className="h-3 w-3" /> Illustrative demo data
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-lg border border-softgrey bg-white px-3 py-1.5 text-xs font-medium text-muted">
                  <Calendar className="h-3.5 w-3.5" /> Last 12 months
                </button>
                <div className="flex rounded-lg border border-softgrey bg-white p-0.5">
                  {ranges.map((r) => (
                    <button
                      key={r}
                      onClick={() => setRange(r)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        range === r
                          ? "bg-emerald-600 text-white"
                          : "text-muted hover:text-charcoal"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-5 p-5">
              {/* Overview cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {overviewCards.map((card) => {
                  const positive = card.trend.startsWith("+");
                  return (
                    <div
                      key={card.label}
                      className="rounded-2xl border border-softgrey bg-white p-4"
                    >
                      <p className="text-xs text-muted">{card.label}</p>
                      <p className="mt-1.5 font-display text-2xl font-bold text-charcoal">
                        <Counter
                          value={card.value}
                          prefix={card.prefix}
                          suffix={card.suffix}
                          decimals={card.value % 1 !== 0 ? 2 : 0}
                        />
                      </p>
                      <p
                        className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${
                          positive ? "text-emerald-600" : "text-lime-700"
                        }`}
                      >
                        {positive ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        {card.trend} vs last period
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Charts grid */}
              <div className="grid gap-5 lg:grid-cols-3">
                <Panel
                  title="Revenue Overview"
                  subtitle={`${range} view · demo`}
                  className="lg:col-span-2"
                >
                  <div className="h-64">
                    <RevenueAreaChart />
                  </div>
                </Panel>
                <Panel title="Payment Methods" subtitle="Share of volume">
                  <div className="h-64">
                    <PaymentMethodsDonut />
                  </div>
                </Panel>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                <Panel title="Transaction Activity" subtitle="Successful vs pending">
                  <div className="h-56">
                    <TransactionLineChart />
                  </div>
                </Panel>
                <Panel title="Transaction Performance" subtitle="Volume by week">
                  <div className="h-56">
                    <TransactionBarChart />
                  </div>
                </Panel>
                <Panel title="Payment Status" subtitle="Current distribution">
                  <div className="flex h-56 flex-col justify-center gap-5">
                    {paymentStatus.map((s) => (
                      <div key={s.label}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="text-muted">{s.label}</span>
                          <span className="font-semibold text-charcoal">
                            {s.value}%
                          </span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-softgrey">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${s.value}%`,
                              backgroundColor: s.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              </div>

              {/* Recent transactions table */}
              <RecentTransactionsTable />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RecentTransactionsTable() {
  const rows = [
    { id: "TXN-90241", customer: "Demo Merchant A", method: "UPI", amount: "₹ 12,480", status: "Successful" },
    { id: "TXN-90240", customer: "Demo Merchant B", method: "Credit Card", amount: "₹ 8,250", status: "Successful" },
    { id: "TXN-90239", customer: "Demo Merchant C", method: "Net Banking", amount: "₹ 24,900", status: "Pending" },
    { id: "TXN-90238", customer: "Demo Merchant D", method: "UPI", amount: "₹ 3,120", status: "Successful" },
    { id: "TXN-90237", customer: "Demo Merchant E", method: "Wallet", amount: "₹ 1,540", status: "Failed" },
  ];

  const statusStyle: Record<string, string> = {
    Successful: "bg-emerald-50 text-emerald-700",
    Pending: "bg-lime-100 text-lime-700",
    Failed: "bg-[#F6E4DF] text-[#C0492E]",
  };

  return (
    <div className="rounded-3xl border border-softgrey bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-charcoal">
          Recent Transactions
        </h3>
        <span className="text-xs text-muted">Demo records</span>
      </div>
      <div className="-mx-5 overflow-x-auto px-5">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-softgrey text-xs uppercase tracking-wide text-muted">
              <th className="pb-3 pr-4 font-medium">Transaction ID</th>
              <th className="pb-3 pr-4 font-medium">Customer</th>
              <th className="pb-3 pr-4 font-medium">Method</th>
              <th className="pb-3 pr-4 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-softgrey/60 last:border-0">
                <td className="py-3 pr-4 font-medium text-charcoal">{r.id}</td>
                <td className="py-3 pr-4 text-muted">{r.customer}</td>
                <td className="py-3 pr-4 text-muted">{r.method}</td>
                <td className="py-3 pr-4 font-semibold text-charcoal">{r.amount}</td>
                <td className="py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[r.status]}`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
