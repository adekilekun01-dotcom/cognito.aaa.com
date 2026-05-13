import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Link, Outlet } from "@tanstack/react-router";
import { Menu, Shield, X } from "lucide-react";
import { useState } from "react";

export function LandingLayout() {
  const { isAuthenticated, login } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "cognito.app";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Nav */}
      <header className="h-16 bg-card border-b border-border flex items-center px-6 shadow-subtle sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg gradient-gold-accent flex items-center justify-center">
            <Shield size={16} className="text-secondary-foreground" />
          </div>
          <span className="font-display font-semibold text-lg text-foreground">
            Cognito
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 ml-10">
          <a
            href="#how-it-works"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="nav.how_it_works_link"
          >
            How It Works
          </a>
          <a
            href="#value-props"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="nav.why_link"
          >
            Why Cognito
          </a>
          <a
            href="#stats"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="nav.platform_link"
          >
            Platform
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button
                size="sm"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                data-ocid="landing.dashboard_button"
              >
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <Button
              size="sm"
              onClick={login}
              data-ocid="landing.signin_button"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
            >
              Sign In
            </Button>
          )}
          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden ml-2 p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
            data-ocid="nav.mobile_menu_toggle"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-b border-border px-6 py-4 flex flex-col gap-3 z-40">
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth py-1 text-left"
            onClick={() => {
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" });
              setMobileOpen(false);
            }}
          >
            How It Works
          </button>
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth py-1 text-left"
            onClick={() => {
              document
                .getElementById("value-props")
                ?.scrollIntoView({ behavior: "smooth" });
              setMobileOpen(false);
            }}
          >
            Why Cognito
          </button>
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth py-1 text-left"
            onClick={() => {
              document
                .getElementById("stats")
                ?.scrollIntoView({ behavior: "smooth" });
              setMobileOpen(false);
            }}
          >
            Platform
          </button>
        </div>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-card border-t border-border px-6 py-10 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded gradient-gold-accent flex items-center justify-center">
                <Shield size={13} className="text-secondary-foreground" />
              </div>
              <span className="text-base font-display font-semibold text-foreground">
                Cognito
              </span>
            </div>
            <nav className="flex items-center gap-6 flex-wrap">
              {(["About", "Terms", "Support"] as const).map((link) => (
                <a
                  key={link}
                  href={`/${link.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {link}
                </a>
              ))}
            </nav>
            {!isAuthenticated && (
              <Button
                size="sm"
                onClick={login}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                data-ocid="footer.signin_button"
              >
                Get Started
              </Button>
            )}
          </div>
          <div className="border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              © {year} Cognito. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
