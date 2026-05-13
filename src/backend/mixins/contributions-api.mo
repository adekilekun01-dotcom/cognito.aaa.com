import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ContribTypes "../types/contributions";
import CmsTypes "../types/cms";
import UserTypes "../types/users";
import ContribLib "../lib/contributions";
import MarketplaceTypes "../types/marketplace";
import ExportTypes "../types/export";
import ExportLib "../lib/export";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contributions : List.List<ContribTypes.Contribution>,
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
  rewardConfig : CmsTypes.RewardConfig,
  nextContributionId : { var value : Nat },
  leaseAcceptances : List.List<MarketplaceTypes.UserDataLeaseAcceptance>,
  leaseOffers : Map.Map<MarketplaceTypes.LeaseOfferId, MarketplaceTypes.LeaseOffer>,
) {
  // User-facing: submit a new contribution
  public shared ({ caller }) func submitContribution(req : ContribTypes.SubmitRequest) : async ContribTypes.ContributionPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to submit contributions");
    };
    ContribLib.submitContribution(contributions, categories, users, nextContributionId, caller, req);
  };

  // User-facing: list caller's own contributions
  public query ({ caller }) func getMyContributions() : async [ContribTypes.ContributionPublic] {
    ContribLib.getCallerContributions(contributions, caller);
  };

  // Public: get a single contribution by ID
  public query func getContribution(id : CommonTypes.ContributionId) : async ?ContribTypes.ContributionPublic {
    ContribLib.getContribution(contributions, id);
  };

  // Admin: get pending review queue
  public query ({ caller }) func adminGetPendingQueue() : async [ContribTypes.ContributionPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    ContribLib.getPendingQueue(contributions);
  };

  // Admin: approve or reject a contribution
  public shared ({ caller }) func adminReviewContribution(req : ContribTypes.ReviewRequest) : async ContribTypes.ContributionPublic {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    ContribLib.reviewContribution(contributions, users, categories, rewardConfig, req);
  };

  // Admin: manually allocate reward for a contribution
  public shared ({ caller }) func adminAllocateReward(contributionId : CommonTypes.ContributionId, amount : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    ContribLib.allocateRewardManually(contributions, users, contributionId, amount);
  };

  /// Export the caller's full data audit trail with optional date range and category filters.
  public query ({ caller }) func exportUserData(
    startDate : ?Int,
    endDate : ?Int,
    category : ?Text,
  ) : async ExportTypes.DataExportResponse {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    ExportLib.exportUserData(
      contributions,
      leaseAcceptances,
      leaseOffers,
      categories,
      caller,
      startDate,
      endDate,
      category,
    );
  };
};

