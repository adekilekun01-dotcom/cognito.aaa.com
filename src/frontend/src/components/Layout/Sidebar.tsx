import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  CreditCard,
  Crown,
  Database,
  Download,
  FileText,
  LayoutDashboard,
  Lock,
  LogOut,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Store,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  adminOnly?: boolean;
}

const userNav: NavItem[] = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Contribute", path: "/contribute", icon: Database },
  { label: "My Stake", path: "/shareholder", icon: Crown },
  { label: "Leaderboard", path: "/leaderboard", icon: Trophy },
  { label: "Marketplace", path: "/marketplace", icon: Store },
  { label: "Credentials", path: "/credentials", icon: ShieldCheck },
  { label: "Share Credentials", path: "/credentials/share", icon: Share2 },
  { label: "Coach Portal", path: "/coach-dashboard", icon: BriefcaseBusiness },
  { label: "AI Twins", path: "/ai-twins", icon: Bot },
  { label: "Secure Vault", path: "/vault", icon: Lock },
  { label: "Billing", path: "/billing", icon: CreditCard },
  { label: "Company Portal", path: "/company-portal", icon: Building2 },
  { label: "Data Export", path: "/data-export", icon: Download },
];

const adminNav: NavItem[] = [
  { label: "Overview", path: "/admin", icon: BarChart3 },
  { label: "Users", path: "/admin/users", icon: Users },
  { label: "Contributions", path: "/admin/contributions", icon: FileText },
  { label: "CMS", path: "/admin/cms", icon: Settings },
  { label: "Marketplace", path: "/admin/marketplace", icon: Store },
  { label: "Credentials", path: "/admin/credentials", icon: ShieldCheck },
  { label: "Revenue", path: "/admin/revenue", icon: TrendingUp },
];

function NavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.path}
      data-ocid={`sidebar.${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
        isActive
          ? "bg-secondary/10 text-secondary border border-secondary/20"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
      )}
    >
      <Icon
        size={18}
        className={cn(isActive ? "text-secondary" : "text-muted-foreground")}
      />
      <span>{item.label}</span>
      {isActive && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-secondary animate-pulse-gold" />
      )}
    </Link>
  );
}

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const { profile, isAdmin, logout } = useAuth();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  return (
    <aside className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2.5" onClick={onClose}>
          <div className="w-8 h-8 rounded-lg gradient-gold-accent flex items-center justify-center">
            <Shield size={16} className="text-secondary-foreground" />
          </div>
          <span className="font-display font-semibold text-lg text-foreground">
            Cognito
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p className="px-3 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Platform
        </p>
        {userNav.map((item) => (
          <NavLink
            key={item.path}
            item={item}
            isActive={pathname === item.path}
          />
        ))}

        {isAdmin && (
          <>
            <div className="my-4 border-t border-sidebar-border" />
            <p className="px-3 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Admin
            </p>
            {adminNav.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                isActive={pathname.startsWith(item.path)}
              />
            ))}
          </>
        )}
      </nav>

      {/* User section */}
      {profile && (
        <div className="px-3 py-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/30 mb-2">
            <div className="w-8 h-8 rounded-full gradient-blue-accent flex items-center justify-center text-xs font-semibold text-accent-foreground">
              {profile.displayName.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {profile.displayName}
              </p>
              <p className="text-xs text-muted-foreground">Shareholder</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            data-ocid="sidebar.logout_button"
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </aside>
  );
}
