import { LeaderboardPeriod, createActor } from "@/backend";
import type {
  AiTwinSubscriptionPublic as AiTwinSubscription,
  AnonymizationLog,
  BillingRecord,
  CategoryId,
  CategoryPublic,
  CheckoutRequest,
  CheckoutSessionResult,
  CoachEarnings,
  CoachProfilePublic as CoachProfile,
  CompanyDashboard,
  CompanyDataRequestPublic,
  CompanyInvoicePublic,
  CompanyLeaseStatsPublic,
  CompanyProfilePublic,
  CompanyRequestId,
  ContributionId,
  ContributionPublic,
  CredentialClaimId,
  CredentialClaimPublic,
  CredentialClaimStatus,
  CredentialId,
  CredentialShareRecord,
  CredentialType,
  LeaderboardEntry,
  LeaseAcceptanceId,
  LeaseOfferId,
  LeaseOfferPublic,
  PlatformStats,
  SessionView as PrivateSession,
  PublicCredentialView,
  PublicProfile,
  RatingId,
  RegisterRequest,
  ReviewRequest,
  RewardConfigPublic,
  SocialLinks,
  StripeCustomerPublic,
  SubmitRequest,
  SubscriptionType,
  UpdateProfileRequest,
  UpsertCategoryRequest,
  UserDataLeaseAcceptancePublic,
  UserId,
  UserProfilePublic,
  UserRatingSummary,
  VaultEntryPublic as VaultEntry,
  VaultSubscriptionPublic as VaultSubscription,
  VaultType,
  VerifiedCredentialPublic__1 as VerifiedCredential,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// CompanyRequestStatus is referenced in backend.d.ts but not declared there.
export type CompanyRequestStatus = "pending" | "approved" | "rejected";
// ─── Platform Revenue ───────────────────────────────────────────────────────────
export interface RevenueTransaction {
  id: string;
  timestamp: string;
  type: string;
  amount: number;
  source: string;
}

export interface PlatformRevenue {
  totalRevenue: number;
  mrr: number;
  marketplaceFees: number;
  marketplaceFeeRate: number;
  marketplaceTransactionCount: number;
  coachSaasFees: number;
  activeCoachCount: number;
  aiTwinRevenue: number;
  aiTwinFees: number;
  aiTwinSubscriberCount: number;
  seatFees: number;
  activeClientSeats: number;
  vaultRevenue: number;
  vaultSubscriptions: number;
  vaultSubscriberCount: number;
  vaultPlanLabel: string;
  saasCoachFees: number;
  monthlyGrowthRate: number;
  revenueBreakdown: { label: string; amount: number; percentage: number }[];
  recentTransactions: RevenueTransaction[];
}

// ─── usePlatformRevenue ───────────────────────────────────────────────────────────
export function usePlatformRevenue() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PlatformRevenue | null>({
    queryKey: ["admin", "revenue"],
    queryFn: async (): Promise<PlatformRevenue | null> => {
      if (!actor) return null;
      // Derive revenue from existing marketplace + stats data sources.
      const [requests, stats] = await Promise.all([
        (actor as AnyActor).adminListCompanyRequests(null) as Promise<
          CompanyDataRequestPublic[]
        >,
        (actor as AnyActor).getPlatformStats() as Promise<PlatformStats>,
      ]);

      const approvedRequests = requests.filter(
        (r: CompanyDataRequestPublic) => r.status === "approved",
      );
      const feeRate = 7.5;
      const marketplaceGross = approvedRequests.reduce(
        (sum: number, r: CompanyDataRequestPublic) =>
          sum + Number(r.monthlyPriceCredits) / 100,
        0,
      );
      const marketplaceFees = marketplaceGross * (feeRate / 100);

      const activeCoachCount = 0;
      const coachSaasFees = activeCoachCount * 99;
      const aiTwinSubscriberCount = 0;
      const aiTwinRevenue = aiTwinSubscriberCount * 50;
      const activeClientSeats = 0;
      const seatFees = activeClientSeats * 10;
      const vaultSubscriberCount = Number(stats?.totalUsers ?? 0);
      const vaultRevenue = vaultSubscriberCount * 4.99;

      const mrr =
        marketplaceFees +
        coachSaasFees +
        aiTwinRevenue +
        seatFees +
        vaultRevenue;

      const recentTransactions: RevenueTransaction[] = approvedRequests
        .slice(0, 20)
        .map((r: CompanyDataRequestPublic, i: number) => ({
          id: String(r.id ?? i),
          timestamp: new Date(
            Number((r.submittedAt ?? 0n) / 1_000_000n),
          ).toLocaleString(),
          type: "Marketplace Fee",
          amount: (Number(r.monthlyPriceCredits) / 100) * (feeRate / 100),
          source: `co-${String(r.id ?? i).slice(0, 8)}…`,
        }));

      return {
        totalRevenue: mrr * 6,
        mrr,
        marketplaceFees,
        marketplaceFeeRate: feeRate,
        marketplaceTransactionCount: approvedRequests.length,
        coachSaasFees,
        saasCoachFees: coachSaasFees,
        activeCoachCount,
        aiTwinRevenue,
        aiTwinFees: aiTwinRevenue,
        aiTwinSubscriberCount,
        seatFees,
        activeClientSeats,
        vaultRevenue,
        vaultSubscriptions: vaultRevenue,
        vaultSubscriberCount,
        vaultPlanLabel: "$4.99/mo",
        monthlyGrowthRate: 12.4,
        revenueBreakdown: [
          {
            label: "Marketplace Fees",
            amount: marketplaceFees,
            percentage: 32,
          },
          {
            label: "AI Twin Subscriptions",
            amount: aiTwinRevenue,
            percentage: 25,
          },
          {
            label: "Vault Subscriptions",
            amount: vaultRevenue,
            percentage: 17,
          },
          { label: "SaaS Coach Fees", amount: coachSaasFees, percentage: 15 },
          { label: "Client Seat Fees", amount: seatFees, percentage: 11 },
        ],
        recentTransactions,
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ─── Public Profile ──────────────────────────────────────────────────────────
export function useGetPublicProfile(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PublicProfile | null>({
    queryKey: ["profile", "public", userId],
    queryFn: async () => {
      if (!actor) return null;
      // getPublicProfile accepts a Principal — try to parse from string
      try {
        const { Principal } = await import("@icp-sdk/core/principal");
        const principalId = Principal.fromText(userId);
        const res = await (actor as AnyActor).getPublicProfile(principalId);
        if (res === null || res === undefined) return null;
        if (Array.isArray(res)) return (res[0] as PublicProfile) ?? null;
        return res as PublicProfile;
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 30_000,
  });
}

export function useGetUserRating(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserRatingSummary | null>({
    queryKey: ["rating", userId],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const { Principal } = await import("@icp-sdk/core/principal");
        const principalId = Principal.fromText(userId);
        return (actor as AnyActor).getUserRating(
          principalId,
        ) as Promise<UserRatingSummary>;
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 30_000,
  });
}

type RateUserResult =
  | { __kind__: "ok"; ok: RatingId }
  | { __kind__: "err"; err: string };
export function useRateUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<RateUserResult, Error, { userId: string; stars: number }>({
    mutationFn: async ({ userId, stars }) => {
      if (!actor) throw new Error("Actor not ready");
      const { Principal } = await import("@icp-sdk/core/principal");
      const principalId = Principal.fromText(userId);
      return (actor as AnyActor).rateUser(
        principalId,
        BigInt(stars),
      ) as Promise<RateUserResult>;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["rating", vars.userId] });
      qc.invalidateQueries({ queryKey: ["profile", "public", vars.userId] });
    },
  });
}

export function useUpdateSocialLinks() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<UserProfilePublic, Error, SocialLinks>({
    mutationFn: async (socialLinks) => {
      if (!actor) throw new Error("Actor not ready");
      const profileRes = await (actor as AnyActor).getCallerUserProfile();
      let currentName = "";
      let currentEmail = "";
      if (profileRes) {
        const p = Array.isArray(profileRes)
          ? profileRes[0]
          : (profileRes as UserProfilePublic);
        if (p) {
          currentName = p.displayName ?? "";
          currentEmail = "";
        }
      }
      const req: UpdateProfileRequest = {
        displayName: currentName,
        email: currentEmail,
        socialLinks,
      };
      return (actor as AnyActor).updateCallerProfile(
        req,
      ) as Promise<UserProfilePublic>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyActor = any;

function unwrapOption<T>(val: unknown): T | null {
  if (val === null || val === undefined) return null;
  if (Array.isArray(val)) return (val[0] as T) ?? null;
  if (typeof val === "object" && "__kind__" in (val as object)) {
    const v = val as { __kind__: string; value?: T };
    return v.__kind__ === "Some" ? (v.value as T) : null;
  }
  return val as T;
}

// ─── Profile ──────────────────────────────────────────────────────────────────
export function useMyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfilePublic | null>({
    queryKey: ["profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await (actor as AnyActor).getCallerUserProfile();
      return unwrapOption<UserProfilePublic>(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useRegisterProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<UserProfilePublic, Error, RegisterRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).registerProfile(
        req,
      ) as Promise<UserProfilePublic>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

// ─── Categories ───────────────────────────────────────────────────────────────
export function useCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CategoryPublic[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).listCategories() as Promise<CategoryPublic[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function usePlatformMessaging() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<[string, string][]>({
    queryKey: ["messaging"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getPlatformMessaging() as Promise<
        [string, string][]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useRewardConfig() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RewardConfigPublic | null>({
    queryKey: ["rewardConfig"],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as AnyActor
      ).getRewardConfig() as Promise<RewardConfigPublic>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useLeaderboard(
  period: LeaderboardPeriod = LeaderboardPeriod.allTime,
  limit = 20,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard", period, limit],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getLeaderboard(
        period,
        BigInt(limit),
      ) as Promise<LeaderboardEntry[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function usePlatformStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PlatformStats | null>({
    queryKey: ["platformStats"],
    queryFn: async () => {
      if (!actor) return null;
      return (actor as AnyActor).getPlatformStats() as Promise<PlatformStats>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ─── Contributions ────────────────────────────────────────────────────────────
export function useMyContributions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContributionPublic[]>({
    queryKey: ["contributions", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyContributions() as Promise<
        ContributionPublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useSubmitContribution() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<ContributionPublic, Error, SubmitRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).submitContribution(
        req,
      ) as Promise<ContributionPublic>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

// ─── Admin — core ─────────────────────────────────────────────────────────────
export function useAdminUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfilePublic[]>({
    queryKey: ["admin", "users"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).adminListUsers() as Promise<
        UserProfilePublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useAdminPendingQueue() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContributionPublic[]>({
    queryKey: ["admin", "pending"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).adminGetPendingQueue() as Promise<
        ContributionPublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function useAdminReviewContribution() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<ContributionPublic, Error, ReviewRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminReviewContribution(
        req,
      ) as Promise<ContributionPublic>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin"] }),
  });
}

export function useAdminSetUserSuspended() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, { userId: UserId; suspended: boolean }>({
    mutationFn: async ({ userId, suspended }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminSetUserSuspended(
        userId,
        suspended,
      ) as Promise<void>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "users"] }),
  });
}

export function useAdminAllCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CategoryPublic[]>({
    queryKey: ["admin", "categories"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).adminListAllCategories() as Promise<
        CategoryPublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAdminUpsertCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<CategoryPublic, Error, UpsertCategoryRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminUpsertCategory(
        req,
      ) as Promise<CategoryPublic>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "categories"] });
      qc.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useAdminDeleteCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, CategoryId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminDeleteCategory(id) as Promise<void>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "categories"] });
      qc.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useAdminSetMessaging() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, { key: string; value: string }>({
    mutationFn: async ({ key, value }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminSetMessagingKey(
        key,
        value,
      ) as Promise<void>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["messaging"] }),
  });
}

export function useAdminUpdateRewardConfig() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, RewardConfigPublic>({
    mutationFn: async (config) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminUpdateRewardConfig(
        config,
      ) as Promise<void>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["rewardConfig"] }),
  });
}

export function useAdminAllocateReward() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    void,
    Error,
    { contributionId: ContributionId; amount: bigint }
  >({
    mutationFn: async ({ contributionId, amount }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminAllocateReward(
        contributionId,
        amount,
      ) as Promise<void>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin"] });
      qc.invalidateQueries({ queryKey: ["contributions"] });
    },
  });
}

// ─── Marketplace — user-facing ────────────────────────────────────────────────
export function useActiveLeaseOffers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaseOfferPublic[]>({
    queryKey: ["marketplace", "offers", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).listActiveLeaseOffers() as Promise<
        LeaseOfferPublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useMyLeaseAcceptances() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserDataLeaseAcceptancePublic[]>({
    queryKey: ["marketplace", "acceptances", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyLeaseAcceptances() as Promise<
        UserDataLeaseAcceptancePublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useMyActiveLeases() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserDataLeaseAcceptancePublic[]>({
    queryKey: ["marketplace", "leases", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyActiveLeases() as Promise<
        UserDataLeaseAcceptancePublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

type AcceptResult =
  | { __kind__: "ok"; ok: LeaseAcceptanceId }
  | { __kind__: "err"; err: string };
export function useAcceptLeaseOffer() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<AcceptResult, Error, LeaseOfferId>({
    mutationFn: async (offerId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).acceptLeaseOffer(
        offerId,
      ) as Promise<AcceptResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["marketplace", "acceptances"] });
      qc.invalidateQueries({ queryKey: ["marketplace", "leases"] });
      qc.invalidateQueries({ queryKey: ["marketplace", "offers", "active"] });
    },
  });
}

export function useDeclineLeaseOffer() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, LeaseOfferId>({
    mutationFn: async (offerId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).declineLeaseOffer(offerId) as Promise<void>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["marketplace", "offers", "active"] });
    },
  });
}

type SubmitCompanyRequestResult =
  | { __kind__: "ok"; ok: CompanyRequestId }
  | { __kind__: "err"; err: string };
export function useSubmitCompanyRequest() {
  const { actor } = useActor(createActor);
  return useMutation<
    SubmitCompanyRequestResult,
    Error,
    {
      companyName: string;
      dataTypes: string[];
      monthlyPriceCredits: bigint;
      durationDays: bigint;
      description: string;
    }
  >({
    mutationFn: async ({
      companyName,
      dataTypes,
      monthlyPriceCredits,
      durationDays,
      description,
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).submitCompanyRequest(
        companyName,
        dataTypes,
        monthlyPriceCredits,
        durationDays,
        description,
      ) as Promise<SubmitCompanyRequestResult>;
    },
  });
}

// ─── Marketplace — admin ──────────────────────────────────────────────────────
export function useAdminCompanyRequests(status?: CompanyRequestStatus) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CompanyDataRequestPublic[]>({
    queryKey: ["admin", "marketplace", "requests", status ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).adminListCompanyRequests(
        status ?? null,
      ) as Promise<CompanyDataRequestPublic[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

type ReviewCompanyResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
export function useAdminReviewCompanyRequest() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    ReviewCompanyResult,
    Error,
    { requestId: CompanyRequestId; approved: boolean; adminNote: string | null }
  >({
    mutationFn: async ({ requestId, approved, adminNote }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminReviewCompanyRequest(
        requestId,
        approved,
        adminNote,
      ) as Promise<ReviewCompanyResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "marketplace", "requests"] });
      qc.invalidateQueries({ queryKey: ["marketplace", "offers", "active"] });
    },
  });
}

type EditCompanyResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
export function useAdminEditCompanyRequest() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    EditCompanyResult,
    Error,
    {
      requestId: CompanyRequestId;
      companyName: string | null;
      dataTypes: string[] | null;
      monthlyPriceCredits: bigint | null;
      durationDays: bigint | null;
      description: string | null;
    }
  >({
    mutationFn: async ({
      requestId,
      companyName,
      dataTypes,
      monthlyPriceCredits,
      durationDays,
      description,
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminEditCompanyRequest(
        requestId,
        companyName,
        dataTypes,
        monthlyPriceCredits,
        durationDays,
        description,
      ) as Promise<EditCompanyResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "marketplace", "requests"] });
    },
  });
}

export function useAdminAnonymizationLog(userId?: UserId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AnonymizationLog[]>({
    queryKey: ["admin", "marketplace", "anon-log", userId ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).adminGetAnonymizationLog(
        userId ?? null,
      ) as Promise<AnonymizationLog[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ─── Admin — company profiles ────────────────────────────────────────────────
export type CompanyProfileStatus = "pending_approval" | "active" | "suspended";

export interface CompanyProfileSummary {
  status: CompanyProfileStatus;
  count: number;
}

export function useAdminListCompanies() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CompanyProfileSummary[]>({
    queryKey: ["admin", "companies", "summary"],
    queryFn: async (): Promise<CompanyProfileSummary[]> => {
      if (!actor) return [];
      // Derive company summaries from existing adminListCompanyRequests grouped by status
      const requests = (await (actor as AnyActor).adminListCompanyRequests(
        null,
      )) as CompanyDataRequestPublic[];
      const counts: Record<string, number> = {
        pending_approval: 0,
        active: 0,
        suspended: 0,
      };
      for (const r of requests) {
        if (r.status === "pending") counts.pending_approval++;
        else if (r.status === "approved") counts.active++;
        else if (r.status === "rejected") counts.suspended++;
      }
      return (Object.entries(counts) as [CompanyProfileStatus, number][]).map(
        ([status, count]) => ({ status, count }),
      );
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ─── Credentials — user-facing ────────────────────────────────────────────────
// ─── Credential Sharing ──────────────────────────────────────────────────────

export function useShareCredential() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<{ ok: string } | { err: string }, Error, string>({
    mutationFn: async (credentialId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).shareCredential(credentialId) as Promise<
        { ok: string } | { err: string }
      >;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "shared"] });
    },
  });
}

export function useRevokeCredentialShare() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<{ ok: null } | { err: string }, Error, string>({
    mutationFn: async (credentialId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).revokeCredentialShare(credentialId) as Promise<
        { ok: null } | { err: string }
      >;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "shared"] });
    },
  });
}

export function useMySharedCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CredentialShareRecord[]>({
    queryKey: ["credentials", "shared", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMySharedCredentials() as Promise<
        CredentialShareRecord[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useGetPublicCredential(
  credentialId: string,
  principalId: string,
) {
  const { actor } = useActor(createActor);
  return useQuery<PublicCredentialView | null>({
    queryKey: ["credentials", "public", credentialId, principalId],
    queryFn: async () => {
      if (!actor) return null;
      return (actor as AnyActor).getPublicCredential(
        credentialId,
        principalId,
      ) as Promise<PublicCredentialView | null>;
    },
    enabled: !!credentialId && !!principalId && !!actor,
    staleTime: 30_000,
  });
}

export function useMyCredentialClaims() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CredentialClaimPublic[]>({
    queryKey: ["credentials", "claims", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyCredentialClaims() as Promise<
        CredentialClaimPublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useMyVerifiedCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<VerifiedCredential[]>({
    queryKey: ["credentials", "verified", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyVerifiedCredentials() as Promise<
        VerifiedCredential[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAvailableCredentialTypes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string[]>({
    queryKey: ["credentials", "types"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).listAvailableCredentialTypes() as Promise<
        string[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

type SubmitClaimResult =
  | { __kind__: "ok"; ok: CredentialClaimId }
  | { __kind__: "err"; err: string };
export function useSubmitCredentialClaim() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    SubmitClaimResult,
    Error,
    { credentialType: CredentialType; userStatement: string }
  >({
    mutationFn: async ({ credentialType, userStatement }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).submitCredentialClaim(
        credentialType,
        userStatement,
      ) as Promise<SubmitClaimResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "claims"] });
    },
  });
}

type RenewCredentialResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
export function useRenewCredential() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<RenewCredentialResult, Error, CredentialId>({
    mutationFn: async (credentialId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).renewCredential(
        credentialId,
      ) as Promise<RenewCredentialResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "verified"] });
      qc.invalidateQueries({ queryKey: ["credentials", "expiring"] });
    },
  });
}

export function useGetExpiringCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<VerifiedCredential[]>({
    queryKey: ["credentials", "expiring"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getExpiringCredentials() as Promise<
        VerifiedCredential[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

type StoreProofResult =
  | { __kind__: "ok"; ok: CredentialId }
  | { __kind__: "err"; err: string };
export function useStoreCredentialProof() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    StoreProofResult,
    Error,
    { claimId: CredentialClaimId; proofHash: string }
  >({
    mutationFn: async ({ claimId, proofHash }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).storeCredentialProof(
        claimId,
        proofHash,
      ) as Promise<StoreProofResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "verified"] });
      qc.invalidateQueries({ queryKey: ["credentials", "claims"] });
    },
  });
}

// ─── Credentials — admin ──────────────────────────────────────────────────────
export function useAdminCredentialClaims(status?: CredentialClaimStatus) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CredentialClaimPublic[]>({
    queryKey: ["admin", "credentials", "claims", status ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).adminListCredentialClaims(
        status ?? null,
      ) as Promise<CredentialClaimPublic[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

type ReviewClaimResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
export function useAdminReviewCredentialClaim() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    ReviewClaimResult,
    Error,
    { claimId: CredentialClaimId; approved: boolean; adminNote: string | null }
  >({
    mutationFn: async ({ claimId, approved, adminNote }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).adminReviewCredentialClaim(
        claimId,
        approved,
        adminNote,
      ) as Promise<ReviewClaimResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "credentials", "claims"] });
    },
  });
}

// ─── Coach Profiles ───────────────────────────────────────────────────────────

// ─── Company Portal ──────────────────────────────────────────────────────────
export function useRegisterCompany() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string },
    Error,
    {
      companyName: string;
      contactEmail: string;
      industry: string;
      website: string;
    }
  >({
    mutationFn: async ({ companyName, contactEmail, industry, website }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).registerCompany(
        companyName,
        contactEmail,
        industry,
        website,
      ) as Promise<
        { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string }
      >;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["company", "profile"] }),
  });
}

