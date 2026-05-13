import { c as createLucideIcon, j as jsxRuntimeExports, Z as CreditCard, f as Skeleton, B as Button, a1 as BillingRecordStatus, A as Download } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card } from "./card-CfFxIBL4.js";
import { S as Separator } from "./separator-DfqRXztV.js";
import { S as useGetMyPaymentMethod, T as useCreatePortalSession, U as useGetMyBillingHistory } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { C as CircleAlert } from "./circle-alert-D4nNKHqv.js";
import { R as RefreshCw } from "./refresh-cw-GygaPJYa.js";
import { E as ExternalLink } from "./external-link-CvqXyHts.js";
import { R as Receipt } from "./receipt-Ci6iCZJo.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
function formatTimestamp(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function formatAmount(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function subscriptionLabel(type) {
  const map = {
    userVault: "Secure Vault",
    coachVault: "Coach Vault",
    aiTwin: "AI Twin Subscription",
    clientSeat: "Client Seat Fee"
  };
  return map[type] ?? type;
}
function StatusBadge({ status }) {
  switch (status) {
    case BillingRecordStatus.paid:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          className: "gap-1.5 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20",
          "data-ocid": "billing.status_badge.paid",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10 }),
            "Paid"
          ]
        }
      );
    case BillingRecordStatus.pending:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          className: "gap-1.5 bg-secondary/15 text-secondary border-secondary/30 hover:bg-secondary/20",
          "data-ocid": "billing.status_badge.pending",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10 }),
            "Pending"
          ]
        }
      );
    case BillingRecordStatus.failed:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          className: "gap-1.5 bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20",
          "data-ocid": "billing.status_badge.failed",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 10 }),
            "Failed"
          ]
        }
      );
    case BillingRecordStatus.refunded:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          className: "gap-1.5 bg-accent/15 text-accent border-accent/30 hover:bg-accent/20",
          "data-ocid": "billing.status_badge.refunded",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 10 }),
            "Refunded"
          ]
        }
      );
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-muted-foreground", children: status });
  }
}
function PaymentMethodSection() {
  const { data: method, isLoading } = useGetMyPaymentMethod();
  const portalMutation = useCreatePortalSession();
  function handleManagePayment() {
    const returnUrl = window.location.href;
    portalMutation.mutate(returnUrl, {
      onSuccess: (url) => {
        if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
        } else {
          ue.error("Could not open billing portal.");
        }
      },
      onError: () => ue.error("Failed to open billing portal.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, ease: "easeOut", delay: 0.1 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "overflow-hidden border-border/50 bg-card",
          "data-ocid": "billing.payment_method.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 border-b border-border/50 px-6 py-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 15, className: "text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Payment Method" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Manage your billing details" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5", children: [
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "space-y-2",
                  "data-ocid": "billing.payment_method.loading_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" })
                  ]
                }
              ) : method ? /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentMethodDisplay, { method }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 rounded-lg border border-dashed border-border/50 bg-muted/10 px-4 py-4",
                  "data-ocid": "billing.payment_method.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CircleAlert,
                      {
                        size: 16,
                        className: "text-muted-foreground flex-shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No payment method on file. Add one to activate subscriptions." })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: handleManagePayment,
                  disabled: portalMutation.isPending,
                  className: "mt-4 gap-2 border-secondary/30 text-secondary hover:bg-secondary/10",
                  "data-ocid": "billing.payment_method.manage_button",
                  children: [
                    portalMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13, className: "animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 13 }),
                    "Manage Payment Method"
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function PaymentMethodDisplay({ method }) {
  const brandIcon = /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 20, className: "text-secondary" });
  const expiryStr = `${String(method.expMonth).padStart(2, "0")}/${String(method.expYear).slice(-2)}`;
  const isExpired = /* @__PURE__ */ new Date() > new Date(Number(method.expYear), Number(method.expMonth) - 1, 28);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4",
      "data-ocid": "billing.payment_method.details",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl border border-border/50 bg-muted/20", children: brandIcon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground capitalize", children: [
            method.brand,
            " •••• ",
            method.last4
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: `text-xs mt-0.5 ${isExpired ? "text-destructive" : "text-muted-foreground"}`,
              children: [
                "Expires ",
                expiryStr,
                isExpired && " · Expired"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            className: `text-xs ${method.billingStatus === "active" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : method.billingStatus === "past_due" ? "bg-secondary/15 text-secondary border-secondary/30" : "bg-destructive/15 text-destructive border-destructive/30"}`,
            "data-ocid": "billing.payment_method.status_badge",
            children: method.billingStatus.replace("_", " ")
          }
        )
      ]
    }
  );
}
function BillingHistorySection() {
  const { data: records = [], isLoading } = useGetMyBillingHistory();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, ease: "easeOut", delay: 0.2 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "overflow-hidden border-border/50 bg-card",
          "data-ocid": "billing.history.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 border-b border-border/50 px-6 py-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { size: 15, className: "text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Billing History" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  records.length,
                  " transaction",
                  records.length !== 1 ? "s" : ""
                ] })
              ] })
            ] }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "divide-y divide-border/30",
                "data-ocid": "billing.history.loading_state",
                children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-6 py-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40 flex-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-14 rounded-full" })
                ] }, i))
              }
            ) : records.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center gap-3 px-6 py-16 text-center",
                "data-ocid": "billing.history.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { size: 32, className: "text-muted-foreground/30" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No billing records yet. Transactions will appear here once you subscribe." })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Amount" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border/20", children: records.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BillingRow, { record, index: i + 1 }, record.id)) })
            ] }) })
          ]
        }
      )
    }
  );
}
function BillingRow({
  record,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "transition-colors hover:bg-muted/10",
      "data-ocid": `billing.history.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatTimestamp(record.timestamp) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: subscriptionLabel(record.subscriptionType) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
            "#",
            record.stripeChargeId.slice(0, 14),
            "…"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-secondary tabular-nums", children: formatAmount(record.amount) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: record.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: record.status === BillingRecordStatus.paid && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-muted/50 hover:text-secondary",
            "aria-label": "Download receipt",
            "data-ocid": `billing.history.download_button.${index}`,
            onClick: () => ue.info("Receipt download coming soon.", {
              description: "Your billing records are stored securely on-chain."
            }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 })
          }
        ) })
      ]
    }
  );
}
function BillingPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", "data-ocid": "billing.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: "easeOut" },
        className: "relative overflow-hidden rounded-2xl border border-secondary/20 bg-card px-6 py-7 sm:px-8",
        "data-ocid": "billing.header.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/5 blur-3xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/15 border border-secondary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 17, className: "text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Billing & Subscriptions" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-lg", children: "Manage your active plans, review transaction history, and update your payment method — all from one place." })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: "easeOut", delay: 0.05 },
        className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
        "data-ocid": "billing.quick_links.section",
        children: [
          {
            label: "Secure Vault",
            path: "/vault",
            icon: Wallet,
            color: "secondary"
          },
          {
            label: "AI Twins",
            path: "/ai-twins",
            icon: ArrowUpRight,
            color: "accent"
          },
          {
            label: "Coach Portal",
            path: "/coach-dashboard",
            icon: ArrowUpRight,
            color: "secondary"
          }
        ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: link.path,
            className: "flex items-center gap-3 rounded-lg border border-border/50 bg-card px-4 py-3 text-sm font-medium text-muted-foreground transition-smooth hover:border-secondary/30 hover:text-foreground",
            "data-ocid": `billing.quick_link.${link.label.toLowerCase().replace(" ", "_")}.link`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(link.icon, { size: 15, className: "text-secondary flex-shrink-0" }),
              link.label,
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 12, className: "ml-auto" })
            ]
          },
          link.path
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentMethodSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BillingHistorySection, {})
  ] }) });
}
export {
  BillingPage as default
};
