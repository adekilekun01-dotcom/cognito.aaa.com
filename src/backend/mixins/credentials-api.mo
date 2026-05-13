import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import CredTypes "../types/credentials";
import CredLib "../lib/credentials";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Map "mo:core/Map";
import UserTypes "../types/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  credentialClaims : CredLib.Claims,
  verifiedCredentials : CredLib.Credentials,
  credentialTypes : CredLib.CredentialTypes,
  nextClaimId : CredLib.Counter,
  nextCredentialId : CredLib.Counter,
  credentialShares : CredLib.CredentialShares,
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
) {
  public shared ({ caller }) func submitCredentialClaim(
    credentialType : CredTypes.CredentialType,
    userStatement : Text,
  ) : async { #ok : CredTypes.CredentialClaimId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    switch (CredLib.submitClaim(credentialClaims, credentialTypes, nextClaimId, caller, credentialType, userStatement, Time.now())) {
      case null #err("Invalid credential type, empty statement, or existing pending/verified claim");
      case (?id) #ok(id);
    };
  };

  public shared query ({ caller }) func getMyCredentialClaims() : async [CredTypes.CredentialClaimPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    CredLib.getUserClaims(credentialClaims, caller);
  };

  public shared query ({ caller }) func getMyVerifiedCredentials() : async [CredTypes.VerifiedCredentialPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    CredLib.getUserVerifiedCredentials(verifiedCredentials, caller);
  };

  public shared query ({ caller }) func adminListCredentialClaims(
    status : ?CredTypes.CredentialClaimStatus,
  ) : async [CredTypes.CredentialClaimPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized: admin only");
    CredLib.listClaimsByStatus(credentialClaims, status);
  };

  public shared ({ caller }) func adminReviewCredentialClaim(
    claimId : CredTypes.CredentialClaimId,
    approve : Bool,
    note : ?Text,
  ) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) return #err("Unauthorized: admin only");
    let ok = CredLib.reviewClaim(credentialClaims, claimId, approve, note, Time.now());
    if (ok) #ok(()) else #err("Claim not found");
  };

  public shared ({ caller }) func storeCredentialProof(
    claimId : CredTypes.CredentialClaimId,
    proofHash : Text,
  ) : async { #ok : CredTypes.CredentialId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    switch (CredLib.storeProof(credentialClaims, verifiedCredentials, nextCredentialId, caller, claimId, proofHash, Time.now())) {
      case null #err("Claim not found, not verified, or caller mismatch");
      case (?id) #ok(id);
    };
  };

  public query func verifyUserCredential(
    userId : CommonTypes.UserId,
    credentialType : CredTypes.CredentialType,
  ) : async Bool {
    CredLib.verifyCredential(verifiedCredentials, userId, credentialType, Time.now());
  };

  /// User triggers renewal of their own credential; resets expiresAt +1 year.
  public shared ({ caller }) func renewCredential(
    credentialId : CredTypes.CredentialId,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    let ok = CredLib.renewCredential(verifiedCredentials, credentialId, caller, Time.now());
    if (ok) #ok(()) else #err("Credential not found or not owned");
  };

  /// Returns credentials expiring within 30 days for the caller.
  public shared query ({ caller }) func getExpiringCredentials() : async [CredTypes.VerifiedCredentialPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    CredLib.getExpiringCredentials(verifiedCredentials, caller, Time.now());
  };

  public query func listAvailableCredentialTypes() : async [Text] {
    CredLib.listAvailableTypes(credentialTypes);
  };

  /// Share a verified credential and receive a public verification URL.
  public shared ({ caller }) func shareCredential(
    credentialId : CredTypes.CredentialId,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    CredLib.shareCredential(verifiedCredentials, credentialShares, credentialId, caller, Time.now());
  };

  /// Revoke a previously shared credential so it is no longer publicly viewable.
  public shared ({ caller }) func revokeCredentialShare(
    credentialId : CredTypes.CredentialId,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    CredLib.revokeCredentialShare(credentialShares, credentialId, caller);
  };

  /// Return all non-revoked credentials the caller has shared.
  public shared query ({ caller }) func getMySharedCredentials() : async [CredTypes.CredentialShareRecord] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    CredLib.getMySharedCredentials(credentialShares, caller);
  };

  /// Public endpoint — returns the public view of a shared credential (no auth required).
  public query func getPublicCredential(
    credentialId : CredTypes.CredentialId,
    holderPrincipalText : Text,
  ) : async ?CredTypes.PublicCredentialView {
    CredLib.getPublicCredential(verifiedCredentials, credentialShares, users, credentialId, holderPrincipalText, Time.now());
  };
};

