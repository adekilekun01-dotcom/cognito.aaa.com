import CommonTypes "../types/common";
import ContribTypes "../types/contributions";
import MarketplaceTypes "../types/marketplace";
import ExportTypes "../types/export";
import CmsTypes "../types/cms";
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Float "mo:core/Float";

module {
  /// Build the full data export for a given caller, with optional date and category filters.
  public func exportUserData(
    contributions : List.List<ContribTypes.Contribution>,
    leaseAcceptances : List.List<MarketplaceTypes.UserDataLeaseAcceptance>,
    leaseOffers : Map.Map<MarketplaceTypes.LeaseOfferId, MarketplaceTypes.LeaseOffer>,
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
    caller : Principal,
    startDate : ?Int,
    endDate : ?Int,
    categoryFilter : ?Text,
  ) : ExportTypes.DataExportResponse {
    // Filter contributions by caller, date range, and category
    let filteredContribs = contributions.filter(func(c) {
      if (not Principal.equal(c.userId, caller)) return false;
      switch (startDate) {
        case (?sd) { if (c.createdAt < sd) return false };
        case null {};
      };
      switch (endDate) {
        case (?ed) { if (c.createdAt > ed) return false };
        case null {};
      };
      switch (categoryFilter) {
        case (?cf) {
          let catName = switch (categories.get(c.categoryId)) {
            case (?cat) cat.name;
            case null "";
          };
          if (catName != cf) return false;
        };
        case null {};
      };
      true;
    });

    let contribRecords = filteredContribs
      .map<ContribTypes.Contribution, ExportTypes.ContributionExportRecord>(func(c) {
        let catName = switch (categories.get(c.categoryId)) {
          case (?cat) cat.name;
          case null "Unknown";
        };
        let statusText = switch (c.status) {
          case (#pending) "pending";
          case (#approved) "approved";
          case (#rejected) "rejected";
        };
        {
          id = c.id.toText();
          timestamp = c.createdAt;
          category = catName;
          content = c.content;
          status = statusText;
          rewardAmount = c.rewardAllocated.toFloat();
        };
      })
      .toArray();

    // Filter lease acceptances by caller, date range
    let filteredLeases = leaseAcceptances.filter(func(a) {
      if (not Principal.equal(a.userId, caller)) return false;
      switch (startDate) {
        case (?sd) { if (a.acceptedAt < sd) return false };
        case null {};
      };
      switch (endDate) {
        case (?ed) { if (a.acceptedAt > ed) return false };
        case null {};
      };
      true;
    });

    let leaseRecords = filteredLeases
      .map<MarketplaceTypes.UserDataLeaseAcceptance, ExportTypes.LeaseExportRecord>(func(a) {
        let companyName = switch (leaseOffers.get(a.offerId)) {
          case (?offer) offer.companyName;
          case null "Unknown";
        };
        let statusText = switch (a.status) {
          case (#active) "active";
          case (#ended) "ended";
        };
        {
          id = a.id.toText();
          companyName;
          status = statusText;
          compensationAmount = a.totalEarnedCredits.toFloat();
          dateCreated = a.acceptedAt;
        };
      })
      .toArray();

    let totalLeaseEarnings = leaseRecords.foldLeft(
      0.0,
      func(acc, r) { acc + r.compensationAmount },
    );

    {
      contributions = contribRecords;
      leases = leaseRecords;
      totalContributions = contribRecords.size();
      totalLeases = leaseRecords.size();
      totalLeaseEarnings;
    };
  };
};
