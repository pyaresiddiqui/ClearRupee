"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Landmark,
  QrCode,
  Smartphone,
  Wallet,
} from "lucide-react";

const spark = [
  { v: 20 }, { v: 32 }, { v: 28 }, { v: 45 }, { v: 40 },
  { v: 58 }, { v: 64 }, { v: 80 }, { v: 76 }, { v: 96 },
];

const activity = [
  { name: "UPI · Demo Store", amount: "₹ 12,480", ok: true },
  { name: "Card · Demo Mart", amount: "₹ 8,250", ok: true },
  { name: "Net Banking · Demo Co", amount: "₹ 24,900", ok: false },
];

export default function HeroDashboard() {
  const reduce = useReducedMotion();
  const floatA = reduce ? {} : { y: [0, -10, 0] };
  const floatB = reduce ? {} : { y: [0, 12, 0] };

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-hero-radial blur-xl" />

      {/* Main dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-softgrey bg-white shadow-float"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-softgrey px-5 py-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted">
              Payment Overview
            </p>
            <p className="font-display text-lg font-bold text-charcoal">
              Transaction Insights
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-500" />
            </span>
            Live demo
          </span>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-2 gap-3 px-5 pt-5">
          <div className="rounded-2xl bg-offwhite p-4">
            <p className="text-xs text-muted">Transaction Volume</p>
            <p className="mt-1 font-display text-xl font-bold text-charcoal">
              ₹ 5.96 Cr
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <ArrowUpRight className="h-3 w-3" /> 18.2%
            </p>
          </div>
          <div className="rounded-2xl bg-emerald-700 p-4 text-white">
            <p className="text-xs text-white/70">Successful Payments</p>
            <p className="mt-1 font-display text-xl font-bold">44,930</p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-lime-300">
              <ArrowUpRight className="h-3 w-3" /> 9.8%
            </p>
          </div>
        </div>

        {/* Revenue mini chart */}
        <div className="px-5 pt-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-charcoal">Revenue Overview</p>
            <p className="text-xs text-muted">Last 10 months</p>
          </div>
          <div className="mt-2 h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spark} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="heroSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#119447" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#119447" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="#119447"
                  strokeWidth={2.5}
                  fill="url(#heroSpark)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment methods */}
        <div className="flex items-center gap-2 px-5 pt-3">
          {[Smartphone, CreditCard, Landmark, Wallet, QrCode].map((Icon, i) => (
            <span
              key={i}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-softgrey bg-white text-emerald-700"
            >
              <Icon className="h-4 w-4" />
            </span>
          ))}
          <span className="ml-auto text-xs font-medium text-muted">+ more</span>
        </div>

        {/* Recent activity */}
        <div className="mt-4 space-y-px bg-softgrey/50 px-5 py-4">
          <p className="pb-2 text-xs font-semibold uppercase tracking-wide text-muted">
            Recent Payments
          </p>
          {activity.map((a) => (
            <div
              key={a.name}
              className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    a.ok ? "bg-emerald-50 text-emerald-600" : "bg-lime-100 text-lime-700"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-medium text-charcoal">{a.name}</span>
              </div>
              <span className="text-xs font-semibold text-charcoal">{a.amount}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating success chip */}
      <motion.div
        animate={floatA}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 top-24 hidden rounded-2xl border border-softgrey bg-white px-4 py-3 shadow-card sm:block"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-charcoal">Payment Successful</p>
            <p className="text-[11px] text-muted">Settled · UPI</p>
          </div>
        </div>
      </motion.div>

      {/* Floating success rate chip */}
      <motion.div
        animate={floatB}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-3 bottom-16 hidden rounded-2xl bg-lime-400 px-4 py-3 shadow-glow sm:block"
      >
        <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-900/70">
          Success Rate
        </p>
        <p className="font-display text-xl font-bold text-emerald-900">92.4%</p>
      </motion.div>
    </div>
  );
}
