import CommonTypes "../types/common";
import MarketplaceTypes "../types/marketplace";
import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

module {
  public type CompanyRequests = Map.Map<MarketplaceTypes.CompanyRequestId, MarketplaceTypes.CompanyDataRequest>;
  public type LeaseOffers = Map.Map<MarketplaceTypes.LeaseOfferId, MarketplaceTypes.LeaseOffer>;
  public type LeaseAcceptances = List.List<MarketplaceTypes.UserDataLeaseAcceptance>;
  public type AnonymizationLogs = List.List<MarketplaceTypes.AnonymizationLog>;
  public type LeaseDeclines = List.List<MarketplaceTypes.LeaseDecline>;
  public type CompanyProfiles = Map.Map<MarketplaceTypes.CompanyId, MarketplaceTypes.CompanyProfile>;
  public type CompanyInvoices = List.List<MarketplaceTypes.CompanyInvoice>;
  public type Counter = { var value : Nat };

  // --- Company Profile ---
  public func registerCompany(
    profiles : CompanyProfiles,
    caller : MarketplaceTypes.CompanyId,
    companyName : Text,
    contactEmail : Text,
    industry : Text,
    website : Text,
    now : CommonTypes.Timestamp,
  ) : { #ok; #err : Text } {
    if (profiles.containsKey(caller)) return #err("Company already registered");
    if (companyName.size() == 0) return #err("companyName cannot be empty");
    if (contactEmail.size() == 0) return #err("contactEmail cannot be empty");
    profiles.add(caller, {
      id = caller;
      var companyName = companyName;
      var contactEmail = contactEmail;
      var industry = industry;
      var website = website;
      createdAt = now;
      var status : MarketplaceTypes.CompanyProfileStatus = #pending_approval;
    });
    #ok;
  };

  public func getCompanyProfile(
    profiles : CompanyProfiles,
    caller : MarketplaceTypes.CompanyId,
  ) : ?MarketplaceTypes.CompanyProfilePublic {
    switch (profiles.get(caller)) {
      case null null;
      case (?p) ?profileToPublic(p);
    };
  };

  public func adminListCompanyProfiles(
    profiles : CompanyProfiles,
  ) : [MarketplaceTypes.CompanyProfilePublic] {
    profiles.entries()
      .map<(MarketplaceTypes.CompanyId, MarketplaceTypes.CompanyProfile), MarketplaceTypes.CompanyProfilePublic>(
        func((_, p)) { profileToPublic(p) }
      )
      .toArray();
  };

  public func adminUpdateCompanyStatus(
    profiles : CompanyProfiles,
    companyId : MarketplaceTypes.CompanyId,
    status : MarketplaceTypes.CompanyProfileStatus,
  ) : { #ok; #err : Text } {
    switch (profiles.get(companyId)) {
      case null #err("Company not found");
      case (?p) { p.status := status; #ok };
    };
  };

  // --- Company Lease Request Submission (full portal flow) ---
  public func createCompanyLeaseRequest(
    requests : CompanyRequests,
    profiles : CompanyProfiles,
    nextId : Counter,
    caller : MarketplaceTypes.CompanyId,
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
    now : CommonTypes.Timestamp,
  ) : { #ok : MarketplaceTypes.CompanyRequestId; #err : Text } {
    switch (profiles.get(caller)) {
      case null return #err("Company profile not found — register first");
      case (?p) {
        if (p.status != #active) return #err("Company account is not active");
      };
    };
    if (companyName.size() == 0) return #err("companyName cannot be empty");
    if (dataTypes.size() == 0) return #err("dataTypes cannot be empty");
    if (durationDays == 0) return #err("durationDays must be > 0");
    if (description.size() == 0) return #err("description cannot be empty");
    let id = nextId.value;
    nextId.value += 1;
    requests.add(id, {
      id;
      submittedBy = caller;
      var companyName = companyName;
      var dataTypes = dataTypes;
      var monthlyPriceCredits = monthlyPriceCredits;
      var durationDays = durationDays;
      var description = description;
      var status : MarketplaceTypes.CompanyRequestStatus = #pending;
      submittedAt = now;
      var adminNote : ?Text = null;
      var approvedAt : ?CommonTypes.Timestamp = null;
      var targetCohortSize = targetCohortSize;
      var compensationPerUser = compensationPerUser;
      var privacyAssuranceStatement = privacyAssuranceStatement;
      var useCase = useCase;
      var requestedDataTypes = requestedDataTypes;
      var linkedPriorRequestId : ?MarketplaceTypes.CompanyRequestId = null;
    });
    #ok(id);
  };

  // Legacy admin-submitted request (no company profile required)
  public func createCompanyRequest(
    requests : CompanyRequests,
    nextId : Counter,
    companyName : Text,
    dataTypes : [Text],
    monthlyPriceCredits : Nat,
    durationDays : Nat,
    description : Text,
    now : CommonTypes.Timestamp,
  ) : MarketplaceTypes.CompanyRequestId {
    if (companyName.size() == 0) Runtime.trap("companyName cannot be empty");
    if (dataTypes.size() == 0) Runtime.trap("dataTypes cannot be empty");
    if (durationDays == 0) Runtime.trap("durationDays must be > 0");
    if (description.size() == 0) Runtime.trap("description cannot be empty");
    let id = nextId.value;
    nextId.value += 1;
    requests.add(id, {
      id;
      submittedBy = Principal.fromText("aaaaa-aa");
      var companyName = companyName;
      var dataTypes = dataTypes;
      var monthlyPriceCredits = monthlyPriceCredits;
      var durationDays = durationDays;
      var description = description;
      var status : MarketplaceTypes.CompanyRequestStatus = #pending;
      submittedAt = now;
      var adminNote : ?Text = null;
      var approvedAt : ?CommonTypes.Timestamp = null;
      var targetCohortSize = 0;
      var compensationPerUser = 0;
      var privacyAssuranceStatement = "";
      var useCase = "";
      var requestedDataTypes = dataTypes;
      var linkedPriorRequestId : ?MarketplaceTypes.CompanyRequestId = null;
    });
    id;
  };

  public func listRequestsByStatus(
    requests : CompanyRequests,
    status : ?MarketplaceTypes.CompanyRequestStatus,
  ) : [MarketplaceTypes.CompanyDataRequestPublic] {
    requests.entries()
      .filter(func((_, r)) {
        switch (status) {
          case null true;
          case (?s) r.status == s;
        };
      })
      .map<(MarketplaceTypes.CompanyRequestId, MarketplaceTypes.CompanyDataRequest), MarketplaceTypes.CompanyDataRequestPublic>(func((_, r)) { requestToPublic(r) })
      .toArray();
  };

  public func reviewRequest(
    requests : CompanyRequests,
    offers : LeaseOffers,
    nextOfferId : Counter,
    requestId : MarketplaceTypes.CompanyRequestId,
    approve : Bool,
    note : ?Text,
    now : CommonTypes.Timestamp,
  ) : Bool {
    switch (requests.get(requestId)) {
      case null false;
      case (?req) {
        if (approve) {
          req.status := #approved;
          req.approvedAt := ?now;
          let nsPerDay : Int = 86_400_000_000_000;
          let durationNs : Int = req.durationDays.toInt() * nsPerDay;
          let offerId = nextOfferId.value;
          nextOfferId.value += 1;
          offers.add(offerId, {
            id = offerId;
            requestId;
            companyName = req.companyName;
            dataTypes = req.dataTypes;
            monthlyPriceCredits = req.monthlyPriceCredits;
            durationDays = req.durationDays;
            description = req.description;
            startedAt = now;
            expiresAt = now + durationNs;
            var status : MarketplaceTypes.LeaseOfferStatus = #active;
          });
        } else {
          req.status := #rejected;
        };
        switch (note) {
          case (?n) req.adminNote := ?n;
          case null {};
        };
        true;
      };
    };
  };

  public func editRequest(
    requests : CompanyRequests,
    requestId : MarketplaceTypes.CompanyRequestId,
    companyName : ?Text,
    dataTypes : ?[Text],
    monthlyPriceCredits : ?Nat,
    durationDays : ?Nat,
    description : ?Text,
  ) : Bool {
    switch (requests.get(requestId)) {
      case null false;
      case (?req) {
        if (req.status != #pending) Runtime.trap("Can only edit pending requests");
        switch (companyName) { case (?v) req.companyName := v; case null {} };
        switch (dataTypes) { case (?v) req.dataTypes := v; case null {} };
        switch (monthlyPriceCredits) { case (?v) req.monthlyPriceCredits := v; case null {} };
        switch (durationDays) { case (?v) req.durationDays := v; case null {} };
        switch (description) { case (?v) req.description := v; case null {} };
        true;
      };
    };
  };

  public func listActiveOffers(
    offers : LeaseOffers,
    now : CommonTypes.Timestamp,
  ) : [MarketplaceTypes.LeaseOfferPublic] {
    offers.entries()
      .filter(func((_, o)) { o.status == #active and o.expiresAt > now })
      .map(func((_, o)) { offerToPublic(o) })
      .toArray();
  };

  public func acceptOffer(
    offers : LeaseOffers,
    acceptances : LeaseAcceptances,
    logs : AnonymizationLogs,
    nextAcceptanceId : Counter,
    nextLogId : Counter,
    userId : CommonTypes.UserId,
    offerId : MarketplaceTypes.LeaseOfferId,
    now : CommonTypes.Timestamp,
  ) : ?MarketplaceTypes.LeaseAcceptanceId {
    let offer = switch (offers.get(offerId)) {
      case null return null;
      case (?o) o;
    };
    if (offer.status != #active or offer.expiresAt <= now) return null;
    let alreadyAccepted = switch (acceptances.find(func(a) {
      Principal.equal(a.userId, userId) and a.offerId == offerId and a.status == #active
    })) {
      case null false;
      case (?_) true;
    };
    if (alreadyAccepted) return null;
    let acceptanceId = nextAcceptanceId.value;
    nextAcceptanceId.value += 1;
    acceptances.add({
      id = acceptanceId;
      userId;
      offerId;
      var status : MarketplaceTypes.LeaseAcceptanceStatus = #active;
      acceptedAt = now;
      var endedAt : ?CommonTypes.Timestamp = null;
      var totalEarnedCredits : Nat = 0;
      var anonymizationProofHash : ?Text = null;
    });
    let logId = nextLogId.value;
    nextLogId.value += 1;
    logs.add({
      id = logId;
      userId;
      acceptanceId;
      anonymizedAt = now;
      piiFieldsRemoved = ["email", "phone", "name", "address"];
    });
    ?acceptanceId;
  };

  public func declineOffer(
    declines : LeaseDeclines,
    userId : CommonTypes.UserId,
    offerId : MarketplaceTypes.LeaseOfferId,
    now : CommonTypes.Timestamp,
  ) {
    declines.add({ userId; offerId; declinedAt = now });
  };

  public func getUserAcceptances(
    acceptances : LeaseAcceptances,
    userId : CommonTypes.UserId,
  ) : [MarketplaceTypes.UserDataLeaseAcceptancePublic] {
    acceptances
      .filter(func(a) { Principal.equal(a.userId, userId) })
      .map<MarketplaceTypes.UserDataLeaseAcceptance, MarketplaceTypes.UserDataLeaseAcceptancePublic>(acceptanceToPublic)
      .toArray();
  };

  public func getUserActiveLeases(
    acceptances : LeaseAcceptances,
    userId : CommonTypes.UserId,
  ) : [MarketplaceTypes.UserDataLeaseAcceptancePublic] {
    acceptances
      .filter(func(a) { Principal.equal(a.userId, userId) and a.status == #active })
      .map<MarketplaceTypes.UserDataLeaseAcceptance, MarketplaceTypes.UserDataLeaseAcceptancePublic>(acceptanceToPublic)
      .toArray();
  };

  public func getAnonymizationLogs(
    logs : AnonymizationLogs,
    userId : ?CommonTypes.UserId,
  ) : [MarketplaceTypes.AnonymizationLog] {
    switch (userId) {
      case null logs.toArray();
      case (?uid) logs.filter(func(l) { Principal.equal(l.userId, uid) }).toArray();
    };
  };

  // --- Lease stats ---
  public func getCompanyLeaseStats(
    requests : CompanyRequests,
    offers : LeaseOffers,
    acceptances : LeaseAcceptances,
    declines : LeaseDeclines,
    invoices : CompanyInvoices,
    requestId : MarketplaceTypes.CompanyRequestId,
  ) : ?MarketplaceTypes.CompanyLeaseStatsPublic {
    switch (requests.get(requestId)) {
      case null null;
      case (?req) {
        let offerId : ?MarketplaceTypes.LeaseOfferId = do {
          var found : ?MarketplaceTypes.LeaseOfferId = null;
          label search for ((oid, o) in offers.entries()) {
            if (o.requestId == requestId) { found := ?oid; break search };
          };
          found;
        };
        let totalAccepted = switch (offerId) {
          case null 0;
          case (?oid) acceptances.filter(func(a) { a.offerId == oid }).size();
        };
        let totalDeclined = switch (offerId) {
          case null 0;
          case (?oid) declines.filter(func(d) { d.offerId == oid }).size();
        };
        let totalSpend = invoices
          .filter(func(inv) { inv.requestId == requestId and inv.status == #paid })
          .foldLeft(0, func(acc, inv) { acc + inv.netToUsers });
        let lastActivity : CommonTypes.Timestamp = do {
          var latest : CommonTypes.Timestamp = req.submittedAt;
          acceptances.forEach(func(a) {
            if (a.offerId == (switch offerId { case null 0; case (?oid) oid }) and a.acceptedAt > latest) {
              latest := a.acceptedAt;
            };
          });
          latest;
        };
        ?{
          requestId;
          totalUsersInvited = req.targetCohortSize;
          totalAccepted;
          totalDeclined;
          totalSpend;
          dataDownloadCount = totalAccepted;
          lastActivityAt = lastActivity;
        };
      };
    };
  };

  // --- Invoice management ---
  public func getCompanyInvoices(
    invoices : CompanyInvoices,
    requests : CompanyRequests,
    caller : MarketplaceTypes.CompanyId,
  ) : [MarketplaceTypes.CompanyInvoicePublic] {
    invoices
      .filter(func(inv) {
        switch (requests.get(inv.requestId)) {
          case null false;
          case (?r) Principal.equal(r.submittedBy, caller);
        };
      })
      .map<MarketplaceTypes.CompanyInvoice, MarketplaceTypes.CompanyInvoicePublic>(invoiceToPublic)
      .toArray();
  };

  public func downloadInvoice(
    invoices : CompanyInvoices,
    requests : CompanyRequests,
    caller : MarketplaceTypes.CompanyId,
    invoiceId : MarketplaceTypes.CompanyInvoiceId,
  ) : ?MarketplaceTypes.CompanyInvoicePublic {
    switch (invoices.find(func(inv) { inv.id == invoiceId })) {
      case null null;
      case (?inv) {
        switch (requests.get(inv.requestId)) {
          case null null;
          case (?r) {
            if (not Principal.equal(r.submittedBy, caller)) null
            else ?invoiceToPublic(inv);
          };
        };
      };
    };
  };

  public func createInvoiceForRequest(
    invoices : CompanyInvoices,
    nextInvoiceId : Counter,
    requestId : MarketplaceTypes.CompanyRequestId,
    compensationPerUser : Nat,
    acceptedCount : Nat,
    now : CommonTypes.Timestamp,
  ) : MarketplaceTypes.CompanyInvoiceId {
    ignore now;
    let amountCharged = compensationPerUser * acceptedCount;
    let platformFee = amountCharged * 750 / 10000;
    let netToUsers = amountCharged - platformFee;
    let id = nextInvoiceId.value;
    nextInvoiceId.value += 1;
    invoices.add({
      id;
      requestId;
      amountCharged;
      platformFee;
      netToUsers;
      var paidAt : ?CommonTypes.Timestamp = null;
      var status : MarketplaceTypes.InvoiceStatus = #pending;
    });
    id;
  };

  // --- Lease renewal ---
  public func requestLeaseRenewal(
    requests : CompanyRequests,
    nextId : Counter,
    caller : MarketplaceTypes.CompanyId,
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
    now : CommonTypes.Timestamp,
  ) : { #ok : MarketplaceTypes.CompanyRequestId; #err : Text } {
    switch (requests.get(originalRequestId)) {
      case null #err("Original request not found");
      case (?orig) {
        if (not Principal.equal(orig.submittedBy, caller)) return #err("Unauthorized");
        let id = nextId.value;
        nextId.value += 1;
        requests.add(id, {
          id;
          submittedBy = caller;
          var companyName = switch (updatedCompanyName) { case (?v) v; case null orig.companyName };
          var dataTypes = switch (updatedDataTypes) { case (?v) v; case null orig.dataTypes };
          var monthlyPriceCredits = switch (updatedMonthlyPriceCredits) { case (?v) v; case null orig.monthlyPriceCredits };
          var durationDays = switch (updatedDurationDays) { case (?v) v; case null orig.durationDays };
          var description = switch (updatedDescription) { case (?v) v; case null orig.description };
          var status : MarketplaceTypes.CompanyRequestStatus = #pending;
          submittedAt = now;
          var adminNote : ?Text = null;
          var approvedAt : ?CommonTypes.Timestamp = null;
          var targetCohortSize = switch (updatedTargetCohortSize) { case (?v) v; case null orig.targetCohortSize };
          var compensationPerUser = switch (updatedCompensationPerUser) { case (?v) v; case null orig.compensationPerUser };
          var privacyAssuranceStatement = switch (updatedPrivacyAssuranceStatement) { case (?v) v; case null orig.privacyAssuranceStatement };
          var useCase = switch (updatedUseCase) { case (?v) v; case null orig.useCase };
          var requestedDataTypes = switch (updatedRequestedDataTypes) { case (?v) v; case null orig.requestedDataTypes };
          var linkedPriorRequestId = ?originalRequestId;
        });
        #ok(id);
      };
    };
  };

  // --- Company Dashboard ---
  public func getCompanyDashboard(
    requests : CompanyRequests,
    offers : LeaseOffers,
    acceptances : LeaseAcceptances,
    declines : LeaseDeclines,
    invoices : CompanyInvoices,
    caller : MarketplaceTypes.CompanyId,
    now : CommonTypes.Timestamp,
  ) : MarketplaceTypes.CompanyDashboard {
    let myRequests = requests.entries()
      .filter(func((_, r)) { Principal.equal(r.submittedBy, caller) })
      .map(
        func((_, r)) { requestToPublic(r) }
      )
      .toArray();
    let activeReqs = myRequests.filter(func(r) { r.status == #approved });
    let totalSpend = invoices
      .filter(func(inv) {
        switch (requests.get(inv.requestId)) {
          case null false;
          case (?r) Principal.equal(r.submittedBy, caller) and inv.status == #paid;
        };
      })
      .foldLeft(0, func(acc, inv) { acc + inv.netToUsers });
    let myOfferIds : [MarketplaceTypes.LeaseOfferId] = offers.entries()
      .filter(func((_, o)) {
        switch (requests.get(o.requestId)) {
          case null false;
          case (?r) Principal.equal(r.submittedBy, caller);
        };
      })
      .map<(MarketplaceTypes.LeaseOfferId, MarketplaceTypes.LeaseOffer), MarketplaceTypes.LeaseOfferId>(
        func((id, _)) { id }
      )
      .toArray();
    let totalUsersReached = acceptances
      .filter(func(a) {
        myOfferIds.find(func(oid) { oid == a.offerId }) != null
      })
      .size();
    let activeLeaseCount = offers.entries()
      .filter(func((_, o)) {
        o.status == #active and o.expiresAt > now and
        (switch (requests.get(o.requestId)) {
          case null false;
          case (?r) Principal.equal(r.submittedBy, caller);
        })
      })
      .size();
    ignore declines;
    let pendingInvoices = invoices
      .filter(func(inv) {
        inv.status == #pending and
        (switch (requests.get(inv.requestId)) {
          case null false;
          case (?r) Principal.equal(r.submittedBy, caller);
        })
      })
      .map<MarketplaceTypes.CompanyInvoice, MarketplaceTypes.CompanyInvoicePublic>(invoiceToPublic)
      .toArray();
    {
      activeRequests = activeReqs;
      totalSpend;
      totalUsersReached;
      activeLeaseCount;
      pendingInvoices;
    };
  };

  // --- Private helpers ---
  func requestToPublic(r : MarketplaceTypes.CompanyDataRequest) : MarketplaceTypes.CompanyDataRequestPublic {
    {
      id = r.id;
      submittedBy = r.submittedBy;
      companyName = r.companyName;
      dataTypes = r.dataTypes;
      monthlyPriceCredits = r.monthlyPriceCredits;
      durationDays = r.durationDays;
      description = r.description;
      status = r.status;
      submittedAt = r.submittedAt;
      adminNote = r.adminNote;
      approvedAt = r.approvedAt;
      targetCohortSize = r.targetCohortSize;
      compensationPerUser = r.compensationPerUser;
      privacyAssuranceStatement = r.privacyAssuranceStatement;
      useCase = r.useCase;
      requestedDataTypes = r.requestedDataTypes;
      linkedPriorRequestId = r.linkedPriorRequestId;
    };
  };

  func offerToPublic(o : MarketplaceTypes.LeaseOffer) : MarketplaceTypes.LeaseOfferPublic {
    {
      id = o.id;
      requestId = o.requestId;
      companyName = o.companyName;
      dataTypes = o.dataTypes;
      monthlyPriceCredits = o.monthlyPriceCredits;
      durationDays = o.durationDays;
      description = o.description;
      startedAt = o.startedAt;
      expiresAt = o.expiresAt;
      status = o.status;
    };
  };

  func acceptanceToPublic(a : MarketplaceTypes.UserDataLeaseAcceptance) : MarketplaceTypes.UserDataLeaseAcceptancePublic {
    {
      id = a.id;
      userId = a.userId;
      offerId = a.offerId;
      status = a.status;
      acceptedAt = a.acceptedAt;
      endedAt = a.endedAt;
      totalEarnedCredits = a.totalEarnedCredits;
      anonymizationProofHash = a.anonymizationProofHash;
    };
  };

  func invoiceToPublic(inv : MarketplaceTypes.CompanyInvoice) : MarketplaceTypes.CompanyInvoicePublic {
    {
      id = inv.id;
      requestId = inv.requestId;
      amountCharged = inv.amountCharged;
      platformFee = inv.platformFee;
      netToUsers = inv.netToUsers;
      paidAt = inv.paidAt;
      status = inv.status;
    };
  };

  func profileToPublic(p : MarketplaceTypes.CompanyProfile) : MarketplaceTypes.CompanyProfilePublic {
    {
      id = p.id;
      companyName = p.companyName;
      contactEmail = p.contactEmail;
      industry = p.industry;
      website = p.website;
      createdAt = p.createdAt;
      status = p.status;
    };
  };
};
