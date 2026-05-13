import CommonTypes "common";

module {
  public type Category = {
    id : CommonTypes.CategoryId;
    var name : Text;
    var description : Text;
    var rewardRate : Nat;
    var icon : Text;
    var displayOrder : Nat;
    var isActive : Bool;
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public type CategoryPublic = {
    id : CommonTypes.CategoryId;
    name : Text;
    description : Text;
    rewardRate : Nat;
    icon : Text;
    displayOrder : Nat;
    isActive : Bool;
  };

  public type UpsertCategoryRequest = {
    id : ?CommonTypes.CategoryId;
    name : Text;
    description : Text;
    rewardRate : Nat;
    icon : Text;
    displayOrder : Nat;
    isActive : Bool;
  };

  public type RewardConfig = {
    var baseReward : Nat;
    var bronzeMultiplierBps : Nat;
    var silverMultiplierBps : Nat;
    var goldMultiplierBps : Nat;
    var silverThreshold : Nat;
    var goldThreshold : Nat;
  };

  public type RewardConfigPublic = {
    baseReward : Nat;
    bronzeMultiplierBps : Nat;
    silverMultiplierBps : Nat;
    goldMultiplierBps : Nat;
    silverThreshold : Nat;
    goldThreshold : Nat;
  };

  public type MessagingEntry = {
    key : Text;
    var value : Text;
    var updatedAt : CommonTypes.Timestamp;
  };
};
