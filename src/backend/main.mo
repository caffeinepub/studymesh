import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  // Types
  public type StudentProfile = {
    userId : Principal;
    name : Text;
    // other fields...
  };

  public type MembershipProof = {
    membershipId : Text;
    studentId : Text;
    studentName : Text;
    profilePhoto : Storage.ExternalBlob;
    signature : Text;
  };

  // State
  let students = Map.empty<Principal, StudentProfile>();
  var nextMembershipId = 0;

  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public shared ({ caller }) func createMembershipProof(fullName : Text, profilePhoto : Storage.ExternalBlob, signature : Text) : async MembershipProof {
    switch (students.get(caller)) {
      case (null) { Runtime.trap("Unauthorized: User not registered") };
      case (?student) {
        nextMembershipId += 1;
        {
          membershipId = nextMembershipId.toText();
          studentId = caller.toText();
          studentName = fullName;
          profilePhoto;
          signature;
        };
      };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?StudentProfile {
    students.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : StudentProfile) : async () {
    if (profile.userId != caller) {
      Runtime.trap("Unauthorized: Can only update your own profile");
    };
    students.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?StudentProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    students.get(user);
  };
};
