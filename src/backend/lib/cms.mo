import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import CmsTypes "../types/cms";
import Nat "mo:core/Nat";

module {
  func validateName(name : Text) : Text {
    let trimmed = name.trim(#predicate(func(c) { c == ' ' }));
    if (trimmed.size() == 0) Runtime.trap("Name cannot be empty");
    trimmed;
  };

  public func listActiveCategories(
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
  ) : [CmsTypes.CategoryPublic] {
    let active = categories.values()
      .filter(func(c) { c.isActive })
      .map(categoryToPublic)
      .toArray();
    active.sort(func(a, b) { Nat.compare(a.displayOrder, b.displayOrder) });
  };

  public func listAllCategories(
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
  ) : [CmsTypes.CategoryPublic] {
    let all = categories.values()
      .map(categoryToPublic)
      .toArray();
    all.sort(func(a, b) { Nat.compare(a.displayOrder, b.displayOrder) });
  };

  public func upsertCategory(
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
    nextIdRef : { var value : Nat },
    req : CmsTypes.UpsertCategoryRequest,
  ) : CmsTypes.CategoryPublic {
    let now = Time.now();
    let validName = validateName(req.name);
    switch (req.id) {
      case (?existingId) {
        // Update existing
        let cat = switch (categories.get(existingId)) {
          case (?c) c;
          case null Runtime.trap("Category not found");
        };
        cat.name := validName;
        cat.description := req.description;
        cat.rewardRate := req.rewardRate;
        cat.icon := req.icon;
        cat.displayOrder := req.displayOrder;
        cat.isActive := req.isActive;
        cat.updatedAt := now;
        categoryToPublic(cat);
      };
      case null {
        // Create new
        let id = nextIdRef.value;
        nextIdRef.value += 1;
        let cat : CmsTypes.Category = {
          id;
          var name = validName;
          var description = req.description;
          var rewardRate = req.rewardRate;
          var icon = req.icon;
          var displayOrder = req.displayOrder;
          var isActive = req.isActive;
          createdAt = now;
          var updatedAt = now;
        };
        categories.add(id, cat);
        categoryToPublic(cat);
      };
    };
  };

  public func deleteCategory(
    categories : Map.Map<CommonTypes.CategoryId, CmsTypes.Category>,
    categoryId : CommonTypes.CategoryId,
  ) : () {
    if (not categories.containsKey(categoryId)) Runtime.trap("Category not found");
    categories.remove(categoryId);
  };

  public func getMessaging(
    messaging : Map.Map<Text, CmsTypes.MessagingEntry>,
  ) : [(Text, Text)] {
    messaging.entries()
      .map<(Text, CmsTypes.MessagingEntry), (Text, Text)>(func((k, e)) { (k, e.value) })
      .toArray();
  };

  public func setMessagingKey(
    messaging : Map.Map<Text, CmsTypes.MessagingEntry>,
    key : Text,
    value : Text,
  ) : () {
    let trimKey = key.trim(#predicate(func(c) { c == ' ' }));
    if (trimKey.size() == 0) Runtime.trap("Key cannot be empty");
    let now = Time.now();
    switch (messaging.get(trimKey)) {
      case (?entry) {
        entry.value := value;
        entry.updatedAt := now;
      };
      case null {
        messaging.add(trimKey, { key = trimKey; var value; var updatedAt = now });
      };
    };
  };

  public func getRewardConfig(config : CmsTypes.RewardConfig) : CmsTypes.RewardConfigPublic {
    {
      baseReward = config.baseReward;
      bronzeMultiplierBps = config.bronzeMultiplierBps;
      silverMultiplierBps = config.silverMultiplierBps;
      goldMultiplierBps = config.goldMultiplierBps;
      silverThreshold = config.silverThreshold;
      goldThreshold = config.goldThreshold;
    };
  };

  public func updateRewardConfig(
    config : CmsTypes.RewardConfig,
    updated : CmsTypes.RewardConfigPublic,
  ) : () {
    if (updated.silverThreshold == 0) Runtime.trap("silverThreshold must be > 0");
    if (updated.goldThreshold <= updated.silverThreshold) Runtime.trap("goldThreshold must be > silverThreshold");
    config.baseReward := updated.baseReward;
    config.bronzeMultiplierBps := updated.bronzeMultiplierBps;
    config.silverMultiplierBps := updated.silverMultiplierBps;
    config.goldMultiplierBps := updated.goldMultiplierBps;
    config.silverThreshold := updated.silverThreshold;
    config.goldThreshold := updated.goldThreshold;
  };

  public func categoryToPublic(c : CmsTypes.Category) : CmsTypes.CategoryPublic {
    {
      id = c.id;
      name = c.name;
      description = c.description;
      rewardRate = c.rewardRate;
      icon = c.icon;
      displayOrder = c.displayOrder;
      isActive = c.isActive;
    };
  };
};
