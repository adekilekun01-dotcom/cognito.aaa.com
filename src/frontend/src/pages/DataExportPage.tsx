import type { ContributionExportRecord, LeaseExportRecord } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useExportUserData } from "@/hooks/use-backend";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  FileText,
  Loader2,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type ExportFormat = "csv" | "json";

function formatTs(ns: bigint): string {
  if (!ns) return "—";
  const ms = Number(ns / 1_000_000n);
  return new Date(ms).toLocaleDateString();
}

function statusBadgeClass(status: string) {
  if (status === "approved" || status === "active")
    return "border-accent/40 bg-accent/10 text-accent";
  if (status === "rejected" || status === "declined")
    return "border-destructive/40 bg-destructive/10 text-destructive";
  return "border-secondary/40 bg-secondary/10 text-secondary";
}

function contributionsToCsv(rows: ContributionExportRecord[]): string {
  const header = "id,date,category,status,reward_amount";
  const lines = rows.map((r) =>
    [
      r.id,
      formatTs(r.timestamp),
      `"${r.category}"`,
      r.status,
      r.rewardAmount,
    ].join(","),
  );
  return [header, ...lines].join("\n");
}

function leasesToCsv(rows: LeaseExportRecord[]): string {
  const header = "id,date,company,status,compensation_amount";
  const lines = rows.map((r) =>
    [
      r.id,
      formatTs(r.dateCreated),
      `"${r.companyName}"`,
      r.status,
      r.compensationAmount,
    ].join(","),
  );
  return [header, ...lines].join("\n");
}

