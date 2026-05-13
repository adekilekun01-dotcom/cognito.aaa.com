import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import ContribTypes "../types/contributions";
import LeaderboardTypes "../types/leaderboard";
import UserTypes "../types/users";

module {
  // Nanoseconds per week and month (approximate, pre-computed literals)
  let NANOS_PER_WEEK : Int = 604_800_000_000_000;
  let NANOS_PER_MONTH : Int = 2_592_000_000_000_000;

  func periodStart(period : CommonTypes.LeaderboardPeriod) : Int {
    let now = Time.now();
    switch (period) {
      case (#allTime) 0;
      case (#weekly) now - NANOS_PER_WEEK;
      case (#monthly) now - NANOS_PER_MONTH;
    };
  };

  public func getLeaderboard(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    contributions : List.List<ContribTypes.Contribution>,
    period : CommonTypes.LeaderboardPeriod,
    limit : Nat,
  ) : [LeaderboardTypes.LeaderboardEntry] {
    let cutoff = periodStart(period);
    let isAllTime = switch (period) { case (#allTime) true; case _ false };
    // Build per-user approved counts & earnings within period
    let periodApproved = Map.empty<CommonTypes.UserId, Nat>();
    let periodEarnings = Map.empty<CommonTypes.UserId, Nat>();
    contributions.forEach(func(c) {
      if (c.status == #approved and Int.compare(c.createdAt, cutoff) != #less) {
        let prev = switch (periodApproved.get(c.userId)) { case (?n) n; case null 0 };
        periodApproved.add(c.userId, prev + 1);
        let prevE = switch (periodEarnings.get(c.userId)) { case (?n) n; case null 0 };
        periodEarnings.add(c.userId, prevE + c.rewardAllocated);
      };
    });
    // Build ranked entries
    let entries = users.values()
      .filterMap(func(u) {
        let approved = switch (periodApproved.get(u.id)) { case (?n) n; case null 0 };
        if (not isAllTime and approved == 0) {
          null
        } else {
          let earnings = switch (periodEarnings.get(u.id)) { case (?n) n; case null 0 };
          ?{
            rank = 0;
            userId = u.id;
            displayName = u.displayName;
            tier = u.tier;
            totalContributions = u.contributionCount;
            totalEarnings = if (isAllTime) u.totalEarnings else earnings;
            approvedContributions = if (isAllTime) u.approvedContributions else approved;
          };
        };
      })
      .toArray();
    // Sort descending by approvedContributions, then totalEarnings
    let sorted = entries.sort(func(a, b) {
      if (a.approvedContributions != b.approvedContributions) {
        if (a.approvedContributions > b.approvedContributions) #less else #greater
      } else {
        if (a.totalEarnings > b.totalEarnings) #less else #greater
      };
    });
    // Cap to limit and assign ranks
    let capped = if (limit > 0 and sorted.size() > limit) {
      sorted.sliceToArray(0, limit.toInt());
    } else sorted;
    capped.mapEntries<LeaderboardTypes.LeaderboardEntry, LeaderboardTypes.LeaderboardEntry>(
      func(e, i) { { e with rank = i + 1 } }
    );
  };

  public func getPlatformStats(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    contributions : List.List<ContribTypes.Contribution>,
  ) : LeaderboardTypes.PlatformStats {
    var totalApproved : Nat = 0;
    var totalRewards : Nat = 0;
    var pendingCount : Nat = 0;
    contributions.forEach(func(c) {
      if (c.status == #approved) {
        totalApproved += 1;
        totalRewards += c.rewardAllocated;
      } else if (c.status == #pending) {
        pendingCount += 1;
      };
    });
    {
      totalUsers = users.size();
      totalContributions = contributions.size();
      totalApprovedContributions = totalApproved;
      totalRewardsAllocated = totalRewards;
      pendingReviewCount = pendingCount;
    };
  };
};
