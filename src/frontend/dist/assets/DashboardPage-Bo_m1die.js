import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, f as Skeleton, F as FileText, g as formatDate, h as formatCredits, B as Button, a3 as getStatusLabel, P as ContributionStatus, n as getTierLabel, a2 as Trophy, o as UserTier, a as useNavigate, b as LeaseAcceptanceStatus, T as TrendingUp, D as Database, i as ShieldCheck } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { T as TierBadge } from "./TierBadge-BenuYDv2.js";
import { S as StatsCard } from "./StatsCard-NZ-Uw1On.js";
import { C as Card } from "./card-CfFxIBL4.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { X as useMyProfile, Y as useMyContributions, _ as useCategories, Z as useRewardConfig, c as useMyActiveLeases, a as useActiveLeaseOffers, f as useMyVerifiedCredentials, $ as useUpdateSocialLinks } from "./index-m_pRHqsn.js";
import { S as Sparkles } from "./sparkles-BSx6-L70.js";
import { P as Plus } from "./plus-BTgTsu7G.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Du7kodOs.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import { A as ArrowRight } from "./arrow-right-fvX-pjF8.js";
import { G as Globe } from "./globe-D1NhBe1F.js";
import { S as Save } from "./save-Bjt9BlJf.js";
import "./star-C207imU9.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ]
];
const Inbox = createLucideIcon("inbox", __iconNode);
const PAGE_SIZE = 8;
function StatusBadge({ status }) {
  const label = getStatusLabel(status);
  if (status === ContributionStatus.approved)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20", children: label });
  if (status === ContributionStatus.rejected)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20", children: label });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "border-secondary/30 bg-secondary/10 text-secondary hover:bg-secondary/20", children: label });
}
function ContributionHistoryTable({
  contributions,
  categories,
  isLoading
}) {
  const [page, setPage] = reactExports.useState(0);
  const catMap = Object.fromEntries(categories.map((c) => [String(c.id), c]));
  const sorted = [...contributions].sort(
    (a, b) => Number(b.createdAt - a.createdAt)
  );
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const slice = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border/50 bg-card p-6 shadow-elevated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40 rounded" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border/50 bg-card shadow-elevated",
      "data-ocid": "history.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/40 px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18, className: "text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground", children: "Contribution History" })
          ] }),
          contributions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            contributions.length,
            " total"
          ] })
        ] }),
        contributions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 text-center",
            "data-ocid": "history.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { size: 40, className: "mb-3 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-foreground", children: "No contributions yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Start contributing data to earn UBI rewards." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Reward" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border/20", children: slice.map((c, i) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.tr,
                {
                  initial: { opacity: 0, x: -8 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: i * 0.04, duration: 0.3 },
                  className: "transition-colors hover:bg-muted/20",
                  "data-ocid": `history.item.${page * PAGE_SIZE + i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-3.5 text-sm text-muted-foreground whitespace-nowrap", children: formatDate(c.createdAt) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-3.5 text-sm font-medium text-foreground", children: ((_a = catMap[String(c.categoryId)]) == null ? void 0 : _a.name) ?? String(c.categoryId) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: c.status }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-6 py-3.5 text-right font-display text-sm font-semibold tabular-nums text-secondary", children: [
                      formatCredits(c.rewardAllocated),
                      " pts"
                    ] })
                  ]
                },
                c.id
              );
            }) })
          ] }) }),
          totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-t border-border/30 px-6 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Page ",
              page + 1,
              " of ",
              totalPages
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => setPage((p) => Math.max(0, p - 1)),
                  disabled: page === 0,
                  "data-ocid": "history.pagination_prev",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => setPage((p) => Math.min(totalPages - 1, p + 1)),
                  disabled: page >= totalPages - 1,
                  "data-ocid": "history.pagination_next",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function getTierMilestone(user, config) {
  const approved = Number(user.approvedContributions);
  const silver = Number(config.silverThreshold);
  const gold = Number(config.goldThreshold);
  if (user.tier === UserTier.gold) {
    return {
      nextTier: "Gold",
      current: approved,
      needed: 0,
      total: gold,
      pct: 100,
      isMax: true
    };
  }
  if (user.tier === UserTier.silver) {
    const progress2 = Math.min(
      (approved - silver) / (gold - silver) * 100,
      100
    );
    return {
      nextTier: "Gold",
      current: approved - silver,
      needed: gold - approved,
      total: gold - silver,
      pct: progress2,
      isMax: false
    };
  }
  const progress = Math.min(approved / silver * 100, 100);
  return {
    nextTier: "Silver",
    current: approved,
    needed: silver - approved,
    total: silver,
    pct: progress,
    isMax: false
  };
}
function ProgressTracker({ user, config }) {
  const { nextTier, current, needed, total, pct, isMax } = getTierMilestone(
    user,
    config
  );
  const currentLabel = getTierLabel(user.tier);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border/50 bg-card p-6 shadow-elevated",
      "data-ocid": "progress.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 18, className: "text-secondary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground", children: "Tier Progress" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TierBadge, { tier: user.tier })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-foreground", children: isMax ? "Max Tier" : `${Math.round(pct)}%` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-muted-foreground", children: isMax ? `Elite ${currentLabel} Shareholder` : `toward ${nextTier} tier` })
            ] }),
            !isMax && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-lg font-semibold text-secondary", children: [
                current,
                "/",
                total
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "approved contributions" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-full overflow-hidden rounded-full bg-muted/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "h-full rounded-full bg-gradient-to-r from-secondary via-secondary/80 to-accent",
              initial: { width: 0 },
              animate: { width: `${pct}%` },
              transition: { duration: 1, ease: "easeOut", delay: 0.3 }
            }
          ) }),
          !isMax && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: needed }),
            " more approved contributions needed to reach",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-secondary", children: nextTier })
          ] })
        ] })
      ]
    }
  );
}
function DashboardPage() {
  var _a, _b, _c, _d, _e, _f;
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: contributions = [], isLoading: contribLoading } = useMyContributions();
  const { data: categories = [] } = useCategories();
  const { data: config } = useRewardConfig();
  const { data: activeLeases = [] } = useMyActiveLeases();
  const { data: leaseOffers = [] } = useActiveLeaseOffers();
  const { data: verifiedCredentials = [] } = useMyVerifiedCredentials();
  const updateSocialLinks = useUpdateSocialLinks();
  const [socialForm, setSocialForm] = reactExports.useState({
    twitterUrl: void 0,
    linkedinUrl: void 0,
    githubUrl: void 0,
    discordUrl: void 0,
    youtubeUrl: void 0,
    instagramUrl: void 0
  });
  const [socialSynced, setSocialSynced] = reactExports.useState(false);
  if (profile && !socialSynced) {
    setSocialSynced(true);
    setSocialForm({
      twitterUrl: ((_a = profile.socialLinks) == null ? void 0 : _a.twitterUrl) ?? void 0,
      linkedinUrl: ((_b = profile.socialLinks) == null ? void 0 : _b.linkedinUrl) ?? void 0,
      githubUrl: ((_c = profile.socialLinks) == null ? void 0 : _c.githubUrl) ?? void 0,
      discordUrl: ((_d = profile.socialLinks) == null ? void 0 : _d.discordUrl) ?? void 0,
      youtubeUrl: ((_e = profile.socialLinks) == null ? void 0 : _e.youtubeUrl) ?? void 0,
      instagramUrl: ((_f = profile.socialLinks) == null ? void 0 : _f.instagramUrl) ?? void 0
    });
  }
  const offerMap = new Map(leaseOffers.map((o) => [String(o.id), o]));
  const leasesActive = activeLeases.filter(
    (l) => l.status === LeaseAcceptanceStatus.active
  );
  const passiveIncomeTotal = leasesActive.reduce((sum, lease) => {
    const offer = offerMap.get(String(lease.offerId));
    return sum + (offer ? Number(offer.monthlyPriceCredits) : 0);
  }, 0);
  const pendingCount = contributions.filter(
    (c) => c.status === ContributionStatus.pending
  ).length;
  const approvedCount = contributions.filter(
    (c) => c.status === ContributionStatus.approved
  ).length;
  const totalEarnings = profile ? Number(profile.totalEarnings) : 0;
  const totalContributions = profile ? Number(profile.contributionCount) : 0;
  const isLoading = profileLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", "data-ocid": "dashboard.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
        className: "relative overflow-hidden rounded-2xl border border-secondary/20 bg-card shadow-elevated",
        "data-ocid": "dashboard.hero.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent/5 blur-3xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative px-6 py-8 sm:px-8 sm:py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, className: "text-secondary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-widest text-secondary/80", children: "Shareholder Dashboard" })
              ] }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-64 rounded-lg" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold text-foreground", children: [
                  "Welcome back",
                  (profile == null ? void 0 : profile.displayName) ? `, ${profile.displayName}` : ""
                ] }),
                profile && /* @__PURE__ */ jsxRuntimeExports.jsx(TierBadge, { tier: profile.tier })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your data generates real value. Here's your shareholder overview." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 sm:items-end", children: [
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-48 rounded-xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 sm:flex-col sm:gap-3 sm:text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Total Earnings" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-2xl font-bold text-secondary", children: [
                    formatCredits((profile == null ? void 0 : profile.totalEarnings) ?? 0n),
                    " pts"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Contributions" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: totalContributions.toLocaleString() })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  onClick: () => navigate({ to: "/contribute" }),
                  className: "gap-2 border-secondary/40 bg-secondary text-secondary-foreground shadow-lg hover:bg-secondary/90",
                  "data-ocid": "dashboard.new_contribution_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                    "New Contribution"
                  ]
                }
              )
            ] })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 gap-4 lg:grid-cols-4 xl:grid-cols-5",
        "data-ocid": "dashboard.stats.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatsCard,
            {
              icon: ChartNoAxesColumn,
              label: "Lifetime Contributions",
              value: isLoading ? "—" : totalContributions.toLocaleString(),
              accent: "default",
              animateCount: !isLoading && totalContributions > 0,
              numericValue: totalContributions,
              "data-ocid": "dashboard.stats.total_contributions"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatsCard,
            {
              icon: TrendingUp,
              label: "Total Earnings",
              value: isLoading ? "—" : `${formatCredits((profile == null ? void 0 : profile.totalEarnings) ?? 0n)} pts`,
              accent: "gold",
              animateCount: !isLoading && totalEarnings > 0,
              numericValue: totalEarnings,
              "data-ocid": "dashboard.stats.total_earnings"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatsCard,
            {
              icon: CircleCheck,
              label: "Approved",
              value: isLoading ? "—" : approvedCount.toLocaleString(),
              accent: "blue",
              animateCount: !isLoading && approvedCount > 0,
              numericValue: approvedCount,
              "data-ocid": "dashboard.stats.approved"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatsCard,
            {
              icon: Clock,
              label: "Pending Review",
              value: isLoading ? "—" : pendingCount.toLocaleString(),
              accent: "default",
              subLabel: pendingCount > 0 ? "Awaiting review" : "All clear",
              "data-ocid": "dashboard.stats.pending"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatsCard,
            {
              icon: Zap,
              label: "Passive Income",
              value: isLoading ? "—" : passiveIncomeTotal > 0 ? `${passiveIncomeTotal.toLocaleString()} cr/mo` : "0 credits/mo",
              accent: "gold",
              animateCount: !isLoading && passiveIncomeTotal > 0,
              numericValue: passiveIncomeTotal,
              "data-ocid": "dashboard.stats.passive_income"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.1 },
        "data-ocid": "dashboard.leases.section",
        children: leasesActive.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-border/50 bg-card shadow-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border/50 px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { size: 15, className: "text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Data Lease Earnings" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Active leases generating passive income" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "border-secondary/30 bg-secondary/10 text-secondary text-xs",
                children: [
                  leasesActive.length,
                  " Active"
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/30", children: leasesActive.map((lease, i) => {
            const offer = offerMap.get(String(lease.offerId));
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-muted/20",
                "data-ocid": `dashboard.leases.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: (offer == null ? void 0 : offer.companyName) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Started ",
                      formatDate(lease.acceptedAt)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-4 shrink-0 text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold tabular-nums text-secondary", children: [
                      "+",
                      offer ? formatCredits(offer.monthlyPriceCredits) : "—",
                      " ",
                      "cr/mo"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      formatCredits(lease.totalEarnedCredits),
                      " earned total"
                    ] })
                  ] })
                ]
              },
              String(lease.id)
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/30 px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/marketplace" }),
              className: "flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent/80",
              "data-ocid": "dashboard.leases.view_all_link",
              children: [
                "View All Leases",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 13 })
              ]
            }
          ) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "group cursor-pointer overflow-hidden border border-dashed border-secondary/20 bg-card/50 shadow-none transition-all hover:border-secondary/40 hover:bg-card",
            onClick: () => navigate({ to: "/marketplace" }),
            "data-ocid": "dashboard.leases.cta_card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-6 py-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/5 transition-colors group-hover:bg-secondary/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Database,
                {
                  size: 18,
                  className: "text-secondary/60 transition-colors group-hover:text-secondary"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Monetize your data" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Companies pay monthly credits for anonymized data access" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArrowRight,
                {
                  size: 16,
                  className: "shrink-0 text-muted-foreground/50 transition-colors group-hover:text-secondary"
                }
              )
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.2 },
        "data-ocid": "dashboard.credentials.section",
        children: verifiedCredentials.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-border/50 bg-card shadow-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border/50 px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 15, className: "text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Verified Credentials" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Zero-knowledge proofs stored on-chain" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "border-accent/30 bg-accent/10 text-accent text-xs",
                children: [
                  verifiedCredentials.length,
                  " Verified"
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 px-6 py-4", children: verifiedCredentials.map((cred, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-1.5 rounded-full border border-secondary/25 bg-secondary/10 px-3 py-1.5 transition-colors hover:border-secondary/40 hover:bg-secondary/15",
              "data-ocid": `dashboard.credentials.badge.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ShieldCheck,
                  {
                    size: 12,
                    className: "shrink-0 text-secondary",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: cred.credentialType })
              ]
            },
            String(cred.id)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/30 px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/credentials" }),
              className: "flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent/80",
              "data-ocid": "dashboard.credentials.manage_link",
              children: [
                "Manage Credentials",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 13 })
              ]
            }
          ) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "group cursor-pointer overflow-hidden border border-dashed border-accent/20 bg-card/50 shadow-none transition-all hover:border-accent/40 hover:bg-card",
            onClick: () => navigate({ to: "/credentials" }),
            "data-ocid": "dashboard.credentials.cta_card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-6 py-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 transition-colors group-hover:bg-accent/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ShieldCheck,
                {
                  size: 18,
                  className: "text-accent/60 transition-colors group-hover:text-accent"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Earn trust with verified credentials" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Prove attributes without revealing your data using zero-knowledge proofs" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArrowRight,
                {
                  size: 16,
                  className: "shrink-0 text-muted-foreground/50 transition-colors group-hover:text-accent"
                }
              )
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.3 },
        "data-ocid": "dashboard.social.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-border/50 bg-card shadow-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border/50 px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 15, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Social Links" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Add your socials to your public profile" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2", children: [
            {
              key: "twitterUrl",
              label: "X / Twitter URL",
              placeholder: "https://x.com/yourhandle"
            },
            {
              key: "linkedinUrl",
              label: "LinkedIn URL",
              placeholder: "https://linkedin.com/in/yourname"
            },
            {
              key: "githubUrl",
              label: "GitHub URL",
              placeholder: "https://github.com/yourname"
            },
            {
              key: "discordUrl",
              label: "Discord URL / Invite",
              placeholder: "https://discord.gg/invite"
            },
            {
              key: "youtubeUrl",
              label: "YouTube URL",
              placeholder: "https://youtube.com/@yourchannel"
            },
            {
              key: "instagramUrl",
              label: "Instagram URL",
              placeholder: "https://instagram.com/yourhandle"
            }
          ].map(({ key, label, placeholder }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "url",
                value: socialForm[key] ?? "",
                onChange: (e) => setSocialForm((prev) => ({
                  ...prev,
                  [key]: e.target.value || void 0
                })),
                placeholder,
                className: "bg-background/50 border-border/60 text-foreground placeholder:text-muted-foreground/50 text-sm",
                "data-ocid": `dashboard.social.${key}.input`
              }
            )
          ] }, key)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/30 px-6 py-3 flex items-center justify-between", children: [
            updateSocialLinks.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs text-accent",
                "data-ocid": "dashboard.social.success_state",
                children: "Social links saved!"
              }
            ),
            updateSocialLinks.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs text-destructive",
                "data-ocid": "dashboard.social.error_state",
                children: "Failed to save. Please try again."
              }
            ),
            !updateSocialLinks.isSuccess && !updateSocialLinks.isError && /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: () => updateSocialLinks.mutate(socialForm),
                disabled: updateSocialLinks.isPending,
                className: "gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90",
                "data-ocid": "dashboard.social.save_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 13 }),
                  updateSocialLinks.isPending ? "Saving..." : "Save Social Links"
                ]
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-6 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: isLoading || !profile || !config ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border/50 bg-card p-6 shadow-elevated",
          "data-ocid": "progress.loading_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mb-5 h-5 w-32 rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mb-4 h-12 w-24 rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-2.5 w-full rounded-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-3 h-4 w-48 rounded" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressTracker, { user: profile, config }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        ContributionHistoryTable,
        {
          contributions,
          categories,
          isLoading: contribLoading
        }
      ) })
    ] })
  ] }) });
}
export {
  DashboardPage as default
};
