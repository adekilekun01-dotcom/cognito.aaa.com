import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import MarketplaceTypes "../types/marketplace";
import MarketplaceLib "../lib/marketplace";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

mixin (
  accessControlState : AccessControl.AccessControlState,
  companyRequests : MarketplaceLib.CompanyRequests,
  leaseOffers : MarketplaceLib.LeaseOffers,
  leaseAcceptances : MarketplaceLib.LeaseAcceptances,
  anonymizationLogs : MarketplaceLib.AnonymizationLogs,
  leaseDeclines : MarketplaceLib.LeaseDeclines,
  companyProfiles : MarketplaceLib.CompanyProfiles,
  companyInvoices : MarketplaceLib.CompanyInvoices,
  nextRequestId : MarketplaceLib.Counter,
  nextOfferId : MarketplaceLib.Counter,
  nextAcceptanceId : MarketplaceLib.Counter,
  nextLogId : MarketplaceLib.Counter,
  nextInvoiceId : MarketplaceLib.Counter,
) {
  // --- Company registration ---
  public shared ({ caller }) func registerCompany(
    companyName : Text,
    contactEmail : Text,
    industry : Text,
    website : Text,
  ) : async { #ok; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    MarketplaceLib.registerCompany(companyProfiles, caller, companyName, contactEmail, industry, website, Time.now());
  };

  public shared query ({ caller }) func getMyCompanyProfile() : async ?MarketplaceTypes.CompanyProfilePublic {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.getCompanyProfile(companyProfiles, caller);
  };

  // --- Admin company management ---
  public shared query ({ caller }) func adminListCompanies() : async [MarketplaceTypes.CompanyProfilePublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized: admin only");
    MarketplaceLib.adminListCompanyProfiles(companyProfiles);
  };

  public shared ({ caller }) func adminUpdateCompanyStatus(
    companyId : MarketplaceTypes.CompanyId,
    status : MarketplaceTypes.CompanyProfileStatus,
  ) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) return #err("Unauthorized: admin only");
    MarketplaceLib.adminUpdateCompanyStatus(companyProfiles, companyId, status);
  };

  // --- Company lease request submission (full portal flow) ---
  public shared ({ caller }) func submitCompanyLeaseRequest(
    companyName : Text,
    dataTypes : [Text],
    monthlyPriceCredits : Nat,
    durationDays : Nat,
    description : Text,
    targetCohortSize : Nat,
    compensationPerUser : Nat,
    privacyAssuranceStatement : Text,
    useCase : Text,
    requestedDataTypes : [Text],
  ) : async { #ok : MarketplaceTypes.CompanyRequestId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    MarketplaceLib.createCompanyLeaseRequest(
      companyRequests, companyProfiles, nextRequestId, caller,
      companyName, dataTypes, monthlyPriceCredits, durationDays, description,
      targetCohortSize, compensationPerUser, privacyAssuranceStatement,
      useCase, requestedDataTypes, Time.now()
    );
  };

  // --- Lease stats ---
  public shared query ({ caller }) func getCompanyLeaseStats(
    requestId : MarketplaceTypes.CompanyRequestId,
  ) : async ?MarketplaceTypes.CompanyLeaseStatsPublic {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.getCompanyLeaseStats(companyRequests, leaseOffers, leaseAcceptances, leaseDeclines, companyInvoices, requestId);
  };

  // --- Invoice management ---
  public shared query ({ caller }) func getCompanyInvoices() : async [MarketplaceTypes.CompanyInvoicePublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.getCompanyInvoices(companyInvoices, companyRequests, caller);
  };

  public shared query ({ caller }) func downloadInvoice(
    invoiceId : MarketplaceTypes.CompanyInvoiceId,
  ) : async ?MarketplaceTypes.CompanyInvoicePublic {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.downloadInvoice(companyInvoices, companyRequests, caller, invoiceId);
  };

  // --- Lease renewal ---
  public shared ({ caller }) func requestLeaseRenewal(
    originalRequestId : MarketplaceTypes.CompanyRequestId,
    updatedCompanyName : ?Text,
    updatedDataTypes : ?[Text],
    updatedMonthlyPriceCredits : ?Nat,
    updatedDurationDays : ?Nat,
    updatedDescription : ?Text,
    updatedTargetCohortSize : ?Nat,
    updatedCompensationPerUser : ?Nat,
    updatedPrivacyAssuranceStatement : ?Text,
    updatedUseCase : ?Text,
    updatedRequestedDataTypes : ?[Text],
  ) : async { #ok : MarketplaceTypes.CompanyRequestId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    MarketplaceLib.requestLeaseRenewal(
      companyRequests, nextRequestId, caller,
      originalRequestId,
      updatedCompanyName, updatedDataTypes, updatedMonthlyPriceCredits, updatedDurationDays, updatedDescription,
      updatedTargetCohortSize, updatedCompensationPerUser, updatedPrivacyAssuranceStatement,
      updatedUseCase, updatedRequestedDataTypes, Time.now()
    );
  };

  // --- Company dashboard ---
  public shared query ({ caller }) func getCompanyDashboard() : async MarketplaceTypes.CompanyDashboard {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.getCompanyDashboard(companyRequests, leaseOffers, leaseAcceptances, leaseDeclines, companyInvoices, caller, Time.now());
  };

  public shared ({ caller }) func submitCompanyRequest(
    companyName : Text,
    dataTypes : [Text],
    monthlyPriceCredits : Nat,
    durationDays : Nat,
    description : Text,
  ) : async { #ok : MarketplaceTypes.CompanyRequestId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated to submit a company request");
    let id = MarketplaceLib.createCompanyRequest(
      companyRequests, nextRequestId, companyName, dataTypes, monthlyPriceCredits, durationDays, description, Time.now()
    );
    #ok(id);
  };

  public shared query ({ caller }) func adminListCompanyRequests(
    status : ?MarketplaceTypes.CompanyRequestStatus,
  ) : async [MarketplaceTypes.CompanyDataRequestPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized: admin only");
    MarketplaceLib.listRequestsByStatus(companyRequests, status);
  };

  public shared ({ caller }) func adminReviewCompanyRequest(
    id : MarketplaceTypes.CompanyRequestId,
    approve : Bool,
    note : ?Text,
  ) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) return #err("Unauthorized: admin only");
    let ok = MarketplaceLib.reviewRequest(companyRequests, leaseOffers, nextOfferId, id, approve, note, Time.now());
    if (ok) #ok(()) else #err("Request not found");
  };

  public shared ({ caller }) func adminEditCompanyRequest(
    id : MarketplaceTypes.CompanyRequestId,
    companyName : ?Text,
    dataTypes : ?[Text],
    monthlyPriceCredits : ?Nat,
    durationDays : ?Nat,
    description : ?Text,
  ) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) return #err("Unauthorized: admin only");
    let ok = MarketplaceLib.editRequest(companyRequests, id, companyName, dataTypes, monthlyPriceCredits, durationDays, description);
    if (ok) #ok(()) else #err("Request not found");
  };

  public shared query ({ caller }) func listActiveLeaseOffers() : async [MarketplaceTypes.LeaseOfferPublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.listActiveOffers(leaseOffers, Time.now());
  };

  public shared ({ caller }) func acceptLeaseOffer(
    offerId : MarketplaceTypes.LeaseOfferId,
  ) : async { #ok : MarketplaceTypes.LeaseAcceptanceId; #err : Text } {
    if (caller.isAnonymous()) return #err("Must be authenticated");
    switch (MarketplaceLib.acceptOffer(leaseOffers, leaseAcceptances, anonymizationLogs, nextAcceptanceId, nextLogId, caller, offerId, Time.now())) {
      case null #err("Offer not found, expired, or already accepted");
      case (?id) #ok(id);
    };
  };

  public shared ({ caller }) func declineLeaseOffer(
    offerId : MarketplaceTypes.LeaseOfferId,
  ) : async () {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.declineOffer(leaseDeclines, caller, offerId, Time.now());
  };

  public shared query ({ caller }) func getMyLeaseAcceptances() : async [MarketplaceTypes.UserDataLeaseAcceptancePublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.getUserAcceptances(leaseAcceptances, caller);
  };

  public shared query ({ caller }) func getMyActiveLeases() : async [MarketplaceTypes.UserDataLeaseAcceptancePublic] {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    MarketplaceLib.getUserActiveLeases(leaseAcceptances, caller);
  };

  public shared query ({ caller }) func adminGetAnonymizationLog(
    userId : ?CommonTypes.UserId,
  ) : async [MarketplaceTypes.AnonymizationLog] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized: admin only");
    MarketplaceLib.getAnonymizationLogs(anonymizationLogs, userId);
  };
};
