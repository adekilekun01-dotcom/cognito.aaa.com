import CommonTypes "../types/common";
import PayTypes "../types/payments";
import VaultTypes "../types/vault-aitwin-monetization";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Nat "mo:core/Nat";

module {
  // --- State type aliases ---
  public type StripeCustomers = Map.Map<Principal, PayTypes.StripeCustomer>;
  public type BillingRecords  = List.List<PayTypes.BillingRecord>;
  public type Counter = { var value : Nat };

  // Subscription price in cents per type
  let PRICE_COACH_VAULT  : Nat = 9900;  // $99.00
  let PRICE_USER_VAULT   : Nat = 499;   // $4.99
  let PRICE_AITWIN       : Nat = 5000;  // $50.00
  let PRICE_CLIENT_SEAT  : Nat = 1000;  // $10.00

  public func priceForType(t : PayTypes.SubscriptionType) : Nat {
    switch t {
      case (#coachVault)  PRICE_COACH_VAULT;
      case (#userVault)   PRICE_USER_VAULT;
      case (#aiTwin)      PRICE_AITWIN;
      case (#clientSeat)  PRICE_CLIENT_SEAT;
    };
  };

  public func labelForType(t : PayTypes.SubscriptionType) : (Text, Text) {
    // Returns (product name, description)
    switch t {
      case (#coachVault)  ("Cognito Coach Vault", "Monthly SaaS fee for coach vault access ($99/mo)");
      case (#userVault)   ("Cognito Secure Vault", "Monthly subscription for encrypted secure vault ($4.99/mo)");
      case (#aiTwin)      ("Cognito AI Twin Subscription", "Monthly subscription to a coach AI Twin ($50/mo)");
      case (#clientSeat)  ("Cognito Coach Seat", "Monthly per-client seat fee for coach platform ($10/mo)");
    };
  };

  // --- Checkout session creation ---
  public func createCheckoutSession(
    stripeConfig : Stripe.StripeConfiguration,
    caller : Principal,
    req : PayTypes.CheckoutRequest,
    transform : OutCall.Transform,
  ) : async PayTypes.CheckoutSessionResult {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    let price = priceForType(req.subscriptionType);
    let (name, desc) = labelForType(req.subscriptionType);
    let items : [Stripe.ShoppingItem] = [{
      currency = "usd";
      productName = name;
      productDescription = desc;
      priceInCents = price;
      quantity = 1;
    }];
    try {
      let sessionJson = await Stripe.createCheckoutSession(
        stripeConfig, caller, items, req.successUrl, req.cancelUrl, transform
      );
      let sessionId = extractJsonField(sessionJson, "id");
      let sessionUrl = extractJsonField(sessionJson, "url");
      #ok({ sessionUrl; sessionId });
    } catch (_e) {
      #err("Failed to create Stripe checkout session");
    };
  };

  // --- Billing records ---
  public func recordBillingEvent(
    records : BillingRecords,
    counter : Counter,
    userId : Principal,
    subscriptionType : PayTypes.SubscriptionType,
    amount : Nat,
    stripeChargeId : Text,
    stripeSessionId : Text,
    status : PayTypes.BillingRecordStatus,
    subscriptionRef : Text,
    now : CommonTypes.Timestamp,
  ) : Text {
    let id = "bill-" # counter.value.toText();
    counter.value += 1;
    records.add({
      id;
      userId;
      subscriptionType;
      amount;
      currency = "usd";
      stripeChargeId;
      stripeSessionId;
      status;
      timestamp = now;
      subscriptionRef;
    });
    id;
  };

  public func getBillingHistoryForUser(
    records : BillingRecords,
    userId : Principal,
  ) : [PayTypes.BillingRecord] {
    records
      .filter(func(r) { Principal.equal(r.userId, userId) })
      .toArray();
  };

  // --- Customer / payment method management ---
  public func upsertStripeCustomer(
    customers : StripeCustomers,
    userId : Principal,
    stripeCustomerId : Text,
    stripeSubscriptionId : Text,
    last4 : Text,
    brand : Text,
    expMonth : Nat,
    expYear : Nat,
    now : CommonTypes.Timestamp,
  ) {
    switch (customers.get(userId)) {
      case (?existing) {
        existing.stripeSubscriptionId := stripeSubscriptionId;
        existing.last4 := last4;
        existing.brand := brand;
        existing.expMonth := expMonth;
        existing.expYear := expYear;
        existing.billingStatus := #active;
        existing.updatedAt := now;
      };
      case null {
        customers.add(userId, {
          userId;
          stripeCustomerId;
          var stripeSubscriptionId;
          var last4;
          var brand;
          var expMonth;
          var expYear;
          var billingStatus : PayTypes.SubscriptionBillingStatus = #active;
          createdAt = now;
          var updatedAt = now;
        });
      };
    };
  };

  public func getStripeCustomer(
    customers : StripeCustomers,
    userId : Principal,
  ) : ?PayTypes.StripeCustomerPublic {
    switch (customers.get(userId)) {
      case null null;
      case (?c) ?customerToPublic(c);
    };
  };

  public func updateBillingStatus(
    customers : StripeCustomers,
    userId : Principal,
    status : PayTypes.SubscriptionBillingStatus,
    now : CommonTypes.Timestamp,
  ) {
    switch (customers.get(userId)) {
      case null {};
      case (?c) {
        c.billingStatus := status;
        c.updatedAt := now;
      };
    };
  };

  // --- Stripe webhook processing ---
  // Parses the event type from a Stripe webhook payload
  public func parseWebhookEventType(payload : Text) : PayTypes.WebhookEventType {
    if (payload.contains(#text "\"type\":\"customer.subscription.created\"") or
        payload.contains(#text "\"type\": \"customer.subscription.created\"")) {
      #subscriptionCreated;
    } else if (payload.contains(#text "\"type\":\"invoice.paid\"") or
               payload.contains(#text "\"type\": \"invoice.paid\"")) {
      #invoicePaid;
    } else if (payload.contains(#text "\"type\":\"invoice.payment_failed\"") or
               payload.contains(#text "\"type\": \"invoice.payment_failed\"")) {
      #invoicePaymentFailed;
    } else if (payload.contains(#text "\"type\":\"customer.subscription.deleted\"") or
               payload.contains(#text "\"type\": \"customer.subscription.deleted\"")) {
      #subscriptionDeleted;
    } else {
      #unknown;
    };
  };

  // Handles a Stripe webhook event — updates billing status, records billing events
  public func processWebhookEvent(
    customers : StripeCustomers,
    records : BillingRecords,
    vaultSubscriptions : Map.Map<Text, VaultTypes.VaultSubscription>,
    aiTwinSubscriptions : Map.Map<Text, VaultTypes.AiTwinSubscription>,
    billingCounter : Counter,
    eventType : PayTypes.WebhookEventType,
    payload : Text,
    now : CommonTypes.Timestamp,
  ) {
    switch eventType {
      case (#invoicePaid) {
        // Extract customer ID and charge ID from the payload
        let customerId = extractJsonField(payload, "customer");
        let chargeId = extractJsonField(payload, "charge");
        let amountPaid = extractJsonFieldNat(payload, "amount_paid");
        // Find user by stripe customer ID
        switch (findUserByStripeCustomer(customers, customerId)) {
          case null {};
          case (?userId) {
            updateBillingStatus(customers, userId, #active, now);
            // Record the billing event
            ignore recordBillingEvent(
              records, billingCounter,
              userId, #coachVault, // generic — actual type from subscription context
              amountPaid, chargeId, "", #paid, customerId, now
            );
            // Reactivate vault subscription if it was past_due/payment_failed
            reactivateVaultIfNeeded(vaultSubscriptions, userId, now);
          };
        };
      };
      case (#invoicePaymentFailed) {
        let customerId = extractJsonField(payload, "customer");
        switch (findUserByStripeCustomer(customers, customerId)) {
          case null {};
          case (?userId) {
            updateBillingStatus(customers, userId, #payment_failed, now);
            // Suspend the vault subscription
            suspendVaultOnFailure(vaultSubscriptions, userId);
          };
        };
      };
      case (#subscriptionDeleted) {
        let customerId = extractJsonField(payload, "customer");
        switch (findUserByStripeCustomer(customers, customerId)) {
          case null {};
          case (?userId) {
            updateBillingStatus(customers, userId, #cancelled, now);
            // Cancel vault subscription at end of period
            cancelVaultGracefully(vaultSubscriptions, userId);
            // Cancel all AI twin subscriptions
            cancelAiTwinSubscriptionsForUser(aiTwinSubscriptions, userId);
          };
        };
      };
      case (#subscriptionCreated or #unknown) {};
    };
  };

  // Check if a user has an active (paid) billing status before granting access
  public func hasPaidAccess(
    customers : StripeCustomers,
    userId : Principal,
  ) : Bool {
    switch (customers.get(userId)) {
      case null false;
      case (?c) c.billingStatus == #active or c.billingStatus == #cancelled;
      // cancelled = period continues until end of billing cycle
    };
  };

  // --- Private helpers ---
  func findUserByStripeCustomer(
    customers : StripeCustomers,
    stripeCustomerId : Text,
  ) : ?Principal {
    switch (customers.entries().find(func((_, c)) { c.stripeCustomerId == stripeCustomerId })) {
      case (?(p, _)) ?p;
      case null null;
    };
  };

  func reactivateVaultIfNeeded(
    vaultSubscriptions : Map.Map<Text, VaultTypes.VaultSubscription>,
    userId : Principal,
    now : CommonTypes.Timestamp,
  ) {
    let key = userId.toText() # "-vault";
    switch (vaultSubscriptions.get(key)) {
      case (?sub) {
        if (sub.status == #suspended) {
          sub.status := #active;
          sub.nextBillingDate := now + 30 * 86_400_000_000_000;
        };
      };
      case null {};
    };
  };

  func suspendVaultOnFailure(
    vaultSubscriptions : Map.Map<Text, VaultTypes.VaultSubscription>,
    userId : Principal,
  ) {
    let key = userId.toText() # "-vault";
    switch (vaultSubscriptions.get(key)) {
      case (?sub) {
        if (sub.status == #active) sub.status := #suspended;
      };
      case null {};
    };
  };

  func cancelVaultGracefully(
    vaultSubscriptions : Map.Map<Text, VaultTypes.VaultSubscription>,
    userId : Principal,
  ) {
    let key = userId.toText() # "-vault";
    switch (vaultSubscriptions.get(key)) {
      case (?sub) { sub.status := #cancelled };
      case null {};
    };
  };

  func cancelAiTwinSubscriptionsForUser(
    aiTwinSubscriptions : Map.Map<Text, VaultTypes.AiTwinSubscription>,
    userId : Principal,
  ) {
    aiTwinSubscriptions.entries().forEach(func((_, sub)) {
      if (Principal.equal(sub.subscriber, userId) and sub.status == #active) {
        sub.status := #cancelled;
      };
    });
  };

  // Simple JSON field extractor (for well-structured Stripe JSON)
  func extractJsonField(json : Text, field : Text) : Text {
    let patterns = ["\"" # field # "\":\"", "\"" # field # "\": \""];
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

  // Extract a numeric JSON field value
  func extractJsonFieldNat(json : Text, field : Text) : Nat {
    let patterns = ["\"" # field # "\":", "\"" # field # "\": "];
    for (pattern in patterns.values()) {
      if (json.contains(#text pattern)) {
        let parts = json.split(#text pattern);
        switch (parts.next()) {
          case (null) {};
          case (?_) {
            switch (parts.next()) {
              case (?after) {
                // take until comma or brace
                let numStr = after.split(#text ",").next();
                switch (numStr) {
                  case (?raw) {
                    let trimmed = raw.replace(#char ' ', "").replace(#char '}', "").replace(#char '\n', "");
                    switch (Nat.fromText(trimmed)) {
                      case (?n) return n;
                      case null {};
                    };
                  };
                  case null {};
                };
              };
              case null {};
            };
          };
        };
      };
    };
    0;
  };

  func customerToPublic(c : PayTypes.StripeCustomer) : PayTypes.StripeCustomerPublic {
    {
      userId = c.userId;
      stripeCustomerId = c.stripeCustomerId;
      last4 = c.last4;
      brand = c.brand;
      expMonth = c.expMonth;
      expYear = c.expYear;
      billingStatus = c.billingStatus;
    };
  };
};
