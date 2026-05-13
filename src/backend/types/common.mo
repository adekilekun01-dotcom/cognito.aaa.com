module {
  public type Timestamp = Int;
  public type UserId = Principal;
  public type CategoryId = Nat;
  public type ContributionId = Nat;

  public type UserRole = {
    #admin;
    #user;
    #guest;
    #company;
  };

  public type UserTier = {
    #bronze;
    #silver;
    #gold;
  };

  public type ContributionStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type LeaderboardPeriod = {
    #allTime;
    #monthly;
    #weekly;
  };
};
