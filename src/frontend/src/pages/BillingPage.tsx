import type { BillingRecord, StripeCustomerPublic } from "@/backend";
import { BillingRecordStatus } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreatePortalSession,
  useGetMyBillingHistory,
  useGetMyPaymentMethod,
} from "@/hooks/use-backend";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  Receipt,
  RefreshCw,
  Wallet,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatAmount(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function subscriptionLabel(type: string): string {
  const map: Record<string, string> = {
    userVault: "Secure Vault",
    coachVault: "Coach Vault",
    aiTwin: "AI Twin Subscription",
    clientSeat: "Client Seat Fee",
  };
  return map[type] ?? type;
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: BillingRecordStatus | string }) {
  switch (status) {
    case BillingRecordStatus.paid:
      return (
        <Badge
          className="gap-1.5 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
          data-ocid="billing.status_badge.paid"
        >
          <CheckCircle2 size={10} />
          Paid
        </Badge>
      );
    case BillingRecordStatus.pending:
      return (
        <Badge
          className="gap-1.5 bg-secondary/15 text-secondary border-secondary/30 hover:bg-secondary/20"
          data-ocid="billing.status_badge.pending"
        >
          <Clock size={10} />
          Pending
        </Badge>
      );
    case BillingRecordStatus.failed:
      return (
        <Badge
          className="gap-1.5 bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20"
          data-ocid="billing.status_badge.failed"
        >
          <XCircle size={10} />
          Failed
        </Badge>
      );
    case BillingRecordStatus.refunded:
      return (
        <Badge
          className="gap-1.5 bg-accent/15 text-accent border-accent/30 hover:bg-accent/20"
          data-ocid="billing.status_badge.refunded"
        >
          <RefreshCw size={10} />
          Refunded
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="text-muted-foreground">
          {status}
        </Badge>
      );
  }
}

// ─── Payment Method Card ──────────────────────────────────────────────────────

