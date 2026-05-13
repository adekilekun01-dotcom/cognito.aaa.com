import { Skeleton } from "@/components/ui/skeleton";
import { ContributionStatus } from "@/types";
import type { ContributionPublic } from "@/types";
import { formatDate } from "@/types";
import { BarChart2 } from "lucide-react";
import { motion } from "motion/react";

interface StakeGrowthChartProps {
  contributions: ContributionPublic[];
  totalStake: bigint;
  isLoading: boolean;
}

interface DataPoint {
  label: string;
  cumulativeReward: number;
  date: string;
}

function buildGrowthData(contributions: ContributionPublic[]): DataPoint[] {
  const approved = contributions
    .filter(
      (c) => c.status === ContributionStatus.approved && c.rewardAllocated > 0n,
    )
    .sort((a, b) => Number(a.createdAt) - Number(b.createdAt));

  const last10 = approved.slice(-10);
  let cumulative = approved
    .slice(0, approved.length - last10.length)
    .reduce((sum, c) => sum + Number(c.rewardAllocated), 0);

  return last10.map((c, i) => {
    cumulative += Number(c.rewardAllocated);
    return {
      label: `#${approved.length - last10.length + i + 1}`,
      cumulativeReward: cumulative,
      date: formatDate(c.createdAt),
    };
  });
}

export function StakeGrowthChart({
  contributions,
  totalStake,
  isLoading,
}: StakeGrowthChartProps) {
  if (isLoading) {
    return (
      <div
        className="bg-card border border-border rounded-2xl p-6 shadow-subtle"
        data-ocid="shareholder.growth.loading_state"
      >
        <Skeleton className="h-6 w-48 mb-6" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  const data = buildGrowthData(contributions);
  const hasData = data.length >= 2;

  const WIDTH = 560;
  const HEIGHT = 160;
  const PAD_X = 12;
  const PAD_Y = 16;

  const plotW = WIDTH - PAD_X * 2;
  const plotH = HEIGHT - PAD_Y * 2;

  const minVal = hasData ? Math.min(...data.map((d) => d.cumulativeReward)) : 0;
  const maxVal = hasData ? Math.max(...data.map((d) => d.cumulativeReward)) : 1;
  const range = maxVal - minVal || 1;

  const pts = data.map((d, i) => ({
    x: PAD_X + (i / Math.max(data.length - 1, 1)) * plotW,
    y: PAD_Y + plotH - ((d.cumulativeReward - minVal) / range) * plotH,
    ...d,
  }));

  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = hasData
    ? `${linePath} L ${pts[pts.length - 1].x.toFixed(1)},${(PAD_Y + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)},${(PAD_Y + plotH).toFixed(1)} Z`
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="bg-card border border-border rounded-2xl p-6 shadow-subtle"
      data-ocid="shareholder.growth.card"
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <BarChart2 size={16} className="text-accent" />
          <h2 className="font-display font-semibold text-lg text-foreground">
            Stake Growth
          </h2>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Total stake value</p>
          <p className="font-bold text-secondary tabular-nums text-sm">
            {Number(totalStake).toLocaleString()} cr
          </p>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mb-5">
        Last 10 approved contributions
      </p>

      {!hasData ? (
        <div
          className="h-48 flex flex-col items-center justify-center gap-2"
          data-ocid="shareholder.growth.empty_state"
        >
          <BarChart2 size={32} className="text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">
            Your growth chart will appear after 2+ approved contributions
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT + 24}`}
            width="100%"
            className="overflow-visible"
            role="img"
            aria-label="Stake growth sparkline chart"
          >
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="oklch(var(--accent))"
                  stopOpacity="0.25"
                />
                <stop
                  offset="100%"
                  stopColor="oklch(var(--accent))"
                  stopOpacity="0"
                />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="oklch(var(--secondary))" />
                <stop offset="100%" stopColor="oklch(var(--accent))" />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
              <line
                key={frac}
                x1={PAD_X}
                y1={PAD_Y + plotH * frac}
                x2={WIDTH - PAD_X}
                y2={PAD_Y + plotH * frac}
                stroke="oklch(var(--border))"
                strokeWidth="0.5"
                strokeDasharray="4 4"
              />
            ))}

            {/* Area fill */}
            {areaPath && <path d={areaPath} fill="url(#areaGrad)" />}

            {/* Line */}
            <motion.path
              d={linePath}
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            />

            {/* Dots */}
            {pts.map((p, i) => (
              <g key={p.label}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={4}
                  fill="oklch(var(--card))"
                  stroke="oklch(var(--secondary))"
                  strokeWidth="2"
                />
                {(i === 0 || i === pts.length - 1) && (
                  <text
                    x={p.x}
                    y={HEIGHT + 20}
                    textAnchor="middle"
                    fontSize="10"
                    fill="oklch(var(--muted-foreground))"
                  >
                    {p.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>
      )}
    </motion.div>
  );
}
