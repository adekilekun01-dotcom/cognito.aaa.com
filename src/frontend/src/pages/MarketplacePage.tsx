import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAcceptLeaseOffer,
  useActiveLeaseOffers,
  useDeclineLeaseOffer,
  useMyActiveLeases,
  useMyLeaseAcceptances,
} from "@/hooks/use-backend";
import {
  LeaseAcceptanceStatus,
  type LeaseOfferPublic,
  type UserDataLeaseAcceptancePublic,
  formatCredits,
  formatDate,
} from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Clock,
  Coins,
  Database,
  ShieldCheck,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Skeleton cards ───────────────────────────────────────────────────────────
function OfferCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 space-y-3 animate-pulse">
      <div className="flex items-start justify-between gap-2">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-24 rounded-full" />
      </div>
      <Skeleton className="h-10 w-full rounded-lg" />
      <div className="flex gap-2 pt-1">
        <Skeleton className="h-9 flex-1 rounded-lg" />
        <Skeleton className="h-9 flex-1 rounded-lg" />
      </div>
    </div>
  );
}

function LeaseCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 space-y-3 animate-pulse">
      <div className="flex items-start justify-between">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-4 w-28" />
      <div className="flex gap-4">
        <Skeleton className="h-10 w-28" />
        <Skeleton className="h-10 w-28" />
      </div>
    </div>
  );
}

