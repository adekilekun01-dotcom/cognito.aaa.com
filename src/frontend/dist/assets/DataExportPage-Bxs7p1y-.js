import { c as createLucideIcon, j as jsxRuntimeExports, l as cn, r as reactExports, F as FileText, T as TrendingUp, A as Download, f as Skeleton, B as Button } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { C as Card } from "./card-CfFxIBL4.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { V as useExportUserData } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { L as LoaderCircle } from "./loader-circle-BipeTY_D.js";
import "./index-CnFvKwj6.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
  ],
  [
    "path",
    { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
  ]
];
const FileJson = createLucideIcon("file-json", __iconNode);
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function formatTs(ns) {
  if (!ns) return "—";
  const ms = Number(ns / 1000000n);
  return new Date(ms).toLocaleDateString();
}
function statusBadgeClass(status) {
  if (status === "approved" || status === "active")
    return "border-accent/40 bg-accent/10 text-accent";
  if (status === "rejected" || status === "declined")
    return "border-destructive/40 bg-destructive/10 text-destructive";
  return "border-secondary/40 bg-secondary/10 text-secondary";
}
function contributionsToCsv(rows) {
  const header = "id,date,category,status,reward_amount";
  const lines = rows.map(
    (r) => [
      r.id,
      formatTs(r.timestamp),
      `"${r.category}"`,
      r.status,
      r.rewardAmount
    ].join(",")
  );
  return [header, ...lines].join("\n");
}
function leasesToCsv(rows) {
  const header = "id,date,company,status,compensation_amount";
  const lines = rows.map(
    (r) => [
      r.id,
      formatTs(r.dateCreated),
      `"${r.companyName}"`,
      r.status,
      r.compensationAmount
    ].join(",")
  );
  return [header, ...lines].join("\n");
}
function triggerDownload(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
function DataExportPage() {
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("");
  const [format, setFormat] = reactExports.useState("csv");
  const [exporting, setExporting] = reactExports.useState(false);
  const startNs = startDate ? BigInt(new Date(startDate).getTime()) * 1000000n : void 0;
  const endNs = endDate ? BigInt(new Date(endDate).getTime()) * 1000000n : void 0;
  const { data, isLoading, isError } = useExportUserData(
    startNs,
    endNs,
    category || void 0
  );
  const handleDownload = async () => {
    if (!data) return;
    setExporting(true);
    try {
      const filename = `cognito-export-${today}`;
      if (format === "json") {
        const json = JSON.stringify(
          {
            exported: today,
            contributions: data.contributions,
            leases: data.leases
          },
          (_, v) => typeof v === "bigint" ? v.toString() : v,
          2
        );
        triggerDownload(json, `${filename}.json`, "application/json");
      } else {
        const csv = [
          "=== CONTRIBUTIONS ===",
          contributionsToCsv(data.contributions),
          "",
          "=== DATA LEASES ===",
          leasesToCsv(data.leases)
        ].join("\n");
        triggerDownload(csv, `${filename}.csv`, "text/csv");
      }
      ue.success("Export downloaded successfully!");
    } catch {
      ue.error("Failed to generate export. Please try again.");
    } finally {
      setExporting(false);
    }
  };
  const summaryCards = [
    {
      label: "Total Contributions",
      value: isLoading ? null : Number((data == null ? void 0 : data.totalContributions) ?? 0n),
      icon: FileText,
      accent: "secondary",
      ocid: "data_export.total_contributions.card"
    },
    {
      label: "Total Leases",
      value: isLoading ? null : Number((data == null ? void 0 : data.totalLeases) ?? 0n),
      icon: TrendingUp,
      accent: "accent",
      ocid: "data_export.total_leases.card"
    },
    {
      label: "Lease Earnings",
      value: isLoading ? null : `${((data == null ? void 0 : data.totalLeaseEarnings) ?? 0).toLocaleString()} cr`,
      icon: CircleCheck,
      accent: "secondary",
      ocid: "data_export.total_lease_earnings.card"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", "data-ocid": "data_export.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 18, className: "text-secondary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Data Export & Audit Trail" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Download a complete history of your contributions and data leases" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.08 },
        className: "grid grid-cols-1 gap-4 sm:grid-cols-3",
        children: summaryCards.map(({ label, value, icon: Icon, accent, ocid }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border/50 bg-card shadow-elevated px-6 py-5",
            "data-ocid": ocid,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-wider text-muted-foreground", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `flex h-7 w-7 items-center justify-center rounded-lg border ${accent === "secondary" ? "border-secondary/30 bg-secondary/10" : "border-accent/30 bg-accent/10"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Icon,
                      {
                        size: 14,
                        className: accent === "secondary" ? "text-secondary" : "text-accent"
                      }
                    )
                  }
                )
              ] }),
              value === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-24 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: `font-display text-2xl font-bold ${accent === "secondary" ? "text-secondary" : "text-accent"}`,
                  style: { animationDelay: `${i * 0.05}s` },
                  children: typeof value === "number" ? value.toLocaleString() : value
                }
              )
            ]
          },
          label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.15 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/50 bg-card shadow-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border/50 px-6 py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Export Options" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Apply filters then download your data" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Start Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "date",
                    value: startDate,
                    onChange: (e) => setStartDate(e.target.value),
                    className: "bg-background/50 border-border/60 text-foreground text-sm",
                    "data-ocid": "data_export.start_date.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "End Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "date",
                    value: endDate,
                    onChange: (e) => setEndDate(e.target.value),
                    className: "bg-background/50 border-border/60 text-foreground text-sm",
                    "data-ocid": "data_export.end_date.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Category Filter" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "text",
                    value: category,
                    onChange: (e) => setCategory(e.target.value),
                    placeholder: "e.g. health, finance…",
                    className: "bg-background/50 border-border/60 text-foreground placeholder:text-muted-foreground/50 text-sm",
                    "data-ocid": "data_export.category.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Format" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setFormat("csv"),
                      "data-ocid": "data_export.format_csv.toggle",
                      className: `flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-smooth ${format === "csv" ? "border-secondary/40 bg-secondary/10 text-secondary" : "border-border/50 bg-background/50 text-muted-foreground hover:border-secondary/30 hover:text-foreground"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13 }),
                        "CSV"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setFormat("json"),
                      "data-ocid": "data_export.format_json.toggle",
                      className: `flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-smooth ${format === "json" ? "border-accent/40 bg-accent/10 text-accent" : "border-border/50 bg-background/50 text-muted-foreground hover:border-accent/30 hover:text-foreground"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(FileJson, { size: 13 }),
                        "JSON"
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-t border-border/30 pt-4", children: [
              isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-1.5 text-xs text-destructive",
                  "data-ocid": "data_export.error_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 13 }),
                    "Failed to load export data. Please refresh and try again."
                  ]
                }
              ),
              !isError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: data ? `${Number(data.totalContributions)} contributions · ${Number(data.totalLeases)} leases ready to export` : "Loading data…" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: handleDownload,
                  disabled: exporting || isLoading || !data,
                  className: "gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-gold-glow ml-4",
                  "data-ocid": "data_export.download_button",
                  children: exporting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "animate-spin" }),
                    "Generating…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15 }),
                    "Download ",
                    format.toUpperCase()
                  ] })
                }
              )
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.22 },
        "data-ocid": "data_export.contributions.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/50 bg-card shadow-elevated overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border/50 px-6 py-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, className: "text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Contribution History" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Preview — not downloaded" })
              ] })
            ] }),
            data && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "border-secondary/30 bg-secondary/10 text-secondary text-xs",
                children: [
                  Number(data.totalContributions),
                  " total"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border/50 hover:bg-transparent", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs text-right", children: "Reward" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? ["c1", "c2", "c3", "c4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 ml-auto" }) })
            ] }, k)) : !(data == null ? void 0 : data.contributions.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              TableCell,
              {
                colSpan: 4,
                className: "py-10 text-center text-sm text-muted-foreground",
                "data-ocid": "data_export.contributions.empty_state",
                children: "No contributions found for the selected filters."
              }
            ) }) : data.contributions.slice(0, 20).map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TableRow,
              {
                className: "border-border/30 hover:bg-muted/20 transition-colors",
                "data-ocid": `data_export.contributions.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-foreground", children: formatTs(row.timestamp) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground capitalize", children: row.category || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-xs ${statusBadgeClass(row.status)}`,
                      children: row.status
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-medium tabular-nums text-secondary", children: row.rewardAmount > 0 ? `+${row.rewardAmount.toLocaleString()} cr` : "—" })
                ]
              },
              row.id
            )) })
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut", delay: 0.3 },
        "data-ocid": "data_export.leases.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/50 bg-card shadow-elevated overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border/50 px-6 py-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 14, className: "text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Data Lease Events" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Preview — not downloaded" })
              ] })
            ] }),
            data && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "border-accent/30 bg-accent/10 text-accent text-xs",
                children: [
                  Number(data.totalLeases),
                  " total"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border/50 hover:bg-transparent", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Company" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs text-right", children: "Compensation" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? ["l1", "l2", "l3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 ml-auto" }) })
            ] }, k)) : !(data == null ? void 0 : data.leases.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              TableCell,
              {
                colSpan: 4,
                className: "py-10 text-center text-sm text-muted-foreground",
                "data-ocid": "data_export.leases.empty_state",
                children: "No data lease events found for the selected filters."
              }
            ) }) : data.leases.slice(0, 20).map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TableRow,
              {
                className: "border-border/30 hover:bg-muted/20 transition-colors",
                "data-ocid": `data_export.leases.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-foreground", children: formatTs(row.dateCreated) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground truncate max-w-[180px]", children: row.companyName || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-xs ${statusBadgeClass(row.status)}`,
                      children: row.status
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-medium tabular-nums text-accent", children: row.compensationAmount > 0 ? `+${row.compensationAmount.toLocaleString()} cr` : "—" })
                ]
              },
              row.id
            )) })
          ] }) })
        ] })
      }
    )
  ] }) });
}
export {
  DataExportPage as default
};
