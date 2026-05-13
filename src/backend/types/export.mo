module {
  /// A single contribution record in the export bundle.
  public type ContributionExportRecord = {
    id : Text;
    timestamp : Int;
    category : Text;
    content : Text;
    status : Text;
    rewardAmount : Float;
  };

  /// A single lease acceptance record in the export bundle.
  public type LeaseExportRecord = {
    id : Text;
    companyName : Text;
    status : Text;
    compensationAmount : Float;
    dateCreated : Int;
  };

  /// Full export response for a user's data audit trail.
  public type DataExportResponse = {
    contributions : [ContributionExportRecord];
    leases : [LeaseExportRecord];
    totalContributions : Nat;
    totalLeases : Nat;
    totalLeaseEarnings : Float;
  };
};
