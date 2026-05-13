import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { CategoryPublic } from "@/types";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface CategorySelectorProps {
  categories: CategoryPublic[] | undefined;
  isLoading: boolean;
  selectedId: bigint | null;
  onSelect: (id: bigint) => void;
}

export function CategorySelector({
  categories,
  isLoading,
  selectedId,
  onSelect,
}: CategorySelectorProps) {
  if (isLoading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => `skel-${i}`).map((k) => (
          <Skeleton key={k} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <div
        data-ocid="contribute.categories.empty_state"
        className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-muted/30 py-12 text-center"
      >
        <AlertCircle className="h-10 w-10 text-muted-foreground" />
        <div>
          <p className="font-semibold text-foreground">No active categories</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Check back soon — new data categories are being added.
          </p>
        </div>
      </div>
    );
  }

  const sorted = [...categories]
    .filter((c) => c.isActive)
    .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder));

  if (sorted.length === 0) {
    return (
      <div
        data-ocid="contribute.categories.empty_state"
        className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-muted/30 py-12 text-center"
      >
        <AlertCircle className="h-10 w-10 text-muted-foreground" />
        <div>
          <p className="font-semibold text-foreground">No active categories</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Check back soon — new data categories are being added.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {sorted.map((cat, i) => {
        const isSelected = selectedId === cat.id;
        return (
          <button
            key={String(cat.id)}
            type="button"
            data-ocid={`contribute.category.item.${i + 1}`}
            onClick={() => onSelect(cat.id)}
            className={[
              "group relative flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all duration-200",
              "hover:border-accent/60 hover:bg-accent/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isSelected
                ? "border-accent bg-accent/10 shadow-[0_0_0_1px_hsl(var(--accent))]"
                : "border-border bg-card",
            ].join(" ")}
          >
            {isSelected && (
              <CheckCircle2 className="absolute right-3 top-3 h-4 w-4 text-accent" />
            )}
            <span className="text-2xl leading-none">{cat.icon || "📊"}</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-foreground">{cat.name}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                {cat.description}
              </p>
            </div>
            <Badge
              variant="outline"
              className="border-secondary/40 bg-secondary/10 text-secondary text-xs"
            >
              +{Number(cat.rewardRate).toLocaleString()} credits/submission
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
