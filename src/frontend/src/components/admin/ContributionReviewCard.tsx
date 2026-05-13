import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ContributionStatus } from "@/types";
import type { ContributionStatus as CS, ContributionPublic } from "@/types";
import { formatDate, getContributionTypeLabel } from "@/types";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  XCircle,
} from "lucide-react";
import { useState } from "react";

interface ContributionReviewCardProps {
  contribution: ContributionPublic;
  submitterName: string;
  categoryName: string;
  isReviewing: boolean;
  isAllocating: boolean;
  onReview: (id: string, status: CS, note: string) => void;
  onAllocate: (id: string, amount: bigint) => void;
  index: number;
}

export function ContributionReviewCard({
  contribution,
  submitterName,
  categoryName,
  isReviewing,
  isAllocating,
  onReview,
  onAllocate,
  index,
}: ContributionReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [note, setNote] = useState("");
  const [allocAmount, setAllocAmount] = useState("");
  const [allocOpen, setAllocOpen] = useState(false);

  const preview =
    contribution.content.length > 200
      ? `${contribution.content.slice(0, 200)}…`
      : contribution.content;

  const handleAllocate = () => {
    const parsed = Number.parseInt(allocAmount, 10);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    onAllocate(String(contribution.id), BigInt(parsed));
    setAllocOpen(false);
    setAllocAmount("");
  };

  return (
    <div
      className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden"
      data-ocid={`admin.contributions.item.${index}`}
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-border/60 bg-muted/10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-full gradient-blue-accent flex items-center justify-center text-xs font-semibold text-accent-foreground flex-shrink-0">
              {submitterName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {submitterName}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs px-1.5 py-0.5 bg-secondary/10 text-secondary rounded font-medium">
                  {categoryName}
                </span>
                <span className="text-xs px-1.5 py-0.5 bg-muted/40 text-muted-foreground rounded">
                  {getContributionTypeLabel(contribution.contributionType)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(contribution.createdAt)}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-muted-foreground hover:text-foreground transition-smooth flex-shrink-0 p-1"
            aria-label={expanded ? "Collapse" : "Expand content"}
            data-ocid={`admin.contributions.expand_button.${index}`}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Content preview */}
      <div className="px-5 py-4">
        <p className="text-sm text-foreground/90 leading-relaxed">
          {expanded ? contribution.content : preview}
        </p>
      </div>

      {/* Action area — visible when expanded */}
      {expanded && (
        <div className="px-5 pb-5 space-y-3 border-t border-border/60 pt-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Admin note (optional)
            </Label>
            <Textarea
              placeholder="Add context or reason for your decision…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="bg-muted/20 border-border text-sm resize-none"
              rows={2}
              data-ocid={`admin.contributions.note_textarea.${index}`}
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Approve */}
            <Button
              size="sm"
              onClick={() =>
                onReview(
                  String(contribution.id),
                  ContributionStatus.approved,
                  note,
                )
              }
              disabled={isReviewing}
              data-ocid={`admin.contributions.approve_button.${index}`}
              className="bg-accent/90 hover:bg-accent text-accent-foreground"
            >
              <CheckCircle2 size={13} className="mr-1.5" />
              Approve
            </Button>

            {/* Reject — with confirmation */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="sm"
                  variant="destructive"
                  disabled={isReviewing}
                  data-ocid={`admin.contributions.reject_button.${index}`}
                >
                  <XCircle size={13} className="mr-1.5" />
                  Reject
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent
                className="bg-card border-border"
                data-ocid={`admin.contributions.reject_dialog.${index}`}
              >
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-foreground">
                    Reject this contribution?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-muted-foreground">
                    This will permanently reject the contribution and notify the
                    submitter. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel
                    className="bg-muted/30"
                    data-ocid={`admin.contributions.reject_cancel_button.${index}`}
                  >
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() =>
                      onReview(
                        String(contribution.id),
                        ContributionStatus.rejected,
                        note,
                      )
                    }
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    data-ocid={`admin.contributions.reject_confirm_button.${index}`}
                  >
                    Reject Contribution
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            {/* Allocate reward */}
            <Dialog open={allocOpen} onOpenChange={setAllocOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={isAllocating}
                  data-ocid={`admin.contributions.allocate_button.${index}`}
                  className="border-secondary/30 text-secondary hover:bg-secondary/10"
                >
                  <Coins size={13} className="mr-1.5" />
                  Allocate Reward
                </Button>
              </DialogTrigger>
              <DialogContent
                className="bg-card border-border"
                data-ocid={`admin.contributions.allocate_dialog.${index}`}
              >
                <DialogHeader>
                  <DialogTitle className="text-foreground">
                    Allocate Custom Reward
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Set a custom credit reward for this contribution from{" "}
                    <span className="text-foreground font-medium">
                      {submitterName}
                    </span>
                    .
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                    <Label className="text-sm text-foreground">
                      Reward Amount (credits)
                    </Label>
                    <Input
                      type="number"
                      min="1"
                      placeholder="e.g. 50"
                      value={allocAmount}
                      onChange={(e) => setAllocAmount(e.target.value)}
                      className="bg-muted/20 border-border"
                      data-ocid={`admin.contributions.allocate_input.${index}`}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="ghost"
                    onClick={() => setAllocOpen(false)}
                    data-ocid={`admin.contributions.allocate_cancel_button.${index}`}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAllocate}
                    disabled={
                      isAllocating ||
                      !allocAmount ||
                      Number.isNaN(Number.parseInt(allocAmount, 10)) ||
                      Number.parseInt(allocAmount, 10) <= 0
                    }
                    className="gradient-gold-accent text-secondary-foreground"
                    data-ocid={`admin.contributions.allocate_confirm_button.${index}`}
                  >
                    <Coins size={14} className="mr-1.5" />
                    Allocate
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      )}
    </div>
  );
}
