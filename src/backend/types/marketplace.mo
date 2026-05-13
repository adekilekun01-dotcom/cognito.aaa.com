import CommonTypes "common";

module {
  public type CompanyId = Principal;
  public type CompanyInvoiceId = Nat;
  public type CompanyRequestId = Nat;
  public type LeaseOfferId = Nat;
  public type LeaseAcceptanceId = Nat;

  public type CompanyRequestStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type LeaseOfferStatus = {
    #active;
    #expired;
    #cancelled;
  };

  public type LeaseAcceptanceStatus = {
    #active;
    #ended;
  };

  public type DataType = Text;

  public type CompanyProfileStatus = {
    #pending_approval;
    #active;
    #suspended;
  };

  public type CompanyProfile = {
    id : CompanyId;
    var companyName : Text;
    var contactEmail : Text;
    var industry : Text;
    var website : Text;
    createdAt : CommonTypes.Timestamp;
    var status : CompanyProfileStatus;
  };

  public type CompanyProfilePublic = {
    id : CompanyId;
    companyName : Text;
    contactEmail : Text;
    industry : Text;
    website : Text;
    createdAt : CommonTypes.Timestamp;
    status : CompanyProfileStatus;
  };

  public type InvoiceStatus = {
    #pending;
    #paid;
    #refunded;
  };

  public type CompanyInvoice = {
    id : CompanyInvoiceId;
    requestId : CompanyRequestId;
    amountCharged : Nat;
    platformFee : Nat;
    netToUsers : Nat;
    var paidAt : ?CommonTypes.Timestamp;
    var status : InvoiceStatus;
  };

  public type CompanyInvoicePublic = {
    id : CompanyInvoiceId;
    requestId : CompanyRequestId;
    amountCharged : Nat;
    platformFee : Nat;
    netToUsers : Nat;
    paidAt : ?CommonTypes.Timestamp;
    status : InvoiceStatus;
  };

  public type CompanyLeaseStatsPublic = {
    requestId : CompanyRequestId;
    totalUsersInvited : Nat;
    totalAccepted : Nat;
    totalDeclined : Nat;
    totalSpend : Nat;
    dataDownloadCount : Nat;
    lastActivityAt : CommonTypes.Timestamp;
  };

  public type CompanyDashboard = {
    activeRequests : [CompanyDataRequestPublic];
    totalSpend : Nat;
    totalUsersReached : Nat;
    activeLeaseCount : Nat;
    pendingInvoices : [CompanyInvoicePublic];
  };

  public type CompanyDataRequest = {
    id : CompanyRequestId;
    submittedBy : CompanyId;
    var companyName : Text;
    var dataTypes : [Text];
    var monthlyPriceCredits : Nat;
    var durationDays : Nat;
    var description : Text;
    var status : CompanyRequestStatus;
    submittedAt : CommonTypes.Timestamp;
    var adminNote : ?Text;
    var approvedAt : ?CommonTypes.Timestamp;
    var targetCohortSize : Nat;
    var compensationPerUser : Nat;
    var privacyAssuranceStatement : Text;
    var useCase : Text;
    var requestedDataTypes : [Text];
    var linkedPriorRequestId : ?CompanyRequestId;
  };

  public type CompanyDataRequestPublic = {
    id : CompanyRequestId;
    submittedBy : CompanyId;
    companyName : Text;
    dataTypes : [Text];
    monthlyPriceCredits : Nat;
    durationDays : Nat;
    description : Text;
    status : CompanyRequestStatus;
    submittedAt : CommonTypes.Timestamp;
    adminNote : ?Text;
    approvedAt : ?CommonTypes.Timestamp;
    targetCohortSize : Nat;
    compensationPerUser : Nat;
    privacyAssuranceStatement : Text;
    useCase : Text;
    requestedDataTypes : [Text];
    linkedPriorRequestId : ?CompanyRequestId;
  };

  public type LeaseOffer = {
    id : LeaseOfferId;
    requestId : CompanyRequestId;
    companyName : Text;
    dataTypes : [Text];
    monthlyPriceCredits : Nat;
    durationDays : Nat;
    description : Text;
    startedAt : CommonTypes.Timestamp;
    expiresAt : CommonTypes.Timestamp;
    var status : LeaseOfferStatus;
  };

  public type LeaseOfferPublic = {
    id : LeaseOfferId;
    requestId : CompanyRequestId;
    companyName : Text;
    dataTypes : [Text];
    monthlyPriceCredits : Nat;
    durationDays : Nat;
    description : Text;
    startedAt : CommonTypes.Timestamp;
    expiresAt : CommonTypes.Timestamp;
    status : LeaseOfferStatus;
  };

  public type UserDataLeaseAcceptance = {
    id : LeaseAcceptanceId;
    userId : CommonTypes.UserId;
    offerId : LeaseOfferId;
    var status : LeaseAcceptanceStatus;
    acceptedAt : CommonTypes.Timestamp;
    var endedAt : ?CommonTypes.Timestamp;
    var totalEarnedCredits : Nat;
    var anonymizationProofHash : ?Text;
  };

  public type UserDataLeaseAcceptancePublic = {
    id : LeaseAcceptanceId;
    userId : CommonTypes.UserId;
    offerId : LeaseOfferId;
    status : LeaseAcceptanceStatus;
    acceptedAt : CommonTypes.Timestamp;
    endedAt : ?CommonTypes.Timestamp;
    totalEarnedCredits : Nat;
    anonymizationProofHash : ?Text;
  };

  public type AnonymizationLog = {
    id : Nat;
    userId : CommonTypes.UserId;
    acceptanceId : LeaseAcceptanceId;
    anonymizedAt : CommonTypes.Timestamp;
    piiFieldsRemoved : [Text];
  };

  // Decline records (not returned to caller, stored for audit)
  public type LeaseDecline = {
    userId : CommonTypes.UserId;
    offerId : LeaseOfferId;
    declinedAt : CommonTypes.Timestamp;
  };
};
