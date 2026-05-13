import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminCredentialClaims,
  useAdminReviewCredentialClaim,
} from "@/hooks/use-backend";
import type { CredentialClaimId, CredentialClaimPublic } from "@/types";
import {
  CredentialClaimStatus,
  formatDate,
  getCredentialStatusLabel,
} from "@/types";
import {
  Award,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function SkeletonRows({ ocid }: { ocid: string }) {
  return (
    <div className="space-y-3" data-ocid={ocid}>
      {Array.from({ length: 4 }, (_, i) => `skel-cred-${i}`).map((k) => (
        <Skeleton key={k} className="h-28 rounded-xl" />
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

function StatusBadge({ status }: { status: CredentialClaimStatus }) {
  const label = getCredentialStatusLabel(status);
  if (status === CredentialClaimStatus.verified)
    return (
      <span className="status-verified px-2 py-0.5 rounded-full text-xs font-semibold">
        {label}
      </span>
    );
  if (status === CredentialClaimStatus.rejected)
    return (
      <span className="status-rejected px-2 py-0.5 rounded-full text-xs font-semibold">
        {label}
      </span>
    );
  return (
    <span className="status-pending px-2 py-0.5 rounded-full text-xs font-semibold border border-border">
      {label}
    </span>
  );
}

// ─── Reject modal ─────────────────────────────────────────────────────────────

function RejectClaimModal({
  claimId,
  credentialType,
  onClose,
}: {
  claimId: CredentialClaimId;
  credentialType: string;
  onClose: () => void;
}) {
  const [note, setNote] = useState("");
  const reviewMutation = useAdminReviewCredentialClaim();

  const handleReject = async () => {
    try {
      const result = await reviewMutation.mutateAsync({
        claimId,
        approved: false,
        adminNote: note.trim() || null,
      });
      if (result.__kind__ === "ok") {
        toast.success("Credential claim rejected");
        onClose();
      } else {
        toast.error(`Rejection failed: ${result.err}`);
      }
    } catch {
      toast.error("Failed to reject claim");
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="admin.credentials.reject.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Reject Credential Claim
          </DialogTitle>
        </DialogHeader>
        <div className="py-2 space-y-3">
          <p className="text-sm text-muted-foreground">
            Rejecting claim for{" "}
            <span className="text-foreground font-semibold">
              {credentialType}
            </span>
            . Optionally provide a reason.
          </p>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Rejection reason (optional)…"
            rows={3}
            className="bg-background border-input resize-none"
            data-ocid="admin.credentials.reject.note.textarea"
          />
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            data-ocid="admin.credentials.reject.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleReject}
            disabled={reviewMutation.isPending}
            data-ocid="admin.credentials.reject.confirm_button"
          >
            {reviewMutation.isPending ? "Rejecting…" : "Confirm Reject"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Pending claim row ────────────────────────────────────────────────────────

function PendingClaimRow({
  claim,
  index,
}: {
  claim: CredentialClaimPublic;
  index: number;
}) {
  const [rejectOpen, setRejectOpen] = useState(false);
  const [approving, setApproving] = useState(false);
  const reviewMutation = useAdminReviewCredentialClaim();
  const truncatedId = `${claim.userId.toString().slice(0, 16)}…`;

  const handleVerify = async () => {
    setApproving(true);
    try {
      const result = await reviewMutation.mutateAsync({
        claimId: claim.id as CredentialClaimId,
        approved: true,
        adminNote: null,
      });
      if (result.__kind__ === "ok") {
        toast.success(`✓ ${claim.credentialType} credential claim verified`);
      } else {
        toast.error(`Verification failed: ${result.err}`);
      }
    } catch {
      toast.error("Failed to verify claim");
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
        data-ocid={`admin.credentials.pending.item.${index}`}
      >
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <ShieldCheck size={14} className="text-accent shrink-0" />
            <span className="font-semibold text-foreground text-sm">
              {claim.credentialType}
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              {truncatedId}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            <span className="text-foreground/80">Statement:</span>{" "}
            {claim.userStatement}
          </p>
          <p className="text-xs text-muted-foreground">
            Submitted {formatDate(claim.submittedAt)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setRejectOpen(true)}
            className="border-destructive/40 text-destructive hover:bg-destructive/10 text-xs"
            data-ocid={`admin.credentials.pending.reject_button.${index}`}
          >
            <XCircle size={12} className="mr-1" />
            Reject
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleVerify}
            disabled={approving || reviewMutation.isPending}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xs"
            data-ocid={`admin.credentials.pending.verify_button.${index}`}
          >
            <CheckCircle2 size={12} className="mr-1" />
            {approving ? "Verifying…" : "Verify"}
          </Button>
        </div>
      </motion.div>
      {rejectOpen && (
        <RejectClaimModal
          claimId={claim.id as CredentialClaimId}
          credentialType={claim.credentialType}
          onClose={() => setRejectOpen(false)}
        />
      )}
    </>
  );
}

// ─── Reviewed claim row ───────────────────────────────────────────────────────

function ReviewedClaimRow({
  claim,
  index,
}: {
  claim: CredentialClaimPublic;
  index: number;
}) {
  const truncatedId = `${claim.userId.toString().slice(0, 16)}…`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.28 }}
      className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
      data-ocid={`admin.credentials.reviewed.item.${index}`}
    >
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Award size={14} className="text-muted-foreground shrink-0" />
          <span className="font-semibold text-foreground text-sm">
            {claim.credentialType}
          </span>
          <StatusBadge status={claim.status} />
          <span className="text-xs text-muted-foreground font-mono">
            {truncatedId}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          <span className="text-foreground/80">Statement:</span>{" "}
          <span className="line-clamp-1">{claim.userStatement}</span>
        </p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>Submitted {formatDate(claim.submittedAt)}</span>
          {claim.reviewedAt && (
            <span>Reviewed {formatDate(claim.reviewedAt)}</span>
          )}
        </div>
        {claim.adminNote && (
          <p className="text-xs text-muted-foreground italic">
            Note: {claim.adminNote}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminCredentialsPage() {
  const { data: pendingClaims = [], isLoading: loadingPending } =
    useAdminCredentialClaims(CredentialClaimStatus.pending);
  const { data: verifiedClaims = [], isLoading: loadingVerified } =
    useAdminCredentialClaims(CredentialClaimStatus.verified);
  const { data: rejectedClaims = [], isLoading: loadingRejected } =
    useAdminCredentialClaims(CredentialClaimStatus.rejected);

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="admin.credentials.page"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl gradient-gold-accent flex items-center justify-center shrink-0 mt-0.5">
          <Award size={18} className="text-secondary-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-bold text-2xl text-foreground">
            Credential Verification
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Review user credential claims and approve verified proofs for the
            ZKP system.
          </p>
        </div>
        {pendingClaims.length > 0 && (
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/10 text-secondary text-xs font-semibold rounded-full border border-secondary/20 shrink-0">
            <Clock size={12} />
            {pendingClaims.length} pending
          </span>
        )}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pending" data-ocid="admin.credentials.tabs">
        <TabsList className="bg-muted/40 border border-border">
          <TabsTrigger
            value="pending"
            className="text-xs"
            data-ocid="admin.credentials.pending.tab"
          >
            <Clock size={12} className="mr-1.5" />
            Pending
            {pendingClaims.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 bg-secondary/15 text-secondary text-xs rounded-full">
                {pendingClaims.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="verified"
            className="text-xs"
            data-ocid="admin.credentials.verified.tab"
          >
            <CheckCircle2 size={12} className="mr-1.5" />
            Verified
          </TabsTrigger>
          <TabsTrigger
            value="rejected"
            className="text-xs"
            data-ocid="admin.credentials.rejected.tab"
          >
            <XCircle size={12} className="mr-1.5" />
            Rejected
          </TabsTrigger>
        </TabsList>

        {/* Pending */}
        <TabsContent value="pending" className="mt-5">
          {loadingPending ? (
            <SkeletonRows ocid="admin.credentials.pending.loading_state" />
          ) : pendingClaims.length === 0 ? (
            <EmptyState
              message="No pending credential claims"
              ocid="admin.credentials.pending.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {pendingClaims.map((c, i) => (
                <PendingClaimRow key={String(c.id)} claim={c} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Verified */}
        <TabsContent value="verified" className="mt-5">
          {loadingVerified ? (
            <SkeletonRows ocid="admin.credentials.verified.loading_state" />
          ) : verifiedClaims.length === 0 ? (
            <EmptyState
              message="No verified claims yet"
              ocid="admin.credentials.verified.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {verifiedClaims.map((c, i) => (
                <ReviewedClaimRow key={String(c.id)} claim={c} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Rejected */}
        <TabsContent value="rejected" className="mt-5">
          {loadingRejected ? (
            <SkeletonRows ocid="admin.credentials.rejected.loading_state" />
          ) : rejectedClaims.length === 0 ? (
            <EmptyState
              message="No rejected claims"
              ocid="admin.credentials.rejected.empty_state"
            />
          ) : (
            <div className="space-y-3">
              {rejectedClaims.map((c, i) => (
                <ReviewedClaimRow key={String(c.id)} claim={c} index={i + 1} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
