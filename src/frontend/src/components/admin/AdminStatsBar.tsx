import { Skeleton } from "@/components/ui/skeleton";
import type { PlatformStats } from "@/types";
import { formatCredits } from "@/types";
import { CheckCircle2, Clock, Database, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ElementType;
  sub?: string;
  accent?: "gold" | "blue" | "danger" | "none";
  index: number;
}

const accentClasses: Record<
  string,
  { icon: string; iconBg: string; value: string; border: string }
> = {
  gold: {
    iconBg: "gradient-gold-accent",
    icon: "text-secondary-foreground",
    value: "text-secondary",
    border: "border-secondary/30",
  },
  blue: {
    iconBg: "gradient-blue-accent",
    icon: "text-accent-foreground",
    value: "text-accent",
    border: "border-accent/30",
  },
  danger: {
    iconBg: "bg-destructive/15",
    icon: "text-destructive",
    value: "text-destructive",
    border: "border-destructive/30",
  },
  none: {
    iconBg: "bg-muted/50",
    icon: "text-muted-foreground",
    value: "text-foreground",
    border: "border-border",
  },
};

function StatCard({
  label,
  value,
  icon: Icon,
  sub,
  accent = "none",
  index,
}: StatCardProps) {
  const styles = accentClasses[accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      className={`bg-card border ${styles.border} rounded-xl p-5 shadow-subtle`}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
          {label}
        </p>
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${styles.iconBg}`}
        >
          <Icon size={14} className={styles.icon} />
        </div>
      </div>
      <p className={`font-display font-bold text-2xl ${styles.value}`}>
        {value}
      </p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </motion.div>
  );
}

interface AdminStatsBarProps {
  stats: PlatformStats | null | undefined;
  isLoading: boolean;
}

export function AdminStatsBar({ stats, isLoading }: AdminStatsBarProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-5 gap-4"
      data-ocid="admin.stats_bar"
    >
      <StatCard
        label="Total Users"
        value={formatCredits(stats.totalUsers)}
        icon={Users}
        sub="Registered shareholders"
        accent="none"
        index={0}
      />
      <StatCard
        label="Contributions"
        value={formatCredits(stats.totalContributions)}
        icon={Database}
        sub="All time submissions"
        accent="none"
        index={1}
      />
      <StatCard
        label="Approved"
        value={formatCredits(stats.totalApprovedContributions)}
        icon={CheckCircle2}
        sub="Quality data points"
        accent="blue"
        index={2}
      />
      <StatCard
        label="Rewards Paid"
        value={`${formatCredits(stats.totalRewardsAllocated)} cr`}
        icon={TrendingUp}
        sub="Total credits allocated"
        accent="gold"
        index={3}
      />
      <StatCard
        label="Pending Review"
        value={formatCredits(stats.pendingReviewCount)}
        icon={Clock}
        sub={
          Number(stats.pendingReviewCount) > 0 ? "Needs attention" : "All clear"
        }
        accent={Number(stats.pendingReviewCount) > 0 ? "danger" : "none"}
        index={4}
      />
    </div>
  );
}
