"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartTooltip from "./ChartTooltip";
import { transactionPerformance } from "@/lib/dashboard-data";

const colors = ["#075B3B", "#119447", "#58990F", "#8DDC28"];

export default function TransactionBarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={transactionPerformance}
        margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
        barCategoryGap="34%"
      >
        <CartesianGrid strokeDasharray="4 4" stroke="#E9EDE9" vertical={false} />
        <XAxis
          dataKey="label"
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
          content={<ChartTooltip />}
          cursor={{ fill: "rgba(17,148,71,0.06)" }}
        />
        <Bar dataKey="volume" name="Volume" radius={[6, 6, 0, 0]} animationDuration={1100}>
          {transactionPerformance.map((_, i) => (
            <Cell key={i} fill={colors[i % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
