import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  type PlatformRevenue,
  useAdminCompanyRequests,
  usePlatformRevenue,
} from "@/hooks/use-backend";
import {
  AlertCircle,
  BarChart3,
  Building2,
  DollarSign,
  Receipt,
  RefreshCw,
  TrendingUp,
  Zap,
} from "lucide-react";
import React from "react";

const REVENUE_COLORS = [
  "bg-secondary",
  "bg-accent",
  "bg-primary/60",
  "bg-secondary/60",
  "bg-accent/60",
];

// ─── Local types ─────────────────────────────────────────────────────────────
interface StreamRow {
  label: string;
  value: number;
  note: string;
  trend: string;
}
interface CompanyStatusRow {
  label: string;
  count: number;
  color: string;
}
interface BillingRecord {
  id: string;
  date: string;
  subscriberType: string;
  subscriptionType: string;
  amount: number;
  status: "paid" | "failed" | "refunded";
}
interface SubHealthType {
  label: string;
  count: number;
  color: string;
}
interface SubscriptionHealth {
  totalActive: number;
  newThisMonth: number;
  cancellationsThisMonth: number;
  churnRate: number;
  renewalRate: number;
  byType: SubHealthType[];
}

const DEFAULT_SUB_HEALTH: SubscriptionHealth = {
  totalActive: 0,
  newThisMonth: 0,
  cancellationsThisMonth: 0,
  churnRate: 0,
  renewalRate: 0,
  byType: [],
};

const MOCK_BILLING_RECORDS: BillingRecord[] = [
  {
    id: "b1",
    date: "May 1, 2026",
    subscriberType: "Coach",
    subscriptionType: "Coach SaaS",
    amount: 99,
    status: "paid",
  },
  {
    id: "b2",
    date: "May 1, 2026",
    subscriberType: "Business",
    subscriptionType: "AI Twin Subscription",
    amount: 50,
    status: "paid",
  },
  {
    id: "b3",
    date: "May 1, 2026",
    subscriberType: "User",
    subscriptionType: "Vault Subscription",
    amount: 4.99,
    status: "paid",
  },
  {
    id: "b4",
    date: "Apr 28, 2026",
    subscriberType: "Business",
    subscriptionType: "AI Twin Subscription",
    amount: 50,
    status: "paid",
  },
  {
    id: "b5",
    date: "Apr 25, 2026",
    subscriberType: "Coach",
    subscriptionType: "Client Seat Fee",
    amount: 10,
    status: "paid",
  },
  {
    id: "b6",
    date: "Apr 22, 2026",
    subscriberType: "User",
    subscriptionType: "Vault Subscription",
    amount: 4.99,
    status: "failed",
  },
  {
    id: "b7",
    date: "Apr 20, 2026",
    subscriberType: "Business",
    subscriptionType: "Marketplace Fee",
    amount: 35.25,
    status: "paid",
  },
  {
    id: "b8",
    date: "Apr 18, 2026",
    subscriberType: "User",
    subscriptionType: "Vault Subscription",
    amount: 4.99,
    status: "refunded",
  },
];

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = "gold",
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
  accent?: "gold" | "blue" | "warn" | "green";
}) {
  const iconBg =
    accent === "blue"
      ? "bg-accent/20 text-accent"
      : accent === "warn"
        ? "bg-destructive/20 text-destructive"
        : accent === "green"
          ? "bg-accent/20 text-accent"
          : "gradient-gold-accent text-secondary-foreground";
  const valColor =
    accent === "blue"
      ? "text-accent"
      : accent === "warn"
        ? "text-destructive"
        : accent === "green"
          ? "text-accent"
          : "text-secondary";
  return (
    <Card className="bg-card border-border">
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {label}
            </p>
            <p className={`text-2xl font-bold ${valColor}`}>{value}</p>
            {sub && (
              <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
            )}
          </div>
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}
          >
            <Icon size={18} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CompanyMetricRow({
  label,
  value,
  icon: Icon,
}: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-muted/20 border border-border">
      <div className="flex items-center gap-2">
        <Icon size={14} className="text-muted-foreground" />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="text-sm font-semibold text-secondary">{value}</span>
    </div>
  );
}

