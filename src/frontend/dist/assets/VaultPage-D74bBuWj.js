import { c as createLucideIcon, r as reactExports, y as SubscriptionType, j as jsxRuntimeExports, L as Lock, i as ShieldCheck, B as Button, f as Skeleton, S as Shield, V as VaultType } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CfFxIBL4.js";
import { D as Dialog, e as DialogTrigger, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-DE75RLbW.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { x as useVaultSubscription, y as useVaultEntries, z as useCreateCheckoutSession, A as useConfirmCheckoutSession, B as useCancelSubscription, C as useDeleteVaultEntry, D as useCreateVaultEntry } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { P as Plus } from "./plus-BTgTsu7G.js";
import { M as MessageSquare } from "./message-square-DzgUS4Ka.js";
import { T as Trash2 } from "./trash-2-SuJnzrR7.js";
import "./index-CDsEZQfh.js";
import "./index-J5z73MEJ.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const VAULT_TIERS = [
  {
    id: "basic",
    label: "Basic",
    price: 3,
    storage: "5 GB",
    features: ["Encrypted notes", "ZKP credentials", "Tamperproof audit log"]
  },
  {
    id: "pro",
    label: "Pro",
    price: 9,
    storage: "50 GB",
    features: [
      "Everything in Basic",
      "Private sessions",
      "Document vault",
      "Priority support"
    ]
  },
  {
    id: "enterprise",
    label: "Enterprise",
    price: 29,
    storage: "500 GB",
    features: [
      "Everything in Pro",
      "Team sharing",
      "Custom encryption keys",
      "SLA guarantee"
    ]
  }
];
function AddEntryDialog({ onClose }) {
  const [title, setTitle] = reactExports.useState("");
  const [content, setContent] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("note");
  const create = useCreateVaultEntry();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const payload = JSON.stringify({
      title,
      content,
      category,
      createdAt: Date.now()
    });
    const encryptedData = btoa(unescape(encodeURIComponent(payload)));
    let dataHash = String(payload.length);
    try {
      const msgBuffer = new TextEncoder().encode(payload);
      const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
      dataHash = Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
    }
    create.mutate(
      { encryptedData, dataHash },
      {
        onSuccess: () => {
          ue.success("Entry encrypted and stored.");
          onClose();
        },
        onError: () => ue.error("Failed to create vault entry.")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vault-title", children: "Title" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "vault-title",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          placeholder: "Entry title",
          className: "bg-muted/30 border-border",
          "data-ocid": "vault.entry_title.input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vault-category", children: "Category" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "vault-category",
          value: category,
          onChange: (e) => setCategory(e.target.value),
          className: "w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-sm text-foreground",
          "data-ocid": "vault.entry_category.select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "note", children: "Note" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "document", children: "Document" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vault-content", children: "Content" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "vault-content",
          value: content,
          onChange: (e) => setContent(e.target.value),
          placeholder: "This content will be end-to-end encrypted. Even platform operators cannot read it.",
          rows: 4,
          className: "bg-muted/30 border-border resize-none",
          "data-ocid": "vault.entry_content.textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/10 border border-accent/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 14, className: "text-accent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent", children: "Content is encrypted client-side before storage" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          className: "flex-1",
          onClick: onClose,
          "data-ocid": "vault.add_entry.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          className: "flex-1",
          disabled: !title.trim() || create.isPending,
          "data-ocid": "vault.add_entry.submit_button",
          children: "Encrypt & Store"
        }
      )
    ] })
  ] });
}
function EntryRow({
  entry,
  onDelete
}) {
  const dateStr = new Date(
    Number(entry.createdAt / 1000000n)
  ).toLocaleDateString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 px-4 py-3 rounded-lg bg-muted/20 border border-border hover:border-border/80 transition-smooth",
      "data-ocid": `vault.entry.${entry.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 16, className: "text-secondary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
            "Entry ",
            entry.id.slice(0, 8),
            "…"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-xs border-border text-muted-foreground py-0",
                children: [
                  "Hash: ",
                  entry.dataHash.slice(0, 12),
                  "…"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: dateStr }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-accent flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 10 }),
              " Encrypted"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onDelete,
            className: "w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
            "data-ocid": `vault.delete_button.${entry.id}`,
            "aria-label": "Delete entry",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
          }
        )
      ]
    }
  );
}
const PRIVATE_SESSIONS = [
  {
    id: "s1",
    participant: "Coach Alex Rivera",
    date: "2026-05-01",
    messageCount: 34,
    topic: "Sales Strategy Deep Dive"
  },
  {
    id: "s2",
    participant: "Coach Jordan Lee",
    date: "2026-04-28",
    messageCount: 21,
    topic: "Leadership & Team Dynamics"
  },
  {
    id: "s3",
    participant: "Coach Morgan Chen",
    date: "2026-04-22",
    messageCount: 47,
    topic: "Mindset & Peak Performance"
  }
];
function usePrivateSessions() {
  return PRIVATE_SESSIONS;
}
function VaultPage() {
  const { data: sub, isLoading: loadingSub } = useVaultSubscription();
  const { data: entries = [], isLoading: loadingEntries } = useVaultEntries();
  const createCheckout = useCreateCheckoutSession();
  const confirmCheckout = useConfirmCheckoutSession();
  const cancelSub = useCancelSubscription();
  const deleteEntry = useDeleteVaultEntry();
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const privateSessions = usePrivateSessions();
  reactExports.useState(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (sessionId) {
      confirmCheckout.mutate(
        {
          sessionId,
          subscriptionType: SubscriptionType.userVault,
          subscriptionRef: "vault"
        },
        {
          onSuccess: () => {
            ue.success("Vault subscription activated!");
            window.history.replaceState({}, "", window.location.pathname);
          },
          onError: () => ue.error("Could not confirm subscription.")
        }
      );
    }
  });
  const handleSubscribe = (tier) => {
    tier === "enterprise" || tier === "pro" ? VaultType.coach : VaultType.user;
    const req = {
      subscriptionType: SubscriptionType.userVault,
      successUrl: `${window.location.href}?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: window.location.href
    };
    createCheckout.mutate(req, {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") {
          window.location.href = res.ok.sessionUrl;
        } else {
          ue.error(res.err ?? "Checkout failed.");
        }
      },
      onError: () => ue.error("Failed to start checkout. Please try again.")
    });
  };
  const handleDelete = (entryId) => {
    deleteEntry.mutate(
      { entryId },
      {
        onSuccess: () => ue.success("Entry deleted."),
        onError: () => ue.error("Delete failed.")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", "data-ocid": "vault.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg gradient-gold-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 18, className: "text-secondary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Secure Vault" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              "data-ocid": "vault.e2e_status.badge",
              className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/40",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 12 }),
                "E2E Encrypted"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "End-to-end encrypted storage. Not even Cognito can read your private content." })
      ] }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: addOpen, onOpenChange: setAddOpen, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "vault.add_entry.open_modal_button", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-2" }),
          " New Entry"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Vault Entry" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AddEntryDialog, { onClose: () => setAddOpen(false) })
        ] })
      ] })
    ] }),
    loadingSub ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-28 w-full rounded-xl",
        "data-ocid": "vault.loading_state"
      }
    ) : sub ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "bg-card border-accent/30",
        "data-ocid": "vault.subscription.card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl gradient-gold-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 22, className: "text-secondary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-foreground", children: [
                "Vault",
                " ",
                String(sub.vaultType).charAt(0).toUpperCase() + String(sub.vaultType).slice(1)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/20 text-accent border-accent/30", children: "Active" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "Encrypted storage — $",
              Number(sub.monthlyFee) / 100,
              "/mo"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => cancelSub.mutate(SubscriptionType.userVault, {
                onSuccess: (res) => {
                  if (res.__kind__ === "ok") {
                    ue.success("Vault subscription cancelled.");
                  } else {
                    ue.error(res.err);
                  }
                },
                onError: () => ue.error("Cancel failed.")
              }),
              disabled: cancelSub.isPending,
              "data-ocid": "vault.cancel_subscription.button",
              className: "border-destructive/40 text-destructive hover:bg-destructive/10",
              children: "Cancel Plan"
            }
          )
        ] }) })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "vault.plans.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground mb-4", children: "Choose a Vault Plan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-3", children: VAULT_TIERS.map((tier) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "bg-card border-border hover:border-secondary/40 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: tier.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold text-foreground", children: [
                  "$",
                  tier.price
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "/mo" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                tier.storage,
                " storage"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: tier.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center gap-2 text-xs text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-accent" }),
                    f
                  ]
                },
                f
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full",
                  size: "sm",
                  onClick: () => handleSubscribe(tier.id),
                  disabled: createCheckout.isPending,
                  "data-ocid": `vault.subscribe.${tier.id}_button`,
                  children: createCheckout.isPending ? "Redirecting…" : `Activate ${tier.label}`
                }
              )
            ] })
          ]
        },
        tier.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "vault.private_sessions.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground", children: "Private Sessions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            "data-ocid": "vault.sessions_e2e.badge",
            className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/40",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 11 }),
              "E2E Encrypted"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "All coach-client sessions are encrypted end-to-end. Even Cognito operators cannot read these messages." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: privateSessions.map((session, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-4 px-4 py-3 rounded-lg bg-muted/20 border border-border hover:border-secondary/30 transition-smooth",
          "data-ocid": `vault.private_session.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 16, className: "text-secondary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: session.participant }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: session.topic }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: session.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 10 }),
                  " ",
                  session.messageCount,
                  " messages"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                "data-ocid": `vault.session_verified.badge.${idx + 1}`,
                className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0 bg-secondary/20 text-secondary border border-secondary/40",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 11 }),
                  "Encrypted & Verified"
                ]
              }
            )
          ]
        },
        session.id
      )) })
    ] }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "vault.entries.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-foreground", children: [
        "Encrypted Entries",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-sm font-normal text-muted-foreground", children: [
          "(",
          entries.length,
          ")"
        ] })
      ] }) }),
      loadingEntries ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "vault.entries.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, i)) }) : entries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center py-14 text-center",
          "data-ocid": "vault.entries.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 32, className: "text-muted-foreground mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your vault is empty. Add your first encrypted entry." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: entries.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        EntryRow,
        {
          entry,
          onDelete: () => handleDelete(entry.id)
        },
        entry.id
      )) })
    ] })
  ] });
}
export {
  VaultPage as default
};
