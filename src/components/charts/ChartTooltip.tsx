import type { TooltipProps } from "recharts";

export default function ChartTooltip({
  active,
  payload,
  label,
  valuePrefix = "",
  valueSuffix = "",
}: TooltipProps<number, string> & {
  valuePrefix?: string;
  valueSuffix?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-softgrey bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur">
      {label && (
        <p className="mb-1 text-xs font-semibold text-charcoal">{label}</p>
      )}
      <div className="space-y-1">
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted">{entry.name}</span>
            <span className="ml-auto font-semibold text-charcoal">
              {valuePrefix}
              {typeof entry.value === "number"
                ? entry.value.toLocaleString("en-IN")
                : entry.value}
              {valueSuffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
