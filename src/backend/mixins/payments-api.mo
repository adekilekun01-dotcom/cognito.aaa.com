import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import PayTypes "../types/payments";
import VaultTypes "../types/vault-aitwin-monetization";
import PayLib "../lib/payments";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";

mixin (
  accessControlState : AccessControl.AccessControlState,
  stripeCustomers : PayLib.StripeCustomers,
  billingRecords : PayLib.BillingRecords,
  billingCounter : PayLib.Counter,
  vaultSubscriptions : Map.Map<Text, VaultTypes.VaultSubscription>,
  aiTwinSubscriptions : Map.Map<Text, VaultTypes.AiTwinSubscription>,
  stripeConfig : Stripe.StripeConfiguration,
  transformFn : OutCall.Transform,
) {

  // Transform function required by HTTP outcalls — must be a shared query
  // NOTE: transform is declared in main.mo as a direct actor function (required by Caffeine Stripe extension rules).;

  // ─── Checkout ───────────────────────────────────────────────────────────

  // Called by frontend after a successful Stripe redirect to record the session
  public shared ({ caller }) func confirmCheckoutSession(
    sessionId : Text,
    subscriptionType : PayTypes.SubscriptionType,
    subscriptionRef : Text,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    if (sessionId.size() == 0) return #err("sessionId cannot be empty");
    // Record the confirmed billing event
    ignore PayLib.recordBillingEvent(
      billingRecords, billingCounter,
      caller, subscriptionType,
      PayLib.priceForType(subscriptionType),
      "", sessionId, #paid, subscriptionRef,
      Time.now()
    );
    #ok(());
  };

  // ─── Billing history ────────────────────────────────────────────────────

  public shared query ({ caller }) func getMyBillingHistory() : async [PayTypes.BillingRecord] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    PayLib.getBillingHistoryForUser(billingRecords, caller);
  };

  // Admin: get billing history for any user
  public shared query ({ caller }) func getBillingHistoryForUser(
    userId : CommonTypes.UserId,
  ) : async [PayTypes.BillingRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized: admin only");
    PayLib.getBillingHistoryForUser(billingRecords, userId);
  };

  // ─── Payment method ──────────────────────────────────────────────────────

  public shared query ({ caller }) func getMyPaymentMethod() : async ?PayTypes.StripeCustomerPublic {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    PayLib.getStripeCustomer(stripeCustomers, caller);
  };

  // Store / update Stripe customer + payment method after a successful checkout
  public shared ({ caller }) func savePaymentMethod(
    stripeCustomerId : Text,
    stripeSubscriptionId : Text,
    last4 : Text,
    brand : Text,
    expMonth : Nat,
    expYear : Nat,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    PayLib.upsertStripeCustomer(
      stripeCustomers, caller,
      stripeCustomerId, stripeSubscriptionId,
      last4, brand, expMonth, expYear,
      Time.now()
    );
    #ok(());
  };

  // ─── Cancel subscription ─────────────────────────────────────────────────

  // Marks a subscription as cancelled in local state (access continues to period end).
  // Actual Stripe cancellation is triggered from the frontend using the Stripe customer portal URL.
  public shared ({ caller }) func cancelSubscription(
    subscriptionType : PayTypes.SubscriptionType,
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    PayLib.updateBillingStatus(stripeCustomers, caller, #cancelled, Time.now());
    // Mark vault subscription as cancelled if appropriate
    switch subscriptionType {
      case (#coachVault or #userVault) {
        let key = caller.toText() # "-vault";
        switch (vaultSubscriptions.get(key)) {
          case (?sub) { sub.status := #cancelled };
          case null {};
        };
      };
      case (#aiTwin) {
        aiTwinSubscriptions.entries().forEach(func((_, sub)) {
          if (Principal.equal(sub.subscriber, caller) and sub.status == #active) {
            sub.status := #cancelled;
          };
        });
      };
      case (#clientSeat) {}; // handled via removeClientFromCoach
    };
    #ok(());
  };

  // ─── Stripe Customer Portal ──────────────────────────────────────────────

  // Creates a Stripe Billing Portal session so users can manage their
  // subscriptions, update payment methods, and view invoices directly in Stripe.
  public shared ({ caller }) func createPortalSession(
    returnUrl : Text,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    // Retrieve the Stripe customer ID for this user
    let customerIdOpt = switch (PayLib.getStripeCustomer(stripeCustomers, caller)) {
      case null return #err("No Stripe customer found for this account");
      case (?c) c.stripeCustomerId;
    };
    // Build the Stripe Billing Portal session via HTTP outcall
    let requestBody =
      "customer=" # customerIdOpt #
      "&return_url=" # returnUrl;
    let headers = [
      { name = "authorization"; value = "Bearer " # stripeConfig.secretKey },
      { name = "content-type"; value = "application/x-www-form-urlencoded" },
    ];
    try {
      let response = await OutCall.httpPostRequest(
        "https://api.stripe.com/v1/billing_portal/sessions",
        headers,
        requestBody,
        transformFn,
      );
      let url = extractPortalUrl(response);
      if (url.size() == 0) return #err("Failed to extract portal URL from Stripe response");
      #ok(url);
    } catch (_e) {
      #err("Failed to create Stripe portal session");
    };
  };

  // ─── Stripe Webhook ──────────────────────────────────────────────────────

  // Receives Stripe webhook events (called by backend webhook relay or admin).
  // In production, signature verification should be handled at the ingress layer.
  public shared ({ caller }) func processStripeWebhook(
    payload : Text,
    _signature : Text,
  ) : async { #ok : (); #err : Text } {
    // Only the canister controller or an admin may push webhook events
    if (not (caller.isController() or AccessControl.isAdmin(accessControlState, caller))) {
      return #err("Unauthorized");
    };
    let eventType = PayLib.parseWebhookEventType(payload);
    PayLib.processWebhookEvent(
      stripeCustomers, billingRecords,
      vaultSubscriptions, aiTwinSubscriptions,
      billingCounter, eventType, payload, Time.now()
    );
    #ok(());
  };

  // ─── Private helpers ─────────────────────────────────────────────────────
  func extractPortalUrl(json : Text) : Text {
    let patterns = ["\"url\":\"", "\"url\": \""];
    for (pattern in patterns.values()) {
      if (json.contains(#text pattern)) {
        let parts = json.split(#text pattern);
        switch (parts.next()) {
          case (null) {};
          case (?_) {
            switch (parts.next()) {
              case (?after) {
                switch (after.split(#text "\"").next()) {
                  case (?value) { if (value.size() > 0) return value };
                  case null {};
                };
              };
              case null {};
            };
          };
        };
      };
    };
    "";
  };
};
