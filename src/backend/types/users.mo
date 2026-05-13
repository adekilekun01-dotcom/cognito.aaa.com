import CommonTypes "common";

module {
  public type UserProfile = {
    id : CommonTypes.UserId;
    var displayName : Text;
    var email : Text;
    var role : CommonTypes.UserRole;
    var tier : CommonTypes.UserTier;
    var totalEarnings : Nat;
    var contributionCount : Nat;
    var approvedContributions : Nat;
    var stake : Nat;
    var isSuspended : Bool;
    var socialLinks : SocialLinks;
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public type SocialLinks = {
    twitterUrl : ?Text;
    linkedinUrl : ?Text;
    githubUrl : ?Text;
    discordUrl : ?Text;
    youtubeUrl : ?Text;
    instagramUrl : ?Text;
  };

  public type UserProfilePublic = {
    id : CommonTypes.UserId;
    displayName : Text;
    tier : CommonTypes.UserTier;
    totalEarnings : Nat;
    contributionCount : Nat;
    approvedContributions : Nat;
    stake : Nat;
    isSuspended : Bool;
    createdAt : CommonTypes.Timestamp;
    socialLinks : SocialLinks;
  };

  public type UpdateProfileRequest = {
    displayName : Text;
    email : Text;
    socialLinks : ?SocialLinks;
  };

  public type RegisterRequest = {
    displayName : Text;
    email : Text;
  };
};
