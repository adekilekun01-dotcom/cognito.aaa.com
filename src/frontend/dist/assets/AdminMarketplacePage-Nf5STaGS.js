import { c as createLucideIcon, j as jsxRuntimeExports, S as Shield, f as Skeleton, F as FileText, r as reactExports, e as Building2, g as formatDate, B as Button } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DE75RLbW.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CJ2RJk33.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { s as useAdminCompanyRequests, t as useAdminAnonymizationLog, v as useAdminReviewCompanyRequest, w as useAdminEditCompanyRequest } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as CircleX } from "./circle-x-Dwwksfyz.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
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
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode);
function DataTypeTags({ types }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: types.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "px-2 py-0.5 text-xs rounded-full bg-accent/10 text-accent border border-accent/20 font-medium",
      children: t
    },
    t
  )) });
}
function StatusBadge({ status }) {
  if (status === "approved")
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-approved px-2 py-0.5 rounded-full text-xs font-semibold", children: "Approved" });
  if (status === "rejected")
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-rejected px-2 py-0.5 rounded-full text-xs font-semibold", children: "Rejected" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-pending px-2 py-0.5 rounded-full text-xs font-semibold border border-border", children: "Pending" });
}
function SkeletonRows({ ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": ocid, children: Array.from({ length: 4 }, (_, i) => `skel-mkt-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) });
}
function EmptyState({ message, ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "py-16 text-center bg-card border border-border rounded-xl",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 36, className: "text-muted-foreground mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-1", children: message }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Nothing to show here yet." })
      ]
    }
  );
}
function EditModal({
  request,
  onClose
}) {
  const [companyName, setCompanyName] = reactExports.useState(request.companyName);
  const [price, setPrice] = reactExports.useState(
    String(Number(request.monthlyPriceCredits))
  );
  const [duration, setDuration] = reactExports.useState(
    String(Number(request.durationDays))
  );
  const [dataTypesRaw, setDataTypesRaw] = reactExports.useState(
    request.dataTypes.join(", ")
  );
  const editMutation = useAdminEditCompanyRequest();
  const handleSave = async () => {
    try {
      const dataTypes = dataTypesRaw.split(",").map((s) => s.trim()).filter(Boolean);
      const result = await editMutation.mutateAsync({
        requestId: request.id,
        companyName: companyName || null,
        dataTypes: dataTypes.length ? dataTypes : null,
        monthlyPriceCredits: price ? BigInt(Math.round(Number.parseFloat(price))) : null,
        durationDays: duration ? BigInt(Math.round(Number.parseFloat(duration))) : null,
        description: null
      });
      if (result.__kind__ === "ok") {
        ue.success("Request updated successfully");
        onClose();
      } else {
        ue.error(`Edit failed: ${result.err}`);
      }
    } catch {
      ue.error("Failed to save changes");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-md",
      "data-ocid": "admin.marketplace.edit.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Edit Request" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Company Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: companyName,
                onChange: (e) => setCompanyName(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "admin.marketplace.edit.company_name.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Monthly Price (credits)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: price,
                  onChange: (e) => setPrice(e.target.value),
                  className: "bg-background border-input",
                  "data-ocid": "admin.marketplace.edit.price.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Duration (days)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: duration,
                  onChange: (e) => setDuration(e.target.value),
                  className: "bg-background border-input",
                  "data-ocid": "admin.marketplace.edit.duration.input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Data Types (comma-separated)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: dataTypesRaw,
                onChange: (e) => setDataTypesRaw(e.target.value),
                className: "bg-background border-input",
                placeholder: "sleep data, location, health metrics",
                "data-ocid": "admin.marketplace.edit.data_types.input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              onClick: onClose,
              "data-ocid": "admin.marketplace.edit.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: handleSave,
              disabled: editMutation.isPending,
              className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
              "data-ocid": "admin.marketplace.edit.save_button",
              children: editMutation.isPending ? "Saving…" : "Save Changes"
            }
          )
        ] })
      ]
    }
  ) });
}
function RejectModal({
  requestId,
  companyName,
  onClose
}) {
  const [note, setNote] = reactExports.useState("");
  const reviewMutation = useAdminReviewCompanyRequest();
  const handleReject = async () => {
    try {
      const result = await reviewMutation.mutateAsync({
        requestId,
        approved: false,
        adminNote: note.trim() || null
      });
      if (result.__kind__ === "ok") {
        ue.success(`Request from ${companyName} rejected`);
        onClose();
      } else {
        ue.error(`Rejection failed: ${result.err}`);
      }
    } catch {
      ue.error("Failed to reject request");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-md",
      "data-ocid": "admin.marketplace.reject.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Reject Request" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Rejecting request from",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: companyName }),
            ". Optionally provide a reason."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: note,
              onChange: (e) => setNote(e.target.value),
              placeholder: "Rejection reason (optional)…",
              rows: 3,
              className: "bg-background border-input resize-none",
              "data-ocid": "admin.marketplace.reject.note.textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              onClick: onClose,
              "data-ocid": "admin.marketplace.reject.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "destructive",
              onClick: handleReject,
              disabled: reviewMutation.isPending,
              "data-ocid": "admin.marketplace.reject.confirm_button",
              children: reviewMutation.isPending ? "Rejecting…" : "Confirm Reject"
            }
          )
        ] })
      ]
    }
  ) });
}
function PendingRow({
  request,
  index
}) {
  const [rejectOpen, setRejectOpen] = reactExports.useState(false);
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const [approving, setApproving] = reactExports.useState(false);
  const reviewMutation = useAdminReviewCompanyRequest();
  const handleApprove = async () => {
    setApproving(true);
    try {
      const result = await reviewMutation.mutateAsync({
        requestId: request.id,
        approved: true,
        adminNote: null
      });
      if (result.__kind__ === "ok") {
        ue.success(`✓ ${request.companyName} approved and offer published`);
      } else {
        ue.error(`Approval failed: ${result.err}`);
      }
    } catch {
      ue.error("Failed to approve request");
    } finally {
      setApproving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: index * 0.05, duration: 0.3 },
        className: "bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-secondary/30 transition-smooth",
        "data-ocid": `admin.marketplace.pending.item.${index}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 14, className: "text-secondary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm", children: request.companyName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs border-border", children: [
                Number(request.durationDays),
                "d"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                Number(request.monthlyPriceCredits).toLocaleString(),
                " cr/mo"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1", children: request.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DataTypeTags, { types: request.dataTypes }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Submitted ",
              formatDate(request.submittedAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => setEditOpen(true),
                className: "border-border hover:border-accent/40 hover:text-accent text-xs",
                "data-ocid": `admin.marketplace.pending.edit_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 12, className: "mr-1" }),
                  "Edit"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => setRejectOpen(true),
                className: "border-destructive/40 text-destructive hover:bg-destructive/10 text-xs",
                "data-ocid": `admin.marketplace.pending.reject_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 12, className: "mr-1" }),
                  "Reject"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: handleApprove,
                disabled: approving || reviewMutation.isPending,
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xs",
                "data-ocid": `admin.marketplace.pending.approve_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12, className: "mr-1" }),
                  approving ? "Approving…" : "Approve"
                ]
              }
            )
          ] })
        ]
      }
    ),
    rejectOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RejectModal,
      {
        requestId: request.id,
        companyName: request.companyName,
        onClose: () => setRejectOpen(false)
      }
    ),
    editOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(EditModal, { request, onClose: () => setEditOpen(false) })
  ] });
}
function ReviewedRow({
  request,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05, duration: 0.3 },
      className: "bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4",
      "data-ocid": `admin.marketplace.reviewed.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 14, className: "text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm", children: request.companyName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: request.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTypeTags, { types: request.dataTypes }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            Number(request.monthlyPriceCredits).toLocaleString(),
            " cr/mo"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            Number(request.durationDays),
            " days"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: request.approvedAt ? `Reviewed ${formatDate(request.approvedAt)}` : `Submitted ${formatDate(request.submittedAt)}` })
        ] }),
        request.adminNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic", children: [
          "Note: ",
          request.adminNote
        ] })
      ] })
    }
  );
}
function AnonLogRow({
  log,
  index
}) {
  const truncatedId = `${log.userId.toString().slice(0, 16)}…`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 6 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.04, duration: 0.28 },
      className: "bg-card border border-border rounded-xl p-4",
      "data-ocid": `admin.marketplace.anonlog.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "User ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-foreground", children: truncatedId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Acceptance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground", children: [
            "#",
            String(log.acceptanceId)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Fields Removed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
            log.piiFieldsRemoved.slice(0, 3).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "px-1.5 py-0.5 text-xs bg-muted rounded text-muted-foreground",
                children: f
              },
              f
            )),
            log.piiFieldsRemoved.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "+",
              log.piiFieldsRemoved.length - 3
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Anonymized At" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground", children: formatDate(log.anonymizedAt) })
        ] })
      ] })
    }
  );
}
function AdminMarketplacePage() {
  const { data: pendingRequests = [], isLoading: loadingPending } = useAdminCompanyRequests("pending");
  const { data: approvedRequests = [], isLoading: loadingApproved } = useAdminCompanyRequests("approved");
  const { data: rejectedRequests = [], isLoading: loadingRejected } = useAdminCompanyRequests("rejected");
  const { data: anonLog = [], isLoading: loadingLog } = useAdminAnonymizationLog();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-6xl mx-auto space-y-6",
      "data-ocid": "admin.marketplace.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-blue-accent flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18, className: "text-accent-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Data Marketplace" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Review and approve company data requests before they reach users." })
          ] }),
          pendingRequests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 px-3 py-1.5 bg-destructive/10 text-destructive text-xs font-semibold rounded-full border border-destructive/20 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 12 }),
            pendingRequests.length,
            " pending"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "pending", "data-ocid": "admin.marketplace.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-muted/40 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "pending",
                className: "text-xs",
                "data-ocid": "admin.marketplace.pending.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "mr-1.5" }),
                  "Pending Requests",
                  pendingRequests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 px-1.5 py-0.5 bg-destructive/15 text-destructive text-xs rounded-full", children: pendingRequests.length })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "approved",
                className: "text-xs",
                "data-ocid": "admin.marketplace.approved.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12, className: "mr-1.5" }),
                  "Approved"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "rejected",
                className: "text-xs",
                "data-ocid": "admin.marketplace.rejected.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 12, className: "mr-1.5" }),
                  "Rejected"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "anon-log",
                className: "text-xs",
                "data-ocid": "admin.marketplace.anonlog.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 12, className: "mr-1.5" }),
                  "Anonymization Log"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "pending", className: "mt-5", children: loadingPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.marketplace.pending.loading_state" }) : pendingRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No pending requests",
              ocid: "admin.marketplace.pending.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pendingRequests.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PendingRow, { request: r, index: i + 1 }, String(r.id))) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "approved", className: "mt-5", children: loadingApproved ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.marketplace.approved.loading_state" }) : approvedRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No approved requests yet",
              ocid: "admin.marketplace.approved.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: approvedRequests.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewedRow, { request: r, index: i + 1 }, String(r.id))) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "rejected", className: "mt-5", children: loadingRejected ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.marketplace.rejected.loading_state" }) : rejectedRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No rejected requests",
              ocid: "admin.marketplace.rejected.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: rejectedRequests.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewedRow, { request: r, index: i + 1 }, String(r.id))) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "anon-log", className: "mt-5", children: loadingLog ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRows, { ocid: "admin.marketplace.anonlog.loading_state" }) : anonLog.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              message: "No anonymization events recorded",
              ocid: "admin.marketplace.anonlog.empty_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: anonLog.map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnonLogRow, { log, index: i + 1 }, String(log.id))) }) })
        ] })
      ]
    }
  );
}
export {
  AdminMarketplacePage as default
};
