import { TierBadge } from "@/components/ui/TierBadge";
import { UserTier } from "@/types";
import type { RewardConfigPublic, UserProfilePublic } from "@/types";
import { getTierLabel } from "@/types";
import { Trophy } from "lucide-react";
import { motion } from "motion/react";

interface ProgressTrackerProps {
  user: UserProfilePublic;
  config: RewardConfigPublic;
}

function getTierMilestone(
  user: UserProfilePublic,
  config: RewardConfigPublic,
): {
  nextTier: string;
  current: number;
  needed: number;
  total: number;
  pct: number;
  isMax: boolean;
} {
  const approved = Number(user.approvedContributions);
  const silver = Number(config.silverThreshold);
  const gold = Number(config.goldThreshold);

  if (user.tier === UserTier.gold) {
    return {
      nextTier: "Gold",
      current: approved,
      needed: 0,
      total: gold,
      pct: 100,
      isMax: true,
    };
  }
  if (user.tier === UserTier.silver) {
    const progress = Math.min(
      ((approved - silver) / (gold - silver)) * 100,
      100,
    );
    return {
      nextTier: "Gold",
      current: approved - silver,
      needed: gold - approved,
      total: gold - silver,
      pct: progress,
      isMax: false,
    };
  }
  // bronze
  const progress = Math.min((approved / silver) * 100, 100);
  return {
    nextTier: "Silver",
    current: approved,
    needed: silver - approved,
    total: silver,
    pct: progress,
    isMax: false,
  };
}

export function ProgressTracker({ user, config }: ProgressTrackerProps) {
  const { nextTier, current, needed, total, pct, isMax } = getTierMilestone(
    user,
    config,
  );
  const currentLabel = getTierLabel(user.tier);

  return (
    <div
      className="rounded-xl border border-border/50 bg-card p-6 shadow-elevated"
      data-ocid="progress.section"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Trophy size={18} className="text-secondary" />
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Tier Progress
          </span>
        </div>
        <TierBadge tier={user.tier} />
      </div>

      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-display text-3xl font-bold text-foreground">
              {isMax ? "Max Tier" : `${Math.round(pct)}%`}
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {isMax
                ? `Elite ${currentLabel} Shareholder`
                : `toward ${nextTier} tier`}
            </p>
          </div>
          {!isMax && (
            <div className="text-right">
              <p className="font-display text-lg font-semibold text-secondary">
                {current}/{total}
              </p>
              <p className="text-xs text-muted-foreground">
                approved contributions
              </p>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted/60">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-secondary via-secondary/80 to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          />
        </div>

        {!isMax && (
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{needed}</span> more
            approved contributions needed to reach{" "}
            <span className="font-semibold text-secondary">{nextTier}</span>
          </p>
        )}
      </div>
    </div>
  );
}
