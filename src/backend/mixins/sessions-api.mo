import Map "mo:core/Map";
import List "mo:core/List";
import SessionTypes "../types/sessions";
import SessionLib "../lib/sessions";

// Mixin that exposes the private session E2E-encryption API.
// State is injected so main.mo owns all mutable collections.
// The canister NEVER stores plaintext — only ciphertext and hash hints.
mixin (
  sessions : Map.Map<Text, SessionTypes.PrivateSession>,
  sessionKeys : List.List<SessionTypes.SessionKey>,
) {

  /// Create a new end-to-end encrypted private session.
  /// The caller must supply ciphertext produced by client-side encryption.
  /// coachId identifies the coach; the caller is the client (or vice-versa).
  public shared ({ caller }) func createPrivateSession(
    coachId : Principal,
    encryptedPayload : Text,
    payloadHash : Text,
    publicKeyHint : Text,
  ) : async SessionTypes.SessionView {
    SessionLib.createSession(
      sessions,
      sessionKeys,
      caller,
      coachId,
      encryptedPayload,
      payloadHash,
      publicKeyHint,
    );
  };

  /// Append a new encrypted message blob to an existing session.
  public shared ({ caller }) func appendToSession(
    sessionId : Text,
    encryptedPayload : Text,
    payloadHash : Text,
  ) : async SessionTypes.SessionView {
    SessionLib.appendToSession(
      sessions,
      caller,
      sessionId,
      encryptedPayload,
      payloadHash,
    );
  };

  /// Return all sessions where the caller is a participant.
  /// Only encrypted bytes and metadata are returned — no plaintext is accessible.
  public shared query ({ caller }) func getMyPrivateSessions() : async [SessionTypes.SessionView] {
    SessionLib.getMyPrivateSessions(sessions, caller);
  };

  /// Return session key hints for a session.
  /// The caller must be a participant. Only public key hints are returned.
  public shared query ({ caller }) func getSessionKeys(
    sessionId : Text,
  ) : async [SessionTypes.SessionKey] {
    SessionLib.getSessionKeys(sessions, sessionKeys, caller, sessionId);
  };

  /// Verify that a session payload has not been tampered with.
  /// Returns true when providedHash matches the stored payloadHash.
  public shared query ({ caller }) func verifySessionIntegrity(
    sessionId : Text,
    providedHash : Text,
  ) : async Bool {
    SessionLib.verifySessionIntegrity(sessions, caller, sessionId, providedHash);
  };
};
