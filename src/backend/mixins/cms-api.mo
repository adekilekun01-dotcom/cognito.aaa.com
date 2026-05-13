import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import CmsTypes "../types/cms";
import CmsLib "../lib/cms";

mixin (
  accessControlState : AccessControl.AccessControlState,
  categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
  messaging : Map.Map<Text, CmsTypes.MessagingEntry>,
  rewardConfig : CmsTypes.RewardConfig,
  nextCategoryId : { var value : Nat },
) {
  // Public: list active contribution categories
  public query func listCategories() : async [CmsTypes.CategoryPublic] {
    CmsLib.listActiveCategories(categories);
  };

  // Admin: list all categories including inactive
  public query ({ caller }) func adminListAllCategories() : async [CmsTypes.CategoryPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    CmsLib.listAllCategories(categories);
  };

  // Admin: create or update a category
  public shared ({ caller }) func adminUpsertCategory(req : CmsTypes.UpsertCategoryRequest) : async CmsTypes.CategoryPublic {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    CmsLib.upsertCategory(categories, nextCategoryId, req);
  };

  // Admin: delete a category
  public shared ({ caller }) func adminDeleteCategory(categoryId : CommonTypes.CategoryId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    CmsLib.deleteCategory(categories, categoryId);
  };

  // Public: get all platform messaging key-value pairs
  public query func getPlatformMessaging() : async [(Text, Text)] {
    CmsLib.getMessaging(messaging);
  };

  // Admin: set a single messaging key
  public shared ({ caller }) func adminSetMessagingKey(key : Text, value : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    CmsLib.setMessagingKey(messaging, key, value);
  };

  // Public: get reward configuration
  public query func getRewardConfig() : async CmsTypes.RewardConfigPublic {
    CmsLib.getRewardConfig(rewardConfig);
  };

  // Admin: update reward configuration
  public shared ({ caller }) func adminUpdateRewardConfig(config : CmsTypes.RewardConfigPublic) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    CmsLib.updateRewardConfig(rewardConfig, config);
  };
};
