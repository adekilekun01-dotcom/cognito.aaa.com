import { ContributionBreakdown } from "@/components/shareholder/ContributionBreakdown";
import { StakeDisplay } from "@/components/shareholder/StakeDisplay";
import { StakeGrowthChart } from "@/components/shareholder/StakeGrowthChart";
import { TierProgressCard } from "@/components/shareholder/TierProgressCard";
import {
  useMyContributions,
  useMyProfile,
  usePlatformStats,
  useRewardConfig,
} from "@/hooks/use-backend";
import { motion } from "motion/react";

export default function ShareholderPage() {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: contributions = [], isLoading: contribLoading } =
    useMyContributions();
  const { data: rewardConfig, isLoading: configLoading } = useRewardConfig();
  const { data: platformStats } = usePlatformStats();

  const totalPlatformApproved = platformStats
    ? Number(platformStats.totalApprovedContributions)
    : 0;

  const isLoading = profileLoading || configLoading;
  const contribsReady = !contribLoading;

  return (
    <div
      className="p-6 max-w-6xl mx-auto space-y-8"
      data-ocid="shareholder.page"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1 className="font-display font-bold text-2xl text-foreground">
          My Shareholder Stake
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track your ownership stake, tier progression, and contribution
          performance as a Cognito data shareholder.
        </p>
      </motion.div>

      {/* Hero stake display */}
      <StakeDisplay
        profile={profile ?? null}
        isLoading={isLoading}
        totalPlatformApproved={totalPlatformApproved}
      />

      {/* Tier progress + Contribution breakdown two-column */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <TierProgressCard
            profile={profile ?? null}
            rewardConfig={rewardConfig}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-2">
          <ContributionBreakdown
            contributions={contribsReady ? contributions : []}
            isLoading={contribLoading}
          />
        </div>
      </div>

      {/* Stake growth chart */}
      <StakeGrowthChart
        contributions={contribsReady ? contributions : []}
        totalStake={profile?.stake ?? 0n}
        isLoading={contribLoading}
      />
    </div>
  );
}
