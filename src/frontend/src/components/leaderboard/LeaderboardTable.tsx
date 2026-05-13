import { RankBadge } from "@/components/leaderboard/RankBadge";
import { TierBadge } from "@/components/ui/TierBadge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { LeaderboardEntry, UserId } from "@/types";
import { formatCredits } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { ChevronDown, ListOrdered, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  isLoading: boolean;
  currentUserId: UserId | null;
  currentUserEntry: LeaderboardEntry | null;
  visibleCount: number;
  onLoadMore: () => void;
}

function UserAvatar({
  name,
  isHighlighted,
}: { name: string; isHighlighted: boolean }) {
  return (
    <div
      className={cn(
        "w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all",
        isHighlighted
          ? "bg-accent/20 text-accent border border-accent/40"
          : "bg-muted/50 text-muted-foreground border border-border",
      )}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

function EntryRow({
  entry,
  isCurrentUser,
  index,
  isCurrentUserPinned = false,
}: {
  entry: LeaderboardEntry;
  isCurrentUser: boolean;
  index: number;
  isCurrentUserPinned?: boolean;
}) {
  const navigate = useNavigate();
  const rank = Number(entry.rank);
  const isTop3 = rank <= 3;

  return (
    <motion.li
      key={String(entry.userId)}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.45), duration: 0.25 }}
      className={cn(
        "flex items-center gap-4 px-5 py-3.5 transition-all duration-150 group",
        isCurrentUser && !isCurrentUserPinned
          ? "bg-accent/8 border-l-2 border-l-accent"
          : isCurrentUserPinned
            ? "bg-accent/10 border-l-2 border-l-accent"
            : "hover:bg-muted/15",
        isTop3 && !isCurrentUser && "bg-secondary/4",
      )}
      data-ocid={
        isCurrentUserPinned
          ? "leaderboard.my_rank.row"
          : `leaderboard.entry.item.${index + 1}`
      }
    >
      {/* Rank */}
      <div className="w-9 flex-shrink-0 flex items-center justify-center">
        <RankBadge rank={rank} />
      </div>

      {/* Avatar */}
      <UserAvatar name={entry.displayName} isHighlighted={isCurrentUser} />

      {/* Name + tier */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              navigate({
                to: "/profile/$userId",
                params: { userId: String(entry.userId) },
              })
            }
            className={cn(
              "text-sm font-semibold truncate transition-colors hover:underline focus-visible:underline",
              isCurrentUser
                ? "text-accent"
                : isTop3
                  ? "text-foreground"
                  : "text-foreground/90",
            )}
            data-ocid={`leaderboard.entry.profile_link.${index + 1}`}
          >
            {entry.displayName}
            {isCurrentUser && (
              <span className="ml-2 text-xs font-normal text-accent/70">
                (you)
              </span>
            )}
          </button>
        </div>
        <TierBadge
          tier={entry.tier}
          size="sm"
          showIcon={false}
          className="mt-0.5"
        />
      </div>

      {/* Contributions */}
      <div className="hidden sm:flex flex-col items-end flex-shrink-0">
        <span className="text-xs text-muted-foreground">
          {formatCredits(entry.totalContributions)}
        </span>
        <span className="text-xs text-muted-foreground/60">contributions</span>
      </div>

      {/* Earnings */}
      <div className="flex flex-col items-end flex-shrink-0 min-w-[80px]">
        <span
          className={cn(
            "text-sm font-bold",
            isTop3 || isCurrentUser ? "text-secondary" : "text-foreground/80",
          )}
        >
          {formatCredits(entry.totalEarnings)}
        </span>
        <span className="text-xs text-muted-foreground/60">credits</span>
      </div>
    </motion.li>
  );
}

export function LeaderboardTable({
  entries,
  isLoading,
  currentUserId,
  currentUserEntry,
  visibleCount,
  onLoadMore,
}: LeaderboardTableProps) {
  const visible = entries.slice(0, visibleCount);
  const hasMore = entries.length > visibleCount;
  const currentUserInVisible = currentUserId
    ? visible.some((e) => e.userId === currentUserId)
    : false;
  const showPinnedCurrentUser =
    !!currentUserEntry && !!currentUserId && !currentUserInVisible;

  if (isLoading) {
    return (
      <div className="p-5 space-y-2.5" data-ocid="leaderboard.loading_state">
        {Array.from({ length: 8 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 px-6 text-center"
        data-ocid="leaderboard.empty_state"
      >
        <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
          <Trophy size={28} className="text-muted-foreground" />
        </div>
        <p className="text-base font-semibold text-foreground mb-1">
          No rankings yet
        </p>
        <p className="text-sm text-muted-foreground max-w-xs">
          Be the first to contribute data and claim the top spot on the
          leaderboard.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Table header */}
      <div className="flex items-center gap-4 px-5 py-2.5 bg-muted/20 border-b border-border">
        <div className="w-9 flex-shrink-0" />
        <div className="w-9 flex-shrink-0" />
        <p className="flex-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Contributor
        </p>
        <p className="hidden sm:block text-xs font-medium text-muted-foreground uppercase tracking-wider text-right w-24 flex-shrink-0">
          Submissions
        </p>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-right w-20 flex-shrink-0">
          Credits
        </p>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-border/60">
        <AnimatePresence>
          {visible.map((entry, idx) => (
            <EntryRow
              key={String(entry.userId)}
              entry={entry}
              isCurrentUser={String(entry.userId) === String(currentUserId)}
              index={idx}
            />
          ))}
        </AnimatePresence>
      </ul>

      {/* Load more */}
      {hasMore && (
        <div className="px-5 py-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={onLoadMore}
            data-ocid="leaderboard.load_more_button"
          >
            <ChevronDown size={14} className="mr-1.5" />
            Show more ({entries.length - visibleCount} remaining)
          </Button>
        </div>
      )}

      {/* Pinned current user */}
      {showPinnedCurrentUser && (
        <>
          <div className="px-5 py-2 border-t-2 border-dashed border-accent/30 bg-accent/5 flex items-center gap-2">
            <ListOrdered size={13} className="text-accent/70" />
            <p className="text-xs text-accent/70 font-medium">
              Your current rank
            </p>
          </div>
          <ul>
            <EntryRow
              key={String(currentUserEntry!.userId)}
              entry={currentUserEntry!}
              isCurrentUser
              index={Number(currentUserEntry!.rank) - 1}
              isCurrentUserPinned
            />
          </ul>
        </>
      )}
    </div>
  );
}
