import CommonTypes "common";

module {
  public type RatingId = Nat;

  public type UserRating = {
    id : RatingId;
    rater : CommonTypes.UserId;
    rated : CommonTypes.UserId;
    stars : Nat; // 1–5
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public type UserRatingSummary = {
    averageStars : Float;
    totalRatings : Nat;
  };

  public type PublicProfile = {
    id : CommonTypes.UserId;
    displayName : Text;
    tier : CommonTypes.UserTier;
    totalEarnings : Nat;
    contributionCount : Nat;
    approvedContributions : Nat;
    stake : Nat;
    socialLinks : {
      twitterUrl : ?Text;
      linkedinUrl : ?Text;
      githubUrl : ?Text;
      discordUrl : ?Text;
      youtubeUrl : ?Text;
      instagramUrl : ?Text;
    };
    verifiedCredentials : [VerifiedCredentialPublic];
    averageRating : Float;
    totalRatings : Nat;
  };

  // Minimal credential snapshot for public profile (non-expired only)
  public type VerifiedCredentialPublic = {
    credentialType : Text;
    issuedAt : CommonTypes.Timestamp;
    expiresAt : CommonTypes.Timestamp;
  };
};
