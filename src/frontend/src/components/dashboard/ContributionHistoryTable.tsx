import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ContributionStatus } from "@/types";
import type { CategoryPublic, ContributionPublic } from "@/types";
import { formatCredits, formatDate, getStatusLabel } from "@/types";
import { ChevronLeft, ChevronRight, FileText, Inbox } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const PAGE_SIZE = 8;

function StatusBadge({ status }: { status: ContributionPublic["status"] }) {
  const label = getStatusLabel(status);
  if (status === ContributionStatus.approved)
    return (
      <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20">
        {label}
      </Badge>
    );
  if (status === ContributionStatus.rejected)
    return (
      <Badge className="border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20">
        {label}
      </Badge>
    );
  return (
    <Badge className="border-secondary/30 bg-secondary/10 text-secondary hover:bg-secondary/20">
      {label}
    </Badge>
  );
}

interface ContributionHistoryTableProps {
  contributions: ContributionPublic[];
  categories: CategoryPublic[];
  isLoading: boolean;
}

export function ContributionHistoryTable({
  contributions,
  categories,
  isLoading,
}: ContributionHistoryTableProps) {
  const [page, setPage] = useState(0);
  const catMap = Object.fromEntries(categories.map((c) => [String(c.id), c]));
  const sorted = [...contributions].sort((a, b) =>
    Number(b.createdAt - a.createdAt),
  );
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const slice = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border/50 bg-card p-6 shadow-elevated">
        <div className="mb-5 flex items-center gap-2.5">
          <Skeleton className="h-4 w-4 rounded" />
          <Skeleton className="h-4 w-40 rounded" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-border/50 bg-card shadow-elevated"
      data-ocid="history.section"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/40 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <FileText size={18} className="text-accent" />
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Contribution History
          </span>
        </div>
        {contributions.length > 0 && (
          <span className="text-xs text-muted-foreground">
            {contributions.length} total
          </span>
        )}
      </div>

      {/* Empty state */}
      {contributions.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="history.empty_state"
        >
          <Inbox size={40} className="mb-3 text-muted-foreground/50" />
          <p className="font-display text-base font-semibold text-foreground">
            No contributions yet
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Start contributing data to earn UBI rewards.
          </p>
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/30">
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Reward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/20">
                {slice.map((c, i) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    className="transition-colors hover:bg-muted/20"
                    data-ocid={`history.item.${page * PAGE_SIZE + i + 1}`}
                  >
                    <td className="px-6 py-3.5 text-sm text-muted-foreground whitespace-nowrap">
                      {formatDate(c.createdAt)}
                    </td>
                    <td className="px-6 py-3.5 text-sm font-medium text-foreground">
                      {catMap[String(c.categoryId)]?.name ??
                        String(c.categoryId)}
                    </td>
                    <td className="px-6 py-3.5">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-6 py-3.5 text-right font-display text-sm font-semibold tabular-nums text-secondary">
                      {formatCredits(c.rewardAllocated)} pts
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border/30 px-6 py-3">
              <p className="text-xs text-muted-foreground">
                Page {page + 1} of {totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  data-ocid="history.pagination_prev"
                >
                  <ChevronLeft size={14} />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                  disabled={page >= totalPages - 1}
                  data-ocid="history.pagination_next"
                >
                  <ChevronRight size={14} />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
