import { c as createLucideIcon, Q as useQuery, K as useQueryClient, r as reactExports, y as SubscriptionType, j as jsxRuntimeExports, f as Skeleton, B as Button, U as Users, T as TrendingUp } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card } from "./card-CfFxIBL4.js";
import { S as Separator } from "./separator-DfqRXztV.js";
import { u as useMutation } from "./useMutation-fWHqMSNQ.js";
import { z as useCreateCheckoutSession, A as useConfirmCheckoutSession } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { S as Star } from "./star-C207imU9.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Du7kodOs.js";
import { B as Brain } from "./brain-DjqSKHaW.js";
import "./index-CnFvKwj6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m3 11 18-5v12L3 14v-3z", key: "n962bs" }],
  ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6", key: "1yl0tm" }]
];
const Megaphone = createLucideIcon("megaphone", __iconNode);
const MOCK_COACHES = [
  {
    id: "coach-1",
    name: "Marcus Reeves",
    specialty: "Sales Strategy",
    bio: "Former VP of Sales at Stripe and Salesforce. Built enterprise pipeline frameworks used by 200+ Fortune 500 teams. Specializes in consultative selling, negotiation, and territory expansion.",
    monthlyFee: 50,
    rating: 4.9,
    subscriberCount: 3842,
    avatarInitials: "MR",
    avatarHue: 60
  },
  {
    id: "coach-2",
    name: "Dr. Priya Nair",
    specialty: "Executive Leadership",
    bio: "CEO coach with 18 years helping C-suite leaders at Google, McKinsey, and high-growth startups navigate complexity, build high-performance cultures, and lead through transformation.",
    monthlyFee: 50,
    rating: 4.8,
    subscriberCount: 2190,
    avatarInitials: "PN",
    avatarHue: 280
  },
  {
    id: "coach-3",
    name: "Jordan Kwame",
    specialty: "Data Science",
    bio: "Former Principal Data Scientist at Meta and DeepMind. Mentors aspiring ML engineers on career transitions, technical interview prep, and building production-grade ML systems.",
    monthlyFee: 50,
    rating: 4.7,
    subscriberCount: 5617,
    avatarInitials: "JK",
    avatarHue: 190
  },
  {
    id: "coach-4",
    name: "Sofia Marchetti",
    specialty: "Marketing Growth",
    bio: "Growth architect behind 3 unicorn exits. Expert in product-led growth, lifecycle marketing, and B2B demand generation. Has driven over $2B in revenue through data-driven campaigns.",
    monthlyFee: 50,
    rating: 4.9,
    subscriberCount: 4231,
    avatarInitials: "SM",
    avatarHue: 150
  }
];
let mockSubscriptions = [];
function useCoachProfiles() {
  return useQuery({
    queryKey: ["ai-twins", "coaches"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      return MOCK_COACHES;
    },
    staleTime: 6e4
  });
}
function useMyAiTwinSubscriptions() {
  return useQuery({
    queryKey: ["ai-twins", "subscriptions"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return mockSubscriptions.filter((s) => s.status === "active");
    }
  });
}
function useSubscribeAiTwin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (coachId) => {
      await new Promise((r) => setTimeout(r, 600));
      const coach = MOCK_COACHES.find((c) => c.id === coachId);
      if (!coach) throw new Error("Coach not found");
      const existing = mockSubscriptions.find(
        (s) => s.coachId === coachId && s.status === "active"
      );
      if (!existing) {
        mockSubscriptions = [
          ...mockSubscriptions,
          {
            id: `sub-${coachId}-${Date.now()}`,
            coachId: coach.id,
            coachName: coach.name,
            specialty: coach.specialty,
            monthlyFee: coach.monthlyFee,
            startDate: (/* @__PURE__ */ new Date()).toISOString(),
            status: "active"
          }
        ];
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ai-twins", "subscriptions"] });
    }
  });
}
function useCancelAiTwinSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (subscriptionId) => {
      await new Promise((r) => setTimeout(r, 500));
      mockSubscriptions = mockSubscriptions.map(
        (s) => s.id === subscriptionId ? { ...s, status: "cancelled" } : s
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ai-twins", "subscriptions"] });
    }
  });
}
const SPECIALTY_COLORS = {
  "Sales Strategy": "bg-secondary/15 text-secondary border-secondary/40",
  "Executive Leadership": "bg-accent/15 text-accent border-accent/40",
  "Data Science": "bg-accent/15 text-accent border-accent/40",
  "Marketing Growth": "bg-primary/20 text-primary-foreground/80 border-primary/40",
  "Sales & Negotiation": "bg-secondary/15 text-secondary border-secondary/40",
  "Product & Innovation": "bg-muted text-muted-foreground border-border"
};
const SPECIALTY_ICONS = {
  "Sales Strategy": /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }),
  "Executive Leadership": /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-3 h-3" }),
  "Data Science": /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-3 h-3" }),
  "Marketing Growth": /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "w-3 h-3" }),
  "Sales & Negotiation": /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }),
  "Product & Innovation": /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3" })
};
function AiTwinsPage() {
  const [activeTab, setActiveTab] = reactExports.useState("browse");
  const [cancelTarget, setCancelTarget] = reactExports.useState(null);
  const { data: coaches = [], isLoading: coachesLoading } = useCoachProfiles();
  const { data: subscriptions = [], isLoading: subsLoading } = useMyAiTwinSubscriptions();
  const subscribeMutation = useSubscribeAiTwin();
  const cancelMutation = useCancelAiTwinSubscription();
  const createCheckout = useCreateCheckoutSession();
  const confirmCheckout = useConfirmCheckoutSession();
  reactExports.useState(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    const coachId = params.get("coach_id");
    if (sessionId) {
      confirmCheckout.mutate(
        {
          sessionId,
          subscriptionType: SubscriptionType.aiTwin,
          subscriptionRef: coachId ?? ""
        },
        {
          onSuccess: () => {
            ue.success("AI Twin subscription activated!");
            window.history.replaceState({}, "", window.location.pathname);
          },
          onError: () => ue.error("Could not confirm subscription.")
        }
      );
    }
  });
  function handleSubscribe(coachId, coachName) {
    const req = {
      subscriptionType: SubscriptionType.aiTwin,
      coachId,
      successUrl: `${window.location.href}?session_id={CHECKOUT_SESSION_ID}&coach_id=${coachId}`,
      cancelUrl: window.location.href
    };
    createCheckout.mutate(req, {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") {
          window.location.href = res.ok.sessionUrl;
        } else {
          subscribeMutation.mutate(coachId, {
            onSuccess: () => ue.success(`Subscribed to ${coachName}'s AI Twin!`, {
              description: "Personalized coaching sessions are now available."
            }),
            onError: () => ue.error("Subscription failed. Please try again.")
          });
        }
      },
      onError: () => {
        subscribeMutation.mutate(coachId, {
          onSuccess: () => ue.success(`Subscribed to ${coachName}'s AI Twin!`, {
            description: "Personalized coaching sessions are now available."
          }),
          onError: () => ue.error("Subscription failed. Please try again.")
        });
      }
    });
  }
  function handleCancelConfirm() {
    if (!cancelTarget) return;
    cancelMutation.mutate(cancelTarget, {
      onSuccess: () => {
        ue.success("Subscription cancelled.");
        setCancelTarget(null);
      },
      onError: () => {
        ue.error("Failed to cancel. Please try again.");
        setCancelTarget(null);
      }
    });
  }
  const isSubscribed = (coachId) => subscriptions.some((s) => s.coachId === coachId && s.status === "active");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-secondary/15 border border-secondary/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-secondary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground tracking-tight", children: "AI Twin Marketplace" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-2xl mt-1", children: "Subscribe to an AI-powered coach and get personalized guidance — available 24/7, trained on each expert’s methodology and real-world experience." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 p-1 bg-card border border-border rounded-lg w-fit mb-8", children: ["browse", "my-subscriptions"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": `ai-twins.${tab}.tab`,
          onClick: () => setActiveTab(tab),
          className: [
            "px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 capitalize",
            activeTab === tab ? "bg-secondary/15 text-secondary shadow-sm" : "text-muted-foreground hover:text-foreground"
          ].join(" "),
          children: [
            tab === "browse" ? "Browse Coaches" : "My Subscriptions",
            tab === "my-subscriptions" && subscriptions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold", children: subscriptions.length })
          ]
        },
        tab
      )) }),
      activeTab === "browse" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: coachesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 rounded-xl bg-card" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          initial: "hidden",
          animate: "visible",
          variants: {
            visible: { transition: { staggerChildren: 0.08 } }
          },
          children: coaches.map((coach, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              "data-ocid": `ai-twins.coach.item.${i + 1}`,
              variants: {
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.35, ease: "easeOut" }
                }
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                CoachCard,
                {
                  coach,
                  subscribed: isSubscribed(coach.id),
                  pending: subscribeMutation.isPending && subscribeMutation.variables === coach.id,
                  onSubscribe: () => handleSubscribe(coach.id, coach.name)
                }
              )
            },
            coach.id
          ))
        }
      ) }),
      activeTab === "my-subscriptions" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: subsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl bg-card" }, i)) }) : subscriptions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          "data-ocid": "ai-twins.subscriptions.empty_state",
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          className: "flex flex-col items-center justify-center py-24 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-8 h-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-foreground font-semibold text-lg mb-2", children: "No active subscriptions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: "Browse coaches above and subscribe to an AI Twin for personalized guidance." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "ai-twins.empty.browse_button",
                onClick: () => setActiveTab("browse"),
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
                children: "Browse Coaches"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "space-y-4",
          initial: "hidden",
          animate: "visible",
          variants: {
            visible: { transition: { staggerChildren: 0.07 } }
          },
          children: subscriptions.map((sub, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              "data-ocid": `ai-twins.subscription.item.${i + 1}`,
              variants: {
                hidden: { opacity: 0, x: -16 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.3, ease: "easeOut" }
                }
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SubscriptionRow,
                {
                  sub,
                  cancelling: cancelMutation.isPending && cancelMutation.variables === sub.id,
                  onCancel: () => setCancelTarget(sub.id)
                }
              )
            },
            sub.id
          ))
        }
      ) })
    ] }),
    cancelTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm",
        "aria-modal": "true",
        "data-ocid": "ai-twins.cancel.dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.92, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            className: "bg-card border border-border rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-destructive/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-destructive" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Cancel Subscription" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This action cannot be undone." })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Are you sure you want to cancel this AI Twin subscription? You’ll lose access at the end of the current billing period." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-end", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    "data-ocid": "ai-twins.cancel.cancel_button",
                    onClick: () => setCancelTarget(null),
                    className: "border-border text-foreground hover:bg-muted",
                    children: "Keep Subscription"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    "data-ocid": "ai-twins.cancel.confirm_button",
                    onClick: handleCancelConfirm,
                    disabled: cancelMutation.isPending,
                    className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    children: cancelMutation.isPending ? "Cancelling…" : "Cancel Subscription"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function CoachCard({
  coach,
  subscribed,
  pending,
  onSubscribe
}) {
  const specialtyColor = SPECIALTY_COLORS[coach.specialty] ?? "bg-muted text-muted-foreground border-border";
  const specialtyIcon = SPECIALTY_ICONS[coach.specialty];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border flex flex-col h-full overflow-hidden group hover:border-secondary/50 transition-colors duration-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex-1 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold font-display flex-shrink-0 border bg-accent/15 border-accent/40 text-accent", children: coach.name.slice(0, 2).toUpperCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight truncate", children: coach.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${specialtyColor}`,
              children: [
                specialtyIcon,
                coach.specialty
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1", children: coach.bio }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-4 pt-4 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-secondary fill-secondary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: coach.rating.toFixed(1) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            Number(coach.subscriberCount).toLocaleString(),
            " subscribers"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-secondary font-bold text-base", children: [
          "$",
          Number(coach.monthlyFee),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xs", children: "/mo" })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5", children: subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        disabled: true,
        className: "w-full bg-accent/15 text-accent border border-accent/40 cursor-default",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
          "Subscribed"
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        "data-ocid": "ai-twins.coach.subscribe_button",
        onClick: onSubscribe,
        disabled: pending,
        className: "w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-all duration-200",
        children: pending ? "Subscribing…" : `Subscribe — ${Number(coach.monthlyFee)}/mo`
      }
    ) })
  ] });
}
function SubscriptionRow({
  sub,
  cancelling,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border hover:border-accent/40 transition-colors duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col sm:flex-row sm:items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-semibold text-foreground", children: [
          "Subscription #",
          sub.id.slice(0, 8)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-xs border-secondary/40 text-secondary bg-secondary/10",
            children: sub.status === "active" ? "Active" : "Cancelled"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Coach ID: ",
          sub.coachId.toString().slice(0, 12),
          "…"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-secondary text-sm font-semibold", children: [
          "$",
          Number(sub.monthlyFee),
          "/mo"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        variant: "outline",
        size: "sm",
        "data-ocid": "ai-twins.subscription.cancel_button",
        onClick: onCancel,
        disabled: cancelling || sub.status !== "active",
        className: "border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive flex-shrink-0",
        children: cancelling ? "Cancelling…" : "Cancel"
      }
    )
  ] }) });
}
export {
  AiTwinsPage as default
};
