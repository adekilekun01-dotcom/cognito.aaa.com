import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, f as Skeleton, h as formatCredits, g as formatDate, B as Button, a5 as Principal } from "./index-CLZl3THC.js";
import { T as TierBadge } from "./TierBadge-BenuYDv2.js";
import { A as AlertDialog, a as AlertDialogTrigger, b as AlertDialogContent, c as AlertDialogHeader, d as AlertDialogTitle, e as AlertDialogDescription, f as AlertDialogFooter, g as AlertDialogCancel, h as AlertDialogAction } from "./alert-dialog-CwnnN0LU.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { a2 as useAdminUsers, a3 as useAdminSetUserSuspended } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import "./star-C207imU9.js";
import "./index-J5z73MEJ.js";
import "./index-CDsEZQfh.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
];
const Ban = createLucideIcon("ban", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
      key: "1jlk70"
    }
  ],
  [
    "path",
    {
      d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
      key: "18rp1v"
    }
  ]
];
const ShieldOff = createLucideIcon("shield-off", __iconNode);
function UserManagementTable({
  users,
  isLoading,
  isPendingAction,
  onToggleSuspend
}) {
  const [sortKey, setSortKey] = reactExports.useState(null);
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => d === "desc" ? "asc" : "desc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };
  const sorted = [...users].sort((a, b) => {
    if (!sortKey) return 0;
    let aVal;
    let bVal;
    if (sortKey === "earnings") {
      aVal = a.totalEarnings;
      bVal = b.totalEarnings;
    } else if (sortKey === "contributions") {
      aVal = a.contributionCount;
      bVal = b.contributionCount;
    } else {
      aVal = a.approvedContributions;
      bVal = b.approvedContributions;
    }
    return sortDir === "desc" ? aVal > bVal ? -1 : 1 : aVal < bVal ? -1 : 1;
  });
  function SortButton({
    label,
    colKey
  }) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => handleSort(colKey),
        className: "flex items-center gap-1 group hover:text-foreground transition-smooth",
        "data-ocid": `admin.users.sort.${colKey}`,
        children: [
          label,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArrowUpDown,
            {
              size: 12,
              className: `${sortKey === colKey ? "text-secondary" : "text-muted-foreground/50 group-hover:text-muted-foreground"}`
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-card border border-border rounded-xl shadow-subtle overflow-hidden",
      "data-ocid": "admin.users.table",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "User" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Tier" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SortButton, { label: "Contributions", colKey: "contributions" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SortButton, { label: "Approved", colKey: "approved" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SortButton, { label: "Earnings", colKey: "earnings" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Joined" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 5 }, (_, i) => i + 1).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6" }) }) }, `sk-${i}`)) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 8,
            className: "px-4 py-12 text-center",
            "data-ocid": "admin.users.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No users found." })
          }
        ) }) : sorted.map((user, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: `border-b border-border transition-smooth ${user.isSuspended ? "bg-destructive/5 hover:bg-destructive/8" : "hover:bg-muted/20"}`,
            "data-ocid": `admin.users.row.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${user.isSuspended ? "bg-destructive/20 text-destructive" : "gradient-blue-accent text-accent-foreground"}`,
                    children: user.displayName.slice(0, 2).toUpperCase()
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: user.displayName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
                    user.id.toString().slice(0, 16),
                    "…"
                  ] })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TierBadge, { tier: user.tier, size: "sm" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-right font-mono text-foreground", children: formatCredits(user.contributionCount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-right font-mono text-foreground", children: formatCredits(user.approvedContributions) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-4 text-right font-bold text-secondary", children: [
                formatCredits(user.totalEarnings),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground ml-1", children: "cr" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-muted-foreground text-xs", children: formatDate(user.createdAt) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: user.isSuspended ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 bg-destructive/10 text-destructive text-xs rounded-full font-medium border border-destructive/20", children: "Suspended" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full font-medium border border-accent/20", children: "Active" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: user.isSuspended ? /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    disabled: isPendingAction,
                    "data-ocid": `admin.users.unsuspend_button.${idx + 1}`,
                    className: "text-accent hover:text-accent/80 hover:bg-accent/10",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14, className: "mr-1" }),
                      "Reactivate"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  AlertDialogContent,
                  {
                    className: "bg-card border-border",
                    "data-ocid": "admin.users.unsuspend_dialog",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { className: "text-foreground", children: [
                          "Reactivate ",
                          user.displayName,
                          "?"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "text-muted-foreground", children: "This will restore the user's access to the Cognito platform. They can resume contributing data." })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogCancel,
                          {
                            className: "bg-muted/30",
                            "data-ocid": "admin.users.unsuspend_cancel_button",
                            children: "Cancel"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogAction,
                          {
                            onClick: () => onToggleSuspend(
                              user.id.toString(),
                              user.isSuspended
                            ),
                            className: "bg-accent text-accent-foreground hover:bg-accent/90",
                            "data-ocid": "admin.users.unsuspend_confirm_button",
                            children: "Reactivate"
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    disabled: isPendingAction,
                    "data-ocid": `admin.users.suspend_button.${idx + 1}`,
                    className: "text-destructive hover:text-destructive/80 hover:bg-destructive/10",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { size: 14, className: "mr-1" }),
                      "Suspend"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  AlertDialogContent,
                  {
                    className: "bg-card border-border",
                    "data-ocid": "admin.users.suspend_dialog",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { className: "text-foreground", children: [
                          "Suspend ",
                          user.displayName,
                          "?"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "text-muted-foreground", children: "This user will lose access to the platform immediately. You can reactivate them at any time." })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogCancel,
                          {
                            className: "bg-muted/30",
                            "data-ocid": "admin.users.suspend_cancel_button",
                            children: "Cancel"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogAction,
                          {
                            onClick: () => onToggleSuspend(
                              user.id.toString(),
                              user.isSuspended
                            ),
                            className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                            "data-ocid": "admin.users.suspend_confirm_button",
                            children: "Suspend Account"
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }) })
            ]
          },
          String(user.id)
        )) })
      ] }) })
    }
  );
}
function AdminUsersPage() {
  const { data: users = [], isLoading } = useAdminUsers();
  const suspendMutation = useAdminSetUserSuspended();
  const [search, setSearch] = reactExports.useState("");
  const filtered = users.filter(
    (u) => u.displayName.toLowerCase().includes(search.toLowerCase())
  );
  const handleToggleSuspend = async (userId, isSuspended) => {
    try {
      await suspendMutation.mutateAsync({
        userId: Principal.fromText(userId),
        suspended: !isSuspended
      });
      ue.success(
        isSuspended ? "User reactivated successfully" : "User suspended successfully"
      );
    } catch {
      ue.error("Action failed. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin.users.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Users" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Manage shareholder accounts and platform access." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground bg-card border border-border rounded-lg px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { size: 14 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
              users.length,
              " accounts"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 15,
              className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by display name…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-9 bg-card border-border",
              "data-ocid": "admin.users.search_input"
            }
          )
        ] }),
        search && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Showing ",
          filtered.length,
          " of ",
          users.length,
          " users for “",
          search,
          "”"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          UserManagementTable,
          {
            users: filtered,
            isLoading,
            isPendingAction: suspendMutation.isPending,
            onToggleSuspend: handleToggleSuspend
          }
        )
      ]
    }
  );
}
export {
  AdminUsersPage as default
};
