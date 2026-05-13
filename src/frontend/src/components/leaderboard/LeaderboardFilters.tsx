import { cn } from "@/lib/utils";
import { LeaderboardPeriod } from "@/types";
import { CalendarDays, Clock, Infinity as InfinityIcon } from "lucide-react";

const PERIODS: {
  value: LeaderboardPeriod;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: LeaderboardPeriod.allTime,
    label: "All Time",
    icon: <InfinityIcon size={14} />,
  },
  {
    value: LeaderboardPeriod.monthly,
    label: "This Month",
    icon: <CalendarDays size={14} />,
  },
  {
    value: LeaderboardPeriod.weekly,
    label: "This Week",
    icon: <Clock size={14} />,
  },
];

interface LeaderboardFiltersProps {
  period: LeaderboardPeriod;
  onChange: (period: LeaderboardPeriod) => void;
}

import type React from "react";

export function LeaderboardFilters({
  period,
  onChange,
}: LeaderboardFiltersProps) {
  return (
    <div
      className="flex gap-1 p-1 bg-muted/30 border border-border rounded-xl w-fit"
      data-ocid="leaderboard.filters"
    >
      {PERIODS.map((p) => {
        const isActive = period === p.value;
        return (
          <button
            key={p.label}
            type="button"
            onClick={() => onChange(p.value)}
            data-ocid={`leaderboard.filter.${p.label.toLowerCase().replace(/\s/g, "_")}`}
            className={cn(
              "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-accent text-accent-foreground shadow-[0_0_14px_oklch(var(--accent)/0.3)]"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40",
            )}
          >
            <span
              className={cn(
                isActive ? "text-accent-foreground" : "text-muted-foreground",
              )}
            >
              {p.icon}
            </span>
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
