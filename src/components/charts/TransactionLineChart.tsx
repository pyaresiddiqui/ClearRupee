"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartTooltip from "./ChartTooltip";
import { transactionActivity } from "@/lib/dashboard-data";

export default function TransactionLineChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={transactionActivity}
        margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="4 4" stroke="#E9EDE9" vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#727B74", fontSize: 11 }}
          dy={6}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#727B74", fontSize: 11 }}
          width={40}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ stroke: "#119447", strokeWidth: 1, strokeDasharray: "4 4" }}
        />
        <Line
          type="monotone"
          dataKey="success"
          name="Successful"
          stroke="#075B3B"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "#075B3B" }}
          activeDot={{ r: 5 }}
          animationDuration={1300}
        />
        <Line
          type="monotone"
          dataKey="pending"
          name="Pending"
          stroke="#8DDC28"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "#8DDC28" }}
          activeDot={{ r: 5 }}
          animationDuration={1300}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
