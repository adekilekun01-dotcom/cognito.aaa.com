import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { getTierLabel } from "@/types";
import { Link } from "@tanstack/react-router";
import { Bell, Menu, Shield } from "lucide-react";

interface TopbarProps {
  onMenuClick?: () => void;
  title?: string;
}

export function Topbar({ onMenuClick, title }: TopbarProps) {
  const { profile, isAuthenticated, login } = useAuth();

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-4 md:px-6 gap-4 shadow-subtle z-10 relative">
      {onMenuClick && (
        <button
          type="button"
          onClick={onMenuClick}
          data-ocid="topbar.menu_button"
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
      )}

      {title && (
        <h1 className="text-lg font-display font-semibold text-foreground">
          {title}
        </h1>
      )}

      <div className="flex-1" />

      {isAuthenticated && profile ? (
        <div className="flex items-center gap-3">
          <button
            type="button"
            data-ocid="topbar.notifications_button"
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth relative"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/30 border border-border">
            <div className="w-7 h-7 rounded-full gradient-blue-accent flex items-center justify-center text-xs font-semibold text-accent-foreground">
              {profile.displayName.slice(0, 2).toUpperCase()}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground leading-tight">
                {profile.displayName}
              </p>
              <p className="text-xs text-secondary">
                {getTierLabel(profile.tier)} Shareholder
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Link to="/">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-gold-accent flex items-center justify-center">
                <Shield size={15} className="text-secondary-foreground" />
              </div>
              <span className="font-display font-semibold text-foreground hidden sm:block">
                Cognito
              </span>
            </div>
          </Link>
          <Button
            size="sm"
            onClick={login}
            data-ocid="topbar.login_button"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            Sign In
          </Button>
        </div>
      )}
    </header>
  );
}
