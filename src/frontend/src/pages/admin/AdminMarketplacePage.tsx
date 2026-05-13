import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminAnonymizationLog,
  useAdminCompanyRequests,
  useAdminEditCompanyRequest,
  useAdminReviewCompanyRequest,
} from "@/hooks/use-backend";
import type {
  AnonymizationLog,
  CompanyDataRequestPublic,
  CompanyRequestId,
} from "@/types";
import { formatDate } from "@/types";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Clock,
  Edit3,
  FileText,
  Shield,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Shared sub-components ────────────────────────────────────────────────────

function DataTypeTags({ types }: { types: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {types.map((t) => (
        <span
          key={t}
          className="px-2 py-0.5 text-xs rounded-full bg-accent/10 text-accent border border-accent/20 font-medium"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "approved")
    return (
      <span className="status-approved px-2 py-0.5 rounded-full text-xs font-semibold">
        Approved
      </span>
    );
  if (status === "rejected")
    return (
      <span className="status-rejected px-2 py-0.5 rounded-full text-xs font-semibold">
        Rejected
      </span>
    );
  return (
    <span className="status-pending px-2 py-0.5 rounded-full text-xs font-semibold border border-border">
      Pending
    </span>
  );
}

function SkeletonRows({ ocid }: { ocid: string }) {
  return (
    <div className="space-y-3" data-ocid={ocid}>
      {Array.from({ length: 4 }, (_, i) => `skel-mkt-${i}`).map((k) => (
        <Skeleton key={k} className="h-24 rounded-xl" />
      ))}
    </div>
  );
}

function EmptyState({ message, ocid }: { message: string; ocid: string }) {
  return (
    <div
      className="py-16 text-center bg-card border border-border rounded-xl"
      data-ocid={ocid}
    >
      <FileText size={36} className="text-muted-foreground mx-auto mb-3" />
      <p className="text-sm font-medium text-foreground mb-1">{message}</p>
      <p className="text-xs text-muted-foreground">Nothing to show here yet.</p>
    </div>
  );
}

// ─── Edit modal ───────────────────────────────────────────────────────────────

function EditModal({
  request,
  onClose,
}: {
  request: CompanyDataRequestPublic;
  onClose: () => void;
}) {
  const [companyName, setCompanyName] = useState(request.companyName);
  const [price, setPrice] = useState(
    String(Number(request.monthlyPriceCredits)),
  );
  const [duration, setDuration] = useState(
    String(Number(request.durationDays)),
  );
  const [dataTypesRaw, setDataTypesRaw] = useState(
    request.dataTypes.join(", "),
  );
  const editMutation = useAdminEditCompanyRequest();

  const handleSave = async () => {
    try {
      const dataTypes = dataTypesRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const result = await editMutation.mutateAsync({
        requestId: request.id as CompanyRequestId,
        companyName: companyName || null,
        dataTypes: dataTypes.length ? dataTypes : null,
        monthlyPriceCredits: price
          ? BigInt(Math.round(Number.parseFloat(price)))
          : null,
        durationDays: duration
          ? BigInt(Math.round(Number.parseFloat(duration)))
          : null,
        description: null,
      });
      if (result.__kind__ === "ok") {
        toast.success("Request updated successfully");
        onClose();
      } else {
        toast.error(`Edit failed: ${result.err}`);
      }
    } catch {
      toast.error("Failed to save changes");
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="admin.marketplace.edit.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Edit Request
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Company Name
            </Label>
            <Input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="bg-background border-input"
              data-ocid="admin.marketplace.edit.company_name.input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Monthly Price (credits)
              </Label>
              <Input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="bg-background border-input"
                data-ocid="admin.marketplace.edit.price.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Duration (days)
              </Label>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="bg-background border-input"
                data-ocid="admin.marketplace.edit.duration.input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Data Types (comma-separated)
            </Label>
            <Input
              value={dataTypesRaw}
              onChange={(e) => setDataTypesRaw(e.target.value)}
              className="bg-background border-input"
              placeholder="sleep data, location, health metrics"
              data-ocid="admin.marketplace.edit.data_types.input"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            data-ocid="admin.marketplace.edit.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={editMutation.isPending}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
            data-ocid="admin.marketplace.edit.save_button"
          >
            {editMutation.isPending ? "Saving…" : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Reject modal ─────────────────────────────────────────────────────────────

function RejectModal({
  requestId,
  companyName,
  onClose,
}: {
  requestId: CompanyRequestId;
  companyName: string;
  onClose: () => void;
}) {
  const [note, setNote] = useState("");
  const reviewMutation = useAdminReviewCompanyRequest();

  const handleReject = async () => {
    try {
      const result = await reviewMutation.mutateAsync({
        requestId,
        approved: false,
        adminNote: note.trim() || null,
      });
      if (result.__kind__ === "ok") {
        toast.success(`Request from ${companyName} rejected`);
        onClose();
      } else {
        toast.error(`Rejection failed: ${result.err}`);
      }
    } catch {
      toast.error("Failed to reject request");
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="admin.marketplace.reject.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Reject Request
          </DialogTitle>
        </DialogHeader>
        <div className="py-2 space-y-3">
          <p className="text-sm text-muted-foreground">
            Rejecting request from{" "}
            <span className="text-foreground font-semibold">{companyName}</span>
            . Optionally provide a reason.
          </p>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Rejection reason (optional)…"
            rows={3}
            className="bg-background border-input resize-none"
            data-ocid="admin.marketplace.reject.note.textarea"
          />
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            data-ocid="admin.marketplace.reject.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleReject}
            disabled={reviewMutation.isPending}
            data-ocid="admin.marketplace.reject.confirm_button"
          >
            {reviewMutation.isPending ? "Rejecting…" : "Confirm Reject"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Pending request row ──────────────────────────────────────────────────────

function PendingRow({
  request,
  index,
}: {
  request: CompanyDataRequestPublic;
  index: number;
}) {
  const [rejectOpen, setRejectOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [approving, setApproving] = useState(false);
  const reviewMutation = useAdminReviewCompanyRequest();

  const handleApprove = async () => {
    setApproving(true);
    try {
      const result = await reviewMutation.mutateAsync({
        requestId: request.id as CompanyRequestId,
        approved: true,
        adminNote: null,
      });
      if (result.__kind__ === "ok") {
        toast.success(`✓ ${request.companyName} approved and offer published`);
      } else {
        toast.error(`Approval failed: ${result.err}`);
      }
    } catch {
      toast.error("Failed to approve request");
    } finally {
      setApproving(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.3 }}
        className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-secondary/30 transition-smooth"
        data-ocid={`admin.marketplace.pending.item.${index}`}
      >
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Building2 size={14} className="text-secondary shrink-0" />
            <span className="font-semibold text-foreground text-sm">
              {request.companyName}
            </span>
            <Badge variant="outline" className="text-xs border-border">
              {Number(request.durationDays)}d
            </Badge>
            <span className="text-xs text-muted-foreground">
              {Number(request.monthlyPriceCredits).toLocaleString()} cr/mo
            </span>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {request.description}
          </p>
          <DataTypeTags types={request.dataTypes} />
          <p className="text-xs text-muted-foreground">
            Submitted {formatDate(request.submittedAt)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setEditOpen(true)}
            className="border-border hover:border-accent/40 hover:text-accent text-xs"
            data-ocid={`admin.marketplace.pending.edit_button.${index}`}
          >
            <Edit3 size={12} className="mr-1" />
            Edit
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setRejectOpen(true)}
            className="border-destructive/40 text-destructive hover:bg-destructive/10 text-xs"
            data-ocid={`admin.marketplace.pending.reject_button.${index}`}
          >
            <XCircle size={12} className="mr-1" />
            Reject
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleApprove}
            disabled={approving || reviewMutation.isPending}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xs"
            data-ocid={`admin.marketplace.pending.approve_button.${index}`}
          >
            <CheckCircle2 size={12} className="mr-1" />
            {approving ? "Approving…" : "Approve"}
          </Button>
        </div>
      </motion.div>
      {rejectOpen && (
        <RejectModal
          requestId={request.id as CompanyRequestId}
          companyName={request.companyName}
          onClose={() => setRejectOpen(false)}
        />
      )}
      {editOpen && (
        <EditModal request={request} onClose={() => setEditOpen(false)} />
      )}
    </>
  );
}

// ─── Reviewed row (Approved / Rejected) ───────────────────────────────────────

function ReviewedRow({
  request,
  index,
}: {
  request: CompanyDataRequestPublic;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
      data-ocid={`admin.marketplace.reviewed.item.${index}`}
    >
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Building2 size={14} className="text-muted-foreground shrink-0" />
          <span className="font-semibold text-foreground text-sm">
            {request.companyName}
          </span>
          <StatusBadge status={request.status} />
        </div>
        <DataTypeTags types={request.dataTypes} />
        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
          <span>
            {Number(request.monthlyPriceCredits).toLocaleString()} cr/mo
          </span>
          <span>{Number(request.durationDays)} days</span>
          <span>
            {request.approvedAt
              ? `Reviewed ${formatDate(request.approvedAt)}`
              : `Submitted ${formatDate(request.submittedAt)}`}
          </span>
        </div>
        {request.adminNote && (
          <p className="text-xs text-muted-foreground italic">
            Note: {request.adminNote}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Anonymization log row ────────────────────────────────────────────────────

function AnonLogRow({
  log,
  index,
}: {
  log: AnonymizationLog;
  index: number;
}) {
  const truncatedId = `${log.userId.toString().slice(0, 16)}…`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.28 }}
      className="bg-card border border-border rounded-xl p-4"
      data-ocid={`admin.marketplace.anonlog.item.${index}`}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-start">
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">User ID</p>
          <p className="text-xs font-mono text-foreground">{truncatedId}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Acceptance</p>
          <p className="text-xs text-foreground">#{String(log.acceptanceId)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Fields Removed</p>
          <div className="flex flex-wrap gap-1">
            {log.piiFieldsRemoved.slice(0, 3).map((f) => (
              <span
                key={f}
                className="px-1.5 py-0.5 text-xs bg-muted rounded text-muted-foreground"
              >
                {f}
              </span>
            ))}
            {log.piiFieldsRemoved.length > 3 && (
              <span className="text-xs text-muted-foreground">
                +{log.piiFieldsRemoved.length - 3}
              </span>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Anonymized At</p>
          <p className="text-xs text-foreground">
            {formatDate(log.anonymizedAt)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminMarketplacePage() {
  const { data: pendingRequests = [], isLoading: loadingPending } =
    useAdminCompanyRequests("pending");
  const { data: approvedRequests = [], isLoading: loadingApproved } =
    useAdminCompanyRequests("approved");
  const { data: rejectedRequests = [], isLoading: loadingRejected } =
    useAdminCompanyRequests("rejected");
  const { data: anonLog = [], isLoading: loadingLog } =
    useAdminAnonymizationLog();

  return (
    <div
      className="p-6 max-w-6xl mx-auto space-y-6"
      data-ocid="admin.marketplace.page"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl gradient-blue-accent flex items-center justify-center shrink-0 mt-0.5">
          <Shield size={18} className="text-accent-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-bold text-2xl text-foreground">
            Data Marketplace
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Review and approve company data requests before they reach users.
          </p>
        </div>
        {pendingRequests.length > 0 && (
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-destructive/10 text-destructive text-xs font-semibold rounded-full border border-destructive/20 shrink-0">
            <AlertTriangle size={12} />
            {pendingRequests.length} pending
          </span>
        )}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pending" data-ocid="admin.marketplace.tabs">
        <TabsList className="bg-muted/40 border border-border">
          <TabsTrigger
            value="pending"
            className="text-xs"
            data-ocid="admin.marketplace.pending.tab"
          >
            <Clock size={12} className="mr-1.5" />
            Pending Requests
            {pendingRequests.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 bg-destructive/15 text-destructive text-xs rounded-full">
                {pendingRequests.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="approved"
            className="text-xs"
            data-ocid="admin.marketplace.approved.tab"
          >
            <CheckCircle2 size={12} className="mr-1.5" />
            Approved
          </TabsTrigger>
          <TabsTrigger
            value="rejected"
            className="text-xs"
            data-ocid="admin.marketplace.rejected.tab"
          >
            <XCircle size={12} className="mr-1.5" />
            Rejected
          </TabsTrigger>
          <TabsTrigger
            value="anon-log"
            className="text-xs"
            data-ocid="admin.marketplace.anonlog.tab"
          >
            <Shield size={12} className="mr-1.5" />
            Anonymization Log
          </TabsTrigger>
        </TabsList>

        {/* Pending */}
        <TabsContent value="pending" className="mt-5">
          {loadingPending ? (
            <SkeletonRows ocid="admin.marketplace.pending.loading_state" />
          ) : pendingRequests.length === 0 ? (
            <EmptyState
              message="No pending requests"
              ocid="admin.marketplace.pending.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {pendingRequests.map((r, i) => (
                <PendingRow key={String(r.id)} request={r} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Approved */}
        <TabsContent value="approved" className="mt-5">
          {loadingApproved ? (
            <SkeletonRows ocid="admin.marketplace.approved.loading_state" />
          ) : approvedRequests.length === 0 ? (
            <EmptyState
              message="No approved requests yet"
              ocid="admin.marketplace.approved.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {approvedRequests.map((r, i) => (
                <ReviewedRow key={String(r.id)} request={r} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Rejected */}
        <TabsContent value="rejected" className="mt-5">
          {loadingRejected ? (
            <SkeletonRows ocid="admin.marketplace.rejected.loading_state" />
          ) : rejectedRequests.length === 0 ? (
            <EmptyState
              message="No rejected requests"
              ocid="admin.marketplace.rejected.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {rejectedRequests.map((r, i) => (
                <ReviewedRow key={String(r.id)} request={r} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Anonymization Log */}
        <TabsContent value="anon-log" className="mt-5">
          {loadingLog ? (
            <SkeletonRows ocid="admin.marketplace.anonlog.loading_state" />
          ) : anonLog.length === 0 ? (
            <EmptyState
              message="No anonymization events recorded"
              ocid="admin.marketplace.anonlog.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {anonLog.map((log, i) => (
                <AnonLogRow key={String(log.id)} log={log} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
