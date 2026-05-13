import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import CmsTypes "../types/cms";
import UserTypes "../types/users";
import Debug "mo:core/Debug";

module {
  // Validate and trim display name; reject empty or too long
  func validateDisplayName(name : Text) : Text {
    let trimmed = name.trim(#predicate(func(c) { c == ' ' }));
    if (trimmed.size() == 0) Runtime.trap("Display name cannot be empty");
    if (trimmed.size() > 100) Runtime.trap("Display name too long (max 100 chars)");
    trimmed;
  };

  // Validate email: trim and ensure non-empty
  func validateEmail(email : Text) : Text {
    let trimmed = email.trim(#predicate(func(c) { c == ' ' }));
    if (trimmed.size() == 0) Runtime.trap("Email cannot be empty");
    trimmed;
  };

  // Compute tier from approved contributions and config
  func computeTier(approvedCount : Nat, config : CmsTypes.RewardConfig) : CommonTypes.UserTier {
    if (approvedCount >= config.goldThreshold) #gold
    else if (approvedCount >= config.silverThreshold) #silver
    else #bronze;
  };

  public func registerUser(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    caller : Principal,
    req : UserTypes.RegisterRequest,
  ) : UserTypes.UserProfilePublic {
    if (users.containsKey(caller)) Runtime.trap("Profile already registered");
    let now = Time.now();
    let defaultSocialLinks : UserTypes.SocialLinks = {
      twitterUrl = null;
      linkedinUrl = null;
      githubUrl = null;
      discordUrl = null;
      youtubeUrl = null;
      instagramUrl = null;
    };
    let profile : UserTypes.UserProfile = {
      id = caller;
      var displayName = validateDisplayName(req.displayName);
      var email = validateEmail(req.email);
      var role = #user;
      var tier = #bronze;
      var totalEarnings = 0;
      var contributionCount = 0;
      var approvedContributions = 0;
      var stake = 0;
      var isSuspended = false;
      var socialLinks = defaultSocialLinks;
      createdAt = now;
      var updatedAt = now;
    };
    users.add(caller, profile);
    toPublic(profile);
  };

  public func getCallerProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    caller : Principal,
  ) : ?UserTypes.UserProfilePublic {
    switch (users.get(caller)) {
      case (?profile) ?toPublic(profile);
      case null null;
    };
  };

  public func updateCallerProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    caller : Principal,
    req : UserTypes.UpdateProfileRequest,
  ) : UserTypes.UserProfilePublic {
    let profile = switch (users.get(caller)) {
      case (?p) p;
      case null Runtime.trap("Profile not found");
    };
    if (profile.isSuspended) Runtime.trap("Account is suspended");
    profile.displayName := validateDisplayName(req.displayName);
    profile.email := validateEmail(req.email);
    switch (req.socialLinks) {
      case (?links) profile.socialLinks := links;
      case null {};
    };
    profile.updatedAt := Time.now();
    toPublic(profile);
  };

  public func getUserProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    userId : CommonTypes.UserId,
  ) : ?UserTypes.UserProfilePublic {
    switch (users.get(userId)) {
      case (?profile) ?toPublic(profile);
      case null null;
    };
  };

  public func listAllUsers(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  ) : [UserTypes.UserProfilePublic] {
    users.values().map<UserTypes.UserProfile, UserTypes.UserProfilePublic>(toPublic).toArray();
  };

  public func suspendUser(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    userId : CommonTypes.UserId,
    suspended : Bool,
  ) : () {
    let profile = switch (users.get(userId)) {
      case (?p) p;
      case null Runtime.trap("User not found");
    };
    profile.isSuspended := suspended;
    profile.updatedAt := Time.now();
  };

  public func recalculateTierAndStake(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    userId : CommonTypes.UserId,
    config : CmsTypes.RewardConfig,
    totalApprovedPlatform : Nat,
  ) : () {
    let profile = switch (users.get(userId)) {
      case (?p) p;
      case null Runtime.trap("User not found");
    };
    profile.tier := computeTier(profile.approvedContributions, config);
    // Stake = user's share of total platform approvals (in basis points of 10000)
    profile.stake := if (totalApprovedPlatform == 0) 0
      else (profile.approvedContributions * 10000) / totalApprovedPlatform;
    profile.updatedAt := Time.now();
  };

  public func toPublic(profile : UserTypes.UserProfile) : UserTypes.UserProfilePublic {
    {
      id = profile.id;
      displayName = profile.displayName;
      tier = profile.tier;
      totalEarnings = profile.totalEarnings;
      contributionCount = profile.contributionCount;
      approvedContributions = profile.approvedContributions;
      stake = profile.stake;
      isSuspended = profile.isSuspended;
      createdAt = profile.createdAt;
      socialLinks = profile.socialLinks;
    };
  };
};
