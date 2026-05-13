import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, O as getContributionTypeLabel, g as formatDate, B as Button, P as ContributionStatus, f as Skeleton } from "./index-CLZl3THC.js";
import { A as AlertDialog, a as AlertDialogTrigger, b as AlertDialogContent, c as AlertDialogHeader, d as AlertDialogTitle, e as AlertDialogDescription, f as AlertDialogFooter, g as AlertDialogCancel, h as AlertDialogAction } from "./alert-dialog-CwnnN0LU.js";
import { D as Dialog, e as DialogTrigger, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, d as DialogFooter } from "./dialog-DE75RLbW.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { C as ChevronDown } from "./chevron-down-B_RcWFk-.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { C as Coins } from "./coins-xek3yB-G.js";
import { P as useAdminPendingQueue, Q as useAdminReviewContribution, R as useAdminAllocateReward } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { C as CircleAlert } from "./circle-alert-D4nNKHqv.js";
import "./index-J5z73MEJ.js";
import "./index-CDsEZQfh.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode);
function ContributionReviewCard({
  contribution,
  submitterName,
  categoryName,
  isReviewing,
  isAllocating,
  onReview,
  onAllocate,
  index
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const [note, setNote] = reactExports.useState("");
  const [allocAmount, setAllocAmount] = reactExports.useState("");
  const [allocOpen, setAllocOpen] = reactExports.useState(false);
  const preview = contribution.content.length > 200 ? `${contribution.content.slice(0, 200)}…` : contribution.content;
  const handleAllocate = () => {
    const parsed = Number.parseInt(allocAmount, 10);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    onAllocate(String(contribution.id), BigInt(parsed));
    setAllocOpen(false);
    setAllocAmount("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl shadow-subtle overflow-hidden",
      "data-ocid": `admin.contributions.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-b border-border/60 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full gradient-blue-accent flex items-center justify-center text-xs font-semibold text-accent-foreground flex-shrink-0", children: submitterName.slice(0, 2).toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: submitterName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-1.5 py-0.5 bg-secondary/10 text-secondary rounded font-medium", children: categoryName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-1.5 py-0.5 bg-muted/40 text-muted-foreground rounded", children: getContributionTypeLabel(contribution.contributionType) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(contribution.createdAt) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setExpanded((v) => !v),
              className: "text-muted-foreground hover:text-foreground transition-smooth flex-shrink-0 p-1",
              "aria-label": expanded ? "Collapse" : "Expand content",
              "data-ocid": `admin.contributions.expand_button.${index}`,
              children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16 })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 leading-relaxed", children: expanded ? contribution.content : preview }) }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5 space-y-3 border-t border-border/60 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Admin note (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                placeholder: "Add context or reason for your decision…",
                value: note,
                onChange: (e) => setNote(e.target.value),
                className: "bg-muted/20 border-border text-sm resize-none",
                rows: 2,
                "data-ocid": `admin.contributions.note_textarea.${index}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: () => onReview(
                  String(contribution.id),
                  ContributionStatus.approved,
                  note
                ),
                disabled: isReviewing,
                "data-ocid": `admin.contributions.approve_button.${index}`,
                className: "bg-accent/90 hover:bg-accent text-accent-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13, className: "mr-1.5" }),
                  "Approve"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "destructive",
                  disabled: isReviewing,
                  "data-ocid": `admin.contributions.reject_button.${index}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 13, className: "mr-1.5" }),
                    "Reject"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                AlertDialogContent,
                {
                  className: "bg-card border-border",
                  "data-ocid": `admin.contributions.reject_dialog.${index}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "text-foreground", children: "Reject this contribution?" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "text-muted-foreground", children: "This will permanently reject the contribution and notify the submitter. This action cannot be undone." })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AlertDialogCancel,
                        {
                          className: "bg-muted/30",
                          "data-ocid": `admin.contributions.reject_cancel_button.${index}`,
                          children: "Cancel"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AlertDialogAction,
                        {
                          onClick: () => onReview(
                            String(contribution.id),
                            ContributionStatus.rejected,
                            note
                          ),
                          className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                          "data-ocid": `admin.contributions.reject_confirm_button.${index}`,
                          children: "Reject Contribution"
                        }
                      )
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: allocOpen, onOpenChange: setAllocOpen, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  disabled: isAllocating,
                  "data-ocid": `admin.contributions.allocate_button.${index}`,
                  className: "border-secondary/30 text-secondary hover:bg-secondary/10",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 13, className: "mr-1.5" }),
                    "Allocate Reward"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                DialogContent,
                {
                  className: "bg-card border-border",
                  "data-ocid": `admin.contributions.allocate_dialog.${index}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground", children: "Allocate Custom Reward" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { className: "text-muted-foreground", children: [
                        "Set a custom credit reward for this contribution from",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: submitterName }),
                        "."
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm text-foreground", children: "Reward Amount (credits)" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          type: "number",
                          min: "1",
                          placeholder: "e.g. 50",
                          value: allocAmount,
                          onChange: (e) => setAllocAmount(e.target.value),
                          className: "bg-muted/20 border-border",
                          "data-ocid": `admin.contributions.allocate_input.${index}`
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          onClick: () => setAllocOpen(false),
                          "data-ocid": `admin.contributions.allocate_cancel_button.${index}`,
                          children: "Cancel"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          onClick: handleAllocate,
                          disabled: isAllocating || !allocAmount || Number.isNaN(Number.parseInt(allocAmount, 10)) || Number.parseInt(allocAmount, 10) <= 0,
                          className: "gradient-gold-accent text-secondary-foreground",
                          "data-ocid": `admin.contributions.allocate_confirm_button.${index}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 14, className: "mr-1.5" }),
                            "Allocate"
                          ]
                        }
                      )
                    ] })
                  ]
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function AdminContributionsPage() {
  const { data: pending = [], isLoading } = useAdminPendingQueue();
  const reviewMutation = useAdminReviewContribution();
  const allocateMutation = useAdminAllocateReward();
  const handleReview = async (contributionId, status, note) => {
    try {
      await reviewMutation.mutateAsync({
        contributionId: BigInt(contributionId),
        status,
        adminNote: note
      });
      ue.success(
        status === ContributionStatus.approved ? "✓ Contribution approved" : "✗ Contribution rejected"
      );
    } catch {
      ue.error("Review failed. Please try again.");
    }
  };
  const handleAllocate = async (contributionId, amount) => {
    try {
      await allocateMutation.mutateAsync({
        contributionId: BigInt(contributionId),
        amount
      });
      ue.success(`${Number(amount).toLocaleString()} credits allocated`);
    } catch {
      ue.error("Failed to allocate reward. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-4xl mx-auto space-y-6",
      "data-ocid": "admin.contributions.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Review Contributions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Approve or reject pending data contributions. Expand each card to review and take action." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: pending.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 15, className: "text-secondary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: pending.length }),
            " ",
            "pending contribution",
            pending.length !== 1 ? "s" : "",
            " awaiting review"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15, className: "text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "No pending contributions" })
        ] }) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-4",
            "data-ocid": "admin.contributions.loading_state",
            children: Array.from({ length: 4 }, (_, i) => i + 1).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }, i))
          }
        ) : pending.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-16 text-center bg-card border border-border rounded-xl",
            "data-ocid": "admin.contributions.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 40, className: "text-accent mx-auto mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "All reviews complete" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No pending contributions at this time." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: pending.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContributionReviewCard,
          {
            contribution: c,
            submitterName: `${c.userId.toString().slice(0, 12)}…`,
            categoryName: String(c.categoryId),
            isReviewing: reviewMutation.isPending,
            isAllocating: allocateMutation.isPending,
            onReview: handleReview,
            onAllocate: handleAllocate,
            index: idx + 1
          },
          String(c.id)
        )) })
      ]
    }
  );
}
export {
  AdminContributionsPage as default
};