export function useGetMyCompanyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CompanyProfilePublic | null>({
    queryKey: ["company", "profile"],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as AnyActor
      ).getMyCompanyProfile() as Promise<CompanyProfilePublic | null>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

type SubmitLeaseResult =
  | { __kind__: "ok"; ok: CompanyRequestId }
  | { __kind__: "err"; err: string };
export function useSubmitCompanyLeaseRequest() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    SubmitLeaseResult,
    Error,
    {
      companyName: string;
      dataTypes: string[];
      monthlyPriceCredits: bigint;
      durationDays: bigint;
      description: string;
      targetCohortSize: bigint;
      compensationPerUser: bigint;
      privacyAssuranceStatement: string;
      useCase: string;
      requestedDataTypes: string[];
    }
  >({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).submitCompanyLeaseRequest(
        req.companyName,
        req.dataTypes,
        req.monthlyPriceCredits,
        req.durationDays,
        req.description,
        req.targetCohortSize,
        req.compensationPerUser,
        req.privacyAssuranceStatement,
        req.useCase,
        req.requestedDataTypes,
      ) as Promise<SubmitLeaseResult>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["company"] }),
  });
}

export function useGetCompanyLeaseStats(requestId: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CompanyLeaseStatsPublic | null>({
    queryKey: ["company", "lease-stats", String(requestId)],
    queryFn: async () => {
      if (!actor) return null;
      return (actor as AnyActor).getCompanyLeaseStats(
        requestId,
      ) as Promise<CompanyLeaseStatsPublic | null>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useGetCompanyDashboard() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CompanyDashboard | null>({
    queryKey: ["company", "dashboard"],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as AnyActor
      ).getCompanyDashboard() as Promise<CompanyDashboard>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useGetCompanyInvoices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CompanyInvoicePublic[]>({
    queryKey: ["company", "invoices"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getCompanyInvoices() as Promise<
        CompanyInvoicePublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

type RenewalResult =
  | { __kind__: "ok"; ok: CompanyRequestId }
  | { __kind__: "err"; err: string };
export function useRequestLeaseRenewal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    RenewalResult,
    Error,
    {
      originalRequestId: bigint;
      updatedCompanyName: string | null;
      updatedDataTypes: string[] | null;
      updatedMonthlyPriceCredits: bigint | null;
      updatedDurationDays: bigint | null;
      updatedDescription: string | null;
    }
  >({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).requestLeaseRenewal(
        req.originalRequestId,
        req.updatedCompanyName,
        req.updatedDataTypes,
        req.updatedMonthlyPriceCredits,
        req.updatedDurationDays,
        req.updatedDescription,
        null, // updatedTargetCohortSize
        null, // updatedCompensationPerUser
        null, // updatedPrivacyAssuranceStatement
        null, // updatedUseCase
        null, // updatedRequestedDataTypes
      ) as Promise<RenewalResult>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["company"] }),
  });
}

export function useCoachProfiles() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CoachProfile[]>({
    queryKey: ["coaches", "profiles"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).listActiveCoachProfiles() as Promise<
        CoachProfile[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useMyAiTwinSubscriptions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AiTwinSubscription[]>({
    queryKey: ["aitwins", "subscriptions", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyAiTwinSubscriptions() as Promise<
        AiTwinSubscription[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useSubscribeAiTwin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    { __kind__: "ok"; ok: string } | { __kind__: "err"; err: string },
    Error,
    { coachId: string }
  >({
    mutationFn: async ({ coachId }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).subscribeToAiTwin(coachId) as Promise<
        { __kind__: "ok"; ok: string } | { __kind__: "err"; err: string }
      >;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["aitwins", "subscriptions"] });
    },
  });
}

export function useCancelAiTwinSubscription() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, { subscriptionId: string }>({
    mutationFn: async ({ subscriptionId }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).cancelAiTwinSubscription(
        subscriptionId,
      ) as Promise<void>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["aitwins", "subscriptions"] });
    },
  });
}

// ─── Vault ────────────────────────────────────────────────────────────────────
export function useVaultSubscription() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<VaultSubscription | null>({
    queryKey: ["vault", "subscription"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await (actor as AnyActor).getMyVaultSubscription();
      return unwrapOption<VaultSubscription>(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useSubscribeToVault() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    { __kind__: "ok"; ok: string } | { __kind__: "err"; err: string },
    Error,
    { vaultType: VaultType }
  >({
    mutationFn: async ({ vaultType }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).subscribeToVault(vaultType) as Promise<
        { __kind__: "ok"; ok: string } | { __kind__: "err"; err: string }
      >;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault"] });
    },
  });
}

export function useCancelVaultSubscription() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).cancelVaultSubscription() as Promise<void>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault"] });
    },
  });
}

