import Map "mo:core/Map";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import CommonTypes "types/common";
import UserTypes "types/users";
import ContribTypes "types/contributions";
import CmsTypes "types/cms";
import UsersMixin "mixins/users-api";
import ContribMixin "mixins/contributions-api";
import CmsMixin "mixins/cms-api";
import LeaderboardMixin "mixins/leaderboard-api";
import MarketplaceMixin "mixins/marketplace-api";
import CredentialsMixin "mixins/credentials-api";
import MarketplaceLib "lib/marketplace";
import CredLib "lib/credentials";
import List "mo:core/List";
import MarketplaceTypes "types/marketplace";
import CredTypes "types/credentials";
import SessionTypes "types/sessions";
import SessionsMixin "mixins/sessions-api";
import VaultTypes "types/vault-aitwin-monetization";
import VaultLib "lib/vault-aitwin-monetization";
import VaultMixin "mixins/vault-aitwin-monetization-api";
import PayTypes "types/payments";
import PayLib "lib/payments";
import PaymentsMixin "mixins/payments-api";
import Stripe "mo:caffeineai-stripe/stripe";

import OutCall "mo:caffeineai-http-outcalls/outcall";
import RatingTypes "types/ratings";
import RatingsLib "lib/ratings";
import RatingsMixin "mixins/ratings-api";
import Migration "migration";




