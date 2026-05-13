import CommonTypes "common";

module {
  // A private session between a coach and client.
  // The canister NEVER stores or receives plaintext — only ciphertext and hashes.
  public type PrivateSession = {
    id : Text;
    coachId : CommonTypes.UserId;
    clientId : CommonTypes.UserId;
    // Ciphertext produced by the client before submission. The canister cannot decrypt this.
    var encryptedPayload : Text;
    // SHA-256 or similar hash of the plaintext, produced client-side for tamper detection.
    var payloadHash : Text;
    var messageCount : Nat;
    var lastActivity : CommonTypes.Timestamp;
    var isEncrypted : Bool;
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  // Stores only the public key hint — never a private key.
  // Helps the client identify which key-pair to use for decryption.
  public type SessionKey = {
    sessionId : Text;
    // e.g. key fingerprint / DER-encoded public key bytes as hex, or a key-id reference.
    publicKeyHint : Text;
  };

  // Read-only projection returned to callers — no plaintext, only metadata + ciphertext.
  public type SessionView = {
    id : Text;
    coachId : CommonTypes.UserId;
    clientId : CommonTypes.UserId;
    encryptedPayload : Text;
    payloadHash : Text;
    messageCount : Nat;
    lastActivity : CommonTypes.Timestamp;
    isEncrypted : Bool;
    createdAt : CommonTypes.Timestamp;
  };

  // Safe metadata projection — no ciphertext, no hash.
  public type SessionMetadata = {
    id : Text;
    coachId : CommonTypes.UserId;
    clientId : CommonTypes.UserId;
    messageCount : Nat;
    lastActivity : CommonTypes.Timestamp;
    encryptionVerified : Bool;
  };
};
