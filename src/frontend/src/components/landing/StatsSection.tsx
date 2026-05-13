import { Skeleton } from "@/components/ui/skeleton";
import type { PlatformStats } from "@/types";
import { formatCredits } from "@/types";
import { Coins, Database, Users } from "lucide-react";
import { motion } from "motion/react";

interface StatsSectionProps {
  stats: PlatformStats | null;
  isLoading: boolean;
}

const STATS_CONFIG = [
  {
    key: "totalUsers" as const,
    icon: Users,
    label: "Active Shareholders",
    suffix: "",
    gold: true,
  },
  {
    key: "totalContributions" as const,
    icon: Database,
    label: "Data Contributions",
    suffix: "",
    gold: false,
  },
  {
    key: "totalRewardsAllocated" as const,
    icon: Coins,
    label: "Total Rewards Allocated",
    suffix: " credits",
    gold: true,
  },
];

export function StatsSection({ stats, isLoading }: StatsSectionProps) {
  return (
    <section
      id="stats"
      className="bg-card border-y border-border py-10"
      data-ocid="stats.section"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border">
          {STATS_CONFIG.map(({ key, icon: Icon, label, suffix, gold }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="bg-card px-8 py-7 flex flex-col gap-2"
              data-ocid={`stats.item.${i + 1}`}
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon size={14} />
                <span className="text-xs font-medium uppercase tracking-widest">
                  {label}
                </span>
              </div>
              {isLoading || !stats ? (
                <Skeleton className="h-9 w-32 rounded" />
              ) : (
                <span
                  className={`font-display font-bold text-3xl tracking-tight ${
                    gold ? "text-secondary" : "text-accent"
                  }`}
                >
                  {formatCredits(stats[key])}
                  {suffix}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
