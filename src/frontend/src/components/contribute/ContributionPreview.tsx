import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UserTier } from "@/types";
import type { CategoryPublic, ContributionType } from "@/types";
import { getContributionTypeLabel } from "@/types";
import { ArrowLeft, Coins, Edit2, Send } from "lucide-react";

function getTierMultiplier(tier: UserTier | null): number {
  if (!tier) return 1.0;
  if (tier === UserTier.gold) return 1.5;
  if (tier === UserTier.silver) return 1.25;
  return 1.0;
}

function getTierLabel(tier: UserTier | null): string {
  if (!tier) return "Bronze";
  if (tier === UserTier.gold) return "Gold";
  if (tier === UserTier.silver) return "Silver";
  return "Bronze";
}

interface ContributionPreviewProps {
  category: CategoryPublic;
  contributionType: ContributionType;
  content: string;
  userTier: UserTier | null;
  isSubmitting: boolean;
  onEdit: () => void;
  onSubmit: () => void;
}

export function ContributionPreview({
  category,
  contributionType,
  content,
  userTier,
  isSubmitting,
  onEdit,
  onSubmit,
}: ContributionPreviewProps) {
  const multiplier = getTierMultiplier(userTier);
  const tierLabel = getTierLabel(userTier);
  const estimatedReward = Math.round(Number(category.rewardRate) * multiplier);
  const preview = content.length > 300 ? `${content.slice(0, 300)}…` : content;
  const typeLabel = getContributionTypeLabel(contributionType);

  return (
    <div data-ocid="contribute.preview.card" className="flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">
          Review your contribution
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Please verify the details before submitting.
        </p>
      </div>

      <Card className="border-border bg-card/80">
        <CardContent className="p-5 flex flex-col gap-4">
          {/* Category + Type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                Category
              </p>
              <div className="flex items-center gap-2">
                <span className="text-lg">{category.icon || "📊"}</span>
                <span className="font-semibold text-foreground text-sm">
                  {category.name}
                </span>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                Type
              </p>
              <Badge
                variant="outline"
                className="border-accent/40 text-accent text-xs"
              >
                {typeLabel}
              </Badge>
            </div>
          </div>

          <Separator className="bg-border" />

          {/* Content preview */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Content Preview
            </p>
            <p className="text-sm text-foreground leading-relaxed bg-muted/30 rounded-lg p-3 border border-border">
              {preview}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {content.length.toLocaleString()} characters
            </p>
          </div>

          <Separator className="bg-border" />

          {/* Estimated reward */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                Estimated Reward
              </p>
              <div className="flex items-center gap-1.5">
                <Coins className="h-4 w-4 text-secondary" />
                <span className="text-xl font-bold text-secondary">
                  +{estimatedReward.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">credits</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Tier multiplier</p>
              <p className="text-sm font-semibold text-foreground">
                {tierLabel} ×{multiplier.toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center">
        Reward is pending admin review and approval.
      </p>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          data-ocid="contribute.preview.cancel_button"
          onClick={onEdit}
          disabled={isSubmitting}
          className="flex-1 border-border hover:bg-muted/50"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Edit
        </Button>
        <Button
          type="button"
          data-ocid="contribute.preview.submit_button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground" />
              Submitting…
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              Submit Contribution
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
