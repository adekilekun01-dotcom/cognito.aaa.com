import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, i as ShieldCheck, f as Skeleton, g as formatDate, B as Button } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { f as useMyVerifiedCredentials, M as useMySharedCredentials, N as useShareCredential, O as useRevokeCredentialShare } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { E as ExternalLink } from "./external-link-CvqXyHts.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as Copy } from "./copy-CxjYMJZW.js";
import { T as Trash2 } from "./trash-2-SuJnzrR7.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode);
const MS_PER_NS = 1000000n;
function timestampToMs(ts) {
  return Number(ts / MS_PER_NS);
}
function isExpired(expiresAt) {
  return Date.now() > timestampToMs(expiresAt);
}
function LinkedInIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: 14,
      height: 14,
      fill: "currentColor",
      "aria-label": "LinkedIn",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "LinkedIn" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" })
      ]
    }
  );
}
function CredentialCard({
  cred,
  sharedRecord,
  onShare,
  onRevoke,
  isSharing,
  isRevoking
}) {
  const expired = isExpired(cred.expiresAt);
  const activeShare = sharedRecord && !sharedRecord.isRevoked;
  function copyLink() {
    if (!sharedRecord) return;
    navigator.clipboard.writeText(sharedRecord.verificationUrl).then(() => {
      ue.success("Verification link copied!", { duration: 3e3 });
    });
  }
  function openLinkedIn() {
    if (!sharedRecord) return;
    const text = `I'm verified on Cognito as ${cred.credentialType}. You can verify my credential here: ${sharedRecord.verificationUrl}`;
    const url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(sharedRecord.verificationUrl)}&summary=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      "data-ocid": "credential_sharing.card",
      className: `rounded-xl border p-5 flex flex-col gap-4 transition-all duration-200 ${activeShare ? "border-secondary/40 bg-card shadow-gold-glow" : "border-border bg-card hover:border-muted-foreground/30"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-secondary/10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 16, className: "text-secondary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: cred.credentialType }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "Issued ",
                formatDate(cred.issuedAt)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
            expired ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "gap-1 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 10 }),
              " Expired"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1 text-xs bg-emerald-500/15 text-emerald-400 border-emerald-500/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10 }),
              " Active"
            ] }),
            activeShare && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1 text-xs bg-secondary/15 text-secondary border-secondary/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { size: 10 }),
              " Shared"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11 }),
          " Expires ",
          formatDate(cred.expiresAt)
        ] }) }),
        activeShare && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-secondary/20 bg-secondary/5 px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Verification URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-foreground truncate", children: sharedRecord.verificationUrl })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: activeShare ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              "data-ocid": "credential_sharing.copy_link_button",
              onClick: copyLink,
              className: "gap-1.5 border-border text-foreground hover:border-secondary/40 hover:text-secondary text-xs h-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 12 }),
                " Copy Link"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              "data-ocid": "credential_sharing.linkedin_button",
              onClick: openLinkedIn,
              className: "gap-1.5 border-border text-foreground hover:border-accent/40 hover:text-accent text-xs h-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LinkedInIcon, {}),
                " LinkedIn"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "ghost",
              "data-ocid": "credential_sharing.revoke_button",
              disabled: isRevoking,
              onClick: () => onRevoke(sharedRecord.credentialId),
              className: "gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive text-xs h-8 ml-auto",
              children: [
                isRevoking ? /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 }),
                "Revoke"
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            "data-ocid": "credential_sharing.share_button",
            disabled: isSharing || expired,
            onClick: () => onShare(cred.id),
            className: "gap-1.5 bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary/20 text-xs h-8",
            variant: "ghost",
            children: isSharing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "animate-spin" }),
              " Sharing…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 12 }),
              " Share Credential"
            ] })
          }
        ) })
      ]
    }
  );
}
function PageSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: Array.from({ length: 4 }, (_, i) => `sk-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, k)) });
}
function CredentialSharingPage() {
  const { data: verified = [], isLoading: loadingVerified } = useMyVerifiedCredentials();
  const { data: sharedRecords = [], isLoading: loadingShared } = useMySharedCredentials();
  const share = useShareCredential();
  const revoke = useRevokeCredentialShare();
  const [sharingId, setSharingId] = reactExports.useState(null);
  const [revokingId, setRevokingId] = reactExports.useState(null);
  const [locallyRevoked, setLocallyRevoked] = reactExports.useState(/* @__PURE__ */ new Set());
  const isLoading = loadingVerified || loadingShared;
  const shareMap = /* @__PURE__ */ new Map();
  for (const r of sharedRecords) {
    if (!r.isRevoked && !locallyRevoked.has(r.credentialId)) {
      shareMap.set(r.credentialType, {
        credentialId: r.credentialId,
        verificationUrl: r.verificationUrl,
        isRevoked: false
      });
    }
  }
  async function handleShare(credentialId) {
    setSharingId(credentialId);
    try {
      const result = await share.mutateAsync(String(credentialId));
      if ("ok" in result) {
        ue.success("Credential shared!", {
          description: "Your verification link is ready to copy."
        });
      } else {
        ue.error("Share failed", { description: result.err });
      }
    } catch {
      ue.error("Share failed", { description: "Please try again." });
    } finally {
      setSharingId(null);
    }
  }
  async function handleRevoke(credentialId) {
    setRevokingId(credentialId);
    setLocallyRevoked((prev) => /* @__PURE__ */ new Set([...prev, credentialId]));
    try {
      const result = await revoke.mutateAsync(credentialId);
      if ("ok" in result) {
        ue.success("Share revoked", {
          description: "The verification link is no longer active."
        });
      } else {
        setLocallyRevoked((prev) => {
          const next = new Set(prev);
          next.delete(credentialId);
          return next;
        });
        ue.error("Revoke failed", { description: result.err });
      }
    } catch {
      setLocallyRevoked((prev) => {
        const next = new Set(prev);
        next.delete(credentialId);
        return next;
      });
      ue.error("Revoke failed", { description: "Please try again." });
    } finally {
      setRevokingId(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "credential_sharing.page",
      className: "max-w-5xl mx-auto px-4 py-8 space-y-10",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-secondary/10 border border-secondary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "text-secondary", size: 22 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Share Your Verified Credentials" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl leading-relaxed", children: "Generate a public verification link for any of your verified credentials. Share on LinkedIn, your résumé, or anywhere else. Revoke access at any time." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "credential_sharing.list", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(PageSkeleton, {}) : verified.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            "data-ocid": "credential_sharing.empty_state",
            className: "border border-dashed border-border rounded-xl p-12 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ShieldCheck,
                {
                  size: 40,
                  className: "mx-auto text-muted-foreground mb-4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-1", children: "No verified credentials yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Verify your first credential on the",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/credentials",
                    className: "text-secondary underline underline-offset-2 hover:text-secondary/80",
                    children: "Credentials page"
                  }
                ),
                " ",
                "to start sharing."
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: verified.map((cred, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: idx * 0.07, duration: 0.32 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              CredentialCard,
              {
                cred,
                sharedRecord: shareMap.get(cred.credentialType),
                onShare: handleShare,
                onRevoke: handleRevoke,
                isSharing: sharingId === cred.id,
                isRevoking: revokingId !== null
              }
            )
          },
          String(cred.id)
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "rounded-xl border border-accent/20 bg-accent/5 px-5 py-4 flex items-start gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 18, className: "text-accent shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-accent", children: "Privacy-preserving sharing" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Verification links expose only your credential type, alias, and status — never your underlying data or identity. You can revoke any link at any time and it will immediately stop working for external viewers." })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  CredentialSharingPage as default
};
