import { AdminStatsBar } from "@/components/admin/AdminStatsBar";
import { Button } from "@/components/ui/button";
import {
  useAdminCompanyRequests,
  useAdminCredentialClaims,
  useAdminPendingQueue,
  useIsStripeConfigured,
  usePlatformStats,
  useSetStripeConfiguration,
} from "@/hooks/use-backend";
import { CredentialClaimStatus, formatDate } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Loader2,
  Settings,
  Shield,
  ShieldAlert,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const quickNavItems = [
  {
    label: "Manage Users",
    desc: "Suspend, review, and manage shareholder accounts",
    path: "/admin/users" as const,
    icon: Users,
    accent: "blue",
  },
  {
    label: "Review Contributions",
    desc: "Approve or reject pending data submissions",
    path: "/admin/contributions" as const,
    icon: FileText,
    accent: "gold",
  },
  {
    label: "Content CMS",
    desc: "Manage categories, reward rates, and messaging",
    path: "/admin/cms" as const,
    icon: Settings,
    accent: "none",
  },
  {
    label: "Data Marketplace",
    desc: "Review company data requests and approve offers",
    path: "/admin/marketplace" as const,
    icon: Shield,
    accent: "blue",
  },
  {
    label: "Credentials",
    desc: "Verify user credential claims for the ZKP system",
    path: "/admin/credentials" as const,
    icon: Award,
    accent: "gold",
  },
] as const;

