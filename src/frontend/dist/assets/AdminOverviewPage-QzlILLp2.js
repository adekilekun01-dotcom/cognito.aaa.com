import { c as createLucideIcon, j as jsxRuntimeExports, f as Skeleton, U as Users, h as formatCredits, D as Database, T as TrendingUp, C as CredentialClaimStatus, a as useNavigate, r as reactExports, _ as Link, S as Shield, F as FileText, a4 as Settings, Z as CreditCard, B as Button, g as formatDate } from "./index-CLZl3THC.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { W as usePlatformStats, P as useAdminPendingQueue, s as useAdminCompanyRequests, m as useAdminCredentialClaims, a0 as useIsStripeConfigured, a1 as useSetStripeConfiguration } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { A as ArrowRight } from "./arrow-right-fvX-pjF8.js";
import { A as Award } from "./award-CWZzNSgH.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { L as LoaderCircle } from "./loader-circle-BipeTY_D.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
const accentClasses = {
  gold: {
    iconBg: "gradient-gold-accent",
    icon: "text-secondary-foreground",
    value: "text-secondary",
    border: "border-secondary/30"
  },
  blue: {
    iconBg: "gradient-blue-accent",
    icon: "text-accent-foreground",
    value: "text-accent",
    border: "border-accent/30"
  },
  danger: {
    iconBg: "bg-destructive/15",
    icon: "text-destructive",
    value: "text-destructive",
    border: "border-destructive/30"
  },
  none: {
    iconBg: "bg-muted/50",
    icon: "text-muted-foreground",
    value: "text-foreground",
    border: "border-border"
  }
};
function StatCard({
  label,
  value,
  icon: Icon,
  sub,
  accent = "none",
  index
}) {
  const styles = accentClasses[accent];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.08, duration: 0.4, ease: "easeOut" },
      className: `bg-card border ${styles.border} rounded-xl p-5 shadow-subtle`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground font-medium", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-8 h-8 rounded-lg flex items-center justify-center ${styles.iconBg}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, className: styles.icon })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display font-bold text-2xl ${styles.value}`, children: value }),
        sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: sub })
      ]
    }
  );
}
function AdminStatsBar({ stats, isLoading }) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-5 gap-4", children: Array.from({ length: 5 }, (_, i) => i + 1).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) });
  }
  if (!stats) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "grid grid-cols-2 lg:grid-cols-5 gap-4",
      "data-ocid": "admin.stats_bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Users",
            value: formatCredits(stats.totalUsers),
            icon: Users,
            sub: "Registered shareholders",
            accent: "none",
            index: 0
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Contributions",
            value: formatCredits(stats.totalContributions),
            icon: Database,
            sub: "All time submissions",
            accent: "none",
            index: 1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Approved",
            value: formatCredits(stats.totalApprovedContributions),
            icon: CircleCheck,
            sub: "Quality data points",
            accent: "blue",
            index: 2
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Rewards Paid",
            value: `${formatCredits(stats.totalRewardsAllocated)} cr`,
            icon: TrendingUp,
            sub: "Total credits allocated",
            accent: "gold",
            index: 3
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Pending Review",
            value: formatCredits(stats.pendingReviewCount),
            icon: Clock,
            sub: Number(stats.pendingReviewCount) > 0 ? "Needs attention" : "All clear",
            accent: Number(stats.pendingReviewCount) > 0 ? "danger" : "none",
            index: 4
          }
        )
      ]
    }
  );
}
const quickNavItems = [
  {
    label: "Manage Users",
    desc: "Suspend, review, and manage shareholder accounts",
    path: "/admin/users",
    icon: Users,
    accent: "blue"
  },
  {
    label: "Review Contributions",
    desc: "Approve or reject pending data submissions",
    path: "/admin/contributions",
    icon: FileText,
    accent: "gold"
  },
  {
    label: "Content CMS",
    desc: "Manage categories, reward rates, and messaging",
    path: "/admin/cms",
    icon: Settings,
    accent: "none"
  },
  {
    label: "Data Marketplace",
    desc: "Review company data requests and approve offers",
    path: "/admin/marketplace",
    icon: Shield,
    accent: "blue"
  },
  {
    label: "Credentials",
    desc: "Verify user credential claims for the ZKP system",
    path: "/admin/credentials",
    icon: Award,
    accent: "gold"
  }
];
function AdminOverviewPage() {
  const { data: stats, isLoading } = usePlatformStats();
  const { data: pending = [] } = useAdminPendingQueue();
  const { data: companyRequests = [] } = useAdminCompanyRequests("pending");
  const { data: credentialClaims = [] } = useAdminCredentialClaims(
    CredentialClaimStatus.pending
  );
  const navigate = useNavigate();
  const { data: stripeConfigured = false } = useIsStripeConfigured();
  const setStripeConfig = useSetStripeConfiguration();
  const [secretKey, setSecretKey] = reactExports.useState("");
  const [stripeError, setStripeError] = reactExports.useState(null);
  const [stripeSuccess, setStripeSuccess] = reactExports.useState(false);
  const [showSecretKey, setShowSecretKey] = reactExports.useState(false);
  async function handleSaveStripe(e) {
    e.preventDefault();
    setStripeError(null);
    setStripeSuccess(false);
    if (!secretKey.trim()) {
      setStripeError("Secret key is required.");
      return;
    }
    try {
      const result = await setStripeConfig.mutateAsync({
        secretKey: secretKey.trim(),
        allowedCountries: []
      });
      if (result.__kind__ === "err") {
        setStripeError(result.err);
      } else {
        setStripeSuccess(true);
        setSecretKey("");
        ue.success("Stripe keys saved securely on-chain.");
      }
    } catch (err) {
      setStripeError(err instanceof Error ? err.message : "Unknown error");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-8",
      "data-ocid": "admin.overview.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Admin Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Platform health and pending actions at a glance." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AdminStatsBar, { stats, isLoading }),
        (companyRequests.length > 0 || credentialClaims.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
          companyRequests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-2 px-3 py-2 bg-accent/10 border border-accent/20 rounded-lg text-xs text-accent font-medium hover:bg-accent/15 transition-smooth",
              "data-ocid": "admin.overview.marketplace_pending_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 13 }),
                companyRequests.length,
                " pending company request",
                companyRequests.length !== 1 ? "s" : "",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 11 })
              ]
            }
          ) }),
          credentialClaims.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/credentials", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-2 px-3 py-2 bg-secondary/10 border border-secondary/20 rounded-lg text-xs text-secondary font-medium hover:bg-secondary/15 transition-smooth",
              "data-ocid": "admin.overview.credentials_pending_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 13 }),
                credentialClaims.length,
                " pending credential claim",
                credentialClaims.length !== 1 ? "s" : "",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 11 })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3", children: "Quick Access" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: quickNavItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              onClick: () => navigate({ to: item.path }),
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.08 + 0.3, duration: 0.35 },
              className: "bg-card border border-border rounded-xl p-5 text-left hover:border-secondary/30 hover:shadow-premium group transition-smooth",
              "data-ocid": `admin.overview.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${item.accent === "blue" ? "gradient-blue-accent" : item.accent === "gold" ? "gradient-gold-accent" : "bg-muted/50"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      item.icon,
                      {
                        size: 16,
                        className: item.accent === "blue" ? "text-accent-foreground" : item.accent === "gold" ? "text-secondary-foreground" : "text-muted-foreground"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground group-hover:text-secondary transition-smooth", children: item.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-snug", children: item.desc }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-3 text-xs text-muted-foreground group-hover:text-secondary transition-smooth", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Go to ",
                    item.label
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12 })
                ] })
              ]
            },
            item.path
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.5, duration: 0.4 },
            className: "bg-card border border-border rounded-xl shadow-subtle",
            "data-ocid": "admin.stripe.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg gradient-blue-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 15, className: "text-accent-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground leading-none", children: "Stripe Configuration" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Payment processing credentials" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${stripeConfigured ? "bg-accent/10 text-accent border-accent/25" : "bg-secondary/10 text-secondary border-secondary/25"}`,
                    "data-ocid": "admin.stripe.status_badge",
                    children: stripeConfigured ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 11 }),
                      "Configured"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 11 }),
                      "Not Configured"
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-5 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 px-3.5 py-3 bg-secondary/5 border border-secondary/15 rounded-lg", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { size: 14, className: "text-secondary mt-0.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
                    "Your Stripe keys are stored",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "securely on-chain" }),
                    ". Never share these keys publicly or commit them to version control."
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "form",
                  {
                    onSubmit: handleSaveStripe,
                    className: "space-y-4",
                    "data-ocid": "admin.stripe.form",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "stripe-secret",
                            className: "block text-xs font-semibold text-accent uppercase tracking-wider",
                            children: "Stripe Secret Key"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              id: "stripe-secret",
                              type: showSecretKey ? "text" : "password",
                              value: secretKey,
                              onChange: (e) => setSecretKey(e.target.value),
                              placeholder: "sk_live_••••••••••••••••••••••••",
                              autoComplete: "off",
                              className: "w-full bg-background border border-border rounded-lg px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-smooth pr-10",
                              "data-ocid": "admin.stripe.secret_key_input"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => setShowSecretKey((p) => !p),
                              "aria-label": showSecretKey ? "Hide secret key" : "Show secret key",
                              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                              "data-ocid": "admin.stripe.toggle_secret_key",
                              children: showSecretKey ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 14 })
                            }
                          )
                        ] })
                      ] }),
                      stripeError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-2 px-3.5 py-2.5 bg-destructive/10 border border-destructive/25 rounded-lg",
                          "data-ocid": "admin.stripe.error_state",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              TriangleAlert,
                              {
                                size: 13,
                                className: "text-destructive shrink-0"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: stripeError })
                          ]
                        }
                      ),
                      stripeSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-2 px-3.5 py-2.5 bg-accent/10 border border-accent/25 rounded-lg",
                          "data-ocid": "admin.stripe.success_state",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13, className: "text-accent shrink-0" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent", children: "Stripe keys saved successfully." })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "submit",
                          disabled: setStripeConfig.isPending,
                          className: "gradient-blue-accent text-accent-foreground border-0 hover:opacity-90 transition-smooth",
                          "data-ocid": "admin.stripe.save_button",
                          children: setStripeConfig.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin mr-1.5" }),
                            "Saving…"
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { size: 14, className: "mr-1.5" }),
                            "Save Keys"
                          ] })
                        }
                      ) })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 16, className: "text-secondary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Pending Review Queue" }),
              pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 bg-destructive/10 text-destructive text-xs font-semibold rounded-full border border-destructive/20", children: pending.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/contributions", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                "data-ocid": "admin.overview.review_all_button",
                className: "text-accent text-xs hover:text-accent/80",
                children: [
                  "Review All",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12, className: "ml-1" })
                ]
              }
            ) })
          ] }),
          pending.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "p-10 text-center",
              "data-ocid": "admin.pending.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 32, className: "text-accent mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-1", children: "All caught up!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No pending contributions to review." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: pending.slice(0, 5).map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "px-5 py-4 flex items-center gap-4",
              "data-ocid": `admin.pending.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground truncate", children: [
                    c.content.slice(0, 100),
                    c.content.length > 100 ? "…" : ""
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    "Submitted ",
                    formatDate(c.createdAt)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/contributions", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    "data-ocid": `admin.pending.review_button.${idx + 1}`,
                    className: "border-border hover:border-secondary/40 hover:text-secondary",
                    children: "Review"
                  }
                ) })
              ]
            },
            c.id
          )) })
        ] })
      ]
    }
  );
}
export {
  AdminOverviewPage as default
};
