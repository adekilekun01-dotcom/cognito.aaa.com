import { a as useNavigate, r as reactExports, b as LeaseAcceptanceStatus, j as jsxRuntimeExports, d as Store, B as Button, e as Building2, T as TrendingUp, f as Skeleton, g as formatDate, h as formatCredits, D as Database, X, i as ShieldCheck } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DE75RLbW.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CJ2RJk33.js";
import { a as useActiveLeaseOffers, b as useMyLeaseAcceptances, c as useMyActiveLeases, d as useAcceptLeaseOffer, e as useDeclineLeaseOffer } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { A as ArrowRight } from "./arrow-right-fvX-pjF8.js";
import { C as Coins } from "./coins-xek3yB-G.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as CalendarDays } from "./calendar-days-BVn6L-iQ.js";
import { B as BadgeCheck } from "./badge-check-Dhqtbmm9.js";
import "./index-CDsEZQfh.js";
import "./index-J5z73MEJ.js";
import "./useMutation-fWHqMSNQ.js";
function OfferCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 space-y-3 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 flex-1 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 flex-1 rounded-lg" })
    ] })
  ] });
}
function LeaseCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 space-y-3 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-28" })
    ] })
  ] });
}
function AcceptModal({
  offer,
  onConfirm,
  onCancel,
  isPending
}) {
  if (!offer) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (open) => !open && onCancel(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md bg-card border-border",
      "data-ocid": "marketplace.accept.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-lg flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 18, className: "text-secondary" }),
          "Confirm Data Lease"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Company" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: offer.companyName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Monthly Income" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-secondary tabular-nums", children: [
                formatCredits(offer.monthlyPriceCredits),
                " cr"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Duration" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
                Number(offer.durationDays),
                " days"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Data Types" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 justify-end max-w-48", children: offer.dataTypes.map((dt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs border-accent/40 text-accent",
                  children: dt
                },
                dt
              )) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 bg-secondary/5 border border-secondary/20 rounded-xl p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              BadgeCheck,
              {
                size: 16,
                className: "text-secondary flex-shrink-0 mt-0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary font-medium", children: "Your data will be anonymized before sharing." }),
              " ",
              "Cognito removes all personally identifiable information before any data reaches the requesting company."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 sm:gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: onCancel,
              disabled: isPending,
              "data-ocid": "marketplace.accept.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: onConfirm,
              disabled: isPending,
              className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
              "data-ocid": "marketplace.accept.confirm_button",
              children: isPending ? "Accepting..." : "Accept Lease"
            }
          )
        ] })
      ]
    }
  ) });
}
function OfferCard({
  offer,
  index,
  onAccept,
  onDecline,
  isDeclining
}) {
  const potential = Number(offer.monthlyPriceCredits) * Number(offer.durationDays) / 30;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.06, duration: 0.35 },
      className: "bg-card border border-border rounded-2xl p-5 flex flex-col gap-4 transition-lease hover:-translate-y-0.5 hover:shadow-premium",
      "data-ocid": `marketplace.offer.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 16, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: offer.companyName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                Number(offer.durationDays),
                "-day lease"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-secondary tabular-nums leading-tight", children: formatCredits(offer.monthlyPriceCredits) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "cr / month" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: offer.dataTypes.map((dt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-accent/10 text-accent border border-accent/20",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { size: 10 }),
              dt
            ]
          },
          dt
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: offer.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground bg-muted/20 rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 12, className: "text-secondary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Estimated total:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-secondary", children: [
              Math.round(potential).toLocaleString(),
              " cr"
            ] }),
            " ",
            "over full term"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-auto pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "flex-1 text-xs border-border/60 text-muted-foreground hover:border-destructive/50 hover:text-destructive",
              onClick: () => onDecline(offer.id),
              disabled: isDeclining,
              "data-ocid": `marketplace.offer.decline_button.${index + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13, className: "mr-1" }),
                "Dismiss"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              className: "flex-1 text-xs bg-secondary text-secondary-foreground hover:bg-secondary/90",
              onClick: () => onAccept(offer),
              "data-ocid": `marketplace.offer.accept_button.${index + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 13, className: "mr-1" }),
                "Accept"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ActiveLeaseCard({
  acceptance,
  index,
  activeOffersMap
}) {
  const offer = activeOffersMap.get(acceptance.offerId);
  const isActive = acceptance.status === LeaseAcceptanceStatus.active;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.06, duration: 0.3 },
      className: `bg-card border border-border rounded-2xl p-5 ${isActive ? "lease-active" : "lease-pending"} transition-lease`,
      "data-ocid": `marketplace.active_lease.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 14, className: "text-secondary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: (offer == null ? void 0 : offer.companyName) ?? `Lease #${String(acceptance.offerId)}` }),
              offer && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mt-0.5", children: [
                offer.dataTypes.slice(0, 2).map((dt) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: dt }, dt)),
                offer.dataTypes.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "+",
                  offer.dataTypes.length - 2,
                  " more"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-xs flex-shrink-0 ${isActive ? "border-secondary/40 text-secondary bg-secondary/10" : "border-border text-muted-foreground"}`,
              children: isActive ? "Active" : "Ended"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 rounded-lg p-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Started" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: formatDate(acceptance.acceptedAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 rounded-lg p-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Monthly Income" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-secondary tabular-nums", children: [
              offer ? formatCredits(offer.monthlyPriceCredits) : "—",
              " cr"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/5 border border-secondary/15 rounded-lg p-2.5 col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 12, className: "text-secondary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Earned" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-bold text-secondary tabular-nums mt-0.5", children: [
              formatCredits(acceptance.totalEarnedCredits),
              " cr"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function EmptyState({
  icon,
  title,
  description,
  action
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.3 },
      className: "flex flex-col items-center justify-center py-16 px-6 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted/30 border border-border flex items-center justify-center mb-4", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground mb-1", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs leading-relaxed mb-4", children: description }),
        action
      ]
    }
  );
}
function MarketplacePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("available");
  const [confirmOffer, setConfirmOffer] = reactExports.useState(
    null
  );
  const { data: offers = [], isLoading: offersLoading } = useActiveLeaseOffers();
  const { data: allAcceptances = [], isLoading: acceptancesLoading } = useMyLeaseAcceptances();
  const { data: activeLeases = [], isLoading: activeLeasesLoading } = useMyActiveLeases();
  const acceptMutation = useAcceptLeaseOffer();
  const declineMutation = useDeclineLeaseOffer();
  const activeOffersMap = new Map(
    offers.map((o) => [o.id, o])
  );
  const pastLeases = allAcceptances.filter(
    (a) => a.status === LeaseAcceptanceStatus.ended
  );
  function handleAcceptClick(offer) {
    setConfirmOffer(offer);
  }
  function handleConfirmAccept() {
    if (!confirmOffer) return;
    acceptMutation.mutate(confirmOffer.id, {
      onSuccess: (result) => {
        if (result.__kind__ === "ok") {
          ue.success("Lease accepted!", {
            description: `You are now leasing data to ${confirmOffer.companyName}.`
          });
        } else {
          ue.error("Could not accept lease", { description: result.err });
        }
        setConfirmOffer(null);
      },
      onError: (err) => {
        ue.error("Error accepting lease", { description: err.message });
        setConfirmOffer(null);
      }
    });
  }
  function handleDecline(offerId) {
    declineMutation.mutate(offerId, {
      onSuccess: () => {
        ue.success("Offer dismissed");
      },
      onError: (err) => {
        ue.error("Failed to dismiss offer", { description: err.message });
      }
    });
  }
  const isDeclinePending = (offerId) => declineMutation.isPending && declineMutation.variables === offerId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "marketplace.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { size: 17, className: "text-secondary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Data Marketplace" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground ml-12", children: "Review and accept data leasing offers from verified companies. Earn credits for sharing anonymized data." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: "border-accent/40 text-accent hover:bg-accent/10 flex-shrink-0",
                onClick: () => navigate({ to: "/marketplace/company-intake" }),
                "data-ocid": "marketplace.submit_request.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 14, className: "mr-2" }),
                  "Submit a Request",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 13, className: "ml-1" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.1, duration: 0.35 },
          className: "grid grid-cols-3 gap-3",
          "data-ocid": "marketplace.stats.section",
          children: [
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { size: 15, className: "text-accent" }),
              label: "Available Offers",
              value: offersLoading ? null : offers.length
            },
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 15, className: "text-secondary" }),
              label: "Active Leases",
              value: activeLeasesLoading ? null : activeLeases.length
            },
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 15, className: "text-secondary" }),
              label: "Total Earned",
              value: activeLeasesLoading ? null : `${allAcceptances.reduce((s, a) => s + Number(a.totalEarnedCredits), 0).toLocaleString()} cr`
            }
          ].map((stat, _i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl px-4 py-3 flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-muted/40 flex items-center justify-center flex-shrink-0", children: stat.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  stat.value === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground tabular-nums", children: stat.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: stat.label })
                ] })
              ]
            },
            stat.label
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.18, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Tabs,
            {
              value: activeTab,
              onValueChange: setActiveTab,
              "data-ocid": "marketplace.tabs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-muted/30 border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    TabsTrigger,
                    {
                      value: "available",
                      className: "text-xs",
                      "data-ocid": "marketplace.available_tab",
                      children: [
                        "Available Offers",
                        !offersLoading && offers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 px-1.5 py-0.5 rounded-full bg-secondary/20 text-secondary text-xs font-medium", children: offers.length })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    TabsTrigger,
                    {
                      value: "active",
                      className: "text-xs",
                      "data-ocid": "marketplace.active_tab",
                      children: [
                        "My Active Leases",
                        !activeLeasesLoading && activeLeases.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 px-1.5 py-0.5 rounded-full bg-secondary/20 text-secondary text-xs font-medium", children: activeLeases.length })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TabsTrigger,
                    {
                      value: "past",
                      className: "text-xs",
                      "data-ocid": "marketplace.past_tab",
                      children: "Past Leases"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "available", className: "mt-5", children: offersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(OfferCardSkeleton, {}, k)) }) : offers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmptyState,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { size: 26, className: "text-muted-foreground" }),
                    title: "No offers available",
                    description: "There are no data leasing offers at the moment. Check back soon — new offers are added regularly."
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
                    "data-ocid": "marketplace.offer.list",
                    children: offers.map((offer, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      OfferCard,
                      {
                        offer,
                        index: i,
                        onAccept: handleAcceptClick,
                        onDecline: handleDecline,
                        isDeclining: isDeclinePending(offer.id)
                      },
                      String(offer.id)
                    ))
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "active", className: "mt-5", children: activeLeasesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LeaseCardSkeleton, {}, k)) }) : activeLeases.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmptyState,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 26, className: "text-muted-foreground" }),
                    title: "No active leases",
                    description: "You haven't accepted any data leasing offers yet. Browse available offers to start earning.",
                    action: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        className: "border-secondary/40 text-secondary hover:bg-secondary/10",
                        onClick: () => setActiveTab("available"),
                        "data-ocid": "marketplace.active_leases.empty_state",
                        children: "Browse Offers"
                      }
                    )
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid sm:grid-cols-2 gap-4",
                    "data-ocid": "marketplace.active_lease.list",
                    children: activeLeases.map((acceptance, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ActiveLeaseCard,
                      {
                        acceptance,
                        index: i,
                        activeOffersMap
                      },
                      String(acceptance.id)
                    ))
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "past", className: "mt-5", children: acceptancesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LeaseCardSkeleton, {}, k)) }) : pastLeases.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmptyState,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 26, className: "text-muted-foreground" }),
                    title: "No past leases",
                    description: "Completed lease agreements will appear here once they end."
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "space-y-3",
                    "data-ocid": "marketplace.past_lease.list",
                    children: [
                      pastLeases.map((acceptance, i) => {
                        var _a;
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.div,
                          {
                            initial: { opacity: 0, x: -8 },
                            animate: { opacity: 1, x: 0 },
                            transition: { delay: i * 0.05, duration: 0.28 },
                            className: "bg-card border border-border rounded-xl p-4 flex items-center justify-between gap-4",
                            "data-ocid": `marketplace.past_lease.item.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Building2,
                                  {
                                    size: 14,
                                    className: "text-muted-foreground"
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: ((_a = activeOffersMap.get(acceptance.offerId)) == null ? void 0 : _a.companyName) ?? `Lease #${String(acceptance.offerId)}` }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 10 }),
                                      formatDate(acceptance.acceptedAt)
                                    ] }),
                                    acceptance.endedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                      "→ ",
                                      formatDate(acceptance.endedAt)
                                    ] })
                                  ] })
                                ] })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground tabular-nums", children: [
                                  formatCredits(acceptance.totalEarnedCredits),
                                  " cr"
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "earned" })
                              ] })
                            ]
                          },
                          String(acceptance.id)
                        );
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 border border-border rounded-xl px-4 py-3 flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Total from past leases" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-bold text-secondary tabular-nums", children: [
                          pastLeases.reduce((s, a) => s + Number(a.totalEarnedCredits), 0).toLocaleString(),
                          " ",
                          "cr"
                        ] })
                      ] })
                    ]
                  }
                ) })
              ]
            }
          )
        }
      )
    ] }),
    confirmOffer && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AcceptModal,
      {
        offer: confirmOffer,
        onConfirm: handleConfirmAccept,
        onCancel: () => setConfirmOffer(null),
        isPending: acceptMutation.isPending
      }
    )
  ] });
}
export {
  MarketplacePage as default
};