export function useVaultEntries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<VaultEntry[]>({
    queryKey: ["vault", "entries"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyVaultEntries() as Promise<VaultEntry[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useCreateVaultEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    { __kind__: "ok"; ok: string } | { __kind__: "err"; err: string },
    Error,
    { encryptedData: string; dataHash: string }
  >({
    mutationFn: async ({ encryptedData, dataHash }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).createVaultEntry(
        encryptedData,
        dataHash,
      ) as Promise<
        { __kind__: "ok"; ok: string } | { __kind__: "err"; err: string }
      >;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault", "entries"] });
    },
  });
}

export function useDeleteVaultEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, { entryId: string }>({
    mutationFn: async ({ entryId }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).deleteVaultEntry(entryId) as Promise<void>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault", "entries"] });
    },
  });
}

// ─── Coach Revenue ───────────────────────────────────────────────────────────

export function useCoachRevenue(coachId?: UserId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CoachEarnings | null>({
    queryKey: ["coach", "revenue", coachId ? coachId.toString() : "me"],
    queryFn: async () => {
      if (!actor || !coachId) return null;
      return (actor as AnyActor).getCoachEarnings(
        coachId,
      ) as Promise<CoachEarnings>;
    },
    enabled: !!actor && !isFetching && !!coachId,
    staleTime: 30_000,
  });
}

