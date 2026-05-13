import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import ContribTypes "../types/contributions";
import CmsTypes "../types/cms";
import UserTypes "../types/users";

module {
  // Validate and trim content text
  func validateContent(content : Text) : Text {
    let trimmed = content.trim(#predicate(func(c) { c == ' ' }));
    if (trimmed.size() == 0) Runtime.trap("Content cannot be empty");
    if (trimmed.size() > 5000) Runtime.trap("Content too long (max 5000 chars)");
    trimmed;
  };

  // Calculate reward based on category rate and tier multiplier
  func computeReward(
    categoryRewardRate : Nat,
    tier : CommonTypes.UserTier,
    config : CmsTypes.RewardConfig,
  ) : Nat {
    let multiplierBps = switch (tier) {
      case (#gold) config.goldMultiplierBps;
      case (#silver) config.silverMultiplierBps;
      case (#bronze) config.bronzeMultiplierBps;
    };
    // reward = baseReward * categoryRewardRate * multiplierBps / 10000
    (config.baseReward * categoryRewardRate * multiplierBps) / 10000;
  };

  public func submitContribution(
    contributions : List.List<ContribTypes.Contribution>,
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    nextIdRef : { var value : Nat },
    caller : Principal,
    req : ContribTypes.SubmitRequest,
  ) : ContribTypes.ContributionPublic {
    // Ensure user is registered
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User profile not found — please register first");
    };
    if (_user.isSuspended) Runtime.trap("Account is suspended");
    // Validate category exists and is active
    let category = switch (categories.get(req.categoryId)) {
      case (?c) c;
      case null Runtime.trap("Category not found");
    };
    if (not category.isActive) Runtime.trap("Category is not active");
    let now = Time.now();
    let id = nextIdRef.value;
    nextIdRef.value += 1;
    let contribution : ContribTypes.Contribution = {
      id;
      userId = caller;
      categoryId = req.categoryId;
      var content = validateContent(req.content);
      contributionType = req.contributionType;
      var status = #pending;
      var rewardAllocated = 0;
      var adminNote = "";
      createdAt = now;
      var updatedAt = now;
      aiQualityMetadata = req.aiQualityMetadata;
    };
    contributions.add(contribution);
    // Increment user's contribution count
    _user.contributionCount += 1;
    _user.updatedAt := now;
    toPublic(contribution);
  };

  public func getCallerContributions(
    contributions : List.List<ContribTypes.Contribution>,
    caller : Principal,
  ) : [ContribTypes.ContributionPublic] {
    contributions
      .filter(func(c) { c.userId == caller })
      .map<ContribTypes.Contribution, ContribTypes.ContributionPublic>(toPublic)
      .toArray();
  };

  public func getContribution(
    contributions : List.List<ContribTypes.Contribution>,
    id : CommonTypes.ContributionId,
  ) : ?ContribTypes.ContributionPublic {
    switch (contributions.find(func(c) { c.id == id })) {
      case (?c) ?toPublic(c);
      case null null;
    };
  };

  public func getPendingQueue(
    contributions : List.List<ContribTypes.Contribution>,
  ) : [ContribTypes.ContributionPublic] {
    contributions
      .filter(func(c) { c.status == #pending })
      .map<ContribTypes.Contribution, ContribTypes.ContributionPublic>(toPublic)
      .toArray();
  };

  public func reviewContribution(
    contributions : List.List<ContribTypes.Contribution>,
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
    rewardConfig : CmsTypes.RewardConfig,
    req : ContribTypes.ReviewRequest,
  ) : ContribTypes.ContributionPublic {
    let contribution = switch (contributions.find(func(c) { c.id == req.contributionId })) {
      case (?c) c;
      case null Runtime.trap("Contribution not found");
    };
    if (contribution.status != #pending) Runtime.trap("Contribution is not pending review");
    let now = Time.now();
    contribution.status := req.status;
    contribution.adminNote := req.adminNote;
    contribution.updatedAt := now;
    // If approved, calculate and allocate reward
    if (req.status == #approved) {
      let user = switch (users.get(contribution.userId)) {
        case (?u) u;
        case null Runtime.trap("Contribution owner not found");
      };
      let categoryRate = switch (categories.get(contribution.categoryId)) {
        case (?cat) cat.rewardRate;
        case null 1; // fallback
      };
      let reward = computeReward(categoryRate, user.tier, rewardConfig);
      contribution.rewardAllocated := reward;
      user.approvedContributions += 1;
      user.totalEarnings += reward;
      user.updatedAt := now;
    };
    toPublic(contribution);
  };

  public func allocateRewardManually(
    contributions : List.List<ContribTypes.Contribution>,
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    contributionId : CommonTypes.ContributionId,
    amount : Nat,
  ) : () {
    let contribution = switch (contributions.find(func(c) { c.id == contributionId })) {
      case (?c) c;
      case null Runtime.trap("Contribution not found");
    };
    let user = switch (users.get(contribution.userId)) {
      case (?u) u;
      case null Runtime.trap("Contribution owner not found");
    };
    let diff = if (amount >= contribution.rewardAllocated) amount - contribution.rewardAllocated else 0;
    contribution.rewardAllocated := amount;
    contribution.updatedAt := Time.now();
    user.totalEarnings += diff;
    user.updatedAt := Time.now();
  };

  public func toPublic(c : ContribTypes.Contribution) : ContribTypes.ContributionPublic {
    {
      id = c.id;
      userId = c.userId;
      categoryId = c.categoryId;
      content = c.content;
      contributionType = c.contributionType;
      status = c.status;
      rewardAllocated = c.rewardAllocated;
      adminNote = c.adminNote;
      createdAt = c.createdAt;
      updatedAt = c.updatedAt;
      aiQualityMetadata = c.aiQualityMetadata;
    };
  };
};