function triggerDownload(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function DataExportPage() {
  const today = new Date().toISOString().split("T")[0];
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [category, setCategory] = useState("");
  const [format, setFormat] = useState<ExportFormat>("csv");
  const [exporting, setExporting] = useState(false);

  // Convert date strings to bigint nanoseconds for filtering
  const startNs = startDate
    ? BigInt(new Date(startDate).getTime()) * 1_000_000n
    : undefined;
  const endNs = endDate
    ? BigInt(new Date(endDate).getTime()) * 1_000_000n
    : undefined;

  const { data, isLoading, isError } = useExportUserData(
    startNs,
    endNs,
    category || undefined,
  );

  const handleDownload = async () => {
    if (!data) return;
    setExporting(true);
    try {
      const filename = `cognito-export-${today}`;
      if (format === "json") {
        const json = JSON.stringify(
          {
            exported: today,
            contributions: data.contributions,
            leases: data.leases,
          },
          (_, v) => (typeof v === "bigint" ? v.toString() : v),
          2,
        );
        triggerDownload(json, `${filename}.json`, "application/json");
      } else {
        const csv = [
          "=== CONTRIBUTIONS ===",
          contributionsToCsv(data.contributions),
          "",
          "=== DATA LEASES ===",
          leasesToCsv(data.leases),
        ].join("\n");
        triggerDownload(csv, `${filename}.csv`, "text/csv");
      }
      toast.success("Export downloaded successfully!");
    } catch {
      toast.error("Failed to generate export. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const summaryCards = [
    {
      label: "Total Contributions",
      value: isLoading ? null : Number(data?.totalContributions ?? 0n),
      icon: FileText,
      accent: "secondary" as const,
      ocid: "data_export.total_contributions.card",
    },
    {
      label: "Total Leases",
      value: isLoading ? null : Number(data?.totalLeases ?? 0n),
      icon: TrendingUp,
      accent: "accent" as const,
      ocid: "data_export.total_leases.card",
    },
    {
      label: "Lease Earnings",
      value: isLoading
        ? null
        : `${(data?.totalLeaseEarnings ?? 0).toLocaleString()} cr`,
      icon: CheckCircle2,
      accent: "secondary" as const,
      ocid: "data_export.total_lease_earnings.card",
    },
  ];

  return (
    <div className="min-h-screen bg-background" data-ocid="data_export.page">
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10">
              <Download size={18} className="text-secondary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Data Export &amp; Audit Trail
              </h1>
              <p className="text-sm text-muted-foreground">
                Download a complete history of your contributions and data
                leases
              </p>
            </div>
          </div>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {summaryCards.map(({ label, value, icon: Icon, accent, ocid }, i) => (
            <Card
              key={label}
              className="border-border/50 bg-card shadow-elevated px-6 py-5"
              data-ocid={ocid}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {label}
                </span>
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                    accent === "secondary"
                      ? "border-secondary/30 bg-secondary/10"
                      : "border-accent/30 bg-accent/10"
                  }`}
                >
                  <Icon
                    size={14}
                    className={
                      accent === "secondary" ? "text-secondary" : "text-accent"
                    }
                  />
                </div>
              </div>
              {value === null ? (
                <Skeleton className="h-7 w-24 rounded" />
              ) : (
                <p
                  className={`font-display text-2xl font-bold ${
                    accent === "secondary" ? "text-secondary" : "text-accent"
                  }`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  {typeof value === "number" ? value.toLocaleString() : value}
                </p>
              )}
            </Card>
          ))}
        </motion.div>

        {/* Filter + Download Panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
        >
          <Card className="border-border/50 bg-card shadow-elevated">
            <div className="border-b border-border/50 px-6 py-4">
              <h2 className="text-sm font-semibold text-foreground">
                Export Options
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Apply filters then download your data
              </p>
            </div>
            <div className="px-6 py-5 space-y-5">
              {/* Date + Category filters */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Start Date
                  </Label>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="bg-background/50 border-border/60 text-foreground text-sm"
                    data-ocid="data_export.start_date.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    End Date
                  </Label>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="bg-background/50 border-border/60 text-foreground text-sm"
                    data-ocid="data_export.end_date.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Category Filter
                  </Label>
                  <Input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. health, finance…"
                    className="bg-background/50 border-border/60 text-foreground placeholder:text-muted-foreground/50 text-sm"
                    data-ocid="data_export.category.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Format
                  </Label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setFormat("csv")}
                      data-ocid="data_export.format_csv.toggle"
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-smooth ${
                        format === "csv"
                          ? "border-secondary/40 bg-secondary/10 text-secondary"
                          : "border-border/50 bg-background/50 text-muted-foreground hover:border-secondary/30 hover:text-foreground"
                      }`}
                    >
                      <FileText size={13} />
                      CSV
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat("json")}
                      data-ocid="data_export.format_json.toggle"
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-smooth ${
                        format === "json"
                          ? "border-accent/40 bg-accent/10 text-accent"
                          : "border-border/50 bg-background/50 text-muted-foreground hover:border-accent/30 hover:text-foreground"
                      }`}
                    >
                      <FileJson size={13} />
                      JSON
                    </button>
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <div className="flex items-center justify-between border-t border-border/30 pt-4">
                {isError && (
                  <div
                    className="flex items-center gap-1.5 text-xs text-destructive"
                    data-ocid="data_export.error_state"
                  >
                    <AlertTriangle size={13} />
                    Failed to load export data. Please refresh and try again.
                  </div>
                )}
                {!isError && (
                  <p className="text-xs text-muted-foreground">
                    {data
                      ? `${Number(data.totalContributions)} contributions · ${Number(data.totalLeases)} leases ready to export`
                      : "Loading data…"}
                  </p>
                )}
                <Button
                  type="button"
                  onClick={handleDownload}
                  disabled={exporting || isLoading || !data}
                  className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-gold-glow ml-4"
                  data-ocid="data_export.download_button"
                >
                  {exporting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Generating…
                    </>
                  ) : (
                    <>
                      <Download size={15} />
                      Download {format.toUpperCase()}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Contribution History Preview Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.22 }}
          data-ocid="data_export.contributions.section"
        >
          <Card className="border-border/50 bg-card shadow-elevated overflow-hidden">
            <div className="border-b border-border/50 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10">
                  <FileText size={14} className="text-secondary" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Contribution History
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Preview — not downloaded
                  </p>
                </div>
              </div>
              {data && (
                <Badge
                  variant="outline"
                  className="border-secondary/30 bg-secondary/10 text-secondary text-xs"
                >
                  {Number(data.totalContributions)} total
                </Badge>
              )}
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead className="text-muted-foreground text-xs">
                      Date
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Category
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Status
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs text-right">
                      Reward
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    ["c1", "c2", "c3", "c4"].map((k) => (
                      <TableRow key={k} className="border-border/30">
                        <TableCell>
                          <Skeleton className="h-4 w-24" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-20" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-5 w-16 rounded-full" />
                        </TableCell>
                        <TableCell className="text-right">
                          <Skeleton className="h-4 w-12 ml-auto" />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : !data?.contributions.length ? (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="py-10 text-center text-sm text-muted-foreground"
                        data-ocid="data_export.contributions.empty_state"
                      >
                        No contributions found for the selected filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.contributions.slice(0, 20).map((row, i) => (
                      <TableRow
                        key={row.id}
                        className="border-border/30 hover:bg-muted/20 transition-colors"
                        data-ocid={`data_export.contributions.item.${i + 1}`}
                      >
                        <TableCell className="text-sm text-foreground">
                          {formatTs(row.timestamp)}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground capitalize">
                          {row.category || "—"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-xs ${statusBadgeClass(row.status)}`}
                          >
                            {row.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-sm font-medium tabular-nums text-secondary">
                          {row.rewardAmount > 0
                            ? `+${row.rewardAmount.toLocaleString()} cr`
                            : "—"}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </motion.div>

        {/* Lease Events Preview Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.3 }}
          data-ocid="data_export.leases.section"
        >
          <Card className="border-border/50 bg-card shadow-elevated overflow-hidden">
            <div className="border-b border-border/50 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                  <TrendingUp size={14} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Data Lease Events
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Preview — not downloaded
                  </p>
                </div>
              </div>
              {data && (
                <Badge
                  variant="outline"
                  className="border-accent/30 bg-accent/10 text-accent text-xs"
                >
                  {Number(data.totalLeases)} total
                </Badge>
              )}
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead className="text-muted-foreground text-xs">
                      Date
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Company
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Status
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs text-right">
                      Compensation
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    ["l1", "l2", "l3"].map((k) => (
                      <TableRow key={k} className="border-border/30">
                        <TableCell>
                          <Skeleton className="h-4 w-24" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-32" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-5 w-16 rounded-full" />
                        </TableCell>
                        <TableCell className="text-right">
                          <Skeleton className="h-4 w-16 ml-auto" />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : !data?.leases.length ? (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="py-10 text-center text-sm text-muted-foreground"
                        data-ocid="data_export.leases.empty_state"
                      >
                        No data lease events found for the selected filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.leases
                      .slice(0, 20)
                      .map((row: LeaseExportRecord, i) => (
                        <TableRow
                          key={row.id}
                          className="border-border/30 hover:bg-muted/20 transition-colors"
                          data-ocid={`data_export.leases.item.${i + 1}`}
                        >
                          <TableCell className="text-sm text-foreground">
                            {formatTs(row.dateCreated)}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground truncate max-w-[180px]">
                            {row.companyName || "—"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={`text-xs ${statusBadgeClass(row.status)}`}
                            >
                              {row.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right text-sm font-medium tabular-nums text-accent">
                            {row.compensationAmount > 0
                              ? `+${row.compensationAmount.toLocaleString()} cr`
                              : "—"}
                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
