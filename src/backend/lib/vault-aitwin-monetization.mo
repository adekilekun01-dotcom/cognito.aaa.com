import CommonTypes "../types/common";
import VaultTypes "../types/vault-aitwin-monetization";
import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";

module {
  // --- State type aliases ---
  public type VaultSubscriptions = Map.Map<Text, VaultTypes.VaultSubscription>;
  public type VaultEntries = Map.Map<Text, VaultTypes.VaultEntry>;
  public type CoachProfiles = Map.Map<Text, VaultTypes.CoachProfile>;
  public type AiTwinSubscriptions = Map.Map<Text, VaultTypes.AiTwinSubscription>;
  public type CoachClientRelationships = List.List<VaultTypes.CoachClientRelationship>;
  public type PlatformFeeLogs = List.List<VaultTypes.PlatformFeeLog>;
  public type Counter = { var value : Nat };

  // --- Vault: subscriptions ---
  let COACH_VAULT_FEE : Nat = 9900;   // $99 in cents
  let USER_VAULT_FEE  : Nat = 499;    // $4.99 in cents
  let SEAT_FEE        : Nat = 1000;   // $10 in cents
  let PLATFORM_FEE_BPS : Nat = 750;   // 7.5% as basis points (out of 10000)

  public func subscribeToVault(
    subscriptions : VaultSubscriptions,
    owner : CommonTypes.UserId,
    vaultType : VaultTypes.VaultType,
    now : CommonTypes.Timestamp,
  ) : Text {
    let existing = findSubscription(subscriptions, owner);
    switch (existing) {
      case (?sub) {
        if (sub.status == #active) Runtime.trap("Active vault subscription already exists");
        sub.status := #active;
        sub.nextBillingDate := now + 30 * 86_400_000_000_000;
        return sub.id;
      };
      case null {};
    };
    let fee = switch (vaultType) { case (#coach) COACH_VAULT_FEE; case (#user) USER_VAULT_FEE };
    let id = owner.toText() # "-vault";
    subscriptions.add(id, {
      id;
      owner;
      vaultType;
      monthlyFee = fee;
      var status : VaultTypes.VaultSubscriptionStatus = #active;
      startDate = now;
      var nextBillingDate = now + 30 * 86_400_000_000_000;
    });
    id;
  };

  public func cancelVaultSubscription(
    subscriptions : VaultSubscriptions,
    owner : CommonTypes.UserId,
  ) : Bool {
    switch (findSubscription(subscriptions, owner)) {
      case null false;
      case (?sub) {
        sub.status := #cancelled;
        true;
      };
    };
  };

  public func getVaultSubscription(
    subscriptions : VaultSubscriptions,
    owner : CommonTypes.UserId,
  ) : ?VaultTypes.VaultSubscriptionPublic {
    switch (findSubscription(subscriptions, owner)) {
      case null null;
      case (?sub) ?vaultSubToPublic(sub);
    };
  };

  // --- Vault: entries ---
  public func createVaultEntry(
    entries : VaultEntries,
    subscriptions : VaultSubscriptions,
    counter : Counter,
    owner : CommonTypes.UserId,
    encryptedData : Text,
    dataHash : Text,
    now : CommonTypes.Timestamp,
  ) : Text {
    assertActiveVault(subscriptions, owner);
    if (encryptedData.size() == 0) Runtime.trap("encryptedData cannot be empty");
    if (dataHash.size() == 0) Runtime.trap("dataHash cannot be empty");
    let id = owner.toText() # "-entry-" # counter.value.toText();
    counter.value += 1;
    entries.add(id, {
      id;
      owner;
      encryptedData;
      dataHash;
      createdAt = now;
      var updatedAt = now;
    });
    id;
  };

  public func getMyVaultEntries(
    entries : VaultEntries,
    owner : CommonTypes.UserId,
  ) : [VaultTypes.VaultEntryPublic] {
    entries.entries()
      .filter(func((_, e)) { Principal.equal(e.owner, owner) })
      .map<(Text, VaultTypes.VaultEntry), VaultTypes.VaultEntryPublic>(func((_, e)) { vaultEntryToPublic(e) })
      .toArray();
  };

  public func deleteVaultEntry(
    entries : VaultEntries,
    owner : CommonTypes.UserId,
    entryId : Text,
  ) : Bool {
    switch (entries.get(entryId)) {
      case null false;
      case (?entry) {
        if (not Principal.equal(entry.owner, owner)) Runtime.trap("Not authorized to delete this entry");
        entries.remove(entryId);
        true;
      };
    };
  };

  // --- AI Twin: coach profiles ---
  public func createCoachProfile(
    profiles : CoachProfiles,
    subscriptions : VaultSubscriptions,
    coach : CommonTypes.UserId,
    displayName : Text,
    specialty : Text,
    bio : Text,
    monthlyFee : Nat,
    now : CommonTypes.Timestamp,
  ) : Text {
    assertActiveVault(subscriptions, coach);
    if (displayName.size() == 0) Runtime.trap("displayName cannot be empty");
    if (specialty.size() == 0) Runtime.trap("specialty cannot be empty");
    let id = coach.toText() # "-coach";
    switch (profiles.get(id)) {
      case (?_) Runtime.trap("Coach profile already exists");
      case null {};
    };
    profiles.add(id, {
      id;
      coach;
      var displayName;
      var specialty;
      var bio;
      var monthlyFee;
      var isActive = true;
      var subscriberCount : Nat = 0;
      var rating : Float = 0.0;
      createdAt = now;
    });
    id;
  };

  public func listActiveCoachProfiles(
    profiles : CoachProfiles,
  ) : [VaultTypes.CoachProfilePublic] {
    profiles.entries()
      .filter(func((_, p)) { p.isActive })
      .map<(Text, VaultTypes.CoachProfile), VaultTypes.CoachProfilePublic>(func((_, p)) { coachProfileToPublic(p) })
      .toArray();
  };

  // --- AI Twin: subscriptions ---
  public func subscribeToAiTwin(
    aiTwinSubs : AiTwinSubscriptions,
    profiles : CoachProfiles,
    counter : Counter,
    subscriber : CommonTypes.UserId,
    coachId : Text,
    now : CommonTypes.Timestamp,
  ) : { #ok : Text; #err : Text } {
    let profile = switch (profiles.get(coachId)) {
      case null return #err("Coach profile not found");
      case (?p) p;
    };
    if (not profile.isActive) return #err("Coach profile is not active");
    // Check not already subscribed
    let alreadySub = aiTwinSubs.entries().find(func((_, s)) {
      Principal.equal(s.subscriber, subscriber) and s.coachId == coachId and s.status == #active
    });
    switch (alreadySub) {
      case (?_) return #err("Already subscribed to this coach");
      case null {};
    };
    let id = subscriber.toText() # "-aitwin-" # counter.value.toText();
    counter.value += 1;
    aiTwinSubs.add(id, {
      id;
      subscriber;
      coachId;
      monthlyFee = profile.monthlyFee;
      var status : VaultTypes.AiTwinSubscriptionStatus = #active;
      startDate = now;
    });
    profile.subscriberCount += 1;
    #ok(id);
  };

  public func cancelAiTwinSubscription(
    aiTwinSubs : AiTwinSubscriptions,
    profiles : CoachProfiles,
    subscriber : CommonTypes.UserId,
    subscriptionId : Text,
  ) : { #ok : (); #err : Text } {
    switch (aiTwinSubs.get(subscriptionId)) {
      case null #err("Subscription not found");
      case (?sub) {
        if (not Principal.equal(sub.subscriber, subscriber)) return #err("Not authorized");
        if (sub.status == #cancelled) return #err("Already cancelled");
        sub.status := #cancelled;
        // Decrement coach subscriber count
        switch (profiles.get(sub.coachId)) {
          case (?p) { if (p.subscriberCount > 0) p.subscriberCount -= 1 };
          case null {};
        };
        #ok(());
      };
    };
  };

  public func getMyAiTwinSubscriptions(
    aiTwinSubs : AiTwinSubscriptions,
    subscriber : CommonTypes.UserId,
  ) : [VaultTypes.AiTwinSubscriptionPublic] {
    aiTwinSubs.entries()
      .filter(func((_, s)) { Principal.equal(s.subscriber, subscriber) })
      .map<(Text, VaultTypes.AiTwinSubscription), VaultTypes.AiTwinSubscriptionPublic>(func((_, s)) { aiTwinSubToPublic(s) })
      .toArray();
  };

  // --- Monetization: coach-client relationships ---
  public func addClientToCoach(
    relationships : CoachClientRelationships,
    subscriptions : VaultSubscriptions,
    coach : CommonTypes.UserId,
    clientId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : { #ok : (); #err : Text } {
    assertActiveVault(subscriptions, coach);
    let existing = relationships.find(func(r) {
      Principal.equal(r.coachId, coach) and Principal.equal(r.clientId, clientId)
    });
    switch (existing) {
      case (?rel) {
        if (rel.status == #active) return #err("Client already active under this coach");
        rel.status := #active;
        return #ok(());
      };
      case null {};
    };
    relationships.add({
      coachId = coach;
      clientId;
      var status : VaultTypes.CoachClientStatus = #active;
      startDate = now;
      monthlyFee = SEAT_FEE;
    });
    #ok(());
  };

  public func removeClientFromCoach(
    relationships : CoachClientRelationships,
    coach : CommonTypes.UserId,
    clientId : CommonTypes.UserId,
  ) : { #ok : (); #err : Text } {
    let existing = relationships.find(func(r) {
      Principal.equal(r.coachId, coach) and Principal.equal(r.clientId, clientId) and r.status == #active
    });
    switch (existing) {
      case null #err("Active client relationship not found");
      case (?rel) {
        rel.status := #inactive;
        #ok(());
      };
    };
  };

  public func getMyClients(
    relationships : CoachClientRelationships,
    coach : CommonTypes.UserId,
  ) : [VaultTypes.CoachClientRelationshipPublic] {
    relationships
      .filter(func(r) { Principal.equal(r.coachId, coach) and r.status == #active })
      .map<VaultTypes.CoachClientRelationship, VaultTypes.CoachClientRelationshipPublic>(coachClientToPublic)
      .toArray();
  };

  // --- Monetization: earnings & revenue ---
  public func getCoachEarnings(
    relationships : CoachClientRelationships,
    subscriptions : VaultSubscriptions,
    feeLogs : PlatformFeeLogs,
    coachId : CommonTypes.UserId,
  ) : VaultTypes.CoachEarnings {
    let activeSeatCount = relationships
      .filter(func(r) { Principal.equal(r.coachId, coachId) and r.status == #active })
      .size();
    let seatFeeRevenue = activeSeatCount * SEAT_FEE;
    // SaaS fee included only if coach has an active vault subscription
    let hasActiveSub = switch (findSubscription(subscriptions, coachId)) {
      case (?sub) sub.status == #active;
      case null false;
    };
    let saasFee = if (hasActiveSub) COACH_VAULT_FEE else 0;
    // Transaction fee revenue: sum of fee log amounts associated with this coach's acceptance (approximated as all platform fees for simplicity — per-coach breakdown requires cross-domain linkage)
    let transactionFeeRevenue = feeLogs
      .foldLeft(0, func(acc : Nat, log) { acc + log.amount });
    let monthlyMrr = saasFee + seatFeeRevenue;
    {
      coachId;
      monthlyMrr;
      activeSeatCount;
      seatFeeRevenue;
      transactionFeeRevenue;
      totalRevenue = monthlyMrr + transactionFeeRevenue;
    };
  };

  public func getPlatformRevenue(
    subscriptions : VaultSubscriptions,
    relationships : CoachClientRelationships,
    feeLogs : PlatformFeeLogs,
  ) : VaultTypes.PlatformRevenue {
    // Coach SaaS fees: all active coach vault subscriptions
    let totalCoachSaasFees = subscriptions.entries()
      .filter(func((_, s)) { s.vaultType == #coach and s.status == #active })
      .foldLeft(0, func(acc : Nat, _) { acc + COACH_VAULT_FEE });
    // User vault revenue
    let totalVaultRevenue = subscriptions.entries()
      .filter(func((_, s)) { s.vaultType == #user and s.status == #active })
      .foldLeft(0, func(acc : Nat, _) { acc + USER_VAULT_FEE });
    // Seat fees
    let totalSeatFees = relationships
      .filter(func(r) { r.status == #active })
      .foldLeft(0, func(acc : Nat, r) { acc + r.monthlyFee });
    // Marketplace transaction fees
    let totalMarketplaceFees = feeLogs
      .foldLeft(0, func(acc : Nat, l) { acc + l.amount });
    {
      totalMarketplaceFees;
      totalCoachSaasFees;
      totalSeatFees;
      totalVaultRevenue;
      totalRevenue = totalCoachSaasFees + totalVaultRevenue + totalSeatFees + totalMarketplaceFees;
    };
  };

  // --- Platform fee logging (called from marketplace acceptance) ---
  public func recordPlatformFee(
    feeLogs : PlatformFeeLogs,
    counter : Counter,
    leaseAcceptanceId : Nat,
    leaseMonthlyCredits : Nat,
    now : CommonTypes.Timestamp,
  ) : Text {
    let amount = leaseMonthlyCredits * PLATFORM_FEE_BPS / 10000;
    let id = "fee-" # counter.value.toText();
    counter.value += 1;
    feeLogs.add({
      id;
      leaseAcceptanceId;
      amount;
      collectedAt = now;
    });
    id;
  };

  // --- Private helpers ---
  func findSubscription(
    subscriptions : VaultSubscriptions,
    owner : CommonTypes.UserId,
  ) : ?VaultTypes.VaultSubscription {
    let key = owner.toText() # "-vault";
    subscriptions.get(key);
  };

  func assertActiveVault(
    subscriptions : VaultSubscriptions,
    owner : CommonTypes.UserId,
  ) {
    switch (findSubscription(subscriptions, owner)) {
      case (?sub) { if (sub.status != #active) Runtime.trap("Active vault subscription required") };
      case null Runtime.trap("Vault subscription required");
    };
  };

  func vaultSubToPublic(s : VaultTypes.VaultSubscription) : VaultTypes.VaultSubscriptionPublic {
    { s with status = s.status; nextBillingDate = s.nextBillingDate };
  };

  func vaultEntryToPublic(e : VaultTypes.VaultEntry) : VaultTypes.VaultEntryPublic {
    { e with updatedAt = e.updatedAt };
  };

  func coachProfileToPublic(p : VaultTypes.CoachProfile) : VaultTypes.CoachProfilePublic {
    {
      id = p.id; coach = p.coach; displayName = p.displayName;
      specialty = p.specialty; bio = p.bio; monthlyFee = p.monthlyFee;
      isActive = p.isActive; subscriberCount = p.subscriberCount;
      rating = p.rating; createdAt = p.createdAt;
    };
  };

  func aiTwinSubToPublic(s : VaultTypes.AiTwinSubscription) : VaultTypes.AiTwinSubscriptionPublic {
    { s with status = s.status };
  };

  func coachClientToPublic(r : VaultTypes.CoachClientRelationship) : VaultTypes.CoachClientRelationshipPublic {
    { r with status = r.status };
  };
};
