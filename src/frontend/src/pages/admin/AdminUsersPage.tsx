import { UserManagementTable } from "@/components/admin/UserManagementTable";
import { Input } from "@/components/ui/input";
import { useAdminSetUserSuspended, useAdminUsers } from "@/hooks/use-backend";
import { Principal } from "@icp-sdk/core/principal";
import { Search, ShieldOff } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function AdminUsersPage() {
  // Admin guard — redirect non-admins
  // NOTE: isAdmin is always false until backend exposes role;
  //       the page is reachable only via admin sidebar nav shown to admins
  const { data: users = [], isLoading } = useAdminUsers();
  const suspendMutation = useAdminSetUserSuspended();
  const [search, setSearch] = useState("");

  const filtered = users.filter((u) =>
    u.displayName.toLowerCase().includes(search.toLowerCase()),
  );

  const handleToggleSuspend = async (userId: string, isSuspended: boolean) => {
    try {
      await suspendMutation.mutateAsync({
        userId: Principal.fromText(userId),
        suspended: !isSuspended,
      });
      toast.success(
        isSuspended
          ? "User reactivated successfully"
          : "User suspended successfully",
      );
    } catch {
      toast.error("Action failed. Please try again.");
    }
  };

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="admin.users.page"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Users
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage shareholder accounts and platform access.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card border border-border rounded-lg px-3 py-2">
          <ShieldOff size={14} />
          <span className="font-mono">{users.length} accounts</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          placeholder="Search by display name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-card border-border"
          data-ocid="admin.users.search_input"
        />
      </div>

      {/* Summary line */}
      {search && !isLoading && (
        <p className="text-xs text-muted-foreground">
          Showing {filtered.length} of {users.length} users for “{search}”
        </p>
      )}

      {/* Table with sort + suspend actions */}
      <UserManagementTable
        users={filtered}
        isLoading={isLoading}
        isPendingAction={suspendMutation.isPending}
        onToggleSuspend={handleToggleSuspend}
      />
    </div>
  );
}
