import { c as createLucideIcon, j as jsxRuntimeExports, f as Skeleton, O as getContributionTypeLabel, B as Button, o as UserTier, aa as ContributionType, ab as LayoutDashboard, r as reactExports, ac as useRouter, ad as getGradeBadgeClass, L as Lock } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as CircleAlert } from "./circle-alert-D4nNKHqv.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { C as Card, a as CardContent } from "./card-CfFxIBL4.js";
import { S as Separator } from "./separator-DfqRXztV.js";
import { C as Coins } from "./coins-xek3yB-G.js";
import { A as ArrowLeft } from "./arrow-left-CLNsq2DE.js";
import { M as MessageSquare } from "./message-square-DzgUS4Ka.js";
import { S as Star } from "./star-C207imU9.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { C as CirclePlus } from "./circle-plus-ByV4USaJ.js";
import { _ as useCategories, X as useMyProfile, a9 as useSubmitContribution } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { A as ArrowRight } from "./arrow-right-fvX-pjF8.js";
import { B as Brain } from "./brain-DjqSKHaW.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function CategorySelector({
  categories,
  isLoading,
  selectedId,
  onSelect
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: Array.from({ length: 4 }, (_, i) => `skel-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, k)) });
  }
  if (!categories || categories.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "contribute.categories.empty_state",
        className: "flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-muted/30 py-12 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-10 w-10 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No active categories" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Check back soon — new data categories are being added." })
          ] })
        ]
      }
    );
  }
  const sorted = [...categories].filter((c) => c.isActive).sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder));
  if (sorted.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "contribute.categories.empty_state",
        className: "flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-muted/30 py-12 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-10 w-10 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No active categories" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Check back soon — new data categories are being added." })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: sorted.map((cat, i) => {
    const isSelected = selectedId === cat.id;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `contribute.category.item.${i + 1}`,
        onClick: () => onSelect(cat.id),
        className: [
          "group relative flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all duration-200",
          "hover:border-accent/60 hover:bg-accent/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isSelected ? "border-accent bg-accent/10 shadow-[0_0_0_1px_hsl(var(--accent))]" : "border-border bg-card"
        ].join(" "),
        children: [
          isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "absolute right-3 top-3 h-4 w-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl leading-none", children: cat.icon || "📊" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: cat.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 line-clamp-2 text-xs text-muted-foreground", children: cat.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "border-secondary/40 bg-secondary/10 text-secondary text-xs",
              children: [
                "+",
                Number(cat.rewardRate).toLocaleString(),
                " credits/submission"
              ]
            }
          )
        ]
      },
      String(cat.id)
    );
  }) });
}
const MIN_CHARS = 10;
const MAX_CHARS = 5e3;
function ContributionForm({
  value,
  onChange,
  error
}) {
  const count = value.length;
  const isNearLimit = count > MAX_CHARS * 0.9;
  const isOverLimit = count > MAX_CHARS;
  const isTooShort = count > 0 && count < MIN_CHARS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "label",
      {
        htmlFor: "contribution-content",
        className: "text-sm font-medium text-foreground",
        children: [
          "Your Response",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-destructive", children: "*" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Textarea,
      {
        id: "contribution-content",
        "data-ocid": "contribute.content.textarea",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder: "Write your detailed response here. Be specific, honest, and thoughtful — quality responses earn more.",
        rows: 8,
        maxLength: MAX_CHARS + 50,
        className: [
          "resize-none rounded-xl border bg-card text-foreground placeholder:text-muted-foreground/50",
          "transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent",
          error || isOverLimit ? "border-destructive" : "border-input"
        ].join(" ")
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[1.25rem]", children: [
        error && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "contribute.content.field_error",
            className: "text-xs text-destructive",
            children: error
          }
        ),
        !error && isTooShort && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Minimum ",
          MIN_CHARS,
          " characters required."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: [
            "text-xs tabular-nums",
            isOverLimit ? "text-destructive font-semibold" : isNearLimit ? "text-secondary" : "text-muted-foreground"
          ].join(" "),
          children: [
            count.toLocaleString(),
            " / ",
            MAX_CHARS.toLocaleString()
          ]
        }
      )
    ] })
  ] });
}
function getTierMultiplier(tier) {
  if (!tier) return 1;
  if (tier === UserTier.gold) return 1.5;
  if (tier === UserTier.silver) return 1.25;
  return 1;
}
function getTierLabel(tier) {
  if (!tier) return "Bronze";
  if (tier === UserTier.gold) return "Gold";
  if (tier === UserTier.silver) return "Silver";
  return "Bronze";
}
function ContributionPreview({
  category,
  contributionType,
  content,
  userTier,
  isSubmitting,
  onEdit,
  onSubmit
}) {
  const multiplier = getTierMultiplier(userTier);
  const tierLabel = getTierLabel(userTier);
  const estimatedReward = Math.round(Number(category.rewardRate) * multiplier);
  const preview = content.length > 300 ? `${content.slice(0, 300)}…` : content;
  const typeLabel = getContributionTypeLabel(contributionType);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "contribute.preview.card", className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground", children: "Review your contribution" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Please verify the details before submitting." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card/80", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: category.icon || "📊" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm", children: category.name })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1", children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-accent/40 text-accent text-xs",
              children: typeLabel
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2", children: "Content Preview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed bg-muted/30 rounded-lg p-3 border border-border", children: preview }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
          content.length.toLocaleString(),
          " characters"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1", children: "Estimated Reward" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-4 w-4 text-secondary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl font-bold text-secondary", children: [
              "+",
              estimatedReward.toLocaleString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "credits" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Tier multiplier" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
            tierLabel,
            " ×",
            multiplier.toFixed(2)
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Reward is pending admin review and approval." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          "data-ocid": "contribute.preview.cancel_button",
          onClick: onEdit,
          disabled: isSubmitting,
          className: "flex-1 border-border hover:bg-muted/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "mr-2 h-4 w-4" }),
            "Edit"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          "data-ocid": "contribute.preview.submit_button",
          onClick: onSubmit,
          disabled: isSubmitting,
          className: "flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
          children: isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground" }),
            "Submitting…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
            "Submit Contribution"
          ] })
        }
      )
    ] })
  ] });
}
const TYPE_OPTIONS = [
  {
    type: ContributionType.text,
    label: "Text Response",
    description: "Write a detailed textual answer or narrative.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-6 w-6" })
  },
  {
    type: ContributionType.opinion,
    label: "Opinion",
    description: "Share your personal perspective or viewpoint.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbsUp, { className: "h-6 w-6" })
  },
  {
    type: ContributionType.preference,
    label: "Preference",
    description: "Indicate what you prefer between options or scenarios.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-6 w-6" })
  }
];
function typeKey(type) {
  return String(type);
}
function ContributionTypeSelector({
  selected,
  onSelect
}) {
  const selectedKey = selected ? typeKey(selected) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-3", children: TYPE_OPTIONS.map((opt, i) => {
    const key = typeKey(opt.type);
    const isSelected = selectedKey === key;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `contribute.type.item.${i + 1}`,
        onClick: () => onSelect(opt.type),
        className: [
          "group relative flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200",
          "hover:border-accent/60 hover:bg-accent/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isSelected ? "border-accent bg-accent/10 shadow-[0_0_0_1px_hsl(var(--accent))]" : "border-border bg-card"
        ].join(" "),
        children: [
          isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "absolute right-3 top-3 h-4 w-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: [
                "rounded-lg p-2 transition-colors",
                isSelected ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground group-hover:text-accent"
              ].join(" "),
              children: opt.icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: opt.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: opt.description })
          ] })
        ]
      },
      key
    );
  }) });
}
function SuccessConfirmation({
  estimatedReward,
  onSubmitAnother,
  onViewDashboard
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4, ease: "easeOut" },
      "data-ocid": "contribute.success_state",
      className: "flex flex-col items-center gap-6 py-8 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0 },
            animate: { scale: 1 },
            transition: {
              delay: 0.15,
              type: "spring",
              stiffness: 200,
              damping: 15
            },
            className: "relative",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 ring-4 ring-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-10 w-10 text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scale: 1, opacity: 0.6 },
                  animate: { scale: 1.6, opacity: 0 },
                  transition: { delay: 0.3, duration: 0.7, ease: "easeOut" },
                  className: "absolute inset-0 rounded-full bg-accent/30"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.35, duration: 0.35 },
            className: "flex flex-col items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-foreground", children: "Contribution Submitted!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: "Your response is now in the review queue. You'll earn credits once it's approved by our team." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.5, duration: 0.35 },
            className: "flex items-center gap-3 rounded-xl border border-secondary/30 bg-secondary/10 px-6 py-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-6 w-6 text-secondary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Estimated reward" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-secondary", children: [
                  "+",
                  estimatedReward.toLocaleString(),
                  " credits"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.65, duration: 0.35 },
            className: "flex w-full max-w-sm flex-col gap-3 sm:flex-row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  "data-ocid": "contribute.success.submit_another_button",
                  onClick: onSubmitAnother,
                  className: "flex-1 border-border hover:bg-muted/50",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "mr-2 h-4 w-4" }),
                    "Submit Another"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  "data-ocid": "contribute.success.dashboard_button",
                  onClick: onViewDashboard,
                  className: "flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "mr-2 h-4 w-4" }),
                    "View Dashboard"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const TRANSITION_WORDS = [
  "however",
  "therefore",
  "additionally",
  "furthermore",
  "consequently",
  "moreover",
  "nevertheless",
  "nonetheless",
  "although",
  "whereas",
  "alternatively",
  "specifically",
  "notably",
  "similarly",
  "conversely",
  "ultimately",
  "essentially",
  "accordingly",
  "subsequently",
  "particularly"
];
const POSITIVE_WORDS = [
  "great",
  "excellent",
  "love",
  "positive",
  "good",
  "helpful",
  "interesting",
  "valuable",
  "amazing",
  "benefit",
  "improve",
  "happy",
  "wonderful",
  "outstanding",
  "effective",
  "efficient",
  "clear",
  "useful",
  "innovative",
  "insightful"
];
const NEGATIVE_WORDS = [
  "bad",
  "terrible",
  "hate",
  "awful",
  "negative",
  "poor",
  "useless",
  "boring",
  "problem",
  "difficult",
  "fail",
  "disappointing",
  "wrong",
  "worse",
  "confusing",
  "complex",
  "broken",
  "lacking",
  "unreliable",
  "frustrating"
];
function stdDev(values) {
  if (values.length < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}
function sigmoid(x, midpoint, steepness) {
  return 1 / (1 + Math.exp(-steepness * (x - midpoint)));
}
function analyzeTextSync(text) {
  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).filter((w) => w.replace(/[^a-z0-9]/gi, "").length > 0);
  const wordCount = words.length;
  if (wordCount === 0) {
    return {
      wordCount: BigInt(0),
      qualityScore: 0,
      gradeLetter: "F",
      sentimentLabel: "Neutral"
    };
  }
  const lengthScore = wordCount < 50 ? sigmoid(wordCount, 25, 0.12) * 0.5 : sigmoid(wordCount, 150, 0.02);
  const normalized = words.map((w) => w.toLowerCase().replace(/[^a-z]/g, "")).filter((w) => w.length > 0);
  const uniqueWords = new Set(normalized).size;
  const rawRichness = wordCount > 0 ? uniqueWords / wordCount : 0;
  const richnessScore = Math.min(rawRichness * 1.4, 0.8);
  const sentences = trimmed.split(/[.!?]+/).map(
    (s) => s.trim().split(/\s+/).filter((w) => w.length > 0).length
  ).filter((len) => len > 0);
  const sentenceCount = sentences.length;
  const avgSentenceLen = sentenceCount > 0 ? sentences.reduce((a, b) => a + b, 0) / sentenceCount : 0;
  const sentenceVariety = sentenceCount >= 3 ? Math.min(stdDev(sentences) / 10, 1) : 0;
  let sentenceLenScore = 1;
  if (avgSentenceLen < 5 && avgSentenceLen > 0)
    sentenceLenScore = avgSentenceLen / 5;
  else if (avgSentenceLen > 40)
    sentenceLenScore = Math.max(0, 1 - (avgSentenceLen - 40) / 30);
  const lowerText = trimmed.toLowerCase();
  const transitionHits = TRANSITION_WORDS.filter(
    (w) => new RegExp(`\\b${w}\\b`).test(lowerText)
  ).length;
  const coherenceScore = Math.min(transitionHits / 3, 1);
  const qualityScore = Math.min(
    1,
    Math.max(
      0,
      lengthScore * 0.35 + richnessScore * 0.25 + sentenceVariety * 0.15 + sentenceLenScore * 0.15 + coherenceScore * 0.1
    )
  );
  let gradeLetter;
  if (qualityScore >= 0.85) gradeLetter = "A";
  else if (qualityScore >= 0.7) gradeLetter = "B";
  else if (qualityScore >= 0.55) gradeLetter = "C";
  else if (qualityScore >= 0.4) gradeLetter = "D";
  else gradeLetter = "F";
  const wordTokens = new Set(normalized);
  const posCount = POSITIVE_WORDS.filter((w) => wordTokens.has(w)).length;
  const negCount = NEGATIVE_WORDS.filter((w) => wordTokens.has(w)).length;
  let sentimentLabel;
  if (posCount > negCount) sentimentLabel = "Positive";
  else if (negCount > posCount) sentimentLabel = "Critical";
  else sentimentLabel = "Neutral";
  return {
    wordCount: BigInt(wordCount),
    qualityScore,
    gradeLetter,
    sentimentLabel
  };
}
function useAiInference() {
  const [isAnalyzing, setIsAnalyzing] = reactExports.useState(false);
  const debounceTimer = reactExports.useRef(null);
  const processingTimer = reactExports.useRef(null);
  const analyzeText = reactExports.useCallback(
    (text) => new Promise((resolve) => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      if (processingTimer.current) clearTimeout(processingTimer.current);
      debounceTimer.current = setTimeout(() => {
        setIsAnalyzing(true);
        processingTimer.current = setTimeout(() => {
          const result = analyzeTextSync(text);
          setIsAnalyzing(false);
          resolve(result);
        }, 300);
      }, 250);
    }),
    []
  );
  return { analyzeText, isAnalyzing };
}
const STEPS = [
  { id: "category", label: "Category" },
  { id: "type", label: "Type" },
  { id: "content", label: "Content" },
  { id: "preview", label: "Review" }
];
function stepIndex(step) {
  const idx = STEPS.findIndex((s) => s.id === step);
  return idx === -1 ? 0 : idx;
}
function ContributePage() {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: profile } = useMyProfile();
  const submitMutation = useSubmitContribution();
  const { analyzeText, isAnalyzing } = useAiInference();
  const [step, setStep] = reactExports.useState("category");
  const [selectedCategoryId, setSelectedCategoryId] = reactExports.useState(
    null
  );
  const [selectedType, setSelectedType] = reactExports.useState(null);
  const [content, setContent] = reactExports.useState("");
  const [contentError, setContentError] = reactExports.useState(null);
  const [lastReward, setLastReward] = reactExports.useState(0);
  const [aiMetadata, setAiMetadata] = reactExports.useState(null);
  const analyzeTextRef = reactExports.useRef(analyzeText);
  const selectedCategory = (categories == null ? void 0 : categories.find((c) => c.id === selectedCategoryId)) ?? null;
  reactExports.useEffect(() => {
    analyzeTextRef.current = analyzeText;
  });
  reactExports.useEffect(() => {
    if (!content.trim()) {
      setAiMetadata(null);
      return;
    }
    analyzeTextRef.current(content).then(setAiMetadata);
  }, [content]);
  function validateContent(val) {
    const trimmed = val.trim();
    if (!trimmed) return "Content cannot be empty.";
    if (trimmed.length < MIN_CHARS)
      return `Minimum ${MIN_CHARS} characters required.`;
    if (trimmed.length > MAX_CHARS)
      return `Maximum ${MAX_CHARS} characters allowed.`;
    return null;
  }
  function handleNextFromCategory() {
    if (!selectedCategoryId) {
      ue.error("Please select a category.");
      return;
    }
    setStep("type");
  }
  function handleNextFromType() {
    if (!selectedType) {
      ue.error("Please select a contribution type.");
      return;
    }
    setStep("content");
  }
  function handleNextFromContent() {
    const err = validateContent(content);
    setContentError(err);
    if (err) return;
    setStep("preview");
  }
  function handleContentChange(val) {
    setContent(val);
    if (contentError) setContentError(validateContent(val));
  }
  async function handleSubmit() {
    if (!selectedCategory || !selectedType) return;
    const trimmed = content.trim();
    const err = validateContent(trimmed);
    if (err) {
      setContentError(err);
      setStep("content");
      return;
    }
    const multiplier = (profile == null ? void 0 : profile.tier) ? profile.tier === UserTier.gold ? 1.5 : profile.tier === UserTier.silver ? 1.25 : 1 : 1;
    const reward = Math.round(Number(selectedCategory.rewardRate) * multiplier);
    setLastReward(reward);
    try {
      await submitMutation.mutateAsync({
        categoryId: selectedCategory.id,
        content: trimmed,
        contributionType: selectedType,
        ...aiMetadata ? { aiQualityMetadata: aiMetadata } : {}
      });
      setStep("success");
    } catch (err2) {
      const msg = err2 instanceof Error ? err2.message : "Submission failed. Please try again.";
      ue.error(msg);
    }
  }
  function handleReset() {
    setStep("category");
    setSelectedCategoryId(null);
    setSelectedType(null);
    setContent("");
    setContentError(null);
    setLastReward(0);
    setAiMetadata(null);
  }
  const currentStepIdx = step === "success" ? STEPS.length : stepIndex(step);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-8", "data-ocid": "contribute.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-5 w-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: "Contribute Data" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Share your knowledge and earn UBI credits. High-quality contributions are reviewed and rewarded." })
    ] }),
    step !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", "data-ocid": "contribute.step_indicator", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0", children: STEPS.map((s, i) => {
      const done = i < currentStepIdx;
      const active = i === currentStepIdx;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center flex-1 last:flex-none",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: [
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300",
                    done ? "bg-accent text-accent-foreground" : active ? "bg-accent/20 text-accent ring-2 ring-accent" : "bg-muted text-muted-foreground"
                  ].join(" "),
                  children: done ? "✓" : i + 1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: [
                    "text-xs font-medium hidden sm:block",
                    active ? "text-foreground" : done ? "text-accent" : "text-muted-foreground"
                  ].join(" "),
                  children: s.label
                }
              )
            ] }),
            i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: [
                  "flex-1 h-0.5 mx-2 mb-5 transition-all duration-300",
                  done ? "bg-accent" : "bg-border"
                ].join(" ")
              }
            )
          ]
        },
        s.id
      );
    }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 shadow-sm", children: [
      step === "category" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground", children: "Select a Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Choose the data type that best fits your contribution." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CategorySelector,
          {
            categories,
            isLoading: categoriesLoading,
            selectedId: selectedCategoryId,
            onSelect: setSelectedCategoryId
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            "data-ocid": "contribute.category.next_button",
            onClick: handleNextFromCategory,
            disabled: !selectedCategoryId,
            className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold disabled:opacity-40",
            children: [
              "Continue",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
            ]
          }
        ) })
      ] }),
      step === "type" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground", children: "Contribution Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "How do you want to share your insight?" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContributionTypeSelector,
          {
            selected: selectedType,
            onSelect: setSelectedType
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              "data-ocid": "contribute.type.back_button",
              onClick: () => setStep("category"),
              className: "border-border hover:bg-muted/50",
              children: "Back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              "data-ocid": "contribute.type.next_button",
              onClick: handleNextFromType,
              disabled: !selectedType,
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold disabled:opacity-40",
              children: [
                "Continue ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
              ]
            }
          )
        ] })
      ] }),
      step === "content" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground", children: "Write Your Response" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Be detailed and specific. Longer, thoughtful responses score higher." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContributionForm,
          {
            value: content,
            onChange: handleContentChange,
            error: contentError
          }
        ),
        content.trim().length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(AiQualityCard, { metadata: aiMetadata, isAnalyzing }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              "data-ocid": "contribute.content.back_button",
              onClick: () => setStep("type"),
              className: "border-border hover:bg-muted/50",
              children: "Back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              "data-ocid": "contribute.content.next_button",
              onClick: handleNextFromContent,
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
              children: [
                "Review ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
              ]
            }
          )
        ] })
      ] }),
      step === "preview" && selectedCategory && selectedType && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ContributionPreview,
        {
          category: selectedCategory,
          contributionType: selectedType,
          content,
          userTier: (profile == null ? void 0 : profile.tier) ?? null,
          isSubmitting: submitMutation.isPending,
          onEdit: () => setStep("content"),
          onSubmit: handleSubmit
        }
      ),
      step === "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SuccessConfirmation,
        {
          estimatedReward: lastReward,
          onSubmitAnother: handleReset,
          onViewDashboard: () => router.navigate({ to: "/dashboard" })
        }
      )
    ] })
  ] });
}
function gradeTip(grade) {
  if (grade === "A" || grade === "B")
    return "Excellent contribution — ready to submit.";
  if (grade === "C")
    return "Good contribution. Adding more detail or examples could improve your score.";
  if (grade === "D")
    return "Moderate quality. Consider expanding your response with specific examples.";
  return "This contribution needs more content. Aim for at least 150 words with clear, detailed explanations.";
}
function sentimentChipClass(sentiment) {
  if (sentiment === "Positive") return "sentiment-positive";
  if (sentiment === "Critical") return "sentiment-critical";
  return "bg-muted text-muted-foreground border border-border";
}
function AiQualityCard({ metadata, isAnalyzing }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "contribute.ai_quality.card",
      className: "rounded-xl border border-border bg-card/60 p-4 space-y-3 transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-4 w-4 text-accent", "aria-hidden": "true" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "AI Quality Analysis" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground", children: "on-device" })
        ] }),
        isAnalyzing || !metadata ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "contribute.ai_quality.loading_state",
            className: "grid grid-cols-3 gap-3",
            "aria-label": "Analyzing quality…",
            children: Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shimmer h-10 rounded-lg" }, key))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Grade" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  "data-ocid": "contribute.ai_quality.grade_badge",
                  className: `text-base font-bold px-3 py-0.5 ${getGradeBadgeClass(metadata.gradeLetter)}`,
                  children: metadata.gradeLetter
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-px bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Sentiment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  "data-ocid": "contribute.ai_quality.sentiment_chip",
                  className: `text-xs font-medium px-2.5 py-1 rounded-full ${sentimentChipClass(metadata.sentimentLabel)}`,
                  children: metadata.sentimentLabel
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-px bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Words" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  "data-ocid": "contribute.ai_quality.word_count",
                  className: "text-sm font-semibold text-foreground tabular-nums",
                  children: Number(metadata.wordCount).toLocaleString()
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[80px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Score" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-foreground tabular-nums", children: [
                  Math.round(metadata.qualityScore * 100),
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full bg-accent transition-all duration-700",
                  style: {
                    width: `${Math.round(metadata.qualityScore * 100)}%`
                  }
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "contribute.ai_quality.tip_text",
              className: `text-xs px-3 py-2 rounded-lg ${metadata.gradeLetter === "A" || metadata.gradeLetter === "B" ? "sentiment-positive" : metadata.gradeLetter === "C" ? "bg-secondary/10 text-secondary" : metadata.gradeLetter === "D" ? "sentiment-critical" : "bg-destructive/10 text-destructive"}`,
              children: gradeTip(metadata.gradeLetter)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "contribute.ai_quality.privacy_note",
            className: "flex items-center gap-1.5 text-xs text-muted-foreground/70",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3 w-3 shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Analysis runs locally on your device. Your text is never sent to any server for analysis." })
            ]
          }
        )
      ]
    }
  );
}
export {
  ContributePage as default
};
