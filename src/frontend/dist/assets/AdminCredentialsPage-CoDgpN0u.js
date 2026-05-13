import { C as CredentialClaimStatus, j as jsxRuntimeExports, f as Skeleton, F as FileText, r as reactExports, i as ShieldCheck, g as formatDate, B as Button, k as getCredentialStatusLabel } from "./index-CLZl3THC.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DE75RLbW.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CJ2RJk33.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { m as useAdminCredentialClaims, n as useAdminReviewCredentialClaim } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { A as Award } from "./award-CWZzNSgH.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import "./index-CDsEZQfh.js";
import "./index-J5z73MEJ.js";
import "./useMutation-fWHqMSNQ.js";
function SkeletonRows({ ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": ocid, children: Array.from({ length: 4 }, (_, i) => `skel-cred-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, k)) });
}
function EmptyState({ message, ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "py-16 text-center bg-card border border-border rounded-xl",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 36, className: "text-muted-foreground mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-1", children: message }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Nothing to show here yet." })
      ]
    }
  );
}
function StatusBadge({ status }) {
  const label = getCredentialStatusLabel(status);
  if (status === CredentialClaimStatus.verified)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-verified px-2 py-0.5 rounded-full text-xs font-semibold", children: label });
  if (status === CredentialClaimStatus.rejected)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-rejected px-2 py-0.5 rounded-full text-xs font-semibold", children: label });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-pending px-2 py-0.5 rounded-full text-xs font-semibold border border-border", children: label });
}
function RejectClaimModal({
  claimId,
  credentialType,
  onClose
}) {
  const [note, setNote] = reactExports.useState("");
  const reviewMutation = useAdminReviewCredentialClaim();
  const handleReject = async () => {
    try {
      const result = await reviewMutation.mutateAsync({
        claimId,
        approved: false,
        adminNote: note.trim() || null
      });
      if (result.__kind__ === "ok") {
        ue.success("Credential claim rejected");
        onClose();
      } else {
        ue.error(`Rejection failed: ${result.err}`);
      }
    } catch {
      ue.error("Failed to reject claim");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-md",
      "data-ocid": "admin.credentials.reject.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Reject Credential Claim" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Rejecting claim for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: credentialType }),
            ". Optionally provide a reason."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: note,
              onChange: (e) => setNote(e.target.value),
              placeholder: "Rejection reason (optional)…",
              rows: 3,
              className: "bg-background border-input resize-none",
              "data-ocid": "admin.credentials.reject.note.textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              onClick: onClose,
              "data-ocid": "admin.credentials.reject.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "destructive",
              onClick: handleReject,
              disabled: reviewMutation.isPending,
              "data-ocid": "admin.credentials.reject.confirm_button",
              children: reviewMutation.isPending ? "Rejecting…" : "Confirm Reject"
            }
          )
        ] })
      ]
    }
  ) });
}
function PendingClaimRow({
  claim,
  index
}) {
  const [rejectOpen, setRejectOpen] = reactExports.useState(false);
  const [approving, setApproving] = reactExports.useState(false);
  const reviewMutation = useAdminReviewCredentialClaim();
  const truncatedId = `${claim.userId.toString().slice(0, 16)}…`;
  const handleVerify = async () => {
    setApproving(true);
    try {
      const result = await reviewMutation.mutateAsync({
        claimId: claim.id,
        approved: true,
        adminNote: null
      });
      if (result.__kind__ === "ok") {
        ue.success(`✓ ${claim.credentialType} credential claim verified`);
      } else {
        ue.error(`Verification failed: ${result.err}`);
      }
    } catch {
      ue.error("Failed to verify claim");
    } finally {
      setApproving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: index * 0.05, duration: 0.3 },
        className: "bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-secondary/30 transition-smooth",
        "data-ocid": `admin.credentials.pending.item.${index}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 14, className: "text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm", children: claim.credentialType }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: truncatedId })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: "Statement:" }),
              " ",
              claim.userStatement
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Submitted ",
              formatDate(claim.submittedAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => setRejectOpen(true),
                className: "border-destructive/40 text-destructive hover:bg-destructive/10 text-xs",
                "data-ocid": `admin.credentials.pending.reject_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 12, className: "mr-1" }),
                  "Reject"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: handleVerify,
                disabled: approving || reviewMutation.isPending,
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xs",
                "data-ocid": `admin.credentials.pending.verify_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12, className: "mr-1" }),
                  approving ? "Verifying…" : "Verify"
                ]
              }
            )
          ] })
        ]
      }
    ),
    rejectOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RejectClaimModal,
      {
        claimId: claim.id,
        credentialType: claim.credentialType,
        onClose: () => setRejectOpen(false)
      }
    )
  ] });
}
function ReviewedClaimRow({
  claim,
  index
}) {
  const truncatedId = `${claim.userId.toString().slice(0, 16)}…`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 6 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.04, duration: 0.28 },
      className: "bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4",
      "data-ocid": `admin.credentials.reviewed.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 14, className: "text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm", children: claim.credentialType }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: claim.status }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: truncatedId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: "Statement:" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: claim.userStatement })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Submitted ",
            formatDate(claim.submittedAt)
          ] }),
          claim.reviewedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Reviewed ",
            formatDate(claim.reviewedAt)
          ] })
        ] }),
        claim.adminNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic", children: [
          "Note: ",
          claim.adminNote
        ] })
      ] })
    }
  );
}
function AdminCredentialsPage() {
  const { data: pendingClaims = [], isLoading: loadingPending } = useAdminCredentialClaims(CredentialClaimStatus.pending);
  const { data: verifiedClaims = [], isLoading: loadingVerified } = useAdminCredentialClaims(CredentialClaimStatus.verified);
  const { data: rejectedClaims = [], isLoading: loadingRejected } = useAdminCredentialClaims(CredentialClaimStatus.rejected);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "admin.credentials.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-gold-accent flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 18, className: "text-secondary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Credential Verification" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Review user credential claims and approve verified proofs for the ZKP system." })
          ] }),
          pendingClaims.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 px-3 py-1.5 bg-secondary/10 text-secondary text-xs font-semibold rounded-full border border-secondary/20 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12 }),
            pendingClaims.length,
            " pending"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "pending", "data-ocid": "admin.credentials.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-muted/40 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "pending",
                className: "text-xs",
                "data-ocid": "admin.credentials.pending.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "mr-1.5" }),
                  "Pending",
                  pendingClaims.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 px-1.5 py-0.5 bg-secondary/15 text-secondary text-xs rounded-full", children: pendingClaims.length })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "verified",
                className: "text-xs",
                "data-ocid": "admin.credentials.verified.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12, className: "mr-1.5" }),
                  "Verified"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "rejected",
                className: "text-xs",
                "data-ocid": "admin.credentials.rejected.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 12, className: "mr-1.5" }),
                  "Rejected"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "pending", className: "mt-5", children: loadingPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.credentials.pending.loading_state" }) : pendingClaims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No pending credential claims",
              ocid: "admin.credentials.pending.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pendingClaims.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PendingClaimRow, { claim: c, index: i + 1 }, String(c.id))) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "verified", className: "mt-5", children: loadingVerified ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.credentials.verified.loading_state" }) : verifiedClaims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No verified claims yet",
              ocid: "admin.credentials.verified.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: verifiedClaims.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewedClaimRow, { claim: c, index: i + 1 }, String(c.id))) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "rejected", className: "mt-5", children: loadingRejected ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.credentials.rejected.loading_state" }) : rejectedClaims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No rejected claims",
              ocid: "admin.credentials.rejected.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: rejectedClaims.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewedClaimRow, { claim: c, index: i + 1 }, String(c.id))) }) })
        ] })
      ]
    }
  );
}
export {
  AdminCredentialsPage as default
};
