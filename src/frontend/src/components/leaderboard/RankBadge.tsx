import { cn } from "@/lib/utils";
import { Crown, Medal } from "lucide-react";

interface RankBadgeProps {
  rank: number;
  size?: "sm" | "md";
  className?: string;
}

export function RankBadge({ rank, size = "md", className }: RankBadgeProps) {
  const iconSize = size === "sm" ? 14 : 18;

  if (rank === 1) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full",
          size === "md" ? "w-8 h-8" : "w-6 h-6",
          "bg-secondary/15 border border-secondary/40",
          "shadow-[0_0_12px_oklch(var(--secondary)/0.35)]",
          className,
        )}
      >
        <Crown size={iconSize} className="text-secondary" />
      </div>
    );
  }

  if (rank === 2) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full",
          size === "md" ? "w-8 h-8" : "w-6 h-6",
          "bg-muted/40 border border-muted-foreground/20",
          className,
        )}
      >
        <Medal size={iconSize} className="text-muted-foreground" />
      </div>
    );
  }

  if (rank === 3) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full",
          size === "md" ? "w-8 h-8" : "w-6 h-6",
          "bg-orange-900/20 border border-orange-800/30",
          className,
        )}
      >
        <Medal size={iconSize} className="text-orange-400" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center",
        size === "md" ? "w-8 h-8" : "w-6 h-6",
        className,
      )}
    >
      <span
        className={cn(
          "font-mono font-semibold text-muted-foreground",
          size === "sm" ? "text-xs" : "text-sm",
        )}
      >
        #{rank}
      </span>
    </div>
  );
}