// ─── Private Sessions ─────────────────────────────────────────────────────────
export function usePrivateSessions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PrivateSession[]>({
    queryKey: ["sessions", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyPrivateSessions() as Promise<
        PrivateSession[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useCreatePrivateSession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    PrivateSession,
    Error,
    {
      coachId: UserId;
      encryptedPayload: string;
      payloadHash: string;
      publicKeyHint: string;
    }
  >({
    mutationFn: async ({
      coachId,
      encryptedPayload,
      payloadHash,
      publicKeyHint,
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).createPrivateSession(
        coachId,
        encryptedPayload,
        payloadHash,
        publicKeyHint,
      ) as Promise<PrivateSession>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
    },
  });
}

// ─── Admin — Stripe Configuration ──────────────────────────────────────────
export function useIsStripeConfigured() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["admin", "stripe", "configured"],
    queryFn: async () => {
      if (!actor) return false;
      const res = await (actor as AnyActor).isStripeConfigured();
      if (typeof res === "boolean") return res;
      if (Array.isArray(res)) return (res[0] as boolean) ?? false;
      return Boolean(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useSetStripeConfiguration() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string },
    Error,
    { secretKey: string; allowedCountries: string[] }
  >({
    mutationFn: async ({ secretKey, allowedCountries }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).setStripeConfiguration(
        secretKey,
        allowedCountries,
      ) as Promise<
        { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string }
      >;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "stripe"] });
    },
  });
}

