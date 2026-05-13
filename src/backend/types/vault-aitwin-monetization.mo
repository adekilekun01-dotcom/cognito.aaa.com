import CommonTypes "common";

module {
  // --- Vault ---
  public type VaultType = { #coach; #user };

  public type VaultSubscriptionStatus = { #active; #cancelled; #suspended };

  public type VaultSubscription = {
    id : Text;
    owner : CommonTypes.UserId;
    vaultType : VaultType;
    monthlyFee : Nat; // in credits; coach = 9900, user = 499 by default
    var status : VaultSubscriptionStatus;
    startDate : CommonTypes.Timestamp;
    var nextBillingDate : CommonTypes.Timestamp;
  };

  public type VaultSubscriptionPublic = {
    id : Text;
    owner : CommonTypes.UserId;
    vaultType : VaultType;
    monthlyFee : Nat;
    status : VaultSubscriptionStatus;
    startDate : CommonTypes.Timestamp;
    nextBillingDate : CommonTypes.Timestamp;
  };

  // VaultEntry data is stored encrypted — only the owner can decrypt it.
  // The platform operator sees only an opaque ciphertext + integrity hash.
  public type VaultEntry = {
    id : Text;
    owner : CommonTypes.UserId;
    encryptedData : Text; // client-side AES-GCM ciphertext (base64)
    dataHash : Text;      // SHA-256 of plaintext for tamper detection
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public type VaultEntryPublic = {
    id : Text;
    owner : CommonTypes.UserId;
    encryptedData : Text;
    dataHash : Text;
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  // --- AI Twin ---
  public type AiTwinSubscriptionStatus = { #active; #cancelled };

  public type CoachProfile = {
    id : Text;
    coach : CommonTypes.UserId;
    var displayName : Text;
    var specialty : Text;
    var bio : Text;
    var monthlyFee : Nat; // default: 5000 (= $50)
    var isActive : Bool;
    var subscriberCount : Nat;
    var rating : Float;
    createdAt : CommonTypes.Timestamp;
  };

  public type CoachProfilePublic = {
    id : Text;
    coach : CommonTypes.UserId;
    displayName : Text;
    specialty : Text;
    bio : Text;
    monthlyFee : Nat;
    isActive : Bool;
    subscriberCount : Nat;
    rating : Float;
    createdAt : CommonTypes.Timestamp;
  };

  public type AiTwinSubscription = {
    id : Text;
    subscriber : CommonTypes.UserId;
    coachId : Text;
    monthlyFee : Nat;
    var status : AiTwinSubscriptionStatus;
    startDate : CommonTypes.Timestamp;
  };

  public type AiTwinSubscriptionPublic = {
    id : Text;
    subscriber : CommonTypes.UserId;
    coachId : Text;
    monthlyFee : Nat;
    status : AiTwinSubscriptionStatus;
    startDate : CommonTypes.Timestamp;
  };

  // --- Monetization ---
  public type CoachClientStatus = { #active; #inactive };

  public type CoachClientRelationship = {
    coachId : CommonTypes.UserId;
    clientId : CommonTypes.UserId;
    var status : CoachClientStatus;
    startDate : CommonTypes.Timestamp;
    monthlyFee : Nat; // seat fee = 1000 (= $10)
  };

  public type CoachClientRelationshipPublic = {
    coachId : CommonTypes.UserId;
    clientId : CommonTypes.UserId;
    status : CoachClientStatus;
    startDate : CommonTypes.Timestamp;
    monthlyFee : Nat;
  };

  public type CoachEarnings = {
    coachId : CommonTypes.UserId;
    monthlyMrr : Nat;        // SaaS fee 9900 + activeSeatCount * 1000
    activeSeatCount : Nat;
    seatFeeRevenue : Nat;    // activeSeatCount * 1000
    transactionFeeRevenue : Nat; // 7.5% of all lease values from accepted offers
    totalRevenue : Nat;
  };

  public type PlatformRevenue = {
    totalMarketplaceFees : Nat;
    totalCoachSaasFees : Nat;
    totalSeatFees : Nat;
    totalVaultRevenue : Nat;
    totalRevenue : Nat;
  };

  // Immutable fee log written when a lease acceptance is recorded
  public type PlatformFeeLog = {
    id : Text;
    leaseAcceptanceId : Nat;
    amount : Nat;            // 7.5% of monthlyPriceCredits
    collectedAt : CommonTypes.Timestamp;
  };
};
