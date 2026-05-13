import { ContributionReviewCard } from "@/components/admin/ContributionReviewCard";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminAllocateReward,
  useAdminPendingQueue,
  useAdminReviewContribution,
} from "@/hooks/use-backend";
import { ContributionStatus } from "@/types";
import type { ContributionStatus as CS } from "@/types";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminContributionsPage() {
  const { data: pending = [], isLoading } = useAdminPendingQueue();
  const reviewMutation = useAdminReviewContribution();
  const allocateMutation = useAdminAllocateReward();

  const handleReview = async (
    contributionId: string,
    status: CS,
    note: string,
  ) => {
    try {
      await reviewMutation.mutateAsync({
        contributionId: BigInt(contributionId),
        status,
        adminNote: note,
      });
      toast.success(
        status === ContributionStatus.approved
          ? "✓ Contribution approved"
          : "✗ Contribution rejected",
      );
    } catch {
      toast.error("Review failed. Please try again.");
    }
  };

  const handleAllocate = async (contributionId: string, amount: bigint) => {
    try {
      await allocateMutation.mutateAsync({
        contributionId: BigInt(contributionId),
        amount,
      });
      toast.success(`${Number(amount).toLocaleString()} credits allocated`);
    } catch {
      toast.error("Failed to allocate reward. Please try again.");
    }
  };

  return (
    <div
      className="p-6 max-w-4xl mx-auto space-y-6"
      data-ocid="admin.contributions.page"
    >
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Review Contributions
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Approve or reject pending data contributions. Expand each card to
          review and take action.
        </p>
      </div>

      {/* Queue count */}
      <div className="flex items-center gap-2">
        {pending.length > 0 ? (
          <>
            <AlertCircle size={15} className="text-secondary" />
            <span className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">
                {pending.length}
              </span>{" "}
              pending contribution{pending.length !== 1 ? "s" : ""} awaiting
              review
            </span>
          </>
        ) : (
          <>
            <CheckCircle2 size={15} className="text-accent" />
            <span className="text-sm text-muted-foreground">
              No pending contributions
            </span>
          </>
        )}
      </div>

      {/* Content */}
      {isLoading ? (
        <div
          className="space-y-4"
          data-ocid="admin.contributions.loading_state"
        >
          {Array.from({ length: 4 }, (_, i) => i + 1).map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : pending.length === 0 ? (
        <div
          className="p-16 text-center bg-card border border-border rounded-xl"
          data-ocid="admin.contributions.empty_state"
        >
          <CheckCircle2 size={40} className="text-accent mx-auto mb-4" />
          <p className="font-semibold text-foreground mb-1">
            All reviews complete
          </p>
          <p className="text-sm text-muted-foreground">
            No pending contributions at this time.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((c, idx) => (
            <ContributionReviewCard
              key={String(c.id)}
              contribution={c}
              submitterName={`${c.userId.toString().slice(0, 12)}…`}
              categoryName={String(c.categoryId)}
              isReviewing={reviewMutation.isPending}
              isAllocating={allocateMutation.isPending}
              onReview={handleReview}
              onAllocate={handleAllocate}
              index={idx + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
