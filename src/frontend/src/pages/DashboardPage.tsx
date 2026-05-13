import type { SocialLinks } from "@/backend";
import { ContributionHistoryTable } from "@/components/dashboard/ContributionHistoryTable";
import { ProgressTracker } from "@/components/dashboard/ProgressTracker";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TierBadge } from "@/components/ui/TierBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useActiveLeaseOffers,
  useCategories,
  useMyActiveLeases,
  useMyContributions,
  useMyProfile,
  useMyVerifiedCredentials,
  useRewardConfig,
  useUpdateSocialLinks,
} from "@/hooks/use-backend";
import { ContributionStatus, LeaseAcceptanceStatus } from "@/types";
import { formatCredits, formatDate } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  Clock,
  Database,
  Globe,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: contributions = [], isLoading: contribLoading } =
    useMyContributions();
  const { data: categories = [] } = useCategories();
  const { data: config } = useRewardConfig();
  const { data: activeLeases = [] } = useMyActiveLeases();
  const { data: leaseOffers = [] } = useActiveLeaseOffers();
  const { data: verifiedCredentials = [] } = useMyVerifiedCredentials();
  const updateSocialLinks = useUpdateSocialLinks();

  const [socialForm, setSocialForm] = useState<SocialLinks>({
    twitterUrl: undefined,
    linkedinUrl: undefined,
    githubUrl: undefined,
    discordUrl: undefined,
    youtubeUrl: undefined,
    instagramUrl: undefined,
  });
  const [socialSynced, setSocialSynced] = useState(false);

  // Sync form when profile loads
  if (profile && !socialSynced) {
    setSocialSynced(true);
    setSocialForm({
      twitterUrl: profile.socialLinks?.twitterUrl ?? undefined,
      linkedinUrl: profile.socialLinks?.linkedinUrl ?? undefined,
      githubUrl: profile.socialLinks?.githubUrl ?? undefined,
      discordUrl: profile.socialLinks?.discordUrl ?? undefined,
      youtubeUrl: profile.socialLinks?.youtubeUrl ?? undefined,
      instagramUrl: profile.socialLinks?.instagramUrl ?? undefined,
    });
  }

  // Build offer lookup by id for company name + price
  const offerMap = new Map(leaseOffers.map((o) => [String(o.id), o]));
  const leasesActive = activeLeases.filter(
    (l) => l.status === LeaseAcceptanceStatus.active,
  );
  const passiveIncomeTotal = leasesActive.reduce((sum, lease) => {
    const offer = offerMap.get(String(lease.offerId));
    return sum + (offer ? Number(offer.monthlyPriceCredits) : 0);
  }, 0);

  const pendingCount = contributions.filter(
    (c) => c.status === ContributionStatus.pending,
  ).length;
  const approvedCount = contributions.filter(
    (c) => c.status === ContributionStatus.approved,
  ).length;
  const totalEarnings = profile ? Number(profile.totalEarnings) : 0;
  const totalContributions = profile ? Number(profile.contributionCount) : 0;

  const isLoading = profileLoading;

  return (
    <div className="min-h-screen bg-background" data-ocid="dashboard.page">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-secondary/20 bg-card shadow-elevated"
          data-ocid="dashboard.hero.card"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />

          <div className="relative px-6 py-8 sm:px-8 sm:py-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Sparkles size={18} className="text-secondary" />
                  <span className="text-xs font-medium uppercase tracking-widest text-secondary/80">
                    Shareholder Dashboard
                  </span>
                </div>
                {isLoading ? (
                  <Skeleton className="h-9 w-64 rounded-lg" />
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="font-display text-3xl font-bold text-foreground">
                      Welcome back
                      {profile?.displayName ? `, ${profile.displayName}` : ""}
                    </h1>
                    {profile && <TierBadge tier={profile.tier} />}
                  </div>
                )}
                <p className="text-sm text-muted-foreground">
                  Your data generates real value. Here's your shareholder
                  overview.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:items-end">
                {isLoading ? (
                  <Skeleton className="h-20 w-48 rounded-xl" />
                ) : (
                  <div className="flex gap-6 sm:flex-col sm:gap-3 sm:text-right">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Total Earnings
                      </p>
                      <p className="font-display text-2xl font-bold text-secondary">
                        {formatCredits(profile?.totalEarnings ?? 0n)} pts
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Contributions
                      </p>
                      <p className="font-display text-2xl font-bold text-foreground">
                        {totalContributions.toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
                <Button
                  type="button"
                  onClick={() => navigate({ to: "/contribute" })}
                  className="gap-2 border-secondary/40 bg-secondary text-secondary-foreground shadow-lg hover:bg-secondary/90"
                  data-ocid="dashboard.new_contribution_button"
                >
                  <Plus size={16} />
                  New Contribution
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats Row */}
        <div
          className="grid grid-cols-2 gap-4 lg:grid-cols-4 xl:grid-cols-5"
          data-ocid="dashboard.stats.section"
        >
          <StatsCard
            icon={BarChart2}
            label="Lifetime Contributions"
            value={isLoading ? "—" : totalContributions.toLocaleString()}
            accent="default"
            animateCount={!isLoading && totalContributions > 0}
            numericValue={totalContributions}
            data-ocid="dashboard.stats.total_contributions"
          />
          <StatsCard
            icon={TrendingUp}
            label="Total Earnings"
            value={
              isLoading
                ? "—"
                : `${formatCredits(profile?.totalEarnings ?? 0n)} pts`
            }
            accent="gold"
            animateCount={!isLoading && totalEarnings > 0}
            numericValue={totalEarnings}
            data-ocid="dashboard.stats.total_earnings"
          />
          <StatsCard
            icon={CheckCircle2}
            label="Approved"
            value={isLoading ? "—" : approvedCount.toLocaleString()}
            accent="blue"
            animateCount={!isLoading && approvedCount > 0}
            numericValue={approvedCount}
            data-ocid="dashboard.stats.approved"
          />
          <StatsCard
            icon={Clock}
            label="Pending Review"
            value={isLoading ? "—" : pendingCount.toLocaleString()}
            accent="default"
            subLabel={pendingCount > 0 ? "Awaiting review" : "All clear"}
            data-ocid="dashboard.stats.pending"
          />
          <StatsCard
            icon={Zap}
            label="Passive Income"
            value={
              isLoading
                ? "—"
                : passiveIncomeTotal > 0
                  ? `${passiveIncomeTotal.toLocaleString()} cr/mo`
                  : "0 credits/mo"
            }
            accent="gold"
            animateCount={!isLoading && passiveIncomeTotal > 0}
            numericValue={passiveIncomeTotal}
            data-ocid="dashboard.stats.passive_income"
          />
        </div>

        {/* Data Lease Earnings */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          data-ocid="dashboard.leases.section"
        >
          {leasesActive.length > 0 ? (
            <Card className="overflow-hidden border-border/50 bg-card shadow-elevated">
              <div className="border-b border-border/50 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10">
                      <Database size={15} className="text-secondary" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-foreground">
                        Data Lease Earnings
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Active leases generating passive income
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-secondary/30 bg-secondary/10 text-secondary text-xs"
                  >
                    {leasesActive.length} Active
                  </Badge>
                </div>
              </div>
              <div className="divide-y divide-border/30">
                {leasesActive.map((lease, i) => {
                  const offer = offerMap.get(String(lease.offerId));
                  return (
                    <div
                      key={String(lease.id)}
                      className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-muted/20"
                      data-ocid={`dashboard.leases.item.${i + 1}`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {offer?.companyName ?? "—"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Started {formatDate(lease.acceptedAt)}
                        </p>
                      </div>
                      <div className="ml-4 shrink-0 text-right">
                        <p className="text-sm font-semibold tabular-nums text-secondary">
                          +
                          {offer
                            ? formatCredits(offer.monthlyPriceCredits)
                            : "—"}{" "}
                          cr/mo
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatCredits(lease.totalEarnedCredits)} earned total
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-border/30 px-6 py-3">
                <button
                  type="button"
                  onClick={() => navigate({ to: "/marketplace" })}
                  className="flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent/80"
                  data-ocid="dashboard.leases.view_all_link"
                >
                  View All Leases
                  <ArrowRight size={13} />
                </button>
              </div>
            </Card>
          ) : (
            <Card
              className="group cursor-pointer overflow-hidden border border-dashed border-secondary/20 bg-card/50 shadow-none transition-all hover:border-secondary/40 hover:bg-card"
              onClick={() => navigate({ to: "/marketplace" })}
              data-ocid="dashboard.leases.cta_card"
            >
              <div className="flex items-center gap-4 px-6 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/5 transition-colors group-hover:bg-secondary/15">
                  <Database
                    size={18}
                    className="text-secondary/60 transition-colors group-hover:text-secondary"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    Monetize your data
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Companies pay monthly credits for anonymized data access
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-muted-foreground/50 transition-colors group-hover:text-secondary"
                />
              </div>
            </Card>
          )}
        </motion.div>

        {/* Verified Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
          data-ocid="dashboard.credentials.section"
        >
          {verifiedCredentials.length > 0 ? (
            <Card className="overflow-hidden border-border/50 bg-card shadow-elevated">
              <div className="border-b border-border/50 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                      <ShieldCheck size={15} className="text-accent" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-foreground">
                        Verified Credentials
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Zero-knowledge proofs stored on-chain
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-accent/30 bg-accent/10 text-accent text-xs"
                  >
                    {verifiedCredentials.length} Verified
                  </Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 px-6 py-4">
                {verifiedCredentials.map((cred, i) => (
                  <div
                    key={String(cred.id)}
                    className="flex items-center gap-1.5 rounded-full border border-secondary/25 bg-secondary/10 px-3 py-1.5 transition-colors hover:border-secondary/40 hover:bg-secondary/15"
                    data-ocid={`dashboard.credentials.badge.${i + 1}`}
                  >
                    <ShieldCheck
                      size={12}
                      className="shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-foreground">
                      {cred.credentialType}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border/30 px-6 py-3">
                <button
                  type="button"
                  onClick={() => navigate({ to: "/credentials" })}
                  className="flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent/80"
                  data-ocid="dashboard.credentials.manage_link"
                >
                  Manage Credentials
                  <ArrowRight size={13} />
                </button>
              </div>
            </Card>
          ) : (
            <Card
              className="group cursor-pointer overflow-hidden border border-dashed border-accent/20 bg-card/50 shadow-none transition-all hover:border-accent/40 hover:bg-card"
              onClick={() => navigate({ to: "/credentials" })}
              data-ocid="dashboard.credentials.cta_card"
            >
              <div className="flex items-center gap-4 px-6 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 transition-colors group-hover:bg-accent/15">
                  <ShieldCheck
                    size={18}
                    className="text-accent/60 transition-colors group-hover:text-accent"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    Earn trust with verified credentials
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Prove attributes without revealing your data using
                    zero-knowledge proofs
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-muted-foreground/50 transition-colors group-hover:text-accent"
                />
              </div>
            </Card>
          )}
        </motion.div>

        {/* Social Links Editor */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.3 }}
          data-ocid="dashboard.social.section"
        >
          <Card className="overflow-hidden border-border/50 bg-card shadow-elevated">
            <div className="border-b border-border/50 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                  <Globe size={15} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Social Links
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Add your socials to your public profile
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2">
              {[
                {
                  key: "twitterUrl" as const,
                  label: "X / Twitter URL",
                  placeholder: "https://x.com/yourhandle",
                },
                {
                  key: "linkedinUrl" as const,
                  label: "LinkedIn URL",
                  placeholder: "https://linkedin.com/in/yourname",
                },
                {
                  key: "githubUrl" as const,
                  label: "GitHub URL",
                  placeholder: "https://github.com/yourname",
                },
                {
                  key: "discordUrl" as const,
                  label: "Discord URL / Invite",
                  placeholder: "https://discord.gg/invite",
                },
                {
                  key: "youtubeUrl" as const,
                  label: "YouTube URL",
                  placeholder: "https://youtube.com/@yourchannel",
                },
                {
                  key: "instagramUrl" as const,
                  label: "Instagram URL",
                  placeholder: "https://instagram.com/yourhandle",
                },
              ].map(({ key, label, placeholder }) => (
                <div key={key} className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    {label}
                  </Label>
                  <Input
                    type="url"
                    value={socialForm[key] ?? ""}
                    onChange={(e) =>
                      setSocialForm((prev) => ({
                        ...prev,
                        [key]: e.target.value || undefined,
                      }))
                    }
                    placeholder={placeholder}
                    className="bg-background/50 border-border/60 text-foreground placeholder:text-muted-foreground/50 text-sm"
                    data-ocid={`dashboard.social.${key}.input`}
                  />
                </div>
              ))}
            </div>
            <div className="border-t border-border/30 px-6 py-3 flex items-center justify-between">
              {updateSocialLinks.isSuccess && (
                <span
                  className="text-xs text-accent"
                  data-ocid="dashboard.social.success_state"
                >
                  Social links saved!
                </span>
              )}
              {updateSocialLinks.isError && (
                <span
                  className="text-xs text-destructive"
                  data-ocid="dashboard.social.error_state"
                >
                  Failed to save. Please try again.
                </span>
              )}
              {!updateSocialLinks.isSuccess && !updateSocialLinks.isError && (
                <span />
              )}
              <Button
                type="button"
                size="sm"
                onClick={() => updateSocialLinks.mutate(socialForm)}
                disabled={updateSocialLinks.isPending}
                className="gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="dashboard.social.save_button"
              >
                <Save size={13} />
                {updateSocialLinks.isPending
                  ? "Saving..."
                  : "Save Social Links"}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Progress + History */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            {isLoading || !profile || !config ? (
              <div
                className="rounded-xl border border-border/50 bg-card p-6 shadow-elevated"
                data-ocid="progress.loading_state"
              >
                <Skeleton className="mb-5 h-5 w-32 rounded" />
                <Skeleton className="mb-4 h-12 w-24 rounded" />
                <Skeleton className="h-2.5 w-full rounded-full" />
                <Skeleton className="mt-3 h-4 w-48 rounded" />
              </div>
            ) : (
              <ProgressTracker user={profile} config={config} />
            )}
          </div>
          <div className="lg:col-span-2">
            <ContributionHistoryTable
              contributions={contributions}
              categories={categories}
              isLoading={contribLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
