import { c as createLucideIcon, r as reactExports, W as CoachClientStatus, j as jsxRuntimeExports, f as Skeleton, B as Button, T as TrendingUp, U as Users, Y as Bot, S as Shield, Z as CreditCard, _ as Link, $ as useActor, Q as useQuery, K as useQueryClient, a0 as createActor } from "./index-CLZl3THC.js";
import { S as StatsCard } from "./StatsCard-NZ-Uw1On.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card } from "./card-CfFxIBL4.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-DE75RLbW.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { u as useMutation } from "./useMutation-fWHqMSNQ.js";
import { toast as ue } from "./index-Cab_id69.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { S as Sparkles } from "./sparkles-BSx6-L70.js";
import { P as Pen } from "./pen-CjXDftqc.js";
import { C as CirclePlus } from "./circle-plus-ByV4USaJ.js";
import { T as Trash2 } from "./trash-2-SuJnzrR7.js";
import "./index-CDsEZQfh.js";
import "./index-J5z73MEJ.js";
import "./index-CnFvKwj6.js";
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
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 18V6", key: "zqpxq5" }]
];
const BadgeDollarSign = createLucideIcon("badge-dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
function useMyCoachProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["coach", "profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      const list = await actor.listActiveCoachProfiles();
      return list[0] ?? null;
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useMyClients() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["coach", "clients"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyClients();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15e3
  });
}
function useCoachEarnings(coachId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["coach", "earnings", coachId],
    queryFn: async () => {
      if (!actor || !coachId) return null;
      return actor.getCoachEarnings(
        coachId
      );
    },
    enabled: !!actor && !isFetching && !!coachId,
    staleTime: 3e4
  });
}
function useCreateCoachProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ displayName, specialty, bio, monthlyFee }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createCoachProfile(
        displayName,
        specialty,
        bio,
        monthlyFee
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coach"] })
  });
}
function useAddClientToCoach() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (clientId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addClientToCoach(
        clientId
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["coach", "clients"] });
      qc.invalidateQueries({ queryKey: ["coach", "earnings"] });
    }
  });
}
function useRemoveClientFromCoach() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (clientId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeClientFromCoach(
        clientId
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["coach", "clients"] });
      qc.invalidateQueries({ queryKey: ["coach", "earnings"] });
    }
  });
}
function useMyAiTwinSubs() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["coach", "ai-twin-subs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAiTwinSubscriptions();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function formatUSD(credits) {
  return `$${Number(credits).toLocaleString()}`;
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function StatusChip({ status }) {
  const isActive = status === CoachClientStatus.active;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${isActive ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400" : "border border-border bg-muted text-muted-foreground"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-400" : "bg-muted-foreground"}`
          }
        ),
        isActive ? "Active" : "Inactive"
      ]
    }
  );
}
function CreateProfileModal({
  open,
  onClose,
  onSuccess
}) {
  const { mutate, isPending } = useCreateCoachProfile();
  const [form, setForm] = reactExports.useState({
    displayName: "",
    specialty: "",
    bio: "",
    monthlyFee: "50"
  });
  function handleSubmit(e) {
    e.preventDefault();
    mutate(
      {
        displayName: form.displayName.trim(),
        specialty: form.specialty.trim(),
        bio: form.bio.trim(),
        monthlyFee: BigInt(Math.max(1, Number(form.monthlyFee)))
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            ue.success("Coach profile created!");
            onSuccess();
          } else {
            ue.error(res.err);
          }
        },
        onError: (err) => ue.error(err.message)
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "border-border/50 bg-card sm:max-w-md",
      "data-ocid": "coach_profile.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg font-bold text-foreground", children: "Create Coach Profile" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "cp-name",
                className: "text-xs uppercase tracking-wide text-muted-foreground",
                children: "Display Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cp-name",
                value: form.displayName,
                onChange: (e) => setForm((f) => ({ ...f, displayName: e.target.value })),
                placeholder: "e.g. Jordan Riley",
                className: "border-border/60 bg-muted/30 focus:border-secondary/60",
                "data-ocid": "coach_profile.name_input",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "cp-specialty",
                className: "text-xs uppercase tracking-wide text-muted-foreground",
                children: "Specialty"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cp-specialty",
                value: form.specialty,
                onChange: (e) => setForm((f) => ({ ...f, specialty: e.target.value })),
                placeholder: "e.g. Sales, Executive Coaching",
                className: "border-border/60 bg-muted/30 focus:border-secondary/60",
                "data-ocid": "coach_profile.specialty_input",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "cp-bio",
                className: "text-xs uppercase tracking-wide text-muted-foreground",
                children: "Bio"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "cp-bio",
                value: form.bio,
                onChange: (e) => setForm((f) => ({ ...f, bio: e.target.value })),
                placeholder: "Tell subscribers what makes your coaching unique…",
                rows: 3,
                className: "resize-none border-border/60 bg-muted/30 focus:border-secondary/60",
                "data-ocid": "coach_profile.bio_textarea",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "cp-fee",
                className: "text-xs uppercase tracking-wide text-muted-foreground",
                children: "AI Twin Monthly Fee ($)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cp-fee",
                type: "number",
                min: "1",
                value: form.monthlyFee,
                onChange: (e) => setForm((f) => ({ ...f, monthlyFee: e.target.value })),
                className: "border-border/60 bg-muted/30 focus:border-secondary/60",
                "data-ocid": "coach_profile.fee_input",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                className: "border-border/50",
                "data-ocid": "coach_profile.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
                "data-ocid": "coach_profile.submit_button",
                children: isPending ? "Creating…" : "Create Profile"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function AddClientModal({ open, onClose }) {
  const { mutate, isPending } = useAddClientToCoach();
  const [clientId, setClientId] = reactExports.useState("");
  function handleSubmit(e) {
    e.preventDefault();
    mutate(clientId.trim(), {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") {
          ue.success("Client added successfully!");
          setClientId("");
          onClose();
        } else {
          ue.error(res.err);
        }
      },
      onError: (err) => ue.error(err.message)
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "border-border/50 bg-card sm:max-w-sm",
      "data-ocid": "add_client.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg font-bold text-foreground", children: "Add Client" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "client-id",
                className: "text-xs uppercase tracking-wide text-muted-foreground",
                children: "Client Principal ID"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "client-id",
                value: clientId,
                onChange: (e) => setClientId(e.target.value),
                placeholder: "aaaaa-bbbbb-ccccc-ddddd-eee",
                className: "border-border/60 bg-muted/30 font-mono text-xs focus:border-accent/60",
                "data-ocid": "add_client.client_id_input",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "The client's seat fee of",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-secondary", children: "$10/mo" }),
            " will apply immediately."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                className: "border-border/50",
                "data-ocid": "add_client.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                className: "bg-accent text-accent-foreground hover:bg-accent/90",
                "data-ocid": "add_client.confirm_button",
                children: isPending ? "Adding…" : "Add Client"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function CoachDashboardPage() {
  const { data: profile, isLoading: profileLoading } = useMyCoachProfile();
  const { data: clients = [], isLoading: clientsLoading } = useMyClients();
  const { data: earnings } = useCoachEarnings(
    profile ? String(profile.coach) : void 0
  );
  const { data: aiTwinSubs = [] } = useMyAiTwinSubs();
  const removeClient = useRemoveClientFromCoach();
  const [showCreateProfile, setShowCreateProfile] = reactExports.useState(false);
  const [showAddClient, setShowAddClient] = reactExports.useState(false);
  const [editProfile, setEditProfile] = reactExports.useState(false);
  const SAAS_FEE = 99;
  const SEAT_FEE = 10;
  const AI_TWIN_FEE = 50;
  const activeClients = clients.filter(
    (c) => c.status === CoachClientStatus.active
  );
  const activeSubs = aiTwinSubs.filter((s) => s.status === "active");
  const seatRevenue = activeClients.length * SEAT_FEE;
  const aiTwinRevenue = activeSubs.length * AI_TWIN_FEE;
  const totalMrr = SAAS_FEE + seatRevenue + aiTwinRevenue;
  const isLoading = profileLoading;
  function handleRemoveClient(clientId) {
    removeClient.mutate(clientId, {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") ue.success("Client removed.");
        else ue.error(res.err);
      },
      onError: (err) => ue.error(err.message)
    });
  }
  const revenueRows = [
    {
      label: "Vault SaaS Fee",
      detail: "Platform subscription",
      amount: SAAS_FEE,
      ocid: "coach_dashboard.revenue.saas_fee"
    },
    {
      label: "Seat Fees",
      detail: `$${SEAT_FEE} × ${activeClients.length} clients`,
      amount: seatRevenue,
      ocid: "coach_dashboard.revenue.seat_fees"
    },
    {
      label: "AI Twin Subscriptions",
      detail: `$${AI_TWIN_FEE} × ${activeSubs.length} subscribers`,
      amount: aiTwinRevenue,
      ocid: "coach_dashboard.revenue.ai_twin"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background",
      "data-ocid": "coach_dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, ease: "easeOut" },
              className: "relative overflow-hidden rounded-2xl border border-secondary/20 bg-card shadow-elevated",
              "data-ocid": "coach_dashboard.hero.card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 16, className: "text-secondary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-widest text-secondary/80", children: "Coach Portal" })
                    ] }),
                    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-56" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: profile ? `Welcome, ${profile.displayName}` : "Coach Dashboard" }),
                      profile && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: "border-emerald-500/30 bg-emerald-500/15 px-2.5 text-xs text-emerald-400",
                          children: "Active Coach"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage your clients, AI Twin subscriptions, and Vault revenue." })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-3", children: [
                    profile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        onClick: () => setEditProfile(true),
                        className: "gap-2 border-secondary/30 text-secondary hover:bg-secondary/10",
                        "data-ocid": "coach_dashboard.edit_profile_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 15 }),
                          "Edit Profile"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        onClick: () => setShowAddClient(true),
                        className: "gap-2 bg-accent text-accent-foreground shadow-lg hover:bg-accent/90",
                        "data-ocid": "coach_dashboard.add_client_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { size: 15 }),
                          "Add Client"
                        ]
                      }
                    )
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-2 gap-4 lg:grid-cols-4",
              "data-ocid": "coach_dashboard.stats.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatsCard,
                  {
                    icon: TrendingUp,
                    label: "Monthly MRR",
                    value: isLoading ? "—" : `$${totalMrr.toLocaleString()}`,
                    accent: "gold",
                    animateCount: !isLoading && totalMrr > 0,
                    numericValue: totalMrr,
                    "data-ocid": "coach_dashboard.stats.mrr"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatsCard,
                  {
                    icon: Users,
                    label: "Active Clients",
                    value: isLoading ? "—" : activeClients.length.toString(),
                    accent: "blue",
                    animateCount: !isLoading && activeClients.length > 0,
                    numericValue: activeClients.length,
                    "data-ocid": "coach_dashboard.stats.active_clients"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatsCard,
                  {
                    icon: BadgeDollarSign,
                    label: "Seat Fee Revenue",
                    value: isLoading ? "—" : `$${seatRevenue.toLocaleString()}/mo`,
                    accent: "gold",
                    animateCount: !isLoading && seatRevenue > 0,
                    numericValue: seatRevenue,
                    "data-ocid": "coach_dashboard.stats.seat_revenue"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatsCard,
                  {
                    icon: Bot,
                    label: "AI Twin Subscribers",
                    value: isLoading ? "—" : activeSubs.length.toString(),
                    accent: "blue",
                    animateCount: !isLoading && activeSubs.length > 0,
                    numericValue: activeSubs.length,
                    "data-ocid": "coach_dashboard.stats.ai_twin_subs"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-6 lg:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.45, ease: "easeOut", delay: 0.1 },
                "data-ocid": "coach_dashboard.revenue.section",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-border/50 bg-card shadow-elevated", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 border-b border-border/50 px-6 py-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 15, className: "text-secondary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Revenue Breakdown" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Monthly recurring charges" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border/30", children: [
                    revenueRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center justify-between px-6 py-3.5",
                        "data-ocid": row.ocid,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: row.label }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: row.detail })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm font-bold tabular-nums text-secondary", children: [
                            "$",
                            row.amount.toLocaleString(),
                            "/mo"
                          ] })
                        ]
                      },
                      row.label
                    )),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center justify-between bg-secondary/5 px-6 py-4",
                        "data-ocid": "coach_dashboard.revenue.total_mrr",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Total MRR" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-lg font-bold tabular-nums text-secondary", children: [
                            "$",
                            totalMrr.toLocaleString(),
                            "/mo"
                          ] })
                        ]
                      }
                    )
                  ] }),
                  earnings && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/30 px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "On-chain MRR:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-secondary", children: formatUSD(earnings.monthlyMrr) }),
                    " · Lifetime: ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-secondary", children: formatUSD(earnings.totalRevenue) })
                  ] }) })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.45, ease: "easeOut", delay: 0.15 },
                "data-ocid": "coach_dashboard.profile.section",
                children: profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "space-y-4 border-border/50 bg-card p-6 shadow-elevated", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-56" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32" })
                ] }) : profile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-border/50 bg-card shadow-elevated", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between border-b border-border/50 px-6 py-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-secondary/40 to-accent/30 text-sm font-bold text-foreground", children: profile.displayName.slice(0, 2).toUpperCase() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: profile.displayName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: profile.specialty })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setEditProfile(true),
                        className: "rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-muted/50 hover:text-foreground",
                        "aria-label": "Edit coach profile",
                        "data-ocid": "coach_dashboard.profile.edit_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 15 })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 px-6 py-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-muted-foreground", children: profile.bio }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border/40 bg-muted/20 px-3 py-2.5 text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-base font-bold text-secondary", children: [
                          "$",
                          Number(profile.monthlyFee),
                          "/mo"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "AI Twin Fee" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border/40 bg-muted/20 px-3 py-2.5 text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-base font-bold text-accent", children: Number(profile.subscriberCount).toLocaleString() }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "Subscribers" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border/40 bg-muted/20 px-3 py-2.5 text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-base font-bold text-secondary", children: profile.rating.toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "Rating" })
                      ] })
                    ] })
                  ] })
                ] }) : (
                  /* No Profile CTA */
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Card,
                    {
                      className: "group cursor-pointer overflow-hidden border border-dashed border-secondary/40 bg-card shadow-gold-glow transition-all hover:border-secondary/70",
                      onClick: () => setShowCreateProfile(true),
                      "data-ocid": "coach_dashboard.profile.setup_cta",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 px-8 py-10 text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10 transition-smooth group-hover:bg-secondary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 24, className: "text-secondary" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-bold text-foreground", children: "Set Up Your Coach Profile" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Launch your AI Twin and start earning $99/mo Vault SaaS + $10 per client seat." })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Button,
                          {
                            type: "button",
                            className: "mt-2 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90",
                            "data-ocid": "coach_dashboard.profile.create_button",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 15 }),
                              "Create Profile"
                            ]
                          }
                        )
                      ] })
                    }
                  )
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.45, ease: "easeOut", delay: 0.2 },
              "data-ocid": "coach_dashboard.clients.section",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-border/50 bg-card shadow-elevated", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/50 px-6 py-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 15, className: "text-accent" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Active Clients" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        activeClients.length,
                        " client",
                        activeClients.length !== 1 ? "s" : "",
                        " · $",
                        SEAT_FEE,
                        "/seat/mo"
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      onClick: () => setShowAddClient(true),
                      className: "gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90",
                      "data-ocid": "coach_dashboard.clients.add_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { size: 13 }),
                        "Add Client"
                      ]
                    }
                  )
                ] }),
                clientsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "space-y-0",
                    "data-ocid": "coach_dashboard.clients.loading_state",
                    children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-4 border-b border-border/30 px-6 py-3.5 last:border-0",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "ml-auto h-4 w-20" })
                        ]
                      },
                      i
                    ))
                  }
                ) : clients.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center gap-3 px-6 py-12 text-center",
                    "data-ocid": "coach_dashboard.clients.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 32, className: "text-muted-foreground/30" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No clients yet. Add your first client to start earning seat fees." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          onClick: () => setShowAddClient(true),
                          className: "gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90",
                          "data-ocid": "coach_dashboard.clients.first_add_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { size: 13 }),
                            "Add First Client"
                          ]
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Client ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Monthly Fee" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground", children: "Start Date" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border/20", children: clients.map((client, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "transition-colors hover:bg-muted/20",
                      "data-ocid": `coach_dashboard.clients.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
                          String(client.clientId).slice(0, 20),
                          "…"
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusChip, { status: client.status }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold tabular-nums text-secondary", children: [
                          "$",
                          Number(client.monthlyFee).toLocaleString(),
                          "/mo"
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(client.startDate) }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => handleRemoveClient(String(client.clientId)),
                            disabled: removeClient.isPending,
                            className: "rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-destructive/15 hover:text-destructive",
                            "aria-label": "Remove client",
                            "data-ocid": `coach_dashboard.clients.delete_button.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                          }
                        ) })
                      ]
                    },
                    String(client.clientId)
                  )) })
                ] }) })
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, ease: "easeOut", delay: 0.25 },
            "data-ocid": "coach_dashboard.billing.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden border-secondary/20 bg-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 border-b border-border/50 px-6 py-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 15, className: "text-secondary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Billing Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your active subscriptions and fees" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/billing",
                    className: "text-xs text-secondary hover:underline flex items-center gap-1",
                    "data-ocid": "coach_dashboard.billing.view_full_link",
                    children: "View Full History"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between px-6 py-4",
                    "data-ocid": "coach_dashboard.billing.saas_status",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Coach Vault SaaS Fee" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Platform subscription · billed monthly" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-secondary", children: "$99/mo" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${profile ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400" : "border border-border bg-muted text-muted-foreground"}`,
                            children: profile ? "Active" : "Inactive"
                          }
                        )
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between px-6 py-4",
                    "data-ocid": "coach_dashboard.billing.seats_status",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Client Seat Fees" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          activeClients.length,
                          " active client",
                          activeClients.length !== 1 ? "s" : "",
                          " · $10/seat/mo"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-bold text-secondary", children: [
                        "$",
                        seatRevenue,
                        "/mo"
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between bg-secondary/5 px-6 py-3",
                    "data-ocid": "coach_dashboard.billing.total",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Total monthly outgoings" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-bold text-secondary", children: [
                        "$",
                        (SAAS_FEE + seatRevenue).toLocaleString(),
                        "/mo"
                      ] })
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CreateProfileModal,
          {
            open: showCreateProfile || editProfile,
            onClose: () => {
              setShowCreateProfile(false);
              setEditProfile(false);
            },
            onSuccess: () => {
              setShowCreateProfile(false);
              setEditProfile(false);
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddClientModal,
          {
            open: showAddClient,
            onClose: () => setShowAddClient(false)
          }
        )
      ]
    }
  );
}
export {
  CoachDashboardPage as default
};
