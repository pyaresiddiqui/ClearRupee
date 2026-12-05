"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartTooltip from "./ChartTooltip";
import { revenueSeries } from "@/lib/dashboard-data";

export default function RevenueAreaChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={revenueSeries} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#119447" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#119447" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="prevFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8DDC28" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#8DDC28" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="4 4" stroke="#E9EDE9" vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#727B74", fontSize: 11 }}
          dy={6}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#727B74", fontSize: 11 }}
          width={44}
        />
        <Tooltip
          content={<ChartTooltip valuePrefix="₹ " valueSuffix="L" />}
          cursor={{ stroke: "#119447", strokeWidth: 1, strokeDasharray: "4 4" }}
        />
        <Area
          type="monotone"
          dataKey="prev"
          name="Previous"
          stroke="#8DDC28"
          strokeWidth={2}
          fill="url(#prevFill)"
          animationDuration={1200}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          name="Current"
          stroke="#119447"
          strokeWidth={2.5}
          fill="url(#revFill)"
          animationDuration={1400}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