function StatusBadge({ status }: { status: "paid" | "failed" | "refunded" }) {
  const cls =
    status === "paid"
      ? "border-accent/40 text-accent bg-accent/10"
      : status === "failed"
        ? "border-destructive/40 text-destructive bg-destructive/10"
        : "border-secondary/40 text-secondary bg-secondary/10";
  return (
    <Badge variant="outline" className={`text-xs ${cls}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

export default function AdminRevenuePage() {
  const { data: revenue, isLoading } = usePlatformRevenue() as {
    data: PlatformRevenue | null | undefined;
    isLoading: boolean;
  };
  const { data: companyRequests } = useAdminCompanyRequests();

  // Derive company portal metrics from requests
  const companyMetrics = React.useMemo(() => {
    if (!companyRequests)
      return { active: 0, pending: 0, suspended: 0, totalLeaseSpend: 0 };
    const active = companyRequests.filter(
      (r) => r.status === "approved",
    ).length;
    const pending = companyRequests.filter(
      (r) => r.status === "pending",
    ).length;
    const suspended = companyRequests.filter(
      (r) => r.status === "rejected",
    ).length;
    const totalLeaseSpend = companyRequests
      .filter((r) => r.status === "approved")
      .reduce((s, r) => s + Number(r.monthlyPriceCredits) / 100, 0);
    return { active, pending, suspended, totalLeaseSpend };
  }, [companyRequests]);

  // Simulated subscription health (extends backend data with realistic mock)
  const subHealth: SubscriptionHealth = React.useMemo(() => {
    if (!revenue) return DEFAULT_SUB_HEALTH;
    const aiTwin = revenue.aiTwinSubscriberCount;
    const vault = revenue.vaultSubscriberCount;
    const coach = revenue.activeCoachCount;
    const totalActive = aiTwin + vault + coach;
    return {
      totalActive,
      newThisMonth: Math.round(totalActive * 0.12),
      cancellationsThisMonth: Math.round(totalActive * 0.03),
      churnRate: 3.1,
      renewalRate: 94.7,
      byType: [
        { label: "AI Twin", count: aiTwin, color: "bg-accent" },
        { label: "Vault", count: vault, color: "bg-secondary" },
        { label: "Coach SaaS", count: coach, color: "bg-accent/60" },
      ],
    };
  }, [revenue]);

  // Mock billing records derived from recentTransactions + synthetic entries
  const billingRecords: BillingRecord[] = React.useMemo(() => {
    const base: BillingRecord[] = (revenue?.recentTransactions ?? []).map(
      (t) => ({
        id: t.id,
        date: t.timestamp,
        subscriberType: "Company",
        subscriptionType: t.type,
        amount: t.amount,
        status: "paid" as const,
      }),
    );
    if (base.length < 5) {
      base.push(...MOCK_BILLING_RECORDS);
    }
    return base.slice(0, 20);
  }, [revenue]);

  return (
    <div className="space-y-8" data-ocid="admin.revenue.page">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg gradient-gold-accent flex items-center justify-center">
            <DollarSign size={18} className="text-secondary-foreground" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Platform Revenue
          </h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Complete revenue breakdown across all monetization streams.
        </p>
      </div>

      {/* Top KPI Cards */}
      {isLoading ? (
        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          data-ocid="admin.revenue.loading_state"
        >
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="bg-card border-border">
              <CardContent className="pt-5">
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : revenue ? (
        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          data-ocid="admin.revenue.kpi.section"
        >
          <StatCard
            label="Total Revenue"
            value={`$${revenue.totalRevenue.toLocaleString()}`}
            sub="All-time gross"
            icon={DollarSign}
            accent="gold"
          />
          <StatCard
            label="MRR"
            value={`$${revenue.mrr.toLocaleString()}`}
            sub="Monthly recurring"
            icon={TrendingUp}
            accent="blue"
          />
          <StatCard
            label="Churn Rate"
            value={`${subHealth.churnRate}%`}
            sub="Cancellations this month"
            icon={AlertCircle}
            accent="warn"
          />
          <StatCard
            label="Renewal Rate"
            value={`${subHealth.renewalRate}%`}
            sub="Subscriptions renewed"
            icon={RefreshCw}
            accent="green"
          />
        </div>
      ) : null}

      {/* Revenue Breakdown */}
      {revenue && (
        <div
          className="grid gap-6 lg:grid-cols-2"
          data-ocid="admin.revenue.breakdown.section"
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base">Revenue Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {revenue.revenueBreakdown.map((item, idx) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2.5 h-2.5 rounded-sm ${REVENUE_COLORS[idx % REVENUE_COLORS.length]}`}
                      />
                      <span className="text-muted-foreground">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">
                        ${item.amount.toLocaleString()}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-xs border-border text-muted-foreground py-0"
                      >
                        {item.percentage}%
                      </Badge>
                    </div>
                  </div>
                  <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${REVENUE_COLORS[idx % REVENUE_COLORS.length]} transition-smooth`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base">Stream Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(
                  [
                    {
                      label: "Marketplace Transaction Fees",
                      value: revenue.marketplaceFees,
                      note: "5–10% per deal",
                      trend: "+8.2%",
                    },
                    {
                      label: "AI Twin Subscriptions",
                      value: revenue.aiTwinFees,
                      note: "$50/mo per subscriber",
                      trend: "+15.4%",
                    },
                    {
                      label: "Vault Subscriptions",
                      value: revenue.vaultSubscriptions,
                      note: "$3–29/mo per user",
                      trend: "+6.1%",
                    },
                    {
                      label: "Coach SaaS Fees",
                      value: revenue.saasCoachFees,
                      note: "$99/mo per coach",
                      trend: "+11.7%",
                    },
                    {
                      label: "Client Seat Fees",
                      value: revenue.seatFees,
                      note: "$10/mo per client",
                      trend: "+9.3%",
                    },
                  ] as StreamRow[]
                ).map((stream) => (
                  <div
                    key={stream.label}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-muted/20 border border-border"
                    data-ocid={`admin.revenue.stream.${stream.label.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {stream.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {stream.note}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-secondary">
                        ${stream.value.toLocaleString()}
                      </p>
                      <p className="text-xs text-accent">{stream.trend}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Company Portal + Subscription Health */}
      <div
        className="grid gap-6 lg:grid-cols-2"
        data-ocid="admin.revenue.portal.section"
      >
        {/* Company Portal Metrics */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 size={16} className="text-accent" />
              <CardTitle className="text-base">Company Portal</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  {
                    label: "Active",
                    count: companyMetrics.active,
                    color: "text-accent",
                  },
                  {
                    label: "Pending",
                    count: companyMetrics.pending,
                    color: "text-secondary",
                  },
                  {
                    label: "Suspended",
                    count: companyMetrics.suspended,
                    color: "text-destructive",
                  },
                ] as CompanyStatusRow[]
              ).map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-muted/20 border border-border"
                >
                  <span className={`text-xl font-bold ${s.color}`}>
                    {s.count}
                  </span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <CompanyMetricRow
                label="Total Lease Spend"
                value={`$${companyMetrics.totalLeaseSpend.toLocaleString()}`}
                icon={DollarSign}
              />
              <CompanyMetricRow
                label="Platform Fees Collected"
                value={`$${Math.round(companyMetrics.totalLeaseSpend * 0.075).toLocaleString()}`}
                icon={Zap}
              />
              <CompanyMetricRow
                label="Active Company Accounts"
                value={String(companyMetrics.active)}
                icon={Building2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Subscription Health */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <BarChart3 size={16} className="text-secondary" />
              <CardTitle className="text-base">Subscription Health</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  {
                    label: "Active",
                    count: subHealth.totalActive,
                    color: "text-foreground",
                  },
                  {
                    label: "New",
                    count: subHealth.newThisMonth,
                    color: "text-accent",
                  },
                  {
                    label: "Cancelled",
                    count: subHealth.cancellationsThisMonth,
                    color: "text-destructive",
                  },
                ] as CompanyStatusRow[]
              ).map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-muted/20 border border-border"
                >
                  <span className={`text-xl font-bold ${s.color}`}>
                    {s.count}
                  </span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {subHealth.byType.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-muted/20"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${t.color}`} />
                    <span className="text-sm text-muted-foreground">
                      {t.label}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {t.count}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction List */}
      <Card
        className="bg-card border-border"
        data-ocid="admin.revenue.transactions.section"
      >
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt size={16} className="text-secondary" />
              <CardTitle className="text-base">Billing Records</CardTitle>
            </div>
            <Badge
              variant="outline"
              className="text-xs border-border text-muted-foreground"
            >
              {billingRecords.length} records
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Date",
                    "Subscriber Type",
                    "Subscription",
                    "Amount",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs text-muted-foreground font-medium uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {billingRecords.map((record, i) => (
                  <tr
                    key={record.id}
                    className="border-b border-border/50 hover:bg-muted/10 transition-colors"
                    data-ocid={`admin.revenue.transactions.item.${i + 1}`}
                  >
                    <td className="px-4 py-3 text-muted-foreground">
                      {record.date}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="text-xs border-border"
                      >
                        {record.subscriberType}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      {record.subscriptionType}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-secondary tabular-nums">
                      ${record.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={record.status} />
                    </td>
                  </tr>
                ))}
                {billingRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-muted-foreground text-sm"
                      data-ocid="admin.revenue.transactions.empty_state"
                    >
                      No billing records yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
