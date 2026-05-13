import CommonTypes "common";

module {
  public type LeaderboardEntry = {
    rank : Nat;
    userId : CommonTypes.UserId;
    displayName : Text;
    tier : CommonTypes.UserTier;
    totalContributions : Nat;
    totalEarnings : Nat;
    approvedContributions : Nat;
  };

  public type PlatformStats = {
    totalUsers : Nat;
    totalContributions : Nat;
    totalApprovedContributions : Nat;
    totalRewardsAllocated : Nat;
    pendingReviewCount : Nat;
  };
};
