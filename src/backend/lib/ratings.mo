import CommonTypes "../types/common";
import RatingTypes "../types/ratings";
import UserTypes "../types/users";
import CredTypes "../types/credentials";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  public type Ratings = List.List<RatingTypes.UserRating>;
  public type Counter = { var value : Nat };

  /// Submit or update a star rating for a user (1–5 stars). Returns null on invalid input.
  public func rateUser(
    ratings : Ratings,
    nextId : Counter,
    rater : CommonTypes.UserId,
    rated : CommonTypes.UserId,
    stars : Nat,
    now : CommonTypes.Timestamp,
  ) : ?RatingTypes.RatingId {
    if (stars < 1 or stars > 5) return null;
    if (Principal.equal(rater, rated)) return null;
    // Upsert: if a rating from rater→rated already exists, update it
    var found = false;
    ratings.mapInPlace(
      func(r) {
        if (Principal.equal(r.rater, rater) and Principal.equal(r.rated, rated)) {
          found := true;
          { r with stars; var updatedAt = now };
        } else { r };
      }
    );
    if (found) return null; // updated in-place, no new id needed; signal via null
    let id = nextId.value;
    nextId.value += 1;
    ratings.add({
      id;
      rater;
      rated;
      stars;
      createdAt = now;
      var updatedAt = now;
    });
    ?id;
  };

  /// Compute average stars and total rating count for a user.
  public func getRatingSummary(
    ratings : Ratings,
    userId : CommonTypes.UserId,
  ) : RatingTypes.UserRatingSummary {
    var total : Nat = 0;
    var count : Nat = 0;
    for (r in ratings.values()) {
      if (Principal.equal(r.rated, userId)) {
        total += r.stars;
        count += 1;
      };
    };
    let averageStars : Float = if (count == 0) 0.0 else total.toFloat() / count.toFloat();
    { averageStars; totalRatings = count };
  };

  /// Build a full public profile for a user, including social links, non-expired credentials, and rating summary.
  public func buildPublicProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    credentials : List.List<CredTypes.VerifiedCredential>,
    ratings : Ratings,
    userId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : ?RatingTypes.PublicProfile {
    let profile = switch (users.get(userId)) {
      case null return null;
      case (?p) p;
    };
    // Non-expired verified credentials
    let vcList = credentials
      .filter(func(c) { Principal.equal(c.userId, userId) and c.expiresAt > now })
      .map<CredTypes.VerifiedCredential, RatingTypes.VerifiedCredentialPublic>(
        func(c) { { credentialType = c.credentialType; issuedAt = c.issuedAt; expiresAt = c.expiresAt } }
      )
      .toArray();
    let summary = getRatingSummary(ratings, userId);
    ?{
      id = profile.id;
      displayName = profile.displayName;
      tier = profile.tier;
      totalEarnings = profile.totalEarnings;
      contributionCount = profile.contributionCount;
      approvedContributions = profile.approvedContributions;
      stake = profile.stake;
      socialLinks = {
        twitterUrl = profile.socialLinks.twitterUrl;
        linkedinUrl = profile.socialLinks.linkedinUrl;
        githubUrl = profile.socialLinks.githubUrl;
        discordUrl = profile.socialLinks.discordUrl;
        youtubeUrl = profile.socialLinks.youtubeUrl;
        instagramUrl = profile.socialLinks.instagramUrl;
      };
      verifiedCredentials = vcList;
      averageRating = summary.averageStars;
      totalRatings = summary.totalRatings;
    };
  };
};
