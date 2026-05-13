import { LeaderboardFilters } from "@/components/leaderboard/LeaderboardFilters";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-auth";
import { useLeaderboard, usePlatformStats } from "@/hooks/use-backend";
import { formatCredits } from "@/types";
import { LeaderboardPeriod } from "@/types";
import type { LeaderboardPeriod as LP } from "@/types";
import { BarChart3, Trophy, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const PAGE_SIZE = 50;
const LOAD_MORE_STEP = 50;

function StatCard({
  icon,
  label,
  value,
  isLoading,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  isLoading: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-4"
    >
      <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        {isLoading ? (
          <>
            <Skeleton className="h-5 w-20 mb-1" />
            <Skeleton className="h-3 w-14" />
          </>
        ) : (
          <>
            <p className="text-lg font-bold text-foreground tabular-nums">
              {value}
            </p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </>
        )}
      </div>
    </motion.div>
  );
}

import type React from "react";

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<LP>(LeaderboardPeriod.allTime);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { profile } = useCurrentUser();
  const currentUserId = profile?.id ?? null;

  const { data: entries = [], isLoading: isEntriesLoading } = useLeaderboard(
    period,
    PAGE_SIZE,
  );
  const { data: stats, isLoading: isStatsLoading } = usePlatformStats();

  const currentUserEntry = currentUserId
    ? (entries.find((e) => String(e.userId) === String(currentUserId)) ?? null)
    : null;

  function handlePeriodChange(next: LeaderboardPeriod) {
    setPeriod(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleLoadMore() {
    setVisibleCount((c) => c + LOAD_MORE_STEP);
  }

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-7"
      data-ocid="leaderboard.page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-secondary/15 border border-secondary/30 flex items-center justify-center">
            <Trophy size={16} className="text-secondary" />
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Leaderboard
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-11">
          Contributors ranked by approved submissions and total credits earned.
          Top performers earn shareholder tier upgrades.
        </p>
      </motion.div>

      {/* Platform stats strip */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        data-ocid="leaderboard.stats.section"
      >
        <StatCard
          icon={<Users size={18} className="text-accent" />}
          label="Total Members"
          value={stats ? Number(stats.totalUsers).toLocaleString() : "—"}
          isLoading={isStatsLoading}
          delay={0.05}
        />
        <StatCard
          icon={<BarChart3 size={18} className="text-accent" />}
          label="Contributions"
          value={stats ? formatCredits(stats.totalContributions) : "—"}
          isLoading={isStatsLoading}
          delay={0.1}
        />
        <StatCard
          icon={<Trophy size={18} className="text-secondary" />}
          label="Approved"
          value={stats ? formatCredits(stats.totalApprovedContributions) : "—"}
          isLoading={isStatsLoading}
          delay={0.15}
        />
        <StatCard
          icon={<Zap size={18} className="text-secondary" />}
          label="Rewards Allocated"
          value={
            stats ? `${formatCredits(stats.totalRewardsAllocated)} cr` : "—"
          }
          isLoading={isStatsLoading}
          delay={0.2}
        />
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
      >
        <LeaderboardFilters period={period} onChange={handlePeriodChange} />
      </motion.div>

      {/* Main leaderboard card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22, duration: 0.35 }}
        className="bg-card border border-border rounded-2xl shadow-subtle overflow-hidden"
        data-ocid="leaderboard.table"
      >
        {/* Card header */}
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy size={15} className="text-secondary" />
            <h2 className="font-semibold text-sm text-foreground">
              Full Rankings
            </h2>
          </div>
          {!isEntriesLoading && entries.length > 0 && (
            <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted/30 rounded-full">
              {entries.length} contributors
            </span>
          )}
        </div>

        <LeaderboardTable
          entries={entries}
          isLoading={isEntriesLoading}
          currentUserId={currentUserId}
          currentUserEntry={currentUserEntry}
          visibleCount={visibleCount}
          onLoadMore={handleLoadMore}
        />
      </motion.div>
    </div>
  );
}
