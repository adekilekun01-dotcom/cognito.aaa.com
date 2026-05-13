import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import VaultTypes "../types/vault-aitwin-monetization";
import VaultLib "../lib/vault-aitwin-monetization";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import PayLib "../lib/payments";
import PayTypes "../types/payments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  vaultSubscriptions : VaultLib.VaultSubscriptions,
  vaultEntries : VaultLib.VaultEntries,
  coachProfiles : VaultLib.CoachProfiles,
  aiTwinSubscriptions : VaultLib.AiTwinSubscriptions,
  coachClientRelationships : VaultLib.CoachClientRelationships,
  platformFeeLogs : VaultLib.PlatformFeeLogs,
  vaultEntryCounter : VaultLib.Counter,
  aiTwinSubCounter : VaultLib.Counter,
  platformFeeCounter : VaultLib.Counter,
  stripeCustomers : PayLib.StripeCustomers,
) {

  // ─── Vault: Subscriptions ───────────────────────────────────────────────

  public shared ({ caller }) func subscribeToVault(
    vaultType : VaultTypes.VaultType,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    // Gate access: user must have an active paid billing status
    if (not PayLib.hasPaidAccess(stripeCustomers, caller)) return #err("Payment required: please complete checkout before activating your Vault");
    let id = VaultLib.subscribeToVault(vaultSubscriptions, caller, vaultType, Time.now());
    #ok(id);
  };

  public shared ({ caller }) func cancelVaultSubscription() : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    if (VaultLib.cancelVaultSubscription(vaultSubscriptions, caller)) #ok(()) else #err("No vault subscription found");
  };

  public shared query ({ caller }) func getMyVaultSubscription() : async ?VaultTypes.VaultSubscriptionPublic {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    VaultLib.getVaultSubscription(vaultSubscriptions, caller);
  };

  // ─── Vault: Entries ─────────────────────────────────────────────────────

  public shared ({ caller }) func createVaultEntry(
    encryptedData : Text,
    dataHash : Text,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    let id = VaultLib.createVaultEntry(
      vaultEntries, vaultSubscriptions, vaultEntryCounter,
      caller, encryptedData, dataHash, Time.now()
    );
    #ok(id);
  };

  public shared query ({ caller }) func getMyVaultEntries() : async [VaultTypes.VaultEntryPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    VaultLib.getMyVaultEntries(vaultEntries, caller);
  };

  public shared ({ caller }) func deleteVaultEntry(
    entryId : Text,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    if (VaultLib.deleteVaultEntry(vaultEntries, caller, entryId)) #ok(()) else #err("Entry not found");
  };

  // ─── AI Twin: Coach Profiles ─────────────────────────────────────────────

  public shared ({ caller }) func createCoachProfile(
    displayName : Text,
    specialty : Text,
    bio : Text,
    monthlyFee : Nat,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    let id = VaultLib.createCoachProfile(
      coachProfiles, vaultSubscriptions, caller,
      displayName, specialty, bio, monthlyFee, Time.now()
    );
    #ok(id);
  };

  public shared query func listActiveCoachProfiles() : async [VaultTypes.CoachProfilePublic] {
    VaultLib.listActiveCoachProfiles(coachProfiles);
  };

  // ─── AI Twin: Subscriptions ──────────────────────────────────────────────

  public shared ({ caller }) func subscribeToAiTwin(
    coachId : Text,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    // Gate access: user must have completed checkout for AI Twin
    if (not PayLib.hasPaidAccess(stripeCustomers, caller)) return #err("Payment required: please complete checkout before subscribing to an AI Twin");
    VaultLib.subscribeToAiTwin(
      aiTwinSubscriptions, coachProfiles, aiTwinSubCounter,
      caller, coachId, Time.now()
    );
  };

  public shared ({ caller }) func cancelAiTwinSubscription(
    subscriptionId : Text,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    VaultLib.cancelAiTwinSubscription(aiTwinSubscriptions, coachProfiles, caller, subscriptionId);
  };

  public shared query ({ caller }) func getMyAiTwinSubscriptions() : async [VaultTypes.AiTwinSubscriptionPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    VaultLib.getMyAiTwinSubscriptions(aiTwinSubscriptions, caller);
  };

  // ─── Monetization: Coach-Client Relationships ───────────────────────────

  public shared ({ caller }) func addClientToCoach(
    clientId : CommonTypes.UserId,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    VaultLib.addClientToCoach(coachClientRelationships, vaultSubscriptions, caller, clientId, Time.now());
  };

  public shared ({ caller }) func removeClientFromCoach(
    clientId : CommonTypes.UserId,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    VaultLib.removeClientFromCoach(coachClientRelationships, caller, clientId);
  };

  public shared query ({ caller }) func getMyClients() : async [VaultTypes.CoachClientRelationshipPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    VaultLib.getMyClients(coachClientRelationships, caller);
  };

  // ─── Monetization: Earnings & Revenue ───────────────────────────────────

  public shared query ({ caller }) func getCoachEarnings(
    coachId : CommonTypes.UserId,
  ) : async VaultTypes.CoachEarnings {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    VaultLib.getCoachEarnings(coachClientRelationships, vaultSubscriptions, platformFeeLogs, coachId);
  };

  public shared query ({ caller }) func getPlatformRevenue() : async VaultTypes.PlatformRevenue {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized: admin only");
    VaultLib.getPlatformRevenue(vaultSubscriptions, coachClientRelationships, platformFeeLogs);
  };
};
