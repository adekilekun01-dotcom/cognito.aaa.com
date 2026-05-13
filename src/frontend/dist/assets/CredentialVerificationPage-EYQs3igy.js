import { m as useParams, j as jsxRuntimeExports, S as Shield } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { r as useGetPublicCredential } from "./index-m_pRHqsn.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import "./useMutation-fWHqMSNQ.js";
const MS_PER_NS = 1000000n;
function fmtDate(ts) {
  return new Date(Number(ts / MS_PER_NS)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function CredentialVerificationPage() {
  const { credentialId, principalId } = useParams({
    from: "/verify-credential/$credentialId/$principalId"
  });
  const {
    data: credential,
    isLoading,
    isError
  } = useGetPublicCredential(credentialId, principalId);
  const isVerified = ((credential == null ? void 0 : credential.isActive) ?? false) && !(credential == null ? void 0 : credential.isRevoked);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "credential_verification.page",
      className: "min-h-screen bg-background flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "border-b border-border bg-card px-6 py-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg gradient-gold-accent flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-secondary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-lg text-foreground", children: "Cognito" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-muted-foreground text-sm", children: "· Credential Verification" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-md", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, {}) : isError || !credential ? /* @__PURE__ */ jsxRuntimeExports.jsx(NotFoundState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          VerificationResult,
          {
            credential,
            isVerified
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-border bg-card px-6 py-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "This verification is powered by Cognito — privacy-preserving credential infrastructure on the Internet Computer." }) })
      ]
    }
  );
}
function LoadingState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "credential_verification.loading_state",
      className: "text-center space-y-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full border-2 border-secondary/30 mx-auto flex items-center justify-center animate-pulse", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 32, className: "text-secondary/60" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Verifying credential…" })
      ]
    }
  );
}
function NotFoundState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.92 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4 },
      "data-ocid": "credential_verification.error_state",
      className: "text-center space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full border-2 border-destructive/40 bg-destructive/10 mx-auto flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 40, className: "text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground mb-2", children: "Credential Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This credential could not be found or has been removed. The link may be expired, revoked, or incorrect." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 12 }),
          " Invalid or Revoked"
        ] })
      ]
    }
  );
}
function VerificationResult({
  credential,
  isVerified
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.45, ease: "easeOut" },
      className: "space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { scale: 0 },
              animate: { scale: 1 },
              transition: {
                delay: 0.15,
                type: "spring",
                stiffness: 220,
                damping: 16
              },
              className: `w-28 h-28 rounded-full mx-auto flex items-center justify-center mb-4 ${isVerified ? "gradient-gold-accent shadow-gold-glow" : "border-2 border-destructive/50 bg-destructive/10"}`,
              children: isVerified ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 52, className: "text-secondary-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 52, className: "text-destructive" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: `font-display text-2xl font-bold mb-1 ${isVerified ? "text-foreground" : "text-destructive"}`,
              children: isVerified ? "Verified on Cognito" : "Credential Revoked"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: isVerified ? "This credential has been cryptographically verified." : "This credential has been revoked by its holder." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "credential_verification.card",
            className: `rounded-2xl border p-6 space-y-4 ${isVerified ? "border-secondary/30 bg-card shadow-gold-glow" : "border-destructive/30 bg-card"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DetailRow,
                {
                  label: "Credential Type",
                  value: credential.credentialType,
                  highlight: isVerified
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Holder", value: credential.holderAlias }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DetailRow,
                {
                  label: "Verified On",
                  value: fmtDate(credential.verificationDate)
                }
              ),
              credential.expiresAt !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Expires", value: fmtDate(credential.expiresAt) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 border-t border-border flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Status" }),
                isVerified ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1 bg-emerald-500/15 text-emerald-400 border-emerald-500/30", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10 }),
                  " Active & Verified"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 10 }),
                  " Revoked"
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function DetailRow({
  label,
  value,
  highlight = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `text-sm font-medium text-right truncate ${highlight ? "text-secondary" : "text-foreground"}`,
        children: value
      }
    )
  ] });
}
export {
  CredentialVerificationPage as default
};
