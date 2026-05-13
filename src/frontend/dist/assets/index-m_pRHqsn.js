import { ae as LeaderboardPeriod, $ as useActor, Q as useQuery, K as useQueryClient, ag as __vitePreload, a0 as createActor, a5 as Principal, ah as JSON_KEY_PRINCIPAL, ai as base32Decode, aj as base32Encode, ak as getCrc32 } from "./index-CLZl3THC.js";
import { u as useMutation } from "./useMutation-fWHqMSNQ.js";
function usePlatformRevenue() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "revenue"],
    queryFn: async () => {
      if (!actor) return null;
      const [requests, stats] = await Promise.all([
        actor.adminListCompanyRequests(null),
        actor.getPlatformStats()
      ]);
      const approvedRequests = requests.filter(
        (r) => r.status === "approved"
      );
      const feeRate = 7.5;
      const marketplaceGross = approvedRequests.reduce(
        (sum, r) => sum + Number(r.monthlyPriceCredits) / 100,
        0
      );
      const marketplaceFees = marketplaceGross * (feeRate / 100);
      const activeCoachCount = 0;
      const coachSaasFees = activeCoachCount * 99;
      const aiTwinSubscriberCount = 0;
      const aiTwinRevenue = aiTwinSubscriberCount * 50;
      const activeClientSeats = 0;
      const seatFees = activeClientSeats * 10;
      const vaultSubscriberCount = Number((stats == null ? void 0 : stats.totalUsers) ?? 0);
      const vaultRevenue = vaultSubscriberCount * 4.99;
      const mrr = marketplaceFees + coachSaasFees + aiTwinRevenue + seatFees + vaultRevenue;
      const recentTransactions = approvedRequests.slice(0, 20).map((r, i) => ({
        id: String(r.id ?? i),
        timestamp: new Date(
          Number((r.submittedAt ?? 0n) / 1000000n)
        ).toLocaleString(),
        type: "Marketplace Fee",
        amount: Number(r.monthlyPriceCredits) / 100 * (feeRate / 100),
        source: `co-${String(r.id ?? i).slice(0, 8)}…`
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
            percentage: 32
          },
          {
            label: "AI Twin Subscriptions",
            amount: aiTwinRevenue,
            percentage: 25
          },
          {
            label: "Vault Subscriptions",
            amount: vaultRevenue,
            percentage: 17
          },
          { label: "SaaS Coach Fees", amount: coachSaasFees, percentage: 15 },
          { label: "Client Seat Fees", amount: seatFees, percentage: 11 }
        ],
        recentTransactions
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useGetPublicProfile(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["profile", "public", userId],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const { Principal: Principal2 } = await __vitePreload(async () => {
          const { Principal: Principal3 } = await Promise.resolve().then(() => index);
          return { Principal: Principal3 };
        }, true ? void 0 : void 0);
        const principalId = Principal2.fromText(userId);
        const res = await actor.getPublicProfile(principalId);
        if (res === null || res === void 0) return null;
        if (Array.isArray(res)) return res[0] ?? null;
        return res;
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 3e4
  });
}
function useGetUserRating(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["rating", userId],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const { Principal: Principal2 } = await __vitePreload(async () => {
          const { Principal: Principal3 } = await Promise.resolve().then(() => index);
          return { Principal: Principal3 };
        }, true ? void 0 : void 0);
        const principalId = Principal2.fromText(userId);
        return actor.getUserRating(
          principalId
        );
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 3e4
  });
}
function useRateUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, stars }) => {
      if (!actor) throw new Error("Actor not ready");
      const { Principal: Principal2 } = await __vitePreload(async () => {
        const { Principal: Principal3 } = await Promise.resolve().then(() => index);
        return { Principal: Principal3 };
      }, true ? void 0 : void 0);
      const principalId = Principal2.fromText(userId);
      return actor.rateUser(
        principalId,
        BigInt(stars)
      );
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["rating", vars.userId] });
      qc.invalidateQueries({ queryKey: ["profile", "public", vars.userId] });
    }
  });
}
function useUpdateSocialLinks() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (socialLinks) => {
      if (!actor) throw new Error("Actor not ready");
      const profileRes = await actor.getCallerUserProfile();
      let currentName = "";
      let currentEmail = "";
      if (profileRes) {
        const p = Array.isArray(profileRes) ? profileRes[0] : profileRes;
        if (p) {
          currentName = p.displayName ?? "";
          currentEmail = "";
        }
      }
      const req = {
        displayName: currentName,
        email: currentEmail,
        socialLinks
      };
      return actor.updateCallerProfile(
        req
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["profile"] });
    }
  });
}
function unwrapOption(val) {
  if (val === null || val === void 0) return null;
  if (Array.isArray(val)) return val[0] ?? null;
  if (typeof val === "object" && "__kind__" in val) {
    const v = val;
    return v.__kind__ === "Some" ? v.value : null;
  }
  return val;
}
function useMyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await actor.getCallerUserProfile();
      return unwrapOption(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCategories();
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4
  });
}
function usePlatformMessaging() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["messaging"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPlatformMessaging();
    },
    enabled: !!actor && !isFetching,
    staleTime: 12e4
  });
}
function useRewardConfig() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["rewardConfig"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getRewardConfig();
    },
    enabled: !!actor && !isFetching,
    staleTime: 12e4
  });
}
function useLeaderboard(period = LeaderboardPeriod.allTime, limit = 20) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leaderboard", period, limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard(
        period,
        BigInt(limit)
      );
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function usePlatformStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["platformStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlatformStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useMyContributions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["contributions", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyContributions();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useSubmitContribution() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitContribution(
        req
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["profile"] });
    }
  });
}
function useAdminUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListUsers();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useAdminPendingQueue() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "pending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetPendingQueue();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e4
  });
}
function useAdminReviewContribution() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminReviewContribution(
        req
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin"] })
  });
}
function useAdminSetUserSuspended() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, suspended }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminSetUserSuspended(
        userId,
        suspended
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "users"] })
  });
}
function useAdminAllCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListAllCategories();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useAdminUpsertCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpsertCategory(
        req
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "categories"] });
      qc.invalidateQueries({ queryKey: ["categories"] });
    }
  });
}
function useAdminDeleteCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteCategory(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "categories"] });
      qc.invalidateQueries({ queryKey: ["categories"] });
    }
  });
}
function useAdminSetMessaging() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ key, value }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminSetMessagingKey(
        key,
        value
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["messaging"] })
  });
}
function useAdminUpdateRewardConfig() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (config) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateRewardConfig(
        config
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["rewardConfig"] })
  });
}
function useAdminAllocateReward() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ contributionId, amount }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminAllocateReward(
        contributionId,
        amount
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin"] });
      qc.invalidateQueries({ queryKey: ["contributions"] });
    }
  });
}
function useActiveLeaseOffers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["marketplace", "offers", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveLeaseOffers();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useMyLeaseAcceptances() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["marketplace", "acceptances", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyLeaseAcceptances();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useMyActiveLeases() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["marketplace", "leases", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyActiveLeases();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useAcceptLeaseOffer() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (offerId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.acceptLeaseOffer(
        offerId
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["marketplace", "acceptances"] });
      qc.invalidateQueries({ queryKey: ["marketplace", "leases"] });
      qc.invalidateQueries({ queryKey: ["marketplace", "offers", "active"] });
    }
  });
}
function useDeclineLeaseOffer() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (offerId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.declineLeaseOffer(offerId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["marketplace", "offers", "active"] });
    }
  });
}
function useAdminCompanyRequests(status) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "marketplace", "requests", status ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListCompanyRequests(
        status ?? null
      );
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useAdminReviewCompanyRequest() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ requestId, approved, adminNote }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminReviewCompanyRequest(
        requestId,
        approved,
        adminNote
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "marketplace", "requests"] });
      qc.invalidateQueries({ queryKey: ["marketplace", "offers", "active"] });
    }
  });
}
function useAdminEditCompanyRequest() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      companyName,
      dataTypes,
      monthlyPriceCredits,
      durationDays,
      description
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminEditCompanyRequest(
        requestId,
        companyName,
        dataTypes,
        monthlyPriceCredits,
        durationDays,
        description
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "marketplace", "requests"] });
    }
  });
}
function useAdminAnonymizationLog(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "marketplace", "anon-log", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAnonymizationLog(
        null
      );
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useShareCredential() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (credentialId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.shareCredential(credentialId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "shared"] });
    }
  });
}
function useRevokeCredentialShare() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (credentialId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.revokeCredentialShare(credentialId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "shared"] });
    }
  });
}
function useMySharedCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["credentials", "shared", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySharedCredentials();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useGetPublicCredential(credentialId, principalId) {
  const { actor } = useActor(createActor);
  return useQuery({
    queryKey: ["credentials", "public", credentialId, principalId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPublicCredential(
        credentialId,
        principalId
      );
    },
    enabled: !!credentialId && !!principalId && !!actor,
    staleTime: 3e4
  });
}
function useMyCredentialClaims() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["credentials", "claims", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyCredentialClaims();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useMyVerifiedCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["credentials", "verified", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyVerifiedCredentials();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useAvailableCredentialTypes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["credentials", "types"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAvailableCredentialTypes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 12e4
  });
}
function useSubmitCredentialClaim() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ credentialType, userStatement }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitCredentialClaim(
        credentialType,
        userStatement
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "claims"] });
    }
  });
}
function useRenewCredential() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (credentialId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.renewCredential(
        credentialId
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "verified"] });
      qc.invalidateQueries({ queryKey: ["credentials", "expiring"] });
    }
  });
}
function useGetExpiringCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["credentials", "expiring"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getExpiringCredentials();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useStoreCredentialProof() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ claimId, proofHash }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.storeCredentialProof(
        claimId,
        proofHash
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["credentials", "verified"] });
      qc.invalidateQueries({ queryKey: ["credentials", "claims"] });
    }
  });
}
function useAdminCredentialClaims(status) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "credentials", "claims", status ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListCredentialClaims(
        status ?? null
      );
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useAdminReviewCredentialClaim() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ claimId, approved, adminNote }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminReviewCredentialClaim(
        claimId,
        approved,
        adminNote
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "credentials", "claims"] });
    }
  });
}
function useRegisterCompany() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ companyName, contactEmail, industry, website }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.registerCompany(
        companyName,
        contactEmail,
        industry,
        website
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["company", "profile"] })
  });
}
function useGetMyCompanyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["company", "profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyCompanyProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useSubmitCompanyLeaseRequest() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitCompanyLeaseRequest(
        req.companyName,
        req.dataTypes,
        req.monthlyPriceCredits,
        req.durationDays,
        req.description,
        req.targetCohortSize,
        req.compensationPerUser,
        req.privacyAssuranceStatement,
        req.useCase,
        req.requestedDataTypes
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["company"] })
  });
}
function useGetCompanyLeaseStats(requestId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["company", "lease-stats", String(requestId)],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCompanyLeaseStats(
        requestId
      );
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useGetCompanyDashboard() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["company", "dashboard"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCompanyDashboard();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useGetCompanyInvoices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["company", "invoices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCompanyInvoices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useRequestLeaseRenewal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.requestLeaseRenewal(
        req.originalRequestId,
        req.updatedCompanyName,
        req.updatedDataTypes,
        req.updatedMonthlyPriceCredits,
        req.updatedDurationDays,
        req.updatedDescription,
        null,
        // updatedTargetCohortSize
        null,
        // updatedCompensationPerUser
        null,
        // updatedPrivacyAssuranceStatement
        null,
        // updatedUseCase
        null
        // updatedRequestedDataTypes
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["company"] })
  });
}
function useVaultSubscription() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["vault", "subscription"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await actor.getMyVaultSubscription();
      return unwrapOption(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useVaultEntries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["vault", "entries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyVaultEntries();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useCreateVaultEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ encryptedData, dataHash }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createVaultEntry(
        encryptedData,
        dataHash
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault", "entries"] });
    }
  });
}
function useDeleteVaultEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ entryId }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteVaultEntry(entryId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault", "entries"] });
    }
  });
}
function useIsStripeConfigured() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "stripe", "configured"],
    queryFn: async () => {
      if (!actor) return false;
      const res = await actor.isStripeConfigured();
      if (typeof res === "boolean") return res;
      if (Array.isArray(res)) return res[0] ?? false;
      return Boolean(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useSetStripeConfiguration() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ secretKey, allowedCountries }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setStripeConfiguration(
        secretKey,
        allowedCountries
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "stripe"] });
    }
  });
}
function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createCheckoutSession(
        req
      );
    }
  });
}
function useConfirmCheckoutSession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ sessionId, subscriptionType, subscriptionRef }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.confirmCheckoutSession(
        sessionId,
        subscriptionType,
        subscriptionRef
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault"] });
      qc.invalidateQueries({ queryKey: ["aitwins"] });
      qc.invalidateQueries({ queryKey: ["billing"] });
    }
  });
}
function useGetMyBillingHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["billing", "history"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBillingHistory();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useCancelSubscription() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (subscriptionType) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.cancelSubscription(
        subscriptionType
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vault"] });
      qc.invalidateQueries({ queryKey: ["aitwins"] });
      qc.invalidateQueries({ queryKey: ["billing"] });
    }
  });
}
function useCreatePortalSession() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (returnUrl) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.createPortalSession(returnUrl);
      if (res.__kind__ === "ok") return res.ok;
      throw new Error(res.err);
    }
  });
}
function useGetMyPaymentMethod() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["billing", "paymentMethod"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await actor.getMyPaymentMethod();
      return unwrapOption(res);
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4
  });
}
function useExportUserData(startDate, endDate, category) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [
      "export",
      "userdata",
      String(startDate ?? ""),
      String(endDate ?? ""),
      category ?? ""
    ],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const res = await actor.exportUserData(
          startDate ?? null,
          endDate ?? null,
          category ?? null
        );
        if (!res) return null;
        return res;
      } catch {
        const [contribs, leases] = await Promise.all([
          actor.getMyContributions(),
          actor.getMyLeaseAcceptances()
        ]);
        const contribRecords = contribs.map(
          (c) => ({
            id: String(c.id),
            timestamp: c.createdAt ?? 0n,
            category: String(c.categoryId ?? ""),
            content: c.content ?? "",
            status: c.status,
            rewardAmount: Number(c.rewardAllocated ?? 0)
          })
        );
        const leaseRecords = leases.map((l) => ({
          id: String(l.id),
          companyName: String(l.offerId ?? ""),
          status: l.status,
          compensationAmount: Number(l.totalEarnedCredits ?? 0),
          dateCreated: l.acceptedAt ?? 0n
        }));
        const totalLeaseEarnings = leaseRecords.reduce(
          (s, l) => s + l.compensationAmount,
          0
        );
        return {
          contributions: contribRecords,
          leases: leaseRecords,
          totalContributions: BigInt(contribRecords.length),
          totalLeases: BigInt(leaseRecords.length),
          totalLeaseEarnings
        };
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  JSON_KEY_PRINCIPAL,
  Principal,
  base32Decode,
  base32Encode,
  getCrc32
}, Symbol.toStringTag, { value: "Module" }));
export {
  useUpdateSocialLinks as $,
  useConfirmCheckoutSession as A,
  useCancelSubscription as B,
  useDeleteVaultEntry as C,
  useCreateVaultEntry as D,
  usePlatformRevenue as E,
  useGetMyCompanyProfile as F,
  useGetCompanyDashboard as G,
  useGetCompanyInvoices as H,
  useRegisterCompany as I,
  useRequestLeaseRenewal as J,
  useSubmitCompanyLeaseRequest as K,
  useGetCompanyLeaseStats as L,
  useMySharedCredentials as M,
  useShareCredential as N,
  useRevokeCredentialShare as O,
  useAdminPendingQueue as P,
  useAdminReviewContribution as Q,
  useAdminAllocateReward as R,
  useGetMyPaymentMethod as S,
  useCreatePortalSession as T,
  useGetMyBillingHistory as U,
  useExportUserData as V,
  usePlatformStats as W,
  useMyProfile as X,
  useMyContributions as Y,
  useRewardConfig as Z,
  useCategories as _,
  useActiveLeaseOffers as a,
  useIsStripeConfigured as a0,
  useSetStripeConfiguration as a1,
  useAdminUsers as a2,
  useAdminSetUserSuspended as a3,
  useAdminAllCategories as a4,
  useAdminUpsertCategory as a5,
  useAdminDeleteCategory as a6,
  useAdminSetMessaging as a7,
  useAdminUpdateRewardConfig as a8,
  useSubmitContribution as a9,
  useLeaderboard as aa,
  useMyLeaseAcceptances as b,
  useMyActiveLeases as c,
  useAcceptLeaseOffer as d,
  useDeclineLeaseOffer as e,
  useMyVerifiedCredentials as f,
  useMyCredentialClaims as g,
  useAvailableCredentialTypes as h,
  useGetExpiringCredentials as i,
  useStoreCredentialProof as j,
  useSubmitCredentialClaim as k,
  useRenewCredential as l,
  useAdminCredentialClaims as m,
  useAdminReviewCredentialClaim as n,
  useGetPublicProfile as o,
  useGetUserRating as p,
  useRateUser as q,
  useGetPublicCredential as r,
  useAdminCompanyRequests as s,
  useAdminAnonymizationLog as t,
  usePlatformMessaging as u,
  useAdminReviewCompanyRequest as v,
  useAdminEditCompanyRequest as w,
  useVaultSubscription as x,
  useVaultEntries as y,
  useCreateCheckoutSession as z
};
