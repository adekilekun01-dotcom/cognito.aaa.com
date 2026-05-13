import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import UserTypes "../types/users";
import UsersLib "../lib/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
) {
  // User-facing: register own profile
  public shared ({ caller }) func registerProfile(req : UserTypes.RegisterRequest) : async UserTypes.UserProfilePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to register");
    };
    UsersLib.registerUser(users, caller, req);
  };

  // User-facing: get caller's own profile
  public query ({ caller }) func getCallerUserProfile() : async ?UserTypes.UserProfilePublic {
    UsersLib.getCallerProfile(users, caller);
  };

  // User-facing: update caller's own profile
  public shared ({ caller }) func updateCallerProfile(req : UserTypes.UpdateProfileRequest) : async UserTypes.UserProfilePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to update profile");
    };
    UsersLib.updateCallerProfile(users, caller, req);
  };

  // Admin: list all users
  public query ({ caller }) func adminListUsers() : async [UserTypes.UserProfilePublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    UsersLib.listAllUsers(users);
  };

  // Admin: get single user
  public query ({ caller }) func adminGetUser(userId : CommonTypes.UserId) : async ?UserTypes.UserProfilePublic {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    UsersLib.getUserProfile(users, userId);
  };

  // Admin: suspend or reinstate user
  public shared ({ caller }) func adminSetUserSuspended(userId : CommonTypes.UserId, suspended : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    UsersLib.suspendUser(users, userId, suspended);
  };
};
