// Re-export all canonical types from the backend bindings.
export type {
  AiQualityMetadata,
  AnonymizationLog,
  CategoryPublic,
  CompanyDataRequestPublic,
  ContributionPublic,
  CredentialClaimPublic,
  LeaderboardEntry,
  LeaseOfferPublic,
  PlatformStats,
  RegisterRequest,
  ReviewRequest,
  RewardConfigPublic,
  SubmitRequest,
  UpsertCategoryRequest,
  UserDataLeaseAcceptancePublic,
  UserProfilePublic,
  VerifiedCredentialPublic__1 as VerifiedCredential,
} from "@/backend";
export type {
  CategoryId,
  CompanyRequestId,
  ContributionId,
  CredentialClaimId,
  CredentialId,
  CredentialType,
  LeaseAcceptanceId,
  LeaseOfferId,
  Timestamp,
  UserId,
} from "@/backend";
export {
  ContributionStatus,
  ContributionType,
  CredentialClaimStatus,
  LeaderboardPeriod,
  LeaseAcceptanceStatus,
  LeaseOfferStatus,
  UserRole,
  UserTier,
} from "@/backend";

import {
  ContributionStatus,
  ContributionType,
  CredentialClaimStatus,
  LeaseOfferStatus,
  UserTier,
} from "@/backend";

// Marketplace status types (not in backend.d.ts as enums)
export type CompanyRequestStatus = "pending" | "approved" | "rejected";

// Utility helpers
export function getTierLabel(tier: UserTier): string {
  if (tier === UserTier.gold) return "Gold";
  if (tier === UserTier.silver) return "Silver";
  return "Bronze";
}

export function getTierColor(tier: UserTier): string {
  if (tier === UserTier.gold) return "gold";
  if (tier === UserTier.silver) return "silver";
  return "bronze";
}

export function getStatusLabel(status: ContributionStatus): string {
  if (status === ContributionStatus.approved) return "Approved";
  if (status === ContributionStatus.rejected) return "Rejected";
  return "Pending";
}

export function getContributionTypeLabel(type: ContributionType): string {
  if (type === ContributionType.opinion) return "Opinion";
  if (type === ContributionType.preference) return "Preference";
  if (type === ContributionType.structured) return "Structured";
  return "Text";
}

export function formatCredits(n: bigint): string {
  return Number(n).toLocaleString();
}

export function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getRequestStatusLabel(status: CompanyRequestStatus): string {
  if (status === "approved") return "Approved";
  if (status === "rejected") return "Rejected";
  return "Pending";
}

export function getLeaseStatusLabel(status: LeaseOfferStatus): string {
  if (status === LeaseOfferStatus.expired) return "Expired";
  if (status === LeaseOfferStatus.cancelled) return "Cancelled";
  return "Active";
}

export function getCredentialStatusLabel(
  status: CredentialClaimStatus,
): string {
  if (status === CredentialClaimStatus.verified) return "Verified";
  if (status === CredentialClaimStatus.rejected) return "Rejected";
  return "Pending";
}

export function getGradeBadgeClass(grade: string): string {
  switch (grade.toUpperCase()) {
    case "A":
      return "grade-badge-a";
    case "B":
      return "grade-badge-b";
    case "C":
      return "grade-badge-c";
    case "D":
      return "grade-badge-d";
    default:
      return "grade-badge-f";
  }
}

export function getSentimentLabel(s: string): string {
  const lower = s.toLowerCase();
  if (lower === "positive") return "Positive";
  if (lower === "negative") return "Negative";
  if (lower === "neutral") return "Neutral";
  return s;
}

// ─── Coach / AI Twin / Vault enriched types ──────────────────────────────────────────

export interface CoachDashboardStats {
  totalRevenue: number;
  monthlyRevenue: number;
  activeClients: number;
  activeAiTwinSubscribers: number;
  platformFeeRate: number;
  netRevenue: number;
  revenueHistory: { month: string; amount: number }[];
}

export interface PlatformRevenueStats {
  totalRevenue: number;
  marketplaceFees: number;
  vaultSubscriptions: number;
  aiTwinFees: number;
  saasCoachFees: number;
  seatFees: number;
  monthlyGrowthRate: number;
  revenueBreakdown: { label: string; amount: number; percentage: number }[];
}

export interface SessionMetadata {
  sessionId: string;
  keyVersion: number;
  encryptionAlgo: string;
  createdAt: bigint;
}
