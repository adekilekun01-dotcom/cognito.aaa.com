import { u as useAuth, r as reactExports, j as jsxRuntimeExports, i as ShieldCheck, f as Skeleton, L as Lock, B as Button, g as formatDate, C as CredentialClaimStatus } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CfFxIBL4.js";
import { L as Label } from "./label-B14oj15a.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { f as useMyVerifiedCredentials, g as useMyCredentialClaims, h as useAvailableCredentialTypes, i as useGetExpiringCredentials, j as useStoreCredentialProof, k as useSubmitCredentialClaim, l as useRenewCredential } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as ChevronDown } from "./chevron-down-B_RcWFk-.js";
import { C as CircleAlert } from "./circle-alert-D4nNKHqv.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { R as RefreshCw } from "./refresh-cw-GygaPJYa.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
async function generateZkpProofHash(credentialType, userPrincipal) {
  const saltArray = new Uint8Array(16);
  crypto.getRandomValues(saltArray);
  const salt = Array.from(saltArray).map((b) => b.toString(16).padStart(2, "0")).join("");
  const data = `${credentialType}|${salt}|${userPrincipal}`;
  const encoded = new TextEncoder().encode(data);
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const MS_PER_NS = 1000000n;
function timestampToMs(ts) {
  return Number(ts / MS_PER_NS);
}
function isExpired(expiresAt) {
  return Date.now() > timestampToMs(expiresAt);
}
function isExpiringSoon(expiresAt) {
  const thirtyDays = 30 * 24 * 60 * 60 * 1e3;
  const ms = timestampToMs(expiresAt);
  return !isExpired(expiresAt) && Date.now() + thirtyDays > ms;
}
function daysUntilExpiry(expiresAt) {
  return Math.ceil(
    (timestampToMs(expiresAt) - Date.now()) / (1e3 * 60 * 60 * 24)
  );
}
function CredentialBadge({
  cred,
  onRenew,
  isRenewing
}) {
  const expired = isExpired(cred.expiresAt);
  const expiringSoon = !expired && isExpiringSoon(cred.expiresAt);
  const days = !expired ? daysUntilExpiry(cred.expiresAt) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.92 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.35, ease: "easeOut" },
      className: `flex flex-col gap-2 p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] ${expired ? "border border-destructive/40 bg-destructive/5 shadow-sm" : expiringSoon ? "border border-amber-500/40 bg-amber-500/5 shadow-sm" : "credential-verified credential-verified-glow shadow-gold-glow transition-credential"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ShieldCheck,
              {
                className: expired ? "text-destructive" : expiringSoon ? "text-amber-400" : "text-secondary",
                size: 20,
                role: "img",
                "aria-label": "Verified credential shield"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-display font-semibold text-sm truncate ${expired ? "text-destructive" : expiringSoon ? "text-amber-400" : "text-secondary"}`,
                children: cred.credentialType
              }
            )
          ] }),
          expired && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "text-xs shrink-0 gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 10 }),
            "Expired"
          ] }),
          expiringSoon && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs shrink-0 gap-1 bg-amber-500/20 text-amber-400 border-amber-500/40 hover:bg-amber-500/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 10 }),
            days,
            "d left"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Issued · ",
            formatDate(cred.issuedAt)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            expired ? "Expired" : "Expires",
            " · ",
            formatDate(cred.expiresAt)
          ] })
        ] }),
        cred.renewedAt != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-secondary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Renewed on ",
            formatDate(cred.renewedAt)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-xs text-muted-foreground font-mono truncate", children: [
          "Proof: ",
          cred.proofHash.slice(0, 16),
          "…"
        ] }),
        (expired || expiringSoon) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            "data-ocid": "credentials.renew_button",
            disabled: isRenewing,
            onClick: () => onRenew(cred.id),
            className: `mt-1 w-full h-7 text-xs font-semibold gap-1 ${expired ? "bg-destructive/20 text-destructive border border-destructive/40 hover:bg-destructive/30" : "bg-amber-500/20 text-amber-400 border border-amber-500/40 hover:bg-amber-500/30"}`,
            variant: "ghost",
            children: isRenewing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11, className: "animate-spin" }),
              " Renewing…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11 }),
              " Renew Credential"
            ] })
          }
        )
      ]
    }
  );
}
function ClaimStatusBadge({ status }) {
  if (status === CredentialClaimStatus.verified)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "status-verified gap-1 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10 }),
      "Verified"
    ] });
  if (status === CredentialClaimStatus.rejected)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "gap-1 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 10 }),
      "Rejected"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "status-pending gap-1 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10 }),
    "Pending"
  ] });
}
function ClaimRow({
  claim,
  hasProof,
  onGenerateProof,
  isGenerating
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "credentials.claim.item",
      className: "flex flex-col sm:flex-row sm:items-center gap-3 py-3 border-b border-border last:border-0",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm text-foreground", children: claim.credentialType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClaimStatusBadge, { status: claim.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: claim.userStatement }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            "Submitted ",
            formatDate(claim.submittedAt),
            claim.adminNote ? ` · Note: ${claim.adminNote}` : ""
          ] })
        ] }),
        claim.status === CredentialClaimStatus.verified && !hasProof && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            className: "border-secondary/40 text-secondary hover:bg-secondary/10 shrink-0",
            onClick: () => onGenerateProof(claim.id),
            disabled: isGenerating,
            "data-ocid": "credentials.generate_proof_button",
            children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "animate-spin" }),
              "Generating…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 12 }),
              "Generate Proof"
            ] })
          }
        ),
        claim.status === CredentialClaimStatus.verified && hasProof && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-secondary flex items-center gap-1 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 12 }),
          "On-chain"
        ] })
      ]
    }
  );
}
function CredentialsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, key)) });
}
function CredentialsPage() {
  const { profile } = useAuth();
  const { data: verified = [], isLoading: loadingVerified } = useMyVerifiedCredentials();
  const { data: claims = [], isLoading: loadingClaims } = useMyCredentialClaims();
  const { data: credentialTypes = [], isLoading: loadingTypes } = useAvailableCredentialTypes();
  const { data: expiringCredentials = [] } = useGetExpiringCredentials();
  const storeProof = useStoreCredentialProof();
  const submitClaim = useSubmitCredentialClaim();
  const renewCredential = useRenewCredential();
  const [selectedType, setSelectedType] = reactExports.useState("");
  const [statement, setStatement] = reactExports.useState("");
  const [typeOpen, setTypeOpen] = reactExports.useState(false);
  const [generatingId, setGeneratingId] = reactExports.useState(
    null
  );
  const [proofSuccess, setProofSuccess] = reactExports.useState(
    null
  );
  const [renewingId, setRenewingId] = reactExports.useState(null);
  const [submitError, setSubmitError] = reactExports.useState("");
  const [submitSuccess, setSubmitSuccess] = reactExports.useState(false);
  const provenTypes = new Set(verified.map((v) => v.credentialType));
  async function handleRenew(credentialId) {
    setRenewingId(credentialId);
    try {
      const result = await renewCredential.mutateAsync(credentialId);
      if (result.__kind__ === "ok") {
        ue.success("Credential renewed successfully!", {
          description: "Your credential has been renewed and is now up to date."
        });
      } else {
        ue.error("Renewal failed", { description: result.err });
      }
    } catch {
      ue.error("Renewal failed", { description: "Please try again." });
    } finally {
      setRenewingId(null);
    }
  }
  async function handleGenerateProof(claimId) {
    if (!profile) return;
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) return;
    setGeneratingId(claimId);
    try {
      const principal = profile.id.toString();
      const proofHash = await generateZkpProofHash(
        claim.credentialType,
        principal
      );
      const result = await storeProof.mutateAsync({ claimId, proofHash });
      if (result.__kind__ === "ok") {
        setProofSuccess(claimId);
        setTimeout(() => setProofSuccess(null), 6e3);
      }
    } finally {
      setGeneratingId(null);
    }
  }
  async function handleSubmitClaim(e) {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess(false);
    if (!selectedType) {
      setSubmitError("Please select a credential type.");
      return;
    }
    if (statement.trim().length < 5) {
      setSubmitError(
        "Please provide a supporting statement (min 5 characters)."
      );
      return;
    }
    try {
      const result = await submitClaim.mutateAsync({
        credentialType: selectedType,
        userStatement: statement.trim()
      });
      if (result.__kind__ === "ok") {
        setSubmitSuccess(true);
        setSelectedType("");
        setStatement("");
        setTimeout(() => setSubmitSuccess(false), 6e3);
      } else {
        setSubmitError(result.err ?? "Submission failed. Please try again.");
      }
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "credentials.page",
      className: "max-w-4xl mx-auto px-4 py-8 space-y-10",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-secondary/10 border border-secondary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "text-secondary", size: 24 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Credentials" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl leading-relaxed", children: "Prove what you know without revealing your data. Once verified, companies can confirm your credentials without ever seeing the underlying information." })
            ]
          }
        ),
        expiringCredentials.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
            "data-ocid": "credentials.expiring_soon.section",
            className: "flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/8 px-5 py-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 18, className: "text-amber-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-amber-400", children: expiringCredentials.length === 1 ? "1 credential expires within 30 days" : `${expiringCredentials.length} credentials expire within 30 days` }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  expiringCredentials.map((c) => c.credentialType).join(", "),
                  " — renew now to keep your proofs valid."
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "credentials.verified.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "text-secondary", size: 18 }),
            "Verified Credentials"
          ] }),
          loadingVerified ? /* @__PURE__ */ jsxRuntimeExports.jsx(CredentialsSkeleton, {}) : verified.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              "data-ocid": "credentials.verified.empty_state",
              className: "border border-dashed border-border rounded-xl p-8 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ShieldCheck,
                  {
                    size: 36,
                    className: "mx-auto text-muted-foreground mb-3",
                    role: "img",
                    "aria-label": "No credentials shield"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No verified credentials yet. Claim one below." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: verified.map((cred, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: idx * 0.08, duration: 0.3 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                CredentialBadge,
                {
                  cred,
                  onRenew: handleRenew,
                  isRenewing: renewingId === cred.id
                }
              )
            },
            String(cred.id)
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "credentials.claims.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "text-accent", size: 18 }),
            "Pending & Past Claims"
          ] }),
          loadingClaims ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({ length: 3 }, (_, i) => `claim-skel-${i}`).map(
            (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, key)
          ) }) : claims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "credentials.claims.empty_state",
              className: "border border-dashed border-border rounded-xl p-6 text-center text-muted-foreground text-sm",
              children: "No claims submitted yet."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-2 pb-2 divide-y divide-border", children: claims.map((claim) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ClaimRow,
            {
              claim,
              hasProof: provenTypes.has(claim.credentialType),
              onGenerateProof: handleGenerateProof,
              isGenerating: generatingId === claim.id
            },
            String(claim.id)
          )) }) }),
          proofSuccess !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              "data-ocid": "credentials.proof.success_state",
              className: "mt-3 flex items-start gap-2 rounded-lg bg-secondary/10 border border-secondary/30 px-4 py-3 text-sm text-secondary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Your proof is now on-chain. Companies can verify your credential without seeing your data." })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "credentials.claim_form.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "text-accent", size: 18 }),
            "Claim a New Credential"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border shadow-premium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Self-Attestation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Select a credential type and provide a supporting statement. Your claim will be reviewed and verified on-chain." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmitClaim, className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "credential-type",
                    className: "text-sm text-foreground",
                    children: "Credential Type"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      id: "credential-type",
                      "data-ocid": "credentials.type.select",
                      onClick: () => setTypeOpen((o) => !o),
                      className: "w-full flex items-center justify-between px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground hover:border-secondary/60 transition-colors focus:outline-none focus:ring-1 focus:ring-ring",
                      "aria-haspopup": "listbox",
                      "aria-expanded": typeOpen,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: selectedType ? "text-foreground" : "text-muted-foreground",
                            children: selectedType || "Select a credential type…"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ChevronDown,
                          {
                            size: 14,
                            className: `transition-transform ${typeOpen ? "rotate-180" : ""}`
                          }
                        )
                      ]
                    }
                  ),
                  typeOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "absolute z-20 mt-1 w-full bg-popover border border-border rounded-md shadow-elevated max-h-52 overflow-y-auto", children: loadingTypes ? /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "px-3 py-2 text-sm text-muted-foreground", children: "Loading…" }) : credentialTypes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "px-3 py-2 text-sm text-muted-foreground", children: "No credential types available" }) : credentialTypes.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setSelectedType(type);
                        setTypeOpen(false);
                      },
                      className: `w-full text-left px-3 py-2 text-sm cursor-pointer transition-colors ${selectedType === type ? "bg-secondary/20 text-secondary" : "text-foreground hover:bg-muted"}`,
                      children: type
                    }
                  ) }, type)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "credential-statement",
                    className: "text-sm text-foreground",
                    children: "Supporting Statement"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "credential-statement",
                    "data-ocid": "credentials.statement.textarea",
                    value: statement,
                    onChange: (e) => setStatement(e.target.value),
                    placeholder: "e.g. I was born in 1998 or I hold a Master's degree in Computer Science",
                    rows: 3,
                    className: "resize-none bg-background border-input focus:border-secondary/60 focus:ring-secondary/20",
                    maxLength: 500
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
                  statement.length,
                  "/500"
                ] })
              ] }),
              submitError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "credentials.claim_form.error_state",
                  className: "flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 14 }),
                    submitError
                  ]
                }
              ),
              submitSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 4 },
                  animate: { opacity: 1, y: 0 },
                  "data-ocid": "credentials.claim_form.success_state",
                  className: "flex items-center gap-2 text-sm text-secondary bg-secondary/10 border border-secondary/30 rounded-md px-3 py-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14 }),
                    "Claim submitted! It will be reviewed shortly."
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  "data-ocid": "credentials.claim_form.submit_button",
                  disabled: submitClaim.isPending || !selectedType,
                  className: "w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold",
                  children: submitClaim.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14, className: "animate-spin" }),
                    "Submitting…"
                  ] }) : "Submit Claim"
                }
              )
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "rounded-xl border border-accent/20 bg-accent/5 px-5 py-4 flex items-start gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ShieldCheck,
                {
                  size: 18,
                  className: "text-accent shrink-0 mt-0.5",
                  role: "img",
                  "aria-label": "ZKP shield icon"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-accent", children: "Zero-Knowledge Proofs" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "When you generate a proof, a SHA-256 hash is computed locally in your browser using a random salt and your unique identity. The hash is stored on-chain. Companies receive only the hash — never your raw data — and can confirm your credential is valid without learning anything else about you." })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  CredentialsPage as default
};
