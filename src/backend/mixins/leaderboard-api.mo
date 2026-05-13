import List "mo:core/List";
import Map "mo:core/Map";
import CommonTypes "../types/common";
import ContribTypes "../types/contributions";
import LeaderboardTypes "../types/leaderboard";
import UserTypes "../types/users";
import LeaderboardLib "../lib/leaderboard";

mixin (
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  contributions : List.List<ContribTypes.Contribution>,
) {
  // Public: get leaderboard sorted by contributions/earnings for a given period
  public query func getLeaderboard(period : CommonTypes.LeaderboardPeriod, limit : Nat) : async [LeaderboardTypes.LeaderboardEntry] {
    LeaderboardLib.getLeaderboard(users, contributions, period, limit);
  };

  // Public: get platform-wide stats
  public query func getPlatformStats() : async LeaderboardTypes.PlatformStats {
    LeaderboardLib.getPlatformStats(users, contributions);
  };
};
