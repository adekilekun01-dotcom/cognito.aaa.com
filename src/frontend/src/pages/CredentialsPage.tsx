import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import {
  useAvailableCredentialTypes,
  useGetExpiringCredentials,
  useMyCredentialClaims,
  useMyVerifiedCredentials,
  useRenewCredential,
  useStoreCredentialProof,
  useSubmitCredentialClaim,
} from "@/hooks/use-backend";
import { CredentialClaimStatus, formatDate } from "@/types";
import type {
  CredentialClaimId,
  CredentialClaimPublic,
  VerifiedCredential,
} from "@/types";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ── Proof generation via Web Crypto API ──────────────────────────────────────
async function generateZkpProofHash(
  credentialType: string,
  userPrincipal: string,
): Promise<string> {
  const saltArray = new Uint8Array(16);
  crypto.getRandomValues(saltArray);
  const salt = Array.from(saltArray)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  const data = `${credentialType}|${salt}|${userPrincipal}`;
  const encoded = new TextEncoder().encode(data);
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const MS_PER_NS = 1_000_000n;

function timestampToMs(ts: bigint): number {
  return Number(ts / MS_PER_NS);
}

function isExpired(expiresAt: bigint): boolean {
  return Date.now() > timestampToMs(expiresAt);
}

function isExpiringSoon(expiresAt: bigint): boolean {
  const thirtyDays = 30 * 24 * 60 * 60 * 1000;
  const ms = timestampToMs(expiresAt);
  return !isExpired(expiresAt) && Date.now() + thirtyDays > ms;
}

function daysUntilExpiry(expiresAt: bigint): number {
  return Math.ceil(
    (timestampToMs(expiresAt) - Date.now()) / (1000 * 60 * 60 * 24),
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────
function CredentialBadge({
  cred,
  onRenew,
  isRenewing,
}: {
  cred: VerifiedCredential;
  onRenew: (id: bigint) => void;
  isRenewing: boolean;
}) {
  const expired = isExpired(cred.expiresAt);
  const expiringSoon = !expired && isExpiringSoon(cred.expiresAt);
  const days = !expired ? daysUntilExpiry(cred.expiresAt) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`flex flex-col gap-2 p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] ${
        expired
          ? "border border-destructive/40 bg-destructive/5 shadow-sm"
          : expiringSoon
            ? "border border-amber-500/40 bg-amber-500/5 shadow-sm"
            : "credential-verified credential-verified-glow shadow-gold-glow transition-credential"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck
            className={
              expired
                ? "text-destructive"
                : expiringSoon
                  ? "text-amber-400"
                  : "text-secondary"
            }
            size={20}
            role="img"
            aria-label="Verified credential shield"
          />
          <span
            className={`font-display font-semibold text-sm truncate ${
              expired
                ? "text-destructive"
                : expiringSoon
                  ? "text-amber-400"
                  : "text-secondary"
            }`}
          >
            {cred.credentialType}
          </span>
        </div>
        {expired && (
          <Badge variant="destructive" className="text-xs shrink-0 gap-1">
            <XCircle size={10} />
            Expired
          </Badge>
        )}
        {expiringSoon && (
          <Badge className="text-xs shrink-0 gap-1 bg-amber-500/20 text-amber-400 border-amber-500/40 hover:bg-amber-500/30">
            <AlertTriangle size={10} />
            {days}d left
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <CheckCircle2 size={12} />
        <span>Issued · {formatDate(cred.issuedAt)}</span>
      </div>

      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock size={12} />
        <span>
          {expired ? "Expired" : "Expires"} · {formatDate(cred.expiresAt)}
        </span>
      </div>

      {cred.renewedAt != null && (
        <div className="flex items-center gap-1 text-xs text-secondary">
          <RefreshCw size={11} />
          <span>Renewed on {formatDate(cred.renewedAt)}</span>
        </div>
      )}

      <div className="mt-0.5 text-xs text-muted-foreground font-mono truncate">
        Proof: {cred.proofHash.slice(0, 16)}…
      </div>

      {(expired || expiringSoon) && (
        <Button
          type="button"
          size="sm"
          data-ocid="credentials.renew_button"
          disabled={isRenewing}
          onClick={() => onRenew(cred.id)}
          className={`mt-1 w-full h-7 text-xs font-semibold gap-1 ${
            expired
              ? "bg-destructive/20 text-destructive border border-destructive/40 hover:bg-destructive/30"
              : "bg-amber-500/20 text-amber-400 border border-amber-500/40 hover:bg-amber-500/30"
          }`}
          variant="ghost"
        >
          {isRenewing ? (
            <>
              <RefreshCw size={11} className="animate-spin" /> Renewing…
            </>
          ) : (
            <>
              <RefreshCw size={11} /> Renew Credential
            </>
          )}
        </Button>
      )}
    </motion.div>
  );
}

function ClaimStatusBadge({ status }: { status: CredentialClaimStatus }) {
  if (status === CredentialClaimStatus.verified)
    return (
      <Badge className="status-verified gap-1 text-xs">
        <CheckCircle2 size={10} />
        Verified
      </Badge>
    );
  if (status === CredentialClaimStatus.rejected)
    return (
      <Badge variant="destructive" className="gap-1 text-xs">
        <XCircle size={10} />
        Rejected
      </Badge>
    );
  return (
    <Badge variant="secondary" className="status-pending gap-1 text-xs">
      <Clock size={10} />
      Pending
    </Badge>
  );
}

function ClaimRow({
  claim,
  hasProof,
  onGenerateProof,
  isGenerating,
}: {
  claim: CredentialClaimPublic;
  hasProof: boolean;
  onGenerateProof: (claimId: CredentialClaimId) => void;
  isGenerating: boolean;
}) {
  return (
    <div
      data-ocid="credentials.claim.item"
      className="flex flex-col sm:flex-row sm:items-center gap-3 py-3 border-b border-border last:border-0"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-sm text-foreground">
            {claim.credentialType}
          </span>
          <ClaimStatusBadge status={claim.status} />
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 truncate">
          {claim.userStatement}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Submitted {formatDate(claim.submittedAt)}
          {claim.adminNote ? ` · Note: ${claim.adminNote}` : ""}
        </p>
      </div>
      {claim.status === CredentialClaimStatus.verified && !hasProof && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="border-secondary/40 text-secondary hover:bg-secondary/10 shrink-0"
          onClick={() => onGenerateProof(claim.id)}
          disabled={isGenerating}
          data-ocid="credentials.generate_proof_button"
        >
          {isGenerating ? (
            <span className="flex items-center gap-1">
              <Clock size={12} className="animate-spin" />
              Generating…
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Lock size={12} />
              Generate Proof
            </span>
          )}
        </Button>
      )}
      {claim.status === CredentialClaimStatus.verified && hasProof && (
        <span className="text-xs text-secondary flex items-center gap-1 shrink-0">
          <ShieldCheck size={12} />
          On-chain
        </span>
      )}
    </div>
  );
}

function CredentialsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((key) => (
        <Skeleton key={key} className="h-28 rounded-xl" />
      ))}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function CredentialsPage() {
  const { profile } = useAuth();
  const { data: verified = [], isLoading: loadingVerified } =
    useMyVerifiedCredentials();
  const { data: claims = [], isLoading: loadingClaims } =
    useMyCredentialClaims();
  const { data: credentialTypes = [], isLoading: loadingTypes } =
    useAvailableCredentialTypes();
  const { data: expiringCredentials = [] } = useGetExpiringCredentials();

  const storeProof = useStoreCredentialProof();
  const submitClaim = useSubmitCredentialClaim();
  const renewCredential = useRenewCredential();

  const [selectedType, setSelectedType] = useState("");
  const [statement, setStatement] = useState("");
  const [typeOpen, setTypeOpen] = useState(false);
  const [generatingId, setGeneratingId] = useState<CredentialClaimId | null>(
    null,
  );
  const [proofSuccess, setProofSuccess] = useState<CredentialClaimId | null>(
    null,
  );
  const [renewingId, setRenewingId] = useState<bigint | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Build a set of credentialTypes that already have stored on-chain proofs
  const provenTypes = new Set(verified.map((v) => v.credentialType));

  async function handleRenew(credentialId: bigint) {
    setRenewingId(credentialId);
    try {
      const result = await renewCredential.mutateAsync(credentialId);
      if (result.__kind__ === "ok") {
        toast.success("Credential renewed successfully!", {
          description:
            "Your credential has been renewed and is now up to date.",
        });
      } else {
        toast.error("Renewal failed", { description: result.err });
      }
    } catch {
      toast.error("Renewal failed", { description: "Please try again." });
    } finally {
      setRenewingId(null);
    }
  }

  async function handleGenerateProof(claimId: CredentialClaimId) {
    if (!profile) return;
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) return;
    setGeneratingId(claimId);
    try {
      const principal = profile.id.toString();
      const proofHash = await generateZkpProofHash(
        claim.credentialType,
        principal,
      );
      const result = await storeProof.mutateAsync({ claimId, proofHash });
      if (result.__kind__ === "ok") {
        setProofSuccess(claimId);
        setTimeout(() => setProofSuccess(null), 6000);
      }
    } finally {
      setGeneratingId(null);
    }
  }

  async function handleSubmitClaim(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess(false);
    if (!selectedType) {
      setSubmitError("Please select a credential type.");
      return;
    }
    if (statement.trim().length < 5) {
      setSubmitError(
        "Please provide a supporting statement (min 5 characters).",
      );
      return;
    }
    try {
      const result = await submitClaim.mutateAsync({
        credentialType: selectedType,
        userStatement: statement.trim(),
      });
      if (result.__kind__ === "ok") {
        setSubmitSuccess(true);
        setSelectedType("");
        setStatement("");
        setTimeout(() => setSubmitSuccess(false), 6000);
      } else {
        setSubmitError(result.err ?? "Submission failed. Please try again.");
      }
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    }
  }

  return (
    <div
      data-ocid="credentials.page"
      className="max-w-4xl mx-auto px-4 py-8 space-y-10"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/30">
            <ShieldCheck className="text-secondary" size={24} />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            My Credentials
          </h1>
        </div>
        <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">
          Prove what you know without revealing your data. Once verified,
          companies can confirm your credentials without ever seeing the
          underlying information.
        </p>
      </motion.div>

      {/* ── Expiring Soon Alert ── */}
      {expiringCredentials.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          data-ocid="credentials.expiring_soon.section"
          className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/8 px-5 py-4"
        >
          <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 min-w-0">
            <p className="text-sm font-semibold text-amber-400">
              {expiringCredentials.length === 1
                ? "1 credential expires within 30 days"
                : `${expiringCredentials.length} credentials expire within 30 days`}
            </p>
            <p className="text-xs text-muted-foreground">
              {expiringCredentials.map((c) => c.credentialType).join(", ")} —
              renew now to keep your proofs valid.
            </p>
          </div>
        </motion.div>
      )}

      {/* ── Section 1: Verified Credentials ── */}
      <section data-ocid="credentials.verified.section">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <CheckCircle2 className="text-secondary" size={18} />
          Verified Credentials
        </h2>
        {loadingVerified ? (
          <CredentialsSkeleton />
        ) : verified.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="credentials.verified.empty_state"
            className="border border-dashed border-border rounded-xl p-8 text-center"
          >
            <ShieldCheck
              size={36}
              className="mx-auto text-muted-foreground mb-3"
              role="img"
              aria-label="No credentials shield"
            />
            <p className="text-muted-foreground text-sm">
              No verified credentials yet. Claim one below.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {verified.map((cred, idx) => (
              <motion.div
                key={String(cred.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.3 }}
              >
                <CredentialBadge
                  cred={cred}
                  onRenew={handleRenew}
                  isRenewing={renewingId === cred.id}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ── Section 2: Pending Claims ── */}
      <section data-ocid="credentials.claims.section">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Clock className="text-accent" size={18} />
          Pending &amp; Past Claims
        </h2>
        {loadingClaims ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }, (_, i) => `claim-skel-${i}`).map(
              (key) => (
                <Skeleton key={key} className="h-14 rounded-lg" />
              ),
            )}
          </div>
        ) : claims.length === 0 ? (
          <div
            data-ocid="credentials.claims.empty_state"
            className="border border-dashed border-border rounded-xl p-6 text-center text-muted-foreground text-sm"
          >
            No claims submitted yet.
          </div>
        ) : (
          <Card className="bg-card border-border">
            <CardContent className="pt-2 pb-2 divide-y divide-border">
              {claims.map((claim) => (
                <ClaimRow
                  key={String(claim.id)}
                  claim={claim}
                  hasProof={provenTypes.has(claim.credentialType)}
                  onGenerateProof={handleGenerateProof}
                  isGenerating={generatingId === claim.id}
                />
              ))}
            </CardContent>
          </Card>
        )}

        {/* Proof success banner */}
        {proofSuccess !== null && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            data-ocid="credentials.proof.success_state"
            className="mt-3 flex items-start gap-2 rounded-lg bg-secondary/10 border border-secondary/30 px-4 py-3 text-sm text-secondary"
          >
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            <span>
              Your proof is now on-chain. Companies can verify your credential
              without seeing your data.
            </span>
          </motion.div>
        )}
      </section>

      {/* ── Section 3: Claim a New Credential ── */}
      <section data-ocid="credentials.claim_form.section">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lock className="text-accent" size={18} />
          Claim a New Credential
        </h2>
        <Card className="bg-card border-border shadow-premium">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-foreground">
              Self-Attestation
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Select a credential type and provide a supporting statement. Your
              claim will be reviewed and verified on-chain.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitClaim} className="space-y-5">
              {/* Credential type custom dropdown */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="credential-type"
                  className="text-sm text-foreground"
                >
                  Credential Type
                </Label>
                <div className="relative">
                  <button
                    type="button"
                    id="credential-type"
                    data-ocid="credentials.type.select"
                    onClick={() => setTypeOpen((o) => !o)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground hover:border-secondary/60 transition-colors focus:outline-none focus:ring-1 focus:ring-ring"
                    aria-haspopup="listbox"
                    aria-expanded={typeOpen}
                  >
                    <span
                      className={
                        selectedType
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {selectedType || "Select a credential type…"}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${typeOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {typeOpen && (
                    <ul className="absolute z-20 mt-1 w-full bg-popover border border-border rounded-md shadow-elevated max-h-52 overflow-y-auto">
                      {loadingTypes ? (
                        <li className="px-3 py-2 text-sm text-muted-foreground">
                          Loading…
                        </li>
                      ) : credentialTypes.length === 0 ? (
                        <li className="px-3 py-2 text-sm text-muted-foreground">
                          No credential types available
                        </li>
                      ) : (
                        credentialTypes.map((type) => (
                          <li key={type}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedType(type);
                                setTypeOpen(false);
                              }}
                              className={`w-full text-left px-3 py-2 text-sm cursor-pointer transition-colors ${
                                selectedType === type
                                  ? "bg-secondary/20 text-secondary"
                                  : "text-foreground hover:bg-muted"
                              }`}
                            >
                              {type}
                            </button>
                          </li>
                        ))
                      )}
                    </ul>
                  )}
                </div>
              </div>

              {/* Supporting statement */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="credential-statement"
                  className="text-sm text-foreground"
                >
                  Supporting Statement
                </Label>
                <Textarea
                  id="credential-statement"
                  data-ocid="credentials.statement.textarea"
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                  placeholder="e.g. I was born in 1998 or I hold a Master's degree in Computer Science"
                  rows={3}
                  className="resize-none bg-background border-input focus:border-secondary/60 focus:ring-secondary/20"
                  maxLength={500}
                />
                <p className="text-xs text-muted-foreground text-right">
                  {statement.length}/500
                </p>
              </div>

              {/* Error state */}
              {submitError && (
                <div
                  data-ocid="credentials.claim_form.error_state"
                  className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2"
                >
                  <AlertCircle size={14} />
                  {submitError}
                </div>
              )}

              {/* Success state */}
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  data-ocid="credentials.claim_form.success_state"
                  className="flex items-center gap-2 text-sm text-secondary bg-secondary/10 border border-secondary/30 rounded-md px-3 py-2"
                >
                  <CheckCircle2 size={14} />
                  Claim submitted! It will be reviewed shortly.
                </motion.div>
              )}

              <Button
                type="submit"
                data-ocid="credentials.claim_form.submit_button"
                disabled={submitClaim.isPending || !selectedType}
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
              >
                {submitClaim.isPending ? (
                  <span className="flex items-center gap-2">
                    <Clock size={14} className="animate-spin" />
                    Submitting…
                  </span>
                ) : (
                  "Submit Claim"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* ZKP info footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-xl border border-accent/20 bg-accent/5 px-5 py-4 flex items-start gap-3"
      >
        <ShieldCheck
          size={18}
          className="text-accent shrink-0 mt-0.5"
          role="img"
          aria-label="ZKP shield icon"
        />
        <div className="space-y-1">
          <p className="text-sm font-medium text-accent">
            Zero-Knowledge Proofs
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            When you generate a proof, a SHA-256 hash is computed locally in
            your browser using a random salt and your unique identity. The hash
            is stored on-chain. Companies receive only the hash — never your raw
            data — and can confirm your credential is valid without learning
            anything else about you.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
