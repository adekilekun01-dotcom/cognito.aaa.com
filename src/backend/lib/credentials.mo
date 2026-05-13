import CommonTypes "../types/common";
import CredTypes "../types/credentials";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import UserTypes "../types/users";

module {
  public type Claims = List.List<CredTypes.CredentialClaim>;
  public type Credentials = List.List<CredTypes.VerifiedCredential>;
  public type CredentialTypes = List.List<Text>;
  public type Counter = { var value : Nat };
  /// Key = credentialId # "|" # holderPrincipal.toText()
  public type CredentialShares = Map.Map<Text, CredTypes.CredentialShareRecord>;

  public func submitClaim(
    claims : Claims,
    credentialTypes : CredentialTypes,
    nextId : Counter,
    userId : CommonTypes.UserId,
    credentialType : CredTypes.CredentialType,
    userStatement : Text,
    now : CommonTypes.Timestamp,
  ) : ?CredTypes.CredentialClaimId {
    if (userStatement.size() == 0) return null;
    // Validate credentialType is in the platform's list
    let validType = credentialTypes.find(func(t) { t == credentialType });
    if (validType == null) return null;
    // Reject if existing pending or verified claim for same user+type
    let hasDuplicate = switch (claims.find(func(c) {
      Principal.equal(c.userId, userId) and c.credentialType == credentialType
        and (c.status == #pending or c.status == #verified)
    })) {
      case null false;
      case (?_) true;
    };
    if (hasDuplicate) return null;
    let id = nextId.value;
    nextId.value += 1;
    claims.add({
      id;
      userId;
      credentialType;
      userStatement;
      var status : CredTypes.CredentialClaimStatus = #pending;
      submittedAt = now;
      var reviewedAt : ?CommonTypes.Timestamp = null;
      var adminNote : ?Text = null;
    });
    ?id;
  };

  public func getUserClaims(
    claims : Claims,
    userId : CommonTypes.UserId,
  ) : [CredTypes.CredentialClaimPublic] {
    claims
      .filter(func(c) { Principal.equal(c.userId, userId) })
      .map<CredTypes.CredentialClaim, CredTypes.CredentialClaimPublic>(claimToPublic)
      .toArray();
  };

  public func getUserVerifiedCredentials(
    credentials : Credentials,
    userId : CommonTypes.UserId,
  ) : [CredTypes.VerifiedCredentialPublic] {
    credentials
      .filter(func(c) { Principal.equal(c.userId, userId) })
      .map<CredTypes.VerifiedCredential, CredTypes.VerifiedCredentialPublic>(credToPublic)
      .toArray();
  };

  public func listClaimsByStatus(
    claims : Claims,
    status : ?CredTypes.CredentialClaimStatus,
  ) : [CredTypes.CredentialClaimPublic] {
    claims
      .filter(func(c) {
        switch (status) {
          case null true;
          case (?s) c.status == s;
        };
      })
      .map<CredTypes.CredentialClaim, CredTypes.CredentialClaimPublic>(claimToPublic)
      .toArray();
  };

  public func reviewClaim(
    claims : Claims,
    claimId : CredTypes.CredentialClaimId,
    approve : Bool,
    note : ?Text,
    now : CommonTypes.Timestamp,
  ) : Bool {
    switch (claims.find(func(c) { c.id == claimId })) {
      case null false;
      case (?claim) {
        claim.status := if (approve) #verified else #rejected;
        claim.reviewedAt := ?now;
        switch (note) { case (?n) claim.adminNote := ?n; case null {} };
        true;
      };
    };
  };

  public func storeProof(
    claims : Claims,
    credentials : Credentials,
    nextCredId : Counter,
    userId : CommonTypes.UserId,
    claimId : CredTypes.CredentialClaimId,
    proofHash : Text,
    now : CommonTypes.Timestamp,
  ) : ?CredTypes.CredentialId {
    let claim = switch (claims.find(func(c) { c.id == claimId })) {
      case null return null;
      case (?c) c;
    };
    if (not Principal.equal(claim.userId, userId)) return null;
    if (claim.status != #verified) return null;
    let credId = nextCredId.value;
    nextCredId.value += 1;
    let oneYear : Int = 365 * 24 * 60 * 60 * 1_000_000_000;
    credentials.add({
      id = credId;
      userId;
      credentialType = claim.credentialType;
      proofHash;
      issuedAt = now;
      var expiresAt = now + oneYear;
      var renewedAt : ?CommonTypes.Timestamp = null;
    });
    ?credId;
  };

  public func verifyCredential(
    credentials : Credentials,
    userId : CommonTypes.UserId,
    credentialType : CredTypes.CredentialType,
    now : CommonTypes.Timestamp,
  ) : Bool {
    switch (credentials.find(func(c) {
      Principal.equal(c.userId, userId) and c.credentialType == credentialType
        and c.expiresAt > now
    })) {
      case (?_) { true };
      case null { false };
    };
  };

  /// Renew a credential: reset expiresAt to +1 year from now, set renewedAt. Returns false if not found or not owned.
  public func renewCredential(
    credentials : Credentials,
    credId : CredTypes.CredentialId,
    userId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : Bool {
    switch (credentials.find(func(c) { c.id == credId and Principal.equal(c.userId, userId) })) {
      case null { false };
      case (?cred) {
        let oneYear : Int = 365 * 24 * 60 * 60 * 1_000_000_000;
        cred.expiresAt := now + oneYear;
        cred.renewedAt := ?now;
        true;
      };
    };
  };

  /// Return credentials expiring within 30 days from now.
  public func getExpiringCredentials(
    credentials : Credentials,
    userId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : [CredTypes.VerifiedCredentialPublic] {
    let thirtyDays : Int = 30 * 24 * 60 * 60 * 1_000_000_000;
    credentials
      .filter(func(c) {
        Principal.equal(c.userId, userId) and c.expiresAt > now and c.expiresAt <= now + thirtyDays
      })
      .map<CredTypes.VerifiedCredential, CredTypes.VerifiedCredentialPublic>(credToPublic)
      .toArray();
  };

  public func listAvailableTypes(
    credentialTypes : CredentialTypes,
  ) : [Text] {
    credentialTypes.toArray();
  };


  /// Share a credential: create a public share record. Returns the verification URL or an error.
  public func shareCredential(
    credentials : Credentials,
    shares : CredentialShares,
    credentialId : CredTypes.CredentialId,
    caller : Principal,
    now : CommonTypes.Timestamp,
  ) : { #ok : Text; #err : Text } {
    // Verify caller owns the credential
    let cred = switch (credentials.find(func(c) { c.id == credentialId and Principal.equal(c.userId, caller) })) {
      case null return #err("Credential not found or not owned by caller");
      case (?c) c;
    };
    let shareKey = credentialId.toText() # "|" # caller.toText();
    let verificationUrl = "#/verify-credential/" # credentialId.toText() # "/" # caller.toText();
    shares.add(shareKey, {
      credentialId = credentialId.toText();
      credentialType = cred.credentialType;
      holderPrincipal = caller;
      sharedAt = now;
      verificationUrl;
      isRevoked = false;
    });
    #ok(verificationUrl);
  };

  /// Revoke a previously shared credential.
  public func revokeCredentialShare(
    shares : CredentialShares,
    credentialId : CredTypes.CredentialId,
    caller : Principal,
  ) : { #ok : (); #err : Text } {
    let shareKey = credentialId.toText() # "|" # caller.toText();
    switch (shares.get(shareKey)) {
      case null #err("Share record not found");
      case (?record) {
        shares.add(shareKey, { record with isRevoked = true });
        #ok(());
      };
    };
  };

  /// Return all non-revoked shared credential records for the caller.
  public func getMySharedCredentials(
    shares : CredentialShares,
    caller : Principal,
  ) : [CredTypes.CredentialShareRecord] {
    shares.entries()
      .filter(func((_, r)) { Principal.equal(r.holderPrincipal, caller) and not r.isRevoked })
      .map<(Text, CredTypes.CredentialShareRecord), CredTypes.CredentialShareRecord>(func((_, r)) { r })
      .toArray();
  };

  /// Public lookup — returns a view for unauthenticated callers; null if not shared or revoked.
  public func getPublicCredential(
    credentials : Credentials,
    shares : CredentialShares,
    users : Map.Map<Principal, UserTypes.UserProfile>,
    credentialId : CredTypes.CredentialId,
    holderPrincipalText : Text,
    now : CommonTypes.Timestamp,
  ) : ?CredTypes.PublicCredentialView {
    let shareKey = credentialId.toText() # "|" # holderPrincipalText;
    let record = switch (shares.get(shareKey)) {
      case null return null;
      case (?r) r;
    };
    if (record.isRevoked) return null;
    let holder = Principal.fromText(holderPrincipalText);
    let cred = switch (credentials.find(func(c) { c.id == credentialId and Principal.equal(c.userId, holder) })) {
      case null return null;
      case (?c) c;
    };
    let holderAlias = switch (users.get(holder)) {
      case (?u) u.displayName;
      case null "Anonymous";
    };
    ?{
      credentialType = cred.credentialType;
      holderAlias;
      verificationDate = cred.issuedAt;
      expiresAt = ?(cred.expiresAt);
      isActive = cred.expiresAt > now;
      isRevoked = record.isRevoked;
    };
  };


  func credToPublic(c : CredTypes.VerifiedCredential) : CredTypes.VerifiedCredentialPublic {
    {
      id = c.id;
      userId = c.userId;
      credentialType = c.credentialType;
      proofHash = c.proofHash;
      issuedAt = c.issuedAt;
      expiresAt = c.expiresAt;
      renewedAt = c.renewedAt;
    };
  };
  // --- Private helpers ---
  func claimToPublic(c : CredTypes.CredentialClaim) : CredTypes.CredentialClaimPublic {
    {
      id = c.id;
      userId = c.userId;
      credentialType = c.credentialType;
      userStatement = c.userStatement;
      status = c.status;
      submittedAt = c.submittedAt;
      reviewedAt = c.reviewedAt;
      adminNote = c.adminNote;
    };
  };
};
