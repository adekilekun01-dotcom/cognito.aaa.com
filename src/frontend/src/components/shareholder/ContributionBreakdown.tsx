import { Skeleton } from "@/components/ui/skeleton";
import { ContributionStatus } from "@/types";
import type { ContributionPublic } from "@/types";
import { formatCredits } from "@/types";
import { CheckCircle2, Clock, TrendingUp, XCircle } from "lucide-react";
import { motion } from "motion/react";

interface ContributionBreakdownProps {
  contributions: ContributionPublic[];
  isLoading: boolean;
}

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  delay?: number;
  ocid?: string;
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  colorClass,
  bgClass,
  borderClass,
  delay = 0,
  ocid,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-card border ${borderClass} rounded-xl p-5 shadow-subtle`}
      data-ocid={ocid}
    >
      <div
        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${bgClass} mb-3`}
      >
        <Icon size={17} className={colorClass} />
      </div>
      <p className="text-2xl font-display font-bold text-foreground tabular-nums">
        {value}
      </p>
      <p className="text-xs text-muted-foreground mt-0.5 font-medium">
        {label}
      </p>
      {sub && <p className="text-xs text-muted-foreground/70 mt-1">{sub}</p>}
    </motion.div>
  );
}

export function ContributionBreakdown({
  contributions,
  isLoading,
}: ContributionBreakdownProps) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="shareholder.breakdown.loading_state"
      >
        {Array.from({ length: 4 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
    );
  }

  const approved = contributions.filter(
    (c) => c.status === ContributionStatus.approved,
  );
  const pending = contributions.filter(
    (c) => c.status === ContributionStatus.pending,
  );
  const rejected = contributions.filter(
    (c) => c.status === ContributionStatus.rejected,
  );
  const totalRewards = approved.reduce(
    (sum, c) => sum + Number(c.rewardAllocated),
    0,
  );
  const avgReward =
    approved.length > 0 ? Math.round(totalRewards / approved.length) : 0;

  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-foreground mb-4">
        Contribution Overview
      </h2>
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="shareholder.breakdown.section"
      >
        <StatCard
          label="Approved"
          value={String(approved.length)}
          sub={`${formatCredits(BigInt(totalRewards))} cr earned`}
          icon={CheckCircle2}
          colorClass="text-secondary"
          bgClass="bg-secondary/10"
          borderClass="border-secondary/20"
          delay={0}
          ocid="shareholder.approved.card"
        />
        <StatCard
          label="Pending Review"
          value={String(pending.length)}
          sub="Awaiting verification"
          icon={Clock}
          colorClass="text-yellow-400"
          bgClass="bg-yellow-400/10"
          borderClass="border-yellow-400/20"
          delay={0.07}
          ocid="shareholder.pending.card"
        />
        <StatCard
          label="Rejected"
          value={String(rejected.length)}
          sub="Did not qualify"
          icon={XCircle}
          colorClass="text-destructive"
          bgClass="bg-destructive/10"
          borderClass="border-destructive/20"
          delay={0.14}
          ocid="shareholder.rejected.card"
        />
        <StatCard
          label="Avg Reward"
          value={`${avgReward.toLocaleString()} cr`}
          sub="Per approved contribution"
          icon={TrendingUp}
          colorClass="text-accent"
          bgClass="bg-accent/10"
          borderClass="border-accent/20"
          delay={0.21}
          ocid="shareholder.avg_reward.card"
        />
      </div>
    </div>
  );
}