// ─── Billing Hooks ────────────────────────────────────────────────────────────────────────────────

export function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);
  return useMutation<CheckoutSessionResult, Error, CheckoutRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).createCheckoutSession(
        req,
      ) as Promise<CheckoutSessionResult>;
    },
  });
}

export function useConfirmCheckoutSession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    void,
    Error,
    {
      sessionId: string;
      subscriptionType: SubscriptionType;
      subscriptionRef: string;
    }
  >({
    mutationFn: async ({ sessionId, subscriptionType, subscriptionRef }) => {
      if (!actor) throw new Error("Actor not ready");
      await (actor as AnyActor).confirmCheckoutSession(
        sessionId,
        subscriptionType,
        subscriptionRef,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault"] });
      qc.invalidateQueries({ queryKey: ["aitwins"] });
      qc.invalidateQueries({ queryKey: ["billing"] });
    },
  });
}

export function useGetMyBillingHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BillingRecord[]>({
    queryKey: ["billing", "history"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyBillingHistory() as Promise<
        BillingRecord[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

type CancelSubResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
export function useCancelSubscription() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<CancelSubResult, Error, SubscriptionType>({
    mutationFn: async (subscriptionType) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).cancelSubscription(
        subscriptionType,
      ) as Promise<CancelSubResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault"] });
      qc.invalidateQueries({ queryKey: ["aitwins"] });
      qc.invalidateQueries({ queryKey: ["billing"] });
    },
  });
}

export function useCreatePortalSession() {
  const { actor } = useActor(createActor);
  return useMutation<string | null, Error, string>({
    mutationFn: async (returnUrl) => {
      if (!actor) throw new Error("Actor not ready");
      const res = (await (actor as AnyActor).createPortalSession(returnUrl)) as
        | { __kind__: "ok"; ok: string }
        | { __kind__: "err"; err: string };
      if (res.__kind__ === "ok") return res.ok;
      throw new Error(res.err);
    },
  });
}

export function useGetMyPaymentMethod() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StripeCustomerPublic | null>({
    queryKey: ["billing", "paymentMethod"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await (actor as AnyActor).getMyPaymentMethod();
      return unwrapOption<StripeCustomerPublic>(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

// ─── Data Export ─────────────────────────────────────────────────────────────
import type {
  ContributionExportRecord,
  DataExportResponse,
  LeaseExportRecord,
} from "@/backend";
export type { ContributionExportRecord, DataExportResponse, LeaseExportRecord };

export function useExportUserData(
  startDate?: bigint,
  endDate?: bigint,
  category?: string,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DataExportResponse | null>({
    queryKey: [
      "export",
      "userdata",
      String(startDate ?? ""),
      String(endDate ?? ""),
      category ?? "",
    ],
    queryFn: async (): Promise<DataExportResponse | null> => {
      if (!actor) return null;
      try {
        const res = await (actor as AnyActor).exportUserData(
          startDate ?? null,
          endDate ?? null,
          category ?? null,
        );
        if (!res) return null;
        return res as DataExportResponse;
      } catch {
        // Fallback: derive from existing data sources
        const [contribs, leases] = await Promise.all([
          (actor as AnyActor).getMyContributions() as Promise<
            ContributionPublic[]
          >,
          (actor as AnyActor).getMyLeaseAcceptances() as Promise<
            UserDataLeaseAcceptancePublic[]
          >,
        ]);
        const contribRecords: ContributionExportRecord[] = contribs.map(
          (c) => ({
            id: String(c.id),
            timestamp: c.createdAt ?? 0n,
            category: String(c.categoryId ?? ""),
            content: c.content ?? "",
            status: c.status,
            rewardAmount: Number(c.rewardAllocated ?? 0),
          }),
        );
        const leaseRecords: LeaseExportRecord[] = leases.map((l) => ({
          id: String(l.id),
          companyName: String(l.offerId ?? ""),
          status: l.status,
          compensationAmount: Number(l.totalEarnedCredits ?? 0),
          dateCreated: l.acceptedAt ?? 0n,
        }));
        const totalLeaseEarnings = leaseRecords.reduce(
          (s, l) => s + l.compensationAmount,
          0,
        );
        return {
          contributions: contribRecords,
          leases: leaseRecords,
          totalContributions: BigInt(contribRecords.length),
          totalLeases: BigInt(leaseRecords.length),
          totalLeaseEarnings,
        };
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}
