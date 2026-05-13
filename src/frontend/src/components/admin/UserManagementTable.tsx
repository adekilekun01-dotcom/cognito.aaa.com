import { TierBadge } from "@/components/ui/TierBadge";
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
import { Skeleton } from "@/components/ui/skeleton";
import type { UserProfilePublic } from "@/types";
import { formatCredits, formatDate } from "@/types";
import { ArrowUpDown, Ban, CheckCircle2 } from "lucide-react";
import { useState } from "react";

type SortKey = "earnings" | "contributions" | "approved" | null;
type SortDir = "asc" | "desc";

interface UserManagementTableProps {
  users: UserProfilePublic[];
  isLoading: boolean;
  isPendingAction: boolean;
  onToggleSuspend: (userId: string, isSuspended: boolean) => void;
}

export function UserManagementTable({
  users,
  isLoading,
  isPendingAction,
  onToggleSuspend,
}: UserManagementTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sorted = [...users].sort((a, b) => {
    if (!sortKey) return 0;
    let aVal: bigint;
    let bVal: bigint;
    if (sortKey === "earnings") {
      aVal = a.totalEarnings;
      bVal = b.totalEarnings;
    } else if (sortKey === "contributions") {
      aVal = a.contributionCount;
      bVal = b.contributionCount;
    } else {
      aVal = a.approvedContributions;
      bVal = b.approvedContributions;
    }
    return sortDir === "desc" ? (aVal > bVal ? -1 : 1) : aVal < bVal ? -1 : 1;
  });

  function SortButton({
    label,
    colKey,
  }: {
    label: string;
    colKey: SortKey;
  }) {
    return (
      <button
        type="button"
        onClick={() => handleSort(colKey)}
        className="flex items-center gap-1 group hover:text-foreground transition-smooth"
        data-ocid={`admin.users.sort.${colKey}`}
      >
        {label}
        <ArrowUpDown
          size={12}
          className={`${
            sortKey === colKey
              ? "text-secondary"
              : "text-muted-foreground/50 group-hover:text-muted-foreground"
          }`}
        />
      </button>
    );
  }

  return (
    <div
      className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden"
      data-ocid="admin.users.table"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/20">
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                User
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Tier
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <SortButton label="Contributions" colKey="contributions" />
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <SortButton label="Approved" colKey="approved" />
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <SortButton label="Earnings" colKey="earnings" />
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Joined
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
                <tr key={`sk-${i}`} className="border-b border-border">
                  <td colSpan={8} className="px-4 py-4">
                    <Skeleton className="h-6" />
                  </td>
                </tr>
              ))
            ) : sorted.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-12 text-center"
                  data-ocid="admin.users.empty_state"
                >
                  <p className="text-sm text-muted-foreground">
                    No users found.
                  </p>
                </td>
              </tr>
            ) : (
              sorted.map((user, idx) => (
                <tr
                  key={String(user.id)}
                  className={`border-b border-border transition-smooth ${
                    user.isSuspended
                      ? "bg-destructive/5 hover:bg-destructive/8"
                      : "hover:bg-muted/20"
                  }`}
                  data-ocid={`admin.users.row.${idx + 1}`}
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                          user.isSuspended
                            ? "bg-destructive/20 text-destructive"
                            : "gradient-blue-accent text-accent-foreground"
                        }`}
                      >
                        {user.displayName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {user.displayName}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {user.id.toString().slice(0, 16)}…
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <TierBadge tier={user.tier} size="sm" />
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-foreground">
                    {formatCredits(user.contributionCount)}
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-foreground">
                    {formatCredits(user.approvedContributions)}
                  </td>
                  <td className="px-4 py-4 text-right font-bold text-secondary">
                    {formatCredits(user.totalEarnings)}
                    <span className="text-xs font-normal text-muted-foreground ml-1">
                      cr
                    </span>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground text-xs">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-4 py-4">
                    {user.isSuspended ? (
                      <span className="px-2 py-0.5 bg-destructive/10 text-destructive text-xs rounded-full font-medium border border-destructive/20">
                        Suspended
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full font-medium border border-accent/20">
                        Active
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    {user.isSuspended ? (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={isPendingAction}
                            data-ocid={`admin.users.unsuspend_button.${idx + 1}`}
                            className="text-accent hover:text-accent/80 hover:bg-accent/10"
                          >
                            <CheckCircle2 size={14} className="mr-1" />
                            Reactivate
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent
                          className="bg-card border-border"
                          data-ocid="admin.users.unsuspend_dialog"
                        >
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-foreground">
                              Reactivate {user.displayName}?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                              This will restore the user's access to the Cognito
                              platform. They can resume contributing data.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel
                              className="bg-muted/30"
                              data-ocid="admin.users.unsuspend_cancel_button"
                            >
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() =>
                                onToggleSuspend(
                                  user.id.toString(),
                                  user.isSuspended,
                                )
                              }
                              className="bg-accent text-accent-foreground hover:bg-accent/90"
                              data-ocid="admin.users.unsuspend_confirm_button"
                            >
                              Reactivate
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    ) : (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={isPendingAction}
                            data-ocid={`admin.users.suspend_button.${idx + 1}`}
                            className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                          >
                            <Ban size={14} className="mr-1" />
                            Suspend
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent
                          className="bg-card border-border"
                          data-ocid="admin.users.suspend_dialog"
                        >
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-foreground">
                              Suspend {user.displayName}?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                              This user will lose access to the platform
                              immediately. You can reactivate them at any time.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel
                              className="bg-muted/30"
                              data-ocid="admin.users.suspend_cancel_button"
                            >
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() =>
                                onToggleSuspend(
                                  user.id.toString(),
                                  user.isSuspended,
                                )
                              }
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              data-ocid="admin.users.suspend_confirm_button"
                            >
                              Suspend Account
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
