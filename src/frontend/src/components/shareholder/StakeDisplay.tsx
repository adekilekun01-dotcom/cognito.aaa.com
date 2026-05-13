import { TierBadge } from "@/components/ui/TierBadge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserProfilePublic } from "@/types";
import { formatCredits } from "@/types";
import { Check, Copy, Crown, Info } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface StakeDisplayProps {
  profile: UserProfilePublic | null;
  isLoading: boolean;
  totalPlatformApproved?: number;
}

function CopyStakeButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className="gap-2 border-secondary/30 text-secondary hover:bg-secondary/10 hover:border-secondary/60 transition-smooth"
      data-ocid="shareholder.copy_stake_url.button"
    >
      {copied ? (
        <>
          <Check size={14} /> Copied!
        </>
      ) : (
        <>
          <Copy size={14} /> Share Stake
        </>
      )}
    </Button>
  );
}

export function StakeDisplay({
  profile,
  isLoading,
  totalPlatformApproved = 0,
}: StakeDisplayProps) {
  if (isLoading) {
    return (
      <div
        className="bg-card border border-border rounded-2xl p-8 shadow-elevated"
        data-ocid="shareholder.stake.loading_state"
      >
        <div className="flex flex-col sm:flex-row gap-8">
          <div className="flex-1 space-y-3">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-16 w-40" />
            <Skeleton className="h-4 w-60" />
          </div>
          <div className="flex flex-col gap-4">
            <Skeleton className="h-24 w-48" />
            <Skeleton className="h-24 w-48" />
          </div>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const ownershipPercent =
    totalPlatformApproved > 0
      ? (
          (Number(profile.approvedContributions) / totalPlatformApproved) *
          100
        ).toFixed(4)
      : "0.0000";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-card border border-secondary/25 rounded-2xl p-8 shadow-elevated relative overflow-hidden"
      data-ocid="shareholder.stake.card"
    >
      {/* Ambient glow */}
      <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full opacity-[0.04] bg-secondary blur-3xl pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full opacity-[0.03] bg-accent blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-start gap-8">
          {/* Left: Main stake value */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Crown size={20} className="text-secondary" />
                <h2 className="font-display font-semibold text-xl text-foreground">
                  {profile.displayName}
                </h2>
              </div>
              <TierBadge tier={profile.tier} size="md" />
              <CopyStakeButton />
            </div>

            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="font-display font-bold text-6xl text-secondary leading-none mb-2 tabular-nums"
            >
              {formatCredits(profile.stake)}
            </motion.p>
            <p className="text-muted-foreground text-sm mb-5">
              Total stake in credits
            </p>

            {/* Stake info pill */}
            <div className="inline-flex items-start gap-2 bg-accent/5 border border-accent/20 rounded-xl p-3 max-w-sm">
              <Info size={14} className="text-accent mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your stake grows with every approved contribution. It represents
                your ownership share in the Cognito AI data ecosystem and
                determines your UBI multiplier.
              </p>
            </div>
          </div>

          {/* Right: Metrics */}
          <div className="flex flex-col gap-3 min-w-[180px]">
            <div className="bg-background/60 border border-border rounded-xl p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                Platform Ownership
              </p>
              <p className="font-display font-bold text-2xl text-accent tabular-nums">
                {ownershipPercent}%
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                of all approved data
              </p>
            </div>
            <div className="bg-background/60 border border-border rounded-xl p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                Approved Contributions
              </p>
              <p className="font-display font-bold text-2xl text-secondary tabular-nums">
                {formatCredits(profile.approvedContributions)}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                verified data points
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
