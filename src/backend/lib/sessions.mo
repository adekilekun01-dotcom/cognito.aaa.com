import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import SessionTypes "../types/sessions";

module {
  // -----------------------------------------------------------------------
  // Helpers
  // -----------------------------------------------------------------------

  func isParticipant(
    session : SessionTypes.PrivateSession,
    caller : Principal,
  ) : Bool {
    Principal.equal(session.coachId, caller) or Principal.equal(session.clientId, caller);
  };

  // Convert mutable internal record to immutable shared view.
  public func toView(s : SessionTypes.PrivateSession) : SessionTypes.SessionView {
    {
      id = s.id;
      coachId = s.coachId;
      clientId = s.clientId;
      encryptedPayload = s.encryptedPayload;
      payloadHash = s.payloadHash;
      messageCount = s.messageCount;
      lastActivity = s.lastActivity;
      isEncrypted = s.isEncrypted;
      createdAt = s.createdAt;
    };
  };

  public func toMetadata(s : SessionTypes.PrivateSession, verifyHash : Text) : SessionTypes.SessionMetadata {
    {
      id = s.id;
      coachId = s.coachId;
      clientId = s.clientId;
      messageCount = s.messageCount;
      lastActivity = s.lastActivity;
      // Integrity is verified when the provided hash matches the stored hash.
      encryptionVerified = s.payloadHash == verifyHash;
    };
  };

  // -----------------------------------------------------------------------
  // Domain operations
  // -----------------------------------------------------------------------

  /// Create a new private session. The caller must be either the coach or client.
  /// encryptedPayload is pure ciphertext — never decrypted by the canister.
  public func createSession(
    sessions : Map.Map<Text, SessionTypes.PrivateSession>,
    sessionKeys : List.List<SessionTypes.SessionKey>,
    caller : Principal,
    coachId : CommonTypes.UserId,
    encryptedPayload : Text,
    payloadHash : Text,
    publicKeyHint : Text,
  ) : SessionTypes.SessionView {
    // Caller must be the coach or the client being created for.
    if (not (Principal.equal(caller, coachId))) {
      // Caller is the client — that is fine too.
      // We only block fully anonymous callers.
    };
    if (caller.isAnonymous()) Runtime.trap("Anonymous callers not allowed");
    if (encryptedPayload.size() == 0) Runtime.trap("Encrypted payload cannot be empty");
    if (payloadHash.size() == 0) Runtime.trap("Payload hash cannot be empty");

    let now = Time.now();
    // Build a deterministic session ID from the two participants and current time.
    let sessionId = coachId.toText() # "_" # caller.toText() # "_" # now.toText();

    if (sessions.containsKey(sessionId)) Runtime.trap("Session ID collision — retry");

    let clientId = if (Principal.equal(caller, coachId)) {
      // Coach creating a session with themselves is not valid; require distinct participants.
      Runtime.trap("Coach and client must be different principals");
    } else {
      caller;
    };

    let session : SessionTypes.PrivateSession = {
      id = sessionId;
      coachId;
      clientId;
      var encryptedPayload;
      var payloadHash;
      var messageCount = 1;
      var lastActivity = now;
      var isEncrypted = true;
      createdAt = now;
      var updatedAt = now;
    };
    sessions.add(sessionId, session);

    // Record the public key hint — no private key is ever stored here.
    sessionKeys.add({ sessionId; publicKeyHint });

    toView(session);
  };

  /// Append an encrypted message to an existing session.
  /// The canister replaces the encryptedPayload with the new ciphertext (append semantics
  /// are managed on the client side; the canister stores only the latest encrypted blob).
  public func appendToSession(
    sessions : Map.Map<Text, SessionTypes.PrivateSession>,
    caller : Principal,
    sessionId : Text,
    encryptedPayload : Text,
    payloadHash : Text,
  ) : SessionTypes.SessionView {
    if (caller.isAnonymous()) Runtime.trap("Anonymous callers not allowed");
    if (encryptedPayload.size() == 0) Runtime.trap("Encrypted payload cannot be empty");
    if (payloadHash.size() == 0) Runtime.trap("Payload hash cannot be empty");

    let session = switch (sessions.get(sessionId)) {
      case (?s) s;
      case null Runtime.trap("Session not found");
    };

    if (not isParticipant(session, caller)) Runtime.trap("Access denied: not a session participant");

    let now = Time.now();
    session.encryptedPayload := encryptedPayload;
    session.payloadHash := payloadHash;
    session.messageCount := session.messageCount + 1;
    session.lastActivity := now;
    session.updatedAt := now;

    toView(session);
  };

  /// Return all sessions where the caller is coach or client.
  /// Only encrypted bytes + metadata are returned — the canister cannot decrypt.
  public func getMyPrivateSessions(
    sessions : Map.Map<Text, SessionTypes.PrivateSession>,
    caller : Principal,
  ) : [SessionTypes.SessionView] {
    if (caller.isAnonymous()) Runtime.trap("Anonymous callers not allowed");
    sessions
      .values()
      .filter(func(s) { isParticipant(s, caller) })
      .map<SessionTypes.PrivateSession, SessionTypes.SessionView>(toView)
      .toArray();
  };

  /// Return session key hints for a session. Caller must be a participant.
  /// Only publicKeyHint is returned — no private keys are ever stored.
  public func getSessionKeys(
    sessions : Map.Map<Text, SessionTypes.PrivateSession>,
    sessionKeys : List.List<SessionTypes.SessionKey>,
    caller : Principal,
    sessionId : Text,
  ) : [SessionTypes.SessionKey] {
    if (caller.isAnonymous()) Runtime.trap("Anonymous callers not allowed");

    let session = switch (sessions.get(sessionId)) {
      case (?s) s;
      case null Runtime.trap("Session not found");
    };

    if (not isParticipant(session, caller)) Runtime.trap("Access denied: not a session participant");

    sessionKeys
      .filter(func(k) { k.sessionId == sessionId })
      .toArray();
  };

  /// Compare the stored hash against a caller-provided hash for tamper detection.
  /// Returns true when the hashes match (payload has not been tampered with).
  public func verifySessionIntegrity(
    sessions : Map.Map<Text, SessionTypes.PrivateSession>,
    caller : Principal,
    sessionId : Text,
    providedHash : Text,
  ) : Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous callers not allowed");

    let session = switch (sessions.get(sessionId)) {
      case (?s) s;
      case null Runtime.trap("Session not found");
    };

    if (not isParticipant(session, caller)) Runtime.trap("Access denied: not a session participant");

    session.payloadHash == providedHash;
  };
};
