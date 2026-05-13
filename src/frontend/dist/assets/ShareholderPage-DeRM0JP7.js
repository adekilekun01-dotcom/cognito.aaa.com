import { j as jsxRuntimeExports, f as Skeleton, P as ContributionStatus, h as formatCredits, T as TrendingUp, p as Crown, r as reactExports, B as Button, g as formatDate, o as UserTier, a2 as Trophy, n as getTierLabel } from "./index-CLZl3THC.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { T as TierBadge } from "./TierBadge-BenuYDv2.js";
import { I as Info } from "./info-B-2YAGnD.js";
import { C as Check } from "./check-B4fk2YEy.js";
import { C as Copy } from "./copy-CxjYMJZW.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Du7kodOs.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import { S as Star } from "./star-C207imU9.js";
import { S as Sparkles } from "./sparkles-BSx6-L70.js";
import { X as useMyProfile, Y as useMyContributions, Z as useRewardConfig, W as usePlatformStats } from "./index-m_pRHqsn.js";
import "./useMutation-fWHqMSNQ.js";
function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  colorClass,
  bgClass,
  borderClass,
  delay = 0,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      className: `bg-card border ${borderClass} rounded-xl p-5 shadow-subtle`,
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `inline-flex items-center justify-center w-9 h-9 rounded-lg ${bgClass} mb-3`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17, className: colorClass })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground tabular-nums", children: value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 font-medium", children: label }),
        sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70 mt-1", children: sub })
      ]
    }
  );
}
function ContributionBreakdown({
  contributions,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "shareholder.breakdown.loading_state",
        children: Array.from({ length: 4 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }, i))
      }
    );
  }
  const approved = contributions.filter(
    (c) => c.status === ContributionStatus.approved
  );
  const pending = contributions.filter(
    (c) => c.status === ContributionStatus.pending
  );
  const rejected = contributions.filter(
    (c) => c.status === ContributionStatus.rejected
  );
  const totalRewards = approved.reduce(
    (sum, c) => sum + Number(c.rewardAllocated),
    0
  );
  const avgReward = approved.length > 0 ? Math.round(totalRewards / approved.length) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground mb-4", children: "Contribution Overview" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "shareholder.breakdown.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Approved",
              value: String(approved.length),
              sub: `${formatCredits(BigInt(totalRewards))} cr earned`,
              icon: CircleCheck,
              colorClass: "text-secondary",
              bgClass: "bg-secondary/10",
              borderClass: "border-secondary/20",
              delay: 0,
              ocid: "shareholder.approved.card"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Pending Review",
              value: String(pending.length),
              sub: "Awaiting verification",
              icon: Clock,
              colorClass: "text-yellow-400",
              bgClass: "bg-yellow-400/10",
              borderClass: "border-yellow-400/20",
              delay: 0.07,
              ocid: "shareholder.pending.card"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Rejected",
              value: String(rejected.length),
              sub: "Did not qualify",
              icon: CircleX,
              colorClass: "text-destructive",
              bgClass: "bg-destructive/10",
              borderClass: "border-destructive/20",
              delay: 0.14,
              ocid: "shareholder.rejected.card"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Avg Reward",
              value: `${avgReward.toLocaleString()} cr`,
              sub: "Per approved contribution",
              icon: TrendingUp,
              colorClass: "text-accent",
              bgClass: "bg-accent/10",
              borderClass: "border-accent/20",
              delay: 0.21,
              ocid: "shareholder.avg_reward.card"
            }
          )
        ]
      }
    )
  ] });
}
function CopyStakeButton() {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      variant: "outline",
      size: "sm",
      onClick: handleCopy,
      className: "gap-2 border-secondary/30 text-secondary hover:bg-secondary/10 hover:border-secondary/60 transition-smooth",
      "data-ocid": "shareholder.copy_stake_url.button",
      children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }),
        " Copied!"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 14 }),
        " Share Stake"
      ] })
    }
  );
}
function StakeDisplay({
  profile,
  isLoading,
  totalPlatformApproved = 0
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-8 shadow-elevated",
        "data-ocid": "shareholder.stake.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-60" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-48" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-48" })
          ] })
        ] })
      }
    );
  }
  if (!profile) return null;
  const ownershipPercent = totalPlatformApproved > 0 ? (Number(profile.approvedContributions) / totalPlatformApproved * 100).toFixed(4) : "0.0000";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      className: "bg-card border border-secondary/25 rounded-2xl p-8 shadow-elevated relative overflow-hidden",
      "data-ocid": "shareholder.stake.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-16 -right-16 w-80 h-80 rounded-full opacity-[0.04] bg-secondary blur-3xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-8 -left-8 w-48 h-48 rounded-full opacity-[0.03] bg-accent blur-3xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 20, className: "text-secondary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground", children: profile.displayName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TierBadge, { tier: profile.tier, size: "md" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CopyStakeButton, {})
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                transition: { delay: 0.2, duration: 0.4 },
                className: "font-display font-bold text-6xl text-secondary leading-none mb-2 tabular-nums",
                children: formatCredits(profile.stake)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-5", children: "Total stake in credits" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-start gap-2 bg-accent/5 border border-accent/20 rounded-xl p-3 max-w-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 14, className: "text-accent mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Your stake grows with every approved contribution. It represents your ownership share in the Cognito AI data ecosystem and determines your UBI multiplier." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 min-w-[180px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/60 border border-border rounded-xl p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-1", children: "Platform Ownership" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-2xl text-accent tabular-nums", children: [
                ownershipPercent,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "of all approved data" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/60 border border-border rounded-xl p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-1", children: "Approved Contributions" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-secondary tabular-nums", children: formatCredits(profile.approvedContributions) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "verified data points" })
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function buildGrowthData(contributions) {
  const approved = contributions.filter(
    (c) => c.status === ContributionStatus.approved && c.rewardAllocated > 0n
  ).sort((a, b) => Number(a.createdAt) - Number(b.createdAt));
  const last10 = approved.slice(-10);
  let cumulative = approved.slice(0, approved.length - last10.length).reduce((sum, c) => sum + Number(c.rewardAllocated), 0);
  return last10.map((c, i) => {
    cumulative += Number(c.rewardAllocated);
    return {
      label: `#${approved.length - last10.length + i + 1}`,
      cumulativeReward: cumulative,
      date: formatDate(c.createdAt)
    };
  });
}
function StakeGrowthChart({
  contributions,
  totalStake,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-6 shadow-subtle",
        "data-ocid": "shareholder.growth.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48 mb-6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
        ]
      }
    );
  }
  const data = buildGrowthData(contributions);
  const hasData = data.length >= 2;
  const WIDTH = 560;
  const HEIGHT = 160;
  const PAD_X = 12;
  const PAD_Y = 16;
  const plotW = WIDTH - PAD_X * 2;
  const plotH = HEIGHT - PAD_Y * 2;
  const minVal = hasData ? Math.min(...data.map((d) => d.cumulativeReward)) : 0;
  const maxVal = hasData ? Math.max(...data.map((d) => d.cumulativeReward)) : 1;
  const range = maxVal - minVal || 1;
  const pts = data.map((d, i) => ({
    x: PAD_X + i / Math.max(data.length - 1, 1) * plotW,
    y: PAD_Y + plotH - (d.cumulativeReward - minVal) / range * plotH,
    ...d
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = hasData ? `${linePath} L ${pts[pts.length - 1].x.toFixed(1)},${(PAD_Y + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)},${(PAD_Y + plotH).toFixed(1)} Z` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      className: "bg-card border border-border rounded-2xl p-6 shadow-subtle",
      "data-ocid": "shareholder.growth.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 16, className: "text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Stake Growth" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total stake value" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-secondary tabular-nums text-sm", children: [
              Number(totalStake).toLocaleString(),
              " cr"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-5", children: "Last 10 approved contributions" }),
        !hasData ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "h-48 flex flex-col items-center justify-center gap-2",
            "data-ocid": "shareholder.growth.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 32, className: "text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your growth chart will appear after 2+ approved contributions" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            viewBox: `0 0 ${WIDTH} ${HEIGHT + 24}`,
            width: "100%",
            className: "overflow-visible",
            role: "img",
            "aria-label": "Stake growth sparkline chart",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "areaGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "stop",
                    {
                      offset: "0%",
                      stopColor: "oklch(var(--accent))",
                      stopOpacity: "0.25"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "stop",
                    {
                      offset: "100%",
                      stopColor: "oklch(var(--accent))",
                      stopOpacity: "0"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "lineGrad", x1: "0", y1: "0", x2: "1", y2: "0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(var(--secondary))" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(var(--accent))" })
                ] })
              ] }),
              [0, 0.25, 0.5, 0.75, 1].map((frac) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: PAD_X,
                  y1: PAD_Y + plotH * frac,
                  x2: WIDTH - PAD_X,
                  y2: PAD_Y + plotH * frac,
                  stroke: "oklch(var(--border))",
                  strokeWidth: "0.5",
                  strokeDasharray: "4 4"
                },
                frac
              )),
              areaPath && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: areaPath, fill: "url(#areaGrad)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.path,
                {
                  d: linePath,
                  fill: "none",
                  stroke: "url(#lineGrad)",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  initial: { pathLength: 0, opacity: 0 },
                  animate: { pathLength: 1, opacity: 1 },
                  transition: { duration: 1, delay: 0.5, ease: "easeOut" }
                }
              ),
              pts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "circle",
                  {
                    cx: p.x,
                    cy: p.y,
                    r: 4,
                    fill: "oklch(var(--card))",
                    stroke: "oklch(var(--secondary))",
                    strokeWidth: "2"
                  }
                ),
                (i === 0 || i === pts.length - 1) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "text",
                  {
                    x: p.x,
                    y: HEIGHT + 20,
                    textAnchor: "middle",
                    fontSize: "10",
                    fill: "oklch(var(--muted-foreground))",
                    children: p.label
                  }
                )
              ] }, p.label))
            ]
          }
        ) })
      ]
    }
  );
}
const TIER_CONFIG = [
  {
    key: "bronze",
    label: "Bronze",
    color: "text-[#cd7f32]",
    bg: "bg-[#cd7f32]/10",
    border: "border-[#cd7f32]/30",
    glow: "shadow-[0_0_16px_oklch(0.65_0.12_60/0.15)]",
    icon: Star
  },
  {
    key: "silver",
    label: "Silver",
    color: "text-[#a8b2c4]",
    bg: "bg-[#a8b2c4]/10",
    border: "border-[#a8b2c4]/30",
    glow: "shadow-[0_0_16px_oklch(0.70_0.02_260/0.15)]",
    icon: Trophy
  },
  {
    key: "gold",
    label: "Gold",
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/30",
    glow: "shadow-[0_0_20px_oklch(0.70_0.15_60/0.25)]",
    icon: Sparkles
  }
];
function getMultiplierLabel(bps) {
  return `${(Number(bps) / 100).toFixed(1)}×`;
}
function TierProgressCard({
  profile,
  rewardConfig,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-6 shadow-subtle",
        "data-ocid": "shareholder.tier.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40 mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" })
        ]
      }
    );
  }
  if (!profile) return null;
  const isGold = profile.tier === UserTier.gold;
  const isSilver = profile.tier === UserTier.silver;
  const nextTierLabel = isSilver ? "Gold" : isGold ? null : "Silver";
  const nextThreshold = rewardConfig ? isSilver ? Number(rewardConfig.goldThreshold) : Number(rewardConfig.silverThreshold) : null;
  const approvedCount = Number(profile.approvedContributions);
  const progressPercent = nextThreshold ? Math.min(100, approvedCount / nextThreshold * 100) : 100;
  const currentMultiplierBps = rewardConfig ? isGold ? rewardConfig.goldMultiplierBps : isSilver ? rewardConfig.silverMultiplierBps : rewardConfig.bronzeMultiplierBps : null;
  const remaining = nextThreshold ? Math.max(0, nextThreshold - approvedCount) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.15, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      className: "bg-card border border-border rounded-2xl p-6 shadow-subtle",
      "data-ocid": "shareholder.tier.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Tier Progression" }),
          currentMultiplierBps && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-accent/10 border border-accent/25 rounded-full px-3 py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 12, className: "text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-accent", children: [
              getMultiplierLabel(currentMultiplierBps),
              " multiplier"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0 mb-6", children: TIER_CONFIG.map((t, i) => {
          const tierIdx = ["bronze", "silver", "gold"].findIndex(
            (k) => k === String(profile.tier)
          );
          const isActive = i === tierIdx;
          const isPast = i < tierIdx;
          const Icon = t.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-12 h-12 rounded-full flex items-center justify-center border-2 transition-smooth ${isActive ? `${t.border} ${t.bg} ${t.glow}` : isPast ? "border-secondary/40 bg-secondary/8" : "border-border bg-muted/20"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon,
                    {
                      size: 18,
                      className: isActive ? t.color : isPast ? "text-secondary/60" : "text-muted-foreground"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: `text-xs font-semibold ${isActive ? t.color : isPast ? "text-foreground/60" : "text-muted-foreground"}`,
                  children: t.label
                }
              ),
              isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(TierBadge, { tier: profile.tier, size: "sm" })
            ] }),
            i < TIER_CONFIG.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-0.5 flex-1 mx-2 rounded-full transition-smooth ${i < tierIdx ? "bg-secondary/50" : "bg-border"}`
              }
            )
          ] }, t.key);
        }) }),
        isGold ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            className: "bg-secondary/8 border border-secondary/30 rounded-xl p-4 flex items-center gap-3",
            "data-ocid": "shareholder.tier.celebration",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 20, className: "text-secondary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-secondary text-sm", children: "Maximum Tier Achieved!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "You've reached Gold status — you're among Cognito's elite data shareholders. Maximum UBI multiplier active." })
              ] })
            ]
          }
        ) : nextThreshold !== null && nextTierLabel ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "Progress to",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: nextTierLabel })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-semibold tabular-nums", children: [
              approvedCount,
              " / ",
              nextThreshold.toLocaleString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted/50 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { width: 0 },
              animate: { width: `${progressPercent}%` },
              transition: { delay: 0.4, duration: 0.8, ease: "easeOut" },
              className: "h-full rounded-full bg-gradient-to-r from-secondary/80 to-secondary"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: remaining.toLocaleString() }),
            " ",
            "more approved contributions needed"
          ] })
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-4 border-t border-border/60 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Current Tier" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: getTierLabel(profile.tier) })
          ] }),
          currentMultiplierBps && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Reward Multiplier" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-secondary text-sm", children: [
              getMultiplierLabel(currentMultiplierBps),
              " rewards"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function ShareholderPage() {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: contributions = [], isLoading: contribLoading } = useMyContributions();
  const { data: rewardConfig, isLoading: configLoading } = useRewardConfig();
  const { data: platformStats } = usePlatformStats();
  const totalPlatformApproved = platformStats ? Number(platformStats.totalApprovedContributions) : 0;
  const isLoading = profileLoading || configLoading;
  const contribsReady = !contribLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-6xl mx-auto space-y-8",
      "data-ocid": "shareholder.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "My Shareholder Stake" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Track your ownership stake, tier progression, and contribution performance as a Cognito data shareholder." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StakeDisplay,
          {
            profile: profile ?? null,
            isLoading,
            totalPlatformApproved
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            TierProgressCard,
            {
              profile: profile ?? null,
              rewardConfig,
              isLoading
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ContributionBreakdown,
            {
              contributions: contribsReady ? contributions : [],
              isLoading: contribLoading
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StakeGrowthChart,
          {
            contributions: contribsReady ? contributions : [],
            totalStake: (profile == null ? void 0 : profile.stake) ?? 0n,
            isLoading: contribLoading
          }
        )
      ]
    }
  );
}
export {
  ShareholderPage as default
};