(with migration = Migration.run)
actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Users ---
  let users = Map.empty<CommonTypes.UserId, UserTypes.UserProfile>();
  include UsersMixin(accessControlState, users);

  // --- Contributions ---
  let contributions = List.empty<ContribTypes.Contribution>();
  let nextContributionId = { var value : Nat = 0 };

  // --- Marketplace lease state (declared early for ContribMixin access) ---
  let leaseAcceptances = List.empty<MarketplaceTypes.UserDataLeaseAcceptance>();
  let leaseOffers = Map.empty<MarketplaceTypes.LeaseOfferId, MarketplaceTypes.LeaseOffer>();

  // --- CMS ---
  let categories = Map.empty<CommonTypes.CategoryId, CmsTypes.Category>();
  let messaging = Map.empty<Text, CmsTypes.MessagingEntry>();
  let rewardConfig : CmsTypes.RewardConfig = {
    var baseReward = 100;
    var bronzeMultiplierBps = 10000;
    var silverMultiplierBps = 12000;
    var goldMultiplierBps = 15000;
    var silverThreshold = 10;
    var goldThreshold = 50;
  };
  let nextCategoryId = { var value : Nat = 5 }; // initialized with 5 sample categories

  // --- Seed sample categories ---
  do {
    let now = Time.now();
    let seedCats : [(Nat, Text, Text, Nat, Text, Nat)] = [
      (0, "AI Preferences", "Share your AI tool preferences and usage patterns", 5, "\u{1F916}", 1),
      (1, "Text Generation", "Provide samples and feedback for text generation tasks", 8, "\u{270D}", 2),
      (2, "Opinion Polls", "Share opinions on various topics to help train opinion models", 4, "\u{1F4CA}", 3),
      (3, "Behavior Patterns", "Describe your digital habits and decision-making patterns", 6, "\u{1F9E0}", 4),
      (4, "Data Validation", "Review and validate existing AI training samples", 10, "\u{2714}", 5),
    ];
    for ((id, name, description, rewardRate, icon, displayOrder) in seedCats.values()) {
      categories.add(id, {
        id;
        var name;
        var description;
        var rewardRate;
        var icon;
        var displayOrder;
        var isActive = true;
        createdAt = now;
        var updatedAt = now;
      });
    };
  };

  // --- Seed default messaging ---
  do {
    let now = Time.now();
    let seedMessages : [(Text, Text)] = [
      ("heroHeadline", "Own Your Data. Earn Your Share."),
      ("heroSubheading", "Cognito is the first UBI platform powered by AI training data. Contribute your knowledge, become a shareholder in the AI economy."),
      ("valueProp1", "Your data has real value — stop giving it away for free"),
      ("valueProp2", "Every contribution you make trains the next generation of AI"),
      ("valueProp3", "Grow your stake and earn continuous UBI rewards"),
      ("howItWorksStep1", "Create your Cognito account and become a data shareholder"),
      ("howItWorksStep2", "Choose from active contribution categories and submit your inputs"),
      ("howItWorksStep3", "Our AI team reviews and approves quality contributions"),
      ("howItWorksStep4", "Earn rewards automatically and watch your shareholder stake grow"),
    ];
    for ((key, value) in seedMessages.values()) {
      messaging.add(key, { key; var value; var updatedAt = now });
    };
  };

  include ContribMixin(accessControlState, contributions, users, categories, rewardConfig, nextContributionId, leaseAcceptances, leaseOffers);
  include CmsMixin(accessControlState, categories, messaging, rewardConfig, nextCategoryId);
  include LeaderboardMixin(users, contributions);

  // --- Marketplace ---
  let companyRequests = Map.empty<MarketplaceTypes.CompanyRequestId, MarketplaceTypes.CompanyDataRequest>();
  let anonymizationLogs = List.empty<MarketplaceTypes.AnonymizationLog>();
  let leaseDeclines = List.empty<MarketplaceTypes.LeaseDecline>();
  let companyProfiles = Map.empty<MarketplaceTypes.CompanyId, MarketplaceTypes.CompanyProfile>();
  let companyInvoices = List.empty<MarketplaceTypes.CompanyInvoice>();
  let nextRequestId : MarketplaceLib.Counter = { var value = 0 };
  let nextLeaseOfferId : MarketplaceLib.Counter = { var value = 0 };
  let nextAcceptanceId : MarketplaceLib.Counter = { var value = 0 };
  let nextLogId : MarketplaceLib.Counter = { var value = 0 };
  let nextInvoiceId : MarketplaceLib.Counter = { var value = 0 };
  include MarketplaceMixin(accessControlState, companyRequests, leaseOffers, leaseAcceptances, anonymizationLogs, leaseDeclines, companyProfiles, companyInvoices, nextRequestId, nextLeaseOfferId, nextAcceptanceId, nextLogId, nextInvoiceId);

  // --- Private Sessions (E2E Encrypted) ---
  let sessions = Map.empty<Text, SessionTypes.PrivateSession>();
  let sessionKeys = List.empty<SessionTypes.SessionKey>();
  include SessionsMixin(sessions, sessionKeys);

  // --- Credentials ---
  let credentialClaims = List.empty<CredTypes.CredentialClaim>();
  let verifiedCredentials = List.empty<CredTypes.VerifiedCredential>();
  let credentialTypes = List.fromArray(["Over 18", "Has Master Degree", "Lives in EU", "Verified Professional", "Has PhD"]);
  let nextClaimId : CredLib.Counter = { var value = 0 };
  let nextCredentialId : CredLib.Counter = { var value = 0 };
  let credentialShares : CredLib.CredentialShares = Map.empty<Text, CredTypes.CredentialShareRecord>();
  include CredentialsMixin(accessControlState, credentialClaims, verifiedCredentials, credentialTypes, nextClaimId, nextCredentialId, credentialShares, users);

  // --- Ratings & Public Profiles ---
  let ratings = List.empty<RatingTypes.UserRating>();
  let nextRatingId : RatingsLib.Counter = { var value = 0 };
  include RatingsMixin(accessControlState, users, verifiedCredentials, ratings, nextRatingId);
  // --- Vault, AI Twin & Monetization ---
  let vaultSubscriptions = Map.empty<Text, VaultTypes.VaultSubscription>();
  let vaultEntries = Map.empty<Text, VaultTypes.VaultEntry>();
  let coachProfiles = Map.empty<Text, VaultTypes.CoachProfile>();
  let aiTwinSubscriptions = Map.empty<Text, VaultTypes.AiTwinSubscription>();
  let coachClientRelationships = List.empty<VaultTypes.CoachClientRelationship>();
  let platformFeeLogs = List.empty<VaultTypes.PlatformFeeLog>();
  let vaultEntryCounter : VaultLib.Counter = { var value = 0 };
  let aiTwinSubCounter : VaultLib.Counter = { var value = 0 };
  let platformFeeCounter : VaultLib.Counter = { var value = 0 };

  // --- Payments & Stripe Billing ---
  let stripeCustomers = Map.empty<CommonTypes.UserId, PayTypes.StripeCustomer>();
  let billingRecords = List.empty<PayTypes.BillingRecord>();
  let billingCounter : PayLib.Counter = { var value = 0 };
  // stripeSecretKey is read from environment config at canister init.
  // In production, set via admin or dfx deploy --argument.
  var stripeConfig : Stripe.StripeConfiguration = {
    secretKey = "sk_test_placeholder";
    allowedCountries = ["US", "GB", "CA", "AU", "DE", "FR"];
  };

  // HTTP outcall transform (required by HTTP outcall extension)
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  include VaultMixin(accessControlState, vaultSubscriptions, vaultEntries, coachProfiles, aiTwinSubscriptions, coachClientRelationships, platformFeeLogs, vaultEntryCounter, aiTwinSubCounter, platformFeeCounter, stripeCustomers);
  include PaymentsMixin(accessControlState, stripeCustomers, billingRecords, billingCounter, vaultSubscriptions, aiTwinSubscriptions, stripeConfig, transform);

  // ─── Required Stripe extension functions ──────────────────────────────────────

  // Checks if Stripe is configured (non-placeholder key set)
  public query func isStripeConfigured() : async Bool {
    stripeConfig.secretKey.size() > 0 and not (stripeConfig.secretKey == "sk_test_placeholder");
  };

  // Admin: update Stripe configuration
  public shared ({ caller }) func setStripeConfiguration(
    secretKey : Text,
    allowedCountries : [Text],
  ) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) return #err("Unauthorized: admin only");
    stripeConfig := { secretKey; allowedCountries };
    #ok(());
  };

  // Create a Stripe Checkout session for a given subscription type.
  public shared ({ caller }) func createCheckoutSession(
    req : PayTypes.CheckoutRequest,
  ) : async PayTypes.CheckoutSessionResult {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    await PayLib.createCheckoutSession(stripeConfig, caller, req, transform);
  };

  // Get the status of a Stripe checkout session (used to verify payment completion)
  public shared ({ caller }) func getStripeSessionStatus(
    sessionId : Text,
  ) : async { #ok : Stripe.StripeSessionStatus; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    try {
      let status = await Stripe.getSessionStatus(stripeConfig, sessionId, transform);
      #ok(status);
    } catch (_e) {
      #err("Failed to fetch session status");
    };
  };
};
