import CommonTypes "common";

module {
  // Billing status for all subscription types
  public type SubscriptionBillingStatus = {
    #active;
    #cancelled;     // user cancelled; access continues to period end
    #payment_failed;
    #past_due;
  };

  // What kind of subscription this billing record tracks
  public type SubscriptionType = {
    #coachVault;    // $99/month coach SaaS fee
    #userVault;     // $4.99/month user vault
    #aiTwin;        // $50/month AI Twin subscription
    #clientSeat;    // $10/month per client seat
  };

  // Immutable record of a billing event
  public type BillingRecord = {
    id : Text;
    userId : CommonTypes.UserId;
    subscriptionType : SubscriptionType;
    amount : Nat;           // in cents
    currency : Text;        // e.g. "usd"
    stripeChargeId : Text;  // Stripe charge/invoice ID
    stripeSessionId : Text; // Stripe checkout session ID
    status : BillingRecordStatus;
    timestamp : CommonTypes.Timestamp;
    // Optional reference ID linking to the subscription
    subscriptionRef : Text;
  };

  public type BillingRecordStatus = {
    #paid;
    #failed;
    #refunded;
    #pending;
  };

  // Stripe customer + payment method info per user
  public type StripeCustomer = {
    userId : CommonTypes.UserId;
    stripeCustomerId : Text;
    var stripeSubscriptionId : Text; // most recent subscription ID
    var last4 : Text;
    var brand : Text;        // visa, mastercard, etc.
    var expMonth : Nat;
    var expYear : Nat;
    var billingStatus : SubscriptionBillingStatus;
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public type StripeCustomerPublic = {
    userId : CommonTypes.UserId;
    stripeCustomerId : Text;
    last4 : Text;
    brand : Text;
    expMonth : Nat;
    expYear : Nat;
    billingStatus : SubscriptionBillingStatus;
  };

  // Request payload for creating a checkout session
  public type CheckoutRequest = {
    subscriptionType : SubscriptionType;
    successUrl : Text;
    cancelUrl : Text;
    // For aiTwin: the coach profile ID
    coachId : ?Text;
  };

  // Result returned to frontend to redirect to Stripe
  public type CheckoutSessionResult = {
    #ok : { sessionUrl : Text; sessionId : Text };
    #err : Text;
  };

  // Parsed Stripe webhook event variants we care about
  public type WebhookEventType = {
    #subscriptionCreated;
    #invoicePaid;
    #invoicePaymentFailed;
    #subscriptionDeleted;
    #unknown;
  };
};
