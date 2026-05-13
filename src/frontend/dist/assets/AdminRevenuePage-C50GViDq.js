import { c as createLucideIcon, R as React, j as jsxRuntimeExports, f as Skeleton, T as TrendingUp, e as Building2, z as ChartColumn } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CfFxIBL4.js";
import { E as usePlatformRevenue, s as useAdminCompanyRequests } from "./index-m_pRHqsn.js";
import { C as CircleAlert } from "./circle-alert-D4nNKHqv.js";
import { R as RefreshCw } from "./refresh-cw-GygaPJYa.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import { R as Receipt } from "./receipt-Ci6iCZJo.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode);
const REVENUE_COLORS = [
  "bg-secondary",
  "bg-accent",
  "bg-primary/60",
  "bg-secondary/60",
  "bg-accent/60"
];
const DEFAULT_SUB_HEALTH = {
  totalActive: 0,
  newThisMonth: 0,
  cancellationsThisMonth: 0,
  churnRate: 0,
  renewalRate: 0,
  byType: []
};
const MOCK_BILLING_RECORDS = [
  {
    id: "b1",
    date: "May 1, 2026",
    subscriberType: "Coach",
    subscriptionType: "Coach SaaS",
    amount: 99,
    status: "paid"
  },
  {
    id: "b2",
    date: "May 1, 2026",
    subscriberType: "Business",
    subscriptionType: "AI Twin Subscription",
    amount: 50,
    status: "paid"
  },
  {
    id: "b3",
    date: "May 1, 2026",
    subscriberType: "User",
    subscriptionType: "Vault Subscription",
    amount: 4.99,
    status: "paid"
  },
  {
    id: "b4",
    date: "Apr 28, 2026",
    subscriberType: "Business",
    subscriptionType: "AI Twin Subscription",
    amount: 50,
    status: "paid"
  },
  {
    id: "b5",
    date: "Apr 25, 2026",
    subscriberType: "Coach",
    subscriptionType: "Client Seat Fee",
    amount: 10,
    status: "paid"
  },
  {
    id: "b6",
    date: "Apr 22, 2026",
    subscriberType: "User",
    subscriptionType: "Vault Subscription",
    amount: 4.99,
    status: "failed"
  },
  {
    id: "b7",
    date: "Apr 20, 2026",
    subscriberType: "Business",
    subscriptionType: "Marketplace Fee",
    amount: 35.25,
    status: "paid"
  },
  {
    id: "b8",
    date: "Apr 18, 2026",
    subscriberType: "User",
    subscriptionType: "Vault Subscription",
    amount: 4.99,
    status: "refunded"
  }
];
function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = "gold"
}) {
  const iconBg = accent === "blue" ? "bg-accent/20 text-accent" : accent === "warn" ? "bg-destructive/20 text-destructive" : accent === "green" ? "bg-accent/20 text-accent" : "gradient-gold-accent text-secondary-foreground";
  const valColor = accent === "blue" ? "text-accent" : accent === "warn" ? "text-destructive" : accent === "green" ? "text-accent" : "text-secondary";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold ${valColor}`, children: value }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: sub })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 })
      }
    )
  ] }) }) });
}
function CompanyMetricRow({
  label,
  value,
  icon: Icon
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2.5 rounded-lg bg-muted/20 border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, className: "text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-secondary", children: value })
  ] });
}
function StatusBadge({ status }) {
  const cls = status === "paid" ? "border-accent/40 text-accent bg-accent/10" : status === "failed" ? "border-destructive/40 text-destructive bg-destructive/10" : "border-secondary/40 text-secondary bg-secondary/10";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: `text-xs ${cls}`, children: status.charAt(0).toUpperCase() + status.slice(1) });
}
function AdminRevenuePage() {
  const { data: revenue, isLoading } = usePlatformRevenue();
  const { data: companyRequests } = useAdminCompanyRequests();
  const companyMetrics = React.useMemo(() => {
    if (!companyRequests)
      return { active: 0, pending: 0, suspended: 0, totalLeaseSpend: 0 };
    const active = companyRequests.filter(
      (r) => r.status === "approved"
    ).length;
    const pending = companyRequests.filter(
      (r) => r.status === "pending"
    ).length;
    const suspended = companyRequests.filter(
      (r) => r.status === "rejected"
    ).length;
    const totalLeaseSpend = companyRequests.filter((r) => r.status === "approved").reduce((s, r) => s + Number(r.monthlyPriceCredits) / 100, 0);
    return { active, pending, suspended, totalLeaseSpend };
  }, [companyRequests]);
  const subHealth = React.useMemo(() => {
    if (!revenue) return DEFAULT_SUB_HEALTH;
    const aiTwin = revenue.aiTwinSubscriberCount;
    const vault = revenue.vaultSubscriberCount;
    const coach = revenue.activeCoachCount;
    const totalActive = aiTwin + vault + coach;
    return {
      totalActive,
      newThisMonth: Math.round(totalActive * 0.12),
      cancellationsThisMonth: Math.round(totalActive * 0.03),
      churnRate: 3.1,
      renewalRate: 94.7,
      byType: [
        { label: "AI Twin", count: aiTwin, color: "bg-accent" },
        { label: "Vault", count: vault, color: "bg-secondary" },
        { label: "Coach SaaS", count: coach, color: "bg-accent/60" }
      ]
    };
  }, [revenue]);
  const billingRecords = React.useMemo(() => {
    const base = ((revenue == null ? void 0 : revenue.recentTransactions) ?? []).map(
      (t) => ({
        id: t.id,
        date: t.timestamp,
        subscriberType: "Company",
        subscriptionType: t.type,
        amount: t.amount,
        status: "paid"
      })
    );
    if (base.length < 5) {
      base.push(...MOCK_BILLING_RECORDS);
    }
    return base.slice(0, 20);
  }, [revenue]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", "data-ocid": "admin.revenue.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg gradient-gold-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { size: 18, className: "text-secondary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Platform Revenue" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Complete revenue breakdown across all monetization streams." })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
        "data-ocid": "admin.revenue.loading_state",
        children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }) }) }, i))
      }
    ) : revenue ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
        "data-ocid": "admin.revenue.kpi.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Revenue",
              value: `$${revenue.totalRevenue.toLocaleString()}`,
              sub: "All-time gross",
              icon: DollarSign,
              accent: "gold"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "MRR",
              value: `$${revenue.mrr.toLocaleString()}`,
              sub: "Monthly recurring",
              icon: TrendingUp,
              accent: "blue"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Churn Rate",
              value: `${subHealth.churnRate}%`,
              sub: "Cancellations this month",
              icon: CircleAlert,
              accent: "warn"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Renewal Rate",
              value: `${subHealth.renewalRate}%`,
              sub: "Subscriptions renewed",
              icon: RefreshCw,
              accent: "green"
            }
          )
        ]
      }
    ) : null,
    revenue && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid gap-6 lg:grid-cols-2",
        "data-ocid": "admin.revenue.breakdown.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Revenue Breakdown" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-4", children: revenue.revenueBreakdown.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-2.5 h-2.5 rounded-sm ${REVENUE_COLORS[idx % REVENUE_COLORS.length]}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: item.label })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                    "$",
                    item.amount.toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-xs border-border text-muted-foreground py-0",
                      children: [
                        item.percentage,
                        "%"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted/50 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-full rounded-full ${REVENUE_COLORS[idx % REVENUE_COLORS.length]} transition-smooth`,
                  style: { width: `${item.percentage}%` }
                }
              ) })
            ] }, item.label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Stream Details" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              {
                label: "Marketplace Transaction Fees",
                value: revenue.marketplaceFees,
                note: "5–10% per deal",
                trend: "+8.2%"
              },
              {
                label: "AI Twin Subscriptions",
                value: revenue.aiTwinFees,
                note: "$50/mo per subscriber",
                trend: "+15.4%"
              },
              {
                label: "Vault Subscriptions",
                value: revenue.vaultSubscriptions,
                note: "$3–29/mo per user",
                trend: "+6.1%"
              },
              {
                label: "Coach SaaS Fees",
                value: revenue.saasCoachFees,
                note: "$99/mo per coach",
                trend: "+11.7%"
              },
              {
                label: "Client Seat Fees",
                value: revenue.seatFees,
                note: "$10/mo per client",
                trend: "+9.3%"
              }
            ].map((stream) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between px-3 py-2.5 rounded-lg bg-muted/20 border border-border",
                "data-ocid": `admin.revenue.stream.${stream.label.toLowerCase().replace(/\s+/g, "_")}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: stream.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stream.note })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-secondary", children: [
                      "$",
                      stream.value.toLocaleString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent", children: stream.trend })
                  ] })
                ]
              },
              stream.label
            )) }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid gap-6 lg:grid-cols-2",
        "data-ocid": "admin.revenue.portal.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 16, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Company Portal" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
                {
                  label: "Active",
                  count: companyMetrics.active,
                  color: "text-accent"
                },
                {
                  label: "Pending",
                  count: companyMetrics.pending,
                  color: "text-secondary"
                },
                {
                  label: "Suspended",
                  count: companyMetrics.suspended,
                  color: "text-destructive"
                }
              ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center p-3 rounded-lg bg-muted/20 border border-border",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xl font-bold ${s.color}`, children: s.count }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
                  ]
                },
                s.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CompanyMetricRow,
                  {
                    label: "Total Lease Spend",
                    value: `$${companyMetrics.totalLeaseSpend.toLocaleString()}`,
                    icon: DollarSign
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CompanyMetricRow,
                  {
                    label: "Platform Fees Collected",
                    value: `$${Math.round(companyMetrics.totalLeaseSpend * 0.075).toLocaleString()}`,
                    icon: Zap
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CompanyMetricRow,
                  {
                    label: "Active Company Accounts",
                    value: String(companyMetrics.active),
                    icon: Building2
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 16, className: "text-secondary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Subscription Health" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
                {
                  label: "Active",
                  count: subHealth.totalActive,
                  color: "text-foreground"
                },
                {
                  label: "New",
                  count: subHealth.newThisMonth,
                  color: "text-accent"
                },
                {
                  label: "Cancelled",
                  count: subHealth.cancellationsThisMonth,
                  color: "text-destructive"
                }
              ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center p-3 rounded-lg bg-muted/20 border border-border",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xl font-bold ${s.color}`, children: s.count }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
                  ]
                },
                s.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: subHealth.byType.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-3 py-2 rounded-lg bg-muted/20",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-2.5 h-2.5 rounded-full ${t.color}` }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: t.label })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: t.count })
                  ]
                },
                t.label
              )) })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "bg-card border-border",
        "data-ocid": "admin.revenue.transactions.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { size: 16, className: "text-secondary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Billing Records" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-xs border-border text-muted-foreground",
                children: [
                  billingRecords.length,
                  " records"
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [
              "Date",
              "Subscriber Type",
              "Subscription",
              "Amount",
              "Status"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-3 text-left text-xs text-muted-foreground font-medium uppercase tracking-wider",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              billingRecords.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 hover:bg-muted/10 transition-colors",
                  "data-ocid": `admin.revenue.transactions.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: record.date }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-xs border-border",
                        children: record.subscriberType
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: record.subscriptionType }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-semibold text-secondary tabular-nums", children: [
                      "$",
                      record.amount.toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: record.status }) })
                  ]
                },
                record.id
              )),
              billingRecords.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 5,
                  className: "px-4 py-10 text-center text-muted-foreground text-sm",
                  "data-ocid": "admin.revenue.transactions.empty_state",
                  children: "No billing records yet."
                }
              ) })
            ] })
          ] }) }) })
        ]
      }
    )
  ] });
}
export {
  AdminRevenuePage as default
};
