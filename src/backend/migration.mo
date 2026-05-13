import Map "mo:core/Map";
import List "mo:core/List";
import UserTypes "./types/users";
import CredTypes "./types/credentials";

module {
  // ─── Old types (inline-copied from .old/src/backend/types/) ──────────────────
  // The old version already includes socialLinks, expiresAt, and renewedAt.
  // New state is structurally identical — this is a pass-through migration.

  type OldTimestamp = Int;
  type OldUserId = Principal;

  type OldUserRole = { #admin; #user; #guest; #company };
  type OldUserTier = { #bronze; #silver; #gold };

  type OldSocialLinks = {
    twitterUrl : ?Text;
    linkedinUrl : ?Text;
    githubUrl : ?Text;
    discordUrl : ?Text;
    youtubeUrl : ?Text;
    instagramUrl : ?Text;
  };

  type OldUserProfile = {
    id : OldUserId;
    var displayName : Text;
    var email : Text;
    var role : OldUserRole;
    var tier : OldUserTier;
    var totalEarnings : Nat;
    var contributionCount : Nat;
    var approvedContributions : Nat;
    var stake : Nat;
    var isSuspended : Bool;
    var socialLinks : OldSocialLinks;
    createdAt : OldTimestamp;
    var updatedAt : OldTimestamp;
  };

  type OldVerifiedCredential = {
    id : Nat;
    userId : OldUserId;
    credentialType : Text;
    proofHash : Text;
    issuedAt : OldTimestamp;
    var expiresAt : OldTimestamp;
    var renewedAt : ?OldTimestamp;
  };

  // ─── Old actor state ─────────────────────────────────────────────────────────

  type OldActor = {
    users : Map.Map<OldUserId, OldUserProfile>;
    verifiedCredentials : List.List<OldVerifiedCredential>;
  };

  // ─── New actor state ─────────────────────────────────────────────────────────

  type NewActor = {
    users : Map.Map<OldUserId, UserTypes.UserProfile>;
    verifiedCredentials : List.List<CredTypes.VerifiedCredential>;
  };

  // ─── Migration function (pass-through — state shapes are identical) ───────────

  public func run(old : OldActor) : NewActor {
    { users = old.users; verifiedCredentials = old.verifiedCredentials };
  };
};
