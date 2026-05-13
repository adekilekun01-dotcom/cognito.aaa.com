import CommonTypes "common";

module {
  public type CredentialId = Nat;
  public type CredentialClaimId = Nat;
  public type CredentialType = Text;

  public type CredentialClaimStatus = {
    #pending;
    #verified;
    #rejected;
  };

  public type CredentialClaim = {
    id : CredentialClaimId;
    userId : CommonTypes.UserId;
    credentialType : CredentialType;
    userStatement : Text;
    var status : CredentialClaimStatus;
    submittedAt : CommonTypes.Timestamp;
    var reviewedAt : ?CommonTypes.Timestamp;
    var adminNote : ?Text;
  };

  public type CredentialClaimPublic = {
    id : CredentialClaimId;
    userId : CommonTypes.UserId;
    credentialType : CredentialType;
    userStatement : Text;
    status : CredentialClaimStatus;
    submittedAt : CommonTypes.Timestamp;
    reviewedAt : ?CommonTypes.Timestamp;
    adminNote : ?Text;
  };

  public type VerifiedCredential = {
    id : CredentialId;
    userId : CommonTypes.UserId;
    credentialType : CredentialType;
    proofHash : Text;
    issuedAt : CommonTypes.Timestamp;
    var expiresAt : CommonTypes.Timestamp;  // 1 year from verification
    var renewedAt : ?CommonTypes.Timestamp; // set on each renewal
  };
  /// Shared-safe projection of VerifiedCredential for API responses
  public type VerifiedCredentialPublic = {
    id : CredentialId;
    userId : CommonTypes.UserId;
    credentialType : CredentialType;
    proofHash : Text;
    issuedAt : CommonTypes.Timestamp;
    expiresAt : CommonTypes.Timestamp;
    renewedAt : ?CommonTypes.Timestamp;
  };

  /// Immutable record stored when a user shares a credential publicly.
  /// No var fields — mutability is handled via stable Map in the canister.
  public type CredentialShareRecord = {
    credentialId : Text;
    credentialType : Text;
    holderPrincipal : Principal;
    sharedAt : CommonTypes.Timestamp;
    verificationUrl : Text;
    isRevoked : Bool;
  };

  /// Public view returned to unauthenticated viewers of a shared credential.
  public type PublicCredentialView = {
    credentialType : Text;
    holderAlias : Text;
    verificationDate : CommonTypes.Timestamp;
    expiresAt : ?CommonTypes.Timestamp;
    isActive : Bool;
    isRevoked : Bool;
  };
};

