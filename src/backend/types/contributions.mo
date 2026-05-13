import CommonTypes "common";

module {
  public type ContributionType = {
    #text;
    #opinion;
    #preference;
    #structured;
  };

  public type Contribution = {
    id : CommonTypes.ContributionId;
    userId : CommonTypes.UserId;
    categoryId : CommonTypes.CategoryId;
    var content : Text;
    contributionType : ContributionType;
    var status : CommonTypes.ContributionStatus;
    var rewardAllocated : Nat;
    var adminNote : Text;
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
    aiQualityMetadata : ?AiQualityMetadata;
  };

  public type ContributionPublic = {
    id : CommonTypes.ContributionId;
    userId : CommonTypes.UserId;
    categoryId : CommonTypes.CategoryId;
    content : Text;
    contributionType : ContributionType;
    status : CommonTypes.ContributionStatus;
    rewardAllocated : Nat;
    adminNote : Text;
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
    aiQualityMetadata : ?AiQualityMetadata;
  };

  public type AiQualityMetadata = {
    qualityScore : Float;
    sentimentLabel : Text;
    wordCount : Nat;
    gradeLetter : Text;
  };

  public type SubmitRequest = {
    categoryId : CommonTypes.CategoryId;
    content : Text;
    contributionType : ContributionType;
    aiQualityMetadata : ?AiQualityMetadata;
  };

  public type ReviewRequest = {
    contributionId : CommonTypes.ContributionId;
    status : CommonTypes.ContributionStatus;
    adminNote : Text;
  };
};