export default function AdminOverviewPage() {
  const { data: stats, isLoading } = usePlatformStats();
  const { data: pending = [] } = useAdminPendingQueue();
  const { data: companyRequests = [] } = useAdminCompanyRequests("pending");
  const { data: credentialClaims = [] } = useAdminCredentialClaims(
    CredentialClaimStatus.pending,
  );
  const navigate = useNavigate();

  // Stripe configuration state
  const { data: stripeConfigured = false } = useIsStripeConfigured();
  const setStripeConfig = useSetStripeConfiguration();
  const [secretKey, setSecretKey] = useState("");
  const [stripeError, setStripeError] = useState<string | null>(null);
  const [stripeSuccess, setStripeSuccess] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);

  async function handleSaveStripe(e: React.FormEvent) {
    e.preventDefault();
    setStripeError(null);
    setStripeSuccess(false);
    if (!secretKey.trim()) {
      setStripeError("Secret key is required.");
      return;
    }
    try {
      const result = await setStripeConfig.mutateAsync({
        secretKey: secretKey.trim(),
        allowedCountries: [],
      });
      if (result.__kind__ === "err") {
        setStripeError(result.err);
      } else {
        setStripeSuccess(true);
        setSecretKey("");

        toast.success("Stripe keys saved securely on-chain.");
      }
    } catch (err) {
      setStripeError(err instanceof Error ? err.message : "Unknown error");
    }
  }

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      data-ocid="admin.overview.page"
    >
      {/* Page header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Admin Overview
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Platform health and pending actions at a glance.
        </p>
      </div>

      {/* Stats row */}
      <AdminStatsBar stats={stats} isLoading={isLoading} />

      {/* Marketplace + Credential pending badges */}
      {(companyRequests.length > 0 || credentialClaims.length > 0) && (
        <div className="flex flex-wrap gap-3">
          {companyRequests.length > 0 && (
            <Link to="/admin/marketplace">
              <button
                type="button"
                className="flex items-center gap-2 px-3 py-2 bg-accent/10 border border-accent/20 rounded-lg text-xs text-accent font-medium hover:bg-accent/15 transition-smooth"
                data-ocid="admin.overview.marketplace_pending_badge"
              >
                <Shield size={13} />
                {companyRequests.length} pending company request
                {companyRequests.length !== 1 ? "s" : ""}
                <ArrowRight size={11} />
              </button>
            </Link>
          )}
          {credentialClaims.length > 0 && (
            <Link to="/admin/credentials">
              <button
                type="button"
                className="flex items-center gap-2 px-3 py-2 bg-secondary/10 border border-secondary/20 rounded-lg text-xs text-secondary font-medium hover:bg-secondary/15 transition-smooth"
                data-ocid="admin.overview.credentials_pending_badge"
              >
                <Award size={13} />
                {credentialClaims.length} pending credential claim
                {credentialClaims.length !== 1 ? "s" : ""}
                <ArrowRight size={11} />
              </button>
            </Link>
          )}
        </div>
      )}

      {/* Quick nav */}
      <div>
        <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
          Quick Access
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickNavItems.map((item, i) => (
            <motion.button
              key={item.path}
              type="button"
              onClick={() => navigate({ to: item.path })}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.3, duration: 0.35 }}
              className="bg-card border border-border rounded-xl p-5 text-left hover:border-secondary/30 hover:shadow-premium group transition-smooth"
              data-ocid={`admin.overview.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                  item.accent === "blue"
                    ? "gradient-blue-accent"
                    : item.accent === "gold"
                      ? "gradient-gold-accent"
                      : "bg-muted/50"
                }`}
              >
                <item.icon
                  size={16}
                  className={
                    item.accent === "blue"
                      ? "text-accent-foreground"
                      : item.accent === "gold"
                        ? "text-secondary-foreground"
                        : "text-muted-foreground"
                  }
                />
              </div>
              <p className="font-semibold text-sm text-foreground group-hover:text-secondary transition-smooth">
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">
                {item.desc}
              </p>
              <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground group-hover:text-secondary transition-smooth">
                <span>Go to {item.label}</span>
                <ArrowRight size={12} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Stripe Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="bg-card border border-border rounded-xl shadow-subtle"
        data-ocid="admin.stripe.panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-blue-accent flex items-center justify-center">
              <CreditCard size={15} className="text-accent-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground leading-none">
                Stripe Configuration
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Payment processing credentials
              </p>
            </div>
          </div>
          {/* Status badge */}
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
              stripeConfigured
                ? "bg-accent/10 text-accent border-accent/25"
                : "bg-secondary/10 text-secondary border-secondary/25"
            }`}
            data-ocid="admin.stripe.status_badge"
          >
            {stripeConfigured ? (
              <>
                <CheckCircle2 size={11} />
                Configured
              </>
            ) : (
              <>
                <AlertTriangle size={11} />
                Not Configured
              </>
            )}
          </span>
        </div>

        {/* Body */}
        <div className="px-5 py-5 space-y-5">
          {/* Warning notice */}
          <div className="flex items-start gap-2.5 px-3.5 py-3 bg-secondary/5 border border-secondary/15 rounded-lg">
            <ShieldAlert size={14} className="text-secondary mt-0.5 shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your Stripe keys are stored{" "}
              <span className="text-foreground font-medium">
                securely on-chain
              </span>
              . Never share these keys publicly or commit them to version
              control.
            </p>
          </div>

          <form
            onSubmit={handleSaveStripe}
            className="space-y-4"
            data-ocid="admin.stripe.form"
          >
            {/* Secret Key */}
            <div className="space-y-1.5">
              <label
                htmlFor="stripe-secret"
                className="block text-xs font-semibold text-accent uppercase tracking-wider"
              >
                Stripe Secret Key
              </label>
              <div className="relative">
                <input
                  id="stripe-secret"
                  type={showSecretKey ? "text" : "password"}
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="sk_live_••••••••••••••••••••••••"
                  autoComplete="off"
                  className="w-full bg-background border border-border rounded-lg px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-smooth pr-10"
                  data-ocid="admin.stripe.secret_key_input"
                />
                <button
                  type="button"
                  onClick={() => setShowSecretKey((p) => !p)}
                  aria-label={
                    showSecretKey ? "Hide secret key" : "Show secret key"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  data-ocid="admin.stripe.toggle_secret_key"
                >
                  {showSecretKey ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Error / success feedback */}
            {stripeError && (
              <div
                className="flex items-center gap-2 px-3.5 py-2.5 bg-destructive/10 border border-destructive/25 rounded-lg"
                data-ocid="admin.stripe.error_state"
              >
                <AlertTriangle
                  size={13}
                  className="text-destructive shrink-0"
                />
                <p className="text-xs text-destructive">{stripeError}</p>
              </div>
            )}
            {stripeSuccess && (
              <div
                className="flex items-center gap-2 px-3.5 py-2.5 bg-accent/10 border border-accent/25 rounded-lg"
                data-ocid="admin.stripe.success_state"
              >
                <CheckCircle2 size={13} className="text-accent shrink-0" />
                <p className="text-xs text-accent">
                  Stripe keys saved successfully.
                </p>
              </div>
            )}

            <div className="flex justify-end pt-1">
              <Button
                type="submit"
                disabled={setStripeConfig.isPending}
                className="gradient-blue-accent text-accent-foreground border-0 hover:opacity-90 transition-smooth"
                data-ocid="admin.stripe.save_button"
              >
                {setStripeConfig.isPending ? (
                  <>
                    <Loader2 size={14} className="animate-spin mr-1.5" />
                    Saving…
                  </>
                ) : (
                  <>
                    <KeyRound size={14} className="mr-1.5" />
                    Save Keys
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </motion.div>

      {/* Pending queue preview */}
      <div className="bg-card border border-border rounded-xl shadow-subtle">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-secondary" />
            <h2 className="font-semibold text-foreground">
              Pending Review Queue
            </h2>
            {pending.length > 0 && (
              <span className="px-2 py-0.5 bg-destructive/10 text-destructive text-xs font-semibold rounded-full border border-destructive/20">
                {pending.length}
              </span>
            )}
          </div>
          <Link to="/admin/contributions">
            <Button
              variant="ghost"
              size="sm"
              data-ocid="admin.overview.review_all_button"
              className="text-accent text-xs hover:text-accent/80"
            >
              Review All
              <ArrowRight size={12} className="ml-1" />
            </Button>
          </Link>
        </div>

        {pending.length === 0 ? (
          <div
            className="p-10 text-center"
            data-ocid="admin.pending.empty_state"
          >
            <CheckCircle2 size={32} className="text-accent mx-auto mb-3" />
            <p className="text-sm font-medium text-foreground mb-1">
              All caught up!
            </p>
            <p className="text-xs text-muted-foreground">
              No pending contributions to review.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {pending.slice(0, 5).map((c, idx) => (
              <li
                key={c.id}
                className="px-5 py-4 flex items-center gap-4"
                data-ocid={`admin.pending.item.${idx + 1}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">
                    {c.content.slice(0, 100)}
                    {c.content.length > 100 ? "\u2026" : ""}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Submitted {formatDate(c.createdAt)}
                  </p>
                </div>
                <Link to="/admin/contributions">
                  <Button
                    variant="outline"
                    size="sm"
                    data-ocid={`admin.pending.review_button.${idx + 1}`}
                    className="border-border hover:border-secondary/40 hover:text-secondary"
                  >
                    Review
                  </Button>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