function PaymentMethodSection() {
  const { data: method, isLoading } = useGetMyPaymentMethod();
  const portalMutation = useCreatePortalSession();

  function handleManagePayment() {
    const returnUrl = window.location.href;
    portalMutation.mutate(returnUrl, {
      onSuccess: (url) => {
        if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
        } else {
          toast.error("Could not open billing portal.");
        }
      },
      onError: () => toast.error("Failed to open billing portal."),
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
    >
      <Card
        className="overflow-hidden border-border/50 bg-card"
        data-ocid="billing.payment_method.card"
      >
        <div className="flex items-center gap-2.5 border-b border-border/50 px-6 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10">
            <CreditCard size={15} className="text-secondary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Payment Method
            </h2>
            <p className="text-xs text-muted-foreground">
              Manage your billing details
            </p>
          </div>
        </div>

        <div className="px-6 py-5">
          {isLoading ? (
            <div
              className="space-y-2"
              data-ocid="billing.payment_method.loading_state"
            >
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          ) : method ? (
            <PaymentMethodDisplay method={method} />
          ) : (
            <div
              className="flex items-center gap-3 rounded-lg border border-dashed border-border/50 bg-muted/10 px-4 py-4"
              data-ocid="billing.payment_method.empty_state"
            >
              <AlertCircle
                size={16}
                className="text-muted-foreground flex-shrink-0"
              />
              <p className="text-sm text-muted-foreground">
                No payment method on file. Add one to activate subscriptions.
              </p>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleManagePayment}
            disabled={portalMutation.isPending}
            className="mt-4 gap-2 border-secondary/30 text-secondary hover:bg-secondary/10"
            data-ocid="billing.payment_method.manage_button"
          >
            {portalMutation.isPending ? (
              <RefreshCw size={13} className="animate-spin" />
            ) : (
              <ExternalLink size={13} />
            )}
            Manage Payment Method
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function PaymentMethodDisplay({ method }: { method: StripeCustomerPublic }) {
  const brandIcon = <CreditCard size={20} className="text-secondary" />;
  const expiryStr = `${String(method.expMonth).padStart(2, "0")}/${String(method.expYear).slice(-2)}`;
  const isExpired =
    new Date() >
    new Date(Number(method.expYear), Number(method.expMonth) - 1, 28);

  return (
    <div
      className="flex items-center gap-4"
      data-ocid="billing.payment_method.details"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/50 bg-muted/20">
        {brandIcon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground capitalize">
          {method.brand} •••• {method.last4}
        </p>
        <p
          className={`text-xs mt-0.5 ${
            isExpired ? "text-destructive" : "text-muted-foreground"
          }`}
        >
          Expires {expiryStr}
          {isExpired && " · Expired"}
        </p>
      </div>
      <Badge
        className={`text-xs ${
          method.billingStatus === "active"
            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
            : method.billingStatus === "past_due"
              ? "bg-secondary/15 text-secondary border-secondary/30"
              : "bg-destructive/15 text-destructive border-destructive/30"
        }`}
        data-ocid="billing.payment_method.status_badge"
      >
        {method.billingStatus.replace("_", " ")}
      </Badge>
    </div>
  );
}

// ─── Billing History Table ─────────────────────────────────────────────────────

function BillingHistorySection() {
  const { data: records = [], isLoading } = useGetMyBillingHistory();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
    >
      <Card
        className="overflow-hidden border-border/50 bg-card"
        data-ocid="billing.history.card"
      >
        <div className="flex items-center gap-2.5 border-b border-border/50 px-6 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
            <Receipt size={15} className="text-accent" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Billing History
            </h2>
            <p className="text-xs text-muted-foreground">
              {records.length} transaction{records.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {isLoading ? (
          <div
            className="divide-y divide-border/30"
            data-ocid="billing.history.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-40 flex-1" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            ))}
          </div>
        ) : records.length === 0 ? (
          <div
            className="flex flex-col items-center gap-3 px-6 py-16 text-center"
            data-ocid="billing.history.empty_state"
          >
            <Receipt size={32} className="text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              No billing records yet. Transactions will appear here once you
              subscribe.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/30">
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Description
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border/20">
                {records.map((record, i) => (
                  <BillingRow key={record.id} record={record} index={i + 1} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </motion.div>
  );
}

function BillingRow({
  record,
  index,
}: {
  record: BillingRecord;
  index: number;
}) {
  return (
    <tr
      className="transition-colors hover:bg-muted/10"
      data-ocid={`billing.history.item.${index}`}
    >
      <td className="px-6 py-3.5">
        <span className="text-xs text-muted-foreground">
          {formatTimestamp(record.timestamp)}
        </span>
      </td>
      <td className="px-4 py-3.5">
        <p className="font-medium text-foreground text-sm">
          {subscriptionLabel(record.subscriptionType)}
        </p>
        <p className="text-xs text-muted-foreground font-mono">
          #{record.stripeChargeId.slice(0, 14)}…
        </p>
      </td>
      <td className="px-4 py-3.5 text-right">
        <span className="font-mono font-semibold text-secondary tabular-nums">
          {formatAmount(record.amount)}
        </span>
      </td>
      <td className="px-4 py-3.5 text-center">
        <StatusBadge status={record.status} />
      </td>
      <td className="px-4 py-3.5 text-right">
        {record.status === BillingRecordStatus.paid && (
          <button
            type="button"
            className="rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-muted/50 hover:text-secondary"
            aria-label="Download receipt"
            data-ocid={`billing.history.download_button.${index}`}
            onClick={() =>
              toast.info("Receipt download coming soon.", {
                description:
                  "Your billing records are stored securely on-chain.",
              })
            }
          >
            <Download size={14} />
          </button>
        )}
      </td>
    </tr>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-background" data-ocid="billing.page">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-secondary/20 bg-card px-6 py-7 sm:px-8"
          data-ocid="billing.header.card"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/5 blur-3xl" />
          <div className="relative flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/15 border border-secondary/30">
                  <Wallet size={17} className="text-secondary" />
                </div>
                <h1 className="font-display text-2xl font-bold text-foreground">
                  Billing &amp; Subscriptions
                </h1>
              </div>
              <p className="text-sm text-muted-foreground max-w-lg">
                Manage your active plans, review transaction history, and update
                your payment method — all from one place.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          data-ocid="billing.quick_links.section"
        >
          {[
            {
              label: "Secure Vault",
              path: "/vault",
              icon: Wallet,
              color: "secondary",
            },
            {
              label: "AI Twins",
              path: "/ai-twins",
              icon: ArrowUpRight,
              color: "accent",
            },
            {
              label: "Coach Portal",
              path: "/coach-dashboard",
              icon: ArrowUpRight,
              color: "secondary",
            },
          ].map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="flex items-center gap-3 rounded-lg border border-border/50 bg-card px-4 py-3 text-sm font-medium text-muted-foreground transition-smooth hover:border-secondary/30 hover:text-foreground"
              data-ocid={`billing.quick_link.${link.label.toLowerCase().replace(" ", "_")}.link`}
            >
              <link.icon size={15} className="text-secondary flex-shrink-0" />
              {link.label}
              <ArrowUpRight size={12} className="ml-auto" />
            </a>
          ))}
        </motion.div>

        <Separator className="bg-border/30" />

        {/* Payment Method */}
        <PaymentMethodSection />

        {/* Billing History */}
        <BillingHistorySection />
      </div>
    </div>
  );
}
