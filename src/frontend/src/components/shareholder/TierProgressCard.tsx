import { TierBadge } from "@/components/ui/TierBadge";
import { Skeleton } from "@/components/ui/skeleton";
import { UserTier } from "@/types";
import type { RewardConfigPublic, UserProfilePublic } from "@/types";
import { getTierLabel } from "@/types";
import { Sparkles, Star, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";

interface TierProgressCardProps {
  profile: UserProfilePublic | null;
  rewardConfig: RewardConfigPublic | null | undefined;
  isLoading: boolean;
}

const TIER_CONFIG = [
  {
    key: "bronze",
    label: "Bronze",
    color: "text-[#cd7f32]",
    bg: "bg-[#cd7f32]/10",
    border: "border-[#cd7f32]/30",
    glow: "shadow-[0_0_16px_oklch(0.65_0.12_60/0.15)]",
    icon: Star,
  },
  {
    key: "silver",
    label: "Silver",
    color: "text-[#a8b2c4]",
    bg: "bg-[#a8b2c4]/10",
    border: "border-[#a8b2c4]/30",
    glow: "shadow-[0_0_16px_oklch(0.70_0.02_260/0.15)]",
    icon: Trophy,
  },
  {
    key: "gold",
    label: "Gold",
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/30",
    glow: "shadow-[0_0_20px_oklch(0.70_0.15_60/0.25)]",
    icon: Sparkles,
  },
];

function getMultiplierLabel(bps: bigint): string {
  return `${(Number(bps) / 100).toFixed(1)}×`;
}

export function TierProgressCard({
  profile,
  rewardConfig,
  isLoading,
}: TierProgressCardProps) {
  if (isLoading) {
    return (
      <div
        className="bg-card border border-border rounded-2xl p-6 shadow-subtle"
        data-ocid="shareholder.tier.loading_state"
      >
        <Skeleton className="h-6 w-40 mb-4" />
        <Skeleton className="h-20 w-full mb-4" />
        <Skeleton className="h-3 w-full" />
      </div>
    );
  }

  if (!profile) return null;

  const isGold = profile.tier === UserTier.gold;
  const isSilver = profile.tier === UserTier.silver;

  const nextTierLabel = isSilver ? "Gold" : isGold ? null : "Silver";
  const nextThreshold = rewardConfig
    ? isSilver
      ? Number(rewardConfig.goldThreshold)
      : Number(rewardConfig.silverThreshold)
    : null;
  const approvedCount = Number(profile.approvedContributions);
  const progressPercent = nextThreshold
    ? Math.min(100, (approvedCount / nextThreshold) * 100)
    : 100;

  const currentMultiplierBps = rewardConfig
    ? isGold
      ? rewardConfig.goldMultiplierBps
      : isSilver
        ? rewardConfig.silverMultiplierBps
        : rewardConfig.bronzeMultiplierBps
    : null;

  const remaining = nextThreshold
    ? Math.max(0, nextThreshold - approvedCount)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="bg-card border border-border rounded-2xl p-6 shadow-subtle"
      data-ocid="shareholder.tier.card"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-semibold text-lg text-foreground">
          Tier Progression
        </h2>
        {currentMultiplierBps && (
          <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/25 rounded-full px-3 py-1">
            <Zap size={12} className="text-accent" />
            <span className="text-xs font-semibold text-accent">
              {getMultiplierLabel(currentMultiplierBps)} multiplier
            </span>
          </div>
        )}
      </div>

      {/* Tier steps */}
      <div className="flex items-center gap-0 mb-6">
        {TIER_CONFIG.map((t, i) => {
          const tierIdx = ["bronze", "silver", "gold"].findIndex(
            (k) => k === String(profile.tier),
          );
          const isActive = i === tierIdx;
          const isPast = i < tierIdx;
          const Icon = t.icon;
          return (
            <div key={t.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-smooth ${
                    isActive
                      ? `${t.border} ${t.bg} ${t.glow}`
                      : isPast
                        ? "border-secondary/40 bg-secondary/8"
                        : "border-border bg-muted/20"
                  }`}
                >
                  <Icon
                    size={18}
                    className={
                      isActive
                        ? t.color
                        : isPast
                          ? "text-secondary/60"
                          : "text-muted-foreground"
                    }
                  />
                </div>
                <p
                  className={`text-xs font-semibold ${isActive ? t.color : isPast ? "text-foreground/60" : "text-muted-foreground"}`}
                >
                  {t.label}
                </p>
                {isActive && <TierBadge tier={profile.tier} size="sm" />}
              </div>
              {i < TIER_CONFIG.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 rounded-full transition-smooth ${
                    i < tierIdx ? "bg-secondary/50" : "bg-border"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      {isGold ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-secondary/8 border border-secondary/30 rounded-xl p-4 flex items-center gap-3"
          data-ocid="shareholder.tier.celebration"
        >
          <Sparkles size={20} className="text-secondary shrink-0" />
          <div>
            <p className="font-semibold text-secondary text-sm">
              Maximum Tier Achieved!
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              You've reached Gold status — you're among Cognito's elite data
              shareholders. Maximum UBI multiplier active.
            </p>
          </div>
        </motion.div>
      ) : nextThreshold !== null && nextTierLabel ? (
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-muted-foreground">
              Progress to{" "}
              <span className="text-foreground font-semibold">
                {nextTierLabel}
              </span>
            </span>
            <span className="text-foreground font-semibold tabular-nums">
              {approvedCount} / {nextThreshold.toLocaleString()}
            </span>
          </div>
          <div className="h-2.5 bg-muted/50 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-secondary/80 to-secondary"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            <span className="text-accent font-semibold">
              {remaining.toLocaleString()}
            </span>{" "}
            more approved contributions needed
          </p>
        </div>
      ) : null}

      {/* Current tier detail */}
      <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Current Tier</p>
          <p className="font-semibold text-foreground text-sm">
            {getTierLabel(profile.tier)}
          </p>
        </div>
        {currentMultiplierBps && (
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Reward Multiplier</p>
            <p className="font-bold text-secondary text-sm">
              {getMultiplierLabel(currentMultiplierBps)} rewards
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
