import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import UserTypes "../types/users";
import CredTypes "../types/credentials";
import RatingTypes "../types/ratings";
import RatingsLib "../lib/ratings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  verifiedCredentials : List.List<CredTypes.VerifiedCredential>,
  ratings : RatingsLib.Ratings,
  nextRatingId : RatingsLib.Counter,
) {
  /// Rate another user 1–5 stars; re-rating updates the existing rating in-place.
  public shared ({ caller }) func rateUser(
    userId : CommonTypes.UserId,
    stars : Nat,
  ) : async { #ok : RatingTypes.RatingId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) return #err("Must be logged in");
    if (stars < 1 or stars > 5) return #err("Stars must be between 1 and 5");
    if (Principal.equal(caller, userId)) return #err("Cannot rate yourself");
    switch (RatingsLib.rateUser(ratings, nextRatingId, caller, userId, stars, Time.now())) {
      case (?id) #ok(id);
      case null {
        // null means existing rating was updated in-place (still a success)
        #ok(0);
      };
    };
  };

  /// Get the rating summary for any user.
  public query func getUserRating(
    userId : CommonTypes.UserId,
  ) : async RatingTypes.UserRatingSummary {
    RatingsLib.getRatingSummary(ratings, userId);
  };

  /// Get full public profile including social links, verified credentials (non-expired), and rating.
  public query func getPublicProfile(
    userId : CommonTypes.UserId,
  ) : async ?RatingTypes.PublicProfile {
    RatingsLib.buildPublicProfile(users, verifiedCredentials, ratings, userId, Time.now());
  };
};