// ─── Accept Confirmation Modal ────────────────────────────────────────────────
function AcceptModal({
  offer,
  onConfirm,
  onCancel,
  isPending,
}: {
  offer: LeaseOfferPublic | null;
  onConfirm: () => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  if (!offer) return null;
  return (
    <Dialog open onOpenChange={(open) => !open && onCancel()}>
      <DialogContent
        className="max-w-md bg-card border-border"
        data-ocid="marketplace.accept.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <ShieldCheck size={18} className="text-secondary" />
            Confirm Data Lease
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Company + price summary */}
          <div className="bg-muted/30 border border-border rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Company
              </span>
              <span className="font-semibold text-sm text-foreground">
                {offer.companyName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Monthly Income
              </span>
              <span className="font-bold text-secondary tabular-nums">
                {formatCredits(offer.monthlyPriceCredits)} cr
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Duration
              </span>
              <span className="text-sm text-foreground">
                {Number(offer.durationDays)} days
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Data Types
              </span>
              <div className="flex flex-wrap gap-1 justify-end max-w-48">
                {offer.dataTypes.map((dt) => (
                  <Badge
                    key={dt}
                    variant="outline"
                    className="text-xs border-accent/40 text-accent"
                  >
                    {dt}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Anonymization statement */}
          <div className="flex gap-3 bg-secondary/5 border border-secondary/20 rounded-xl p-3">
            <BadgeCheck
              size={16}
              className="text-secondary flex-shrink-0 mt-0.5"
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="text-secondary font-medium">
                Your data will be anonymized before sharing.
              </span>{" "}
              Cognito removes all personally identifiable information before any
              data reaches the requesting company.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isPending}
            data-ocid="marketplace.accept.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
            data-ocid="marketplace.accept.confirm_button"
          >
            {isPending ? "Accepting..." : "Accept Lease"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Offer Card ───────────────────────────────────────────────────────────────
function OfferCard({
  offer,
  index,
  onAccept,
  onDecline,
  isDeclining,
}: {
  offer: LeaseOfferPublic;
  index: number;
  onAccept: (offer: LeaseOfferPublic) => void;
  onDecline: (offerId: bigint) => void;
  isDeclining: boolean;
}) {
  const potential =
    (Number(offer.monthlyPriceCredits) * Number(offer.durationDays)) / 30;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-4 transition-lease hover:-translate-y-0.5 hover:shadow-premium"
      data-ocid={`marketplace.offer.item.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
            <Building2 size={16} className="text-accent" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">
              {offer.companyName}
            </p>
            <p className="text-xs text-muted-foreground">
              {Number(offer.durationDays)}-day lease
            </p>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-lg font-bold text-secondary tabular-nums leading-tight">
            {formatCredits(offer.monthlyPriceCredits)}
          </p>
          <p className="text-xs text-muted-foreground">cr / month</p>
        </div>
      </div>

      {/* Data type chips */}
      <div className="flex flex-wrap gap-1.5">
        {offer.dataTypes.map((dt) => (
          <span
            key={dt}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-accent/10 text-accent border border-accent/20"
          >
            <Database size={10} />
            {dt}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
        {offer.description}
      </p>

      {/* Potential earnings */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/20 rounded-lg px-3 py-2">
        <TrendingUp size={12} className="text-secondary" />
        <span>
          Estimated total:{" "}
          <span className="font-semibold text-secondary">
            {Math.round(potential).toLocaleString()} cr
          </span>{" "}
          over full term
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-auto pt-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 text-xs border-border/60 text-muted-foreground hover:border-destructive/50 hover:text-destructive"
          onClick={() => onDecline(offer.id)}
          disabled={isDeclining}
          data-ocid={`marketplace.offer.decline_button.${index + 1}`}
        >
          <X size={13} className="mr-1" />
          Dismiss
        </Button>
        <Button
          type="button"
          size="sm"
          className="flex-1 text-xs bg-secondary text-secondary-foreground hover:bg-secondary/90"
          onClick={() => onAccept(offer)}
          data-ocid={`marketplace.offer.accept_button.${index + 1}`}
        >
          <Coins size={13} className="mr-1" />
          Accept
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Active Lease Card ────────────────────────────────────────────────────────
function ActiveLeaseCard({
  acceptance,
  index,
  activeOffersMap,
}: {
  acceptance: UserDataLeaseAcceptancePublic;
  index: number;
  activeOffersMap: Map<bigint, LeaseOfferPublic>;
}) {
  const offer = activeOffersMap.get(acceptance.offerId);
  const isActive = acceptance.status === LeaseAcceptanceStatus.active;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
      className={`bg-card border border-border rounded-2xl p-5 ${isActive ? "lease-active" : "lease-pending"} transition-lease`}
      data-ocid={`marketplace.active_lease.item.${index + 1}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
            <Building2 size={14} className="text-secondary" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">
              {offer?.companyName ?? `Lease #${String(acceptance.offerId)}`}
            </p>
            {offer && (
              <div className="flex flex-wrap gap-1 mt-0.5">
                {offer.dataTypes.slice(0, 2).map((dt) => (
                  <span key={dt} className="text-xs text-muted-foreground">
                    {dt}
                  </span>
                ))}
                {offer.dataTypes.length > 2 && (
                  <span className="text-xs text-muted-foreground">
                    +{offer.dataTypes.length - 2} more
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        <Badge
          variant="outline"
          className={`text-xs flex-shrink-0 ${
            isActive
              ? "border-secondary/40 text-secondary bg-secondary/10"
              : "border-border text-muted-foreground"
          }`}
        >
          {isActive ? "Active" : "Ended"}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-muted/20 rounded-lg p-2.5">
          <p className="text-xs text-muted-foreground mb-0.5">Started</p>
          <p className="text-xs font-medium text-foreground">
            {formatDate(acceptance.acceptedAt)}
          </p>
        </div>
        <div className="bg-muted/20 rounded-lg p-2.5">
          <p className="text-xs text-muted-foreground mb-0.5">Monthly Income</p>
          <p className="text-sm font-bold text-secondary tabular-nums">
            {offer ? formatCredits(offer.monthlyPriceCredits) : "—"} cr
          </p>
        </div>
        <div className="bg-secondary/5 border border-secondary/15 rounded-lg p-2.5 col-span-2">
          <div className="flex items-center gap-1.5">
            <Coins size={12} className="text-secondary" />
            <p className="text-xs text-muted-foreground">Total Earned</p>
          </div>
          <p className="text-lg font-bold text-secondary tabular-nums mt-0.5">
            {formatCredits(acceptance.totalEarnedCredits)} cr
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-muted/30 border border-border flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-base text-foreground mb-1">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-4">
        {description}
      </p>
      {action}
    </motion.div>
  );
}

import type React from "react";

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function MarketplacePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("available");
  const [confirmOffer, setConfirmOffer] = useState<LeaseOfferPublic | null>(
    null,
  );

  const { data: offers = [], isLoading: offersLoading } =
    useActiveLeaseOffers();
  const { data: allAcceptances = [], isLoading: acceptancesLoading } =
    useMyLeaseAcceptances();
  const { data: activeLeases = [], isLoading: activeLeasesLoading } =
    useMyActiveLeases();

  const acceptMutation = useAcceptLeaseOffer();
  const declineMutation = useDeclineLeaseOffer();

  // Build map for offer details lookup
  const activeOffersMap = new Map<bigint, LeaseOfferPublic>(
    offers.map((o) => [o.id, o]),
  );

  // Past leases = ended acceptances
  const pastLeases = allAcceptances.filter(
    (a) => a.status === LeaseAcceptanceStatus.ended,
  );

  function handleAcceptClick(offer: LeaseOfferPublic) {
    setConfirmOffer(offer);
  }

  function handleConfirmAccept() {
    if (!confirmOffer) return;
    acceptMutation.mutate(confirmOffer.id, {
      onSuccess: (result) => {
        if (result.__kind__ === "ok") {
          toast.success("Lease accepted!", {
            description: `You are now leasing data to ${confirmOffer.companyName}.`,
          });
        } else {
          toast.error("Could not accept lease", { description: result.err });
        }
        setConfirmOffer(null);
      },
      onError: (err) => {
        toast.error("Error accepting lease", { description: err.message });
        setConfirmOffer(null);
      },
    });
  }

  function handleDecline(offerId: bigint) {
    declineMutation.mutate(offerId, {
      onSuccess: () => {
        toast.success("Offer dismissed");
      },
      onError: (err) => {
        toast.error("Failed to dismiss offer", { description: err.message });
      },
    });
  }

  const isDeclinePending = (offerId: bigint) =>
    declineMutation.isPending && declineMutation.variables === offerId;

  return (
    <div className="min-h-screen bg-background" data-ocid="marketplace.page">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center">
                <Store size={17} className="text-secondary" />
              </div>
              <h1 className="font-display font-bold text-2xl text-foreground">
                Data Marketplace
              </h1>
            </div>
            <p className="text-sm text-muted-foreground ml-12">
              Review and accept data leasing offers from verified companies.
              Earn credits for sharing anonymized data.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-accent/40 text-accent hover:bg-accent/10 flex-shrink-0"
            onClick={() => navigate({ to: "/marketplace/company-intake" })}
            data-ocid="marketplace.submit_request.button"
          >
            <Building2 size={14} className="mr-2" />
            Submit a Request
            <ArrowRight size={13} className="ml-1" />
          </Button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="grid grid-cols-3 gap-3"
          data-ocid="marketplace.stats.section"
        >
          {[
            {
              icon: <Store size={15} className="text-accent" />,
              label: "Available Offers",
              value: offersLoading ? null : offers.length,
            },
            {
              icon: <Coins size={15} className="text-secondary" />,
              label: "Active Leases",
              value: activeLeasesLoading ? null : activeLeases.length,
            },
            {
              icon: <TrendingUp size={15} className="text-secondary" />,
              label: "Total Earned",
              value: activeLeasesLoading
                ? null
                : `${allAcceptances.reduce((s, a) => s + Number(a.totalEarnedCredits), 0).toLocaleString()} cr`,
            },
          ].map((stat, _i) => (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-muted/40 flex items-center justify-center flex-shrink-0">
                {stat.icon}
              </div>
              <div className="min-w-0">
                {stat.value === null ? (
                  <Skeleton className="h-4 w-12 mb-1" />
                ) : (
                  <p className="text-base font-bold text-foreground tabular-nums">
                    {stat.value}
                  </p>
                )}
                <p className="text-xs text-muted-foreground truncate">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.35 }}
        >
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            data-ocid="marketplace.tabs"
          >
            <TabsList className="bg-muted/30 border border-border">
              <TabsTrigger
                value="available"
                className="text-xs"
                data-ocid="marketplace.available_tab"
              >
                Available Offers
                {!offersLoading && offers.length > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-secondary/20 text-secondary text-xs font-medium">
                    {offers.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="active"
                className="text-xs"
                data-ocid="marketplace.active_tab"
              >
                My Active Leases
                {!activeLeasesLoading && activeLeases.length > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-secondary/20 text-secondary text-xs font-medium">
                    {activeLeases.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="past"
                className="text-xs"
                data-ocid="marketplace.past_tab"
              >
                Past Leases
              </TabsTrigger>
            </TabsList>

            {/* ── Available Offers ── */}
            <TabsContent value="available" className="mt-5">
              {offersLoading ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((k) => (
                    <OfferCardSkeleton key={k} />
                  ))}
                </div>
              ) : offers.length === 0 ? (
                <EmptyState
                  icon={<Store size={26} className="text-muted-foreground" />}
                  title="No offers available"
                  description="There are no data leasing offers at the moment. Check back soon — new offers are added regularly."
                />
              ) : (
                <div
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  data-ocid="marketplace.offer.list"
                >
                  {offers.map((offer, i) => (
                    <OfferCard
                      key={String(offer.id)}
                      offer={offer}
                      index={i}
                      onAccept={handleAcceptClick}
                      onDecline={handleDecline}
                      isDeclining={isDeclinePending(offer.id)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* ── Active Leases ── */}
            <TabsContent value="active" className="mt-5">
              {activeLeasesLoading ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((k) => (
                    <LeaseCardSkeleton key={k} />
                  ))}
                </div>
              ) : activeLeases.length === 0 ? (
                <EmptyState
                  icon={<Coins size={26} className="text-muted-foreground" />}
                  title="No active leases"
                  description="You haven't accepted any data leasing offers yet. Browse available offers to start earning."
                  action={
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="border-secondary/40 text-secondary hover:bg-secondary/10"
                      onClick={() => setActiveTab("available")}
                      data-ocid="marketplace.active_leases.empty_state"
                    >
                      Browse Offers
                    </Button>
                  }
                />
              ) : (
                <div
                  className="grid sm:grid-cols-2 gap-4"
                  data-ocid="marketplace.active_lease.list"
                >
                  {activeLeases.map((acceptance, i) => (
                    <ActiveLeaseCard
                      key={String(acceptance.id)}
                      acceptance={acceptance}
                      index={i}
                      activeOffersMap={activeOffersMap}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* ── Past Leases ── */}
            <TabsContent value="past" className="mt-5">
              {acceptancesLoading ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((k) => (
                    <LeaseCardSkeleton key={k} />
                  ))}
                </div>
              ) : pastLeases.length === 0 ? (
                <EmptyState
                  icon={<Clock size={26} className="text-muted-foreground" />}
                  title="No past leases"
                  description="Completed lease agreements will appear here once they end."
                />
              ) : (
                <div
                  className="space-y-3"
                  data-ocid="marketplace.past_lease.list"
                >
                  {pastLeases.map((acceptance, i) => (
                    <motion.div
                      key={String(acceptance.id)}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.28 }}
                      className="bg-card border border-border rounded-xl p-4 flex items-center justify-between gap-4"
                      data-ocid={`marketplace.past_lease.item.${i + 1}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0">
                          <Building2
                            size={14}
                            className="text-muted-foreground"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-sm text-foreground truncate">
                            {activeOffersMap.get(acceptance.offerId)
                              ?.companyName ??
                              `Lease #${String(acceptance.offerId)}`}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <CalendarDays size={10} />
                              {formatDate(acceptance.acceptedAt)}
                            </span>
                            {acceptance.endedAt && (
                              <span>→ {formatDate(acceptance.endedAt)}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-bold text-foreground tabular-nums">
                          {formatCredits(acceptance.totalEarnedCredits)} cr
                        </p>
                        <p className="text-xs text-muted-foreground">earned</p>
                      </div>
                    </motion.div>
                  ))}
                  {/* Total summary */}
                  <div className="bg-muted/20 border border-border rounded-xl px-4 py-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      Total from past leases
                    </span>
                    <span className="text-base font-bold text-secondary tabular-nums">
                      {pastLeases
                        .reduce((s, a) => s + Number(a.totalEarnedCredits), 0)
                        .toLocaleString()}{" "}
                      cr
                    </span>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* Accept Confirmation Modal */}
      {confirmOffer && (
        <AcceptModal
          offer={confirmOffer}
          onConfirm={handleConfirmAccept}
          onCancel={() => setConfirmOffer(null)}
          isPending={acceptMutation.isPending}
        />
      )}
    </div>
  );
}
