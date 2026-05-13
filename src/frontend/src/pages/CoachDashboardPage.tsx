import { createActor } from "@/backend";
import type {
  CoachClientRelationshipPublic,
  CoachEarnings,
  CoachProfilePublic,
} from "@/backend";
import { CoachClientStatus } from "@/backend";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  BadgeDollarSign,
  Bot,
  CreditCard,
  Edit2,
  PlusCircle,
  Shield,
  Sparkles,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Actor helper ─────────────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyActor = any;

// ─── Hooks ───────────────────────────────────────────────────────────────────
function useMyCoachProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CoachProfilePublic | null>({
    queryKey: ["coach", "profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      const list = (await (
        actor as AnyActor
      ).listActiveCoachProfiles()) as CoachProfilePublic[];
      return list[0] ?? null;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

function useMyClients() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CoachClientRelationshipPublic[]>({
    queryKey: ["coach", "clients"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyClients() as Promise<
        CoachClientRelationshipPublic[]
      >;
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

function useCoachEarnings(coachId: string | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CoachEarnings | null>({
    queryKey: ["coach", "earnings", coachId],
    queryFn: async () => {
      if (!actor || !coachId) return null;
      return (actor as AnyActor).getCoachEarnings(
        coachId,
      ) as Promise<CoachEarnings>;
    },
    enabled: !!actor && !isFetching && !!coachId,
    staleTime: 30_000,
  });
}

type CreateProfileResult =
  | { __kind__: "ok"; ok: string }
  | { __kind__: "err"; err: string };
function useCreateCoachProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    CreateProfileResult,
    Error,
    { displayName: string; specialty: string; bio: string; monthlyFee: bigint }
  >({
    mutationFn: async ({ displayName, specialty, bio, monthlyFee }) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).createCoachProfile(
        displayName,
        specialty,
        bio,
        monthlyFee,
      ) as Promise<CreateProfileResult>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coach"] }),
  });
}

type AddClientResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
function useAddClientToCoach() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<AddClientResult, Error, string>({
    mutationFn: async (clientId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).addClientToCoach(
        clientId,
      ) as Promise<AddClientResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["coach", "clients"] });
      qc.invalidateQueries({ queryKey: ["coach", "earnings"] });
    },
  });
}

type RemoveClientResult =
  | { __kind__: "ok"; ok: null }
  | { __kind__: "err"; err: string };
function useRemoveClientFromCoach() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<RemoveClientResult, Error, string>({
    mutationFn: async (clientId) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as AnyActor).removeClientFromCoach(
        clientId,
      ) as Promise<RemoveClientResult>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["coach", "clients"] });
      qc.invalidateQueries({ queryKey: ["coach", "earnings"] });
    },
  });
}

function useMyAiTwinSubs() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<{ id: string; status: string }[]>({
    queryKey: ["coach", "ai-twin-subs"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as AnyActor).getMyAiTwinSubscriptions();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatUSD(credits: bigint): string {
  return `$${Number(credits).toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// ─── StatusChip ───────────────────────────────────────────────────────────────
function StatusChip({ status }: { status: CoachClientStatus }) {
  const isActive = status === CoachClientStatus.active;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive
          ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
          : "border border-border bg-muted text-muted-foreground"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-400" : "bg-muted-foreground"
        }`}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

// ─── CreateProfileModal ────────────────────────────────────────────────────────
interface CreateProfileModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

function CreateProfileModal({
  open,
  onClose,
  onSuccess,
}: CreateProfileModalProps) {
  const { mutate, isPending } = useCreateCoachProfile();
  const [form, setForm] = useState({
    displayName: "",
    specialty: "",
    bio: "",
    monthlyFee: "50",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutate(
      {
        displayName: form.displayName.trim(),
        specialty: form.specialty.trim(),
        bio: form.bio.trim(),
        monthlyFee: BigInt(Math.max(1, Number(form.monthlyFee))),
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            toast.success("Coach profile created!");
            onSuccess();
          } else {
            toast.error(res.err);
          }
        },
        onError: (err) => toast.error(err.message),
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="border-border/50 bg-card sm:max-w-md"
        data-ocid="coach_profile.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-bold text-foreground">
            Create Coach Profile
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label
              htmlFor="cp-name"
              className="text-xs uppercase tracking-wide text-muted-foreground"
            >
              Display Name
            </Label>
            <Input
              id="cp-name"
              value={form.displayName}
              onChange={(e) =>
                setForm((f) => ({ ...f, displayName: e.target.value }))
              }
              placeholder="e.g. Jordan Riley"
              className="border-border/60 bg-muted/30 focus:border-secondary/60"
              data-ocid="coach_profile.name_input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="cp-specialty"
              className="text-xs uppercase tracking-wide text-muted-foreground"
            >
              Specialty
            </Label>
            <Input
              id="cp-specialty"
              value={form.specialty}
              onChange={(e) =>
                setForm((f) => ({ ...f, specialty: e.target.value }))
              }
              placeholder="e.g. Sales, Executive Coaching"
              className="border-border/60 bg-muted/30 focus:border-secondary/60"
              data-ocid="coach_profile.specialty_input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="cp-bio"
              className="text-xs uppercase tracking-wide text-muted-foreground"
            >
              Bio
            </Label>
            <Textarea
              id="cp-bio"
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              placeholder="Tell subscribers what makes your coaching unique…"
              rows={3}
              className="resize-none border-border/60 bg-muted/30 focus:border-secondary/60"
              data-ocid="coach_profile.bio_textarea"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="cp-fee"
              className="text-xs uppercase tracking-wide text-muted-foreground"
            >
              AI Twin Monthly Fee ($)
            </Label>
            <Input
              id="cp-fee"
              type="number"
              min="1"
              value={form.monthlyFee}
              onChange={(e) =>
                setForm((f) => ({ ...f, monthlyFee: e.target.value }))
              }
              className="border-border/60 bg-muted/30 focus:border-secondary/60"
              data-ocid="coach_profile.fee_input"
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-border/50"
              data-ocid="coach_profile.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              data-ocid="coach_profile.submit_button"
            >
              {isPending ? "Creating…" : "Create Profile"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── AddClientModal ────────────────────────────────────────────────────────────────
interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
}

function AddClientModal({ open, onClose }: AddClientModalProps) {
  const { mutate, isPending } = useAddClientToCoach();
  const [clientId, setClientId] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutate(clientId.trim(), {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") {
          toast.success("Client added successfully!");
          setClientId("");
          onClose();
        } else {
          toast.error(res.err);
        }
      },
      onError: (err) => toast.error(err.message),
    });
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="border-border/50 bg-card sm:max-w-sm"
        data-ocid="add_client.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-bold text-foreground">
            Add Client
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label
              htmlFor="client-id"
              className="text-xs uppercase tracking-wide text-muted-foreground"
            >
              Client Principal ID
            </Label>
            <Input
              id="client-id"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              placeholder="aaaaa-bbbbb-ccccc-ddddd-eee"
              className="border-border/60 bg-muted/30 font-mono text-xs focus:border-accent/60"
              data-ocid="add_client.client_id_input"
              required
            />
          </div>
          <p className="text-xs text-muted-foreground">
            The client&apos;s seat fee of{" "}
            <span className="font-semibold text-secondary">$10/mo</span> will
            apply immediately.
          </p>
          <div className="flex justify-end gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-border/50"
              data-ocid="add_client.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              data-ocid="add_client.confirm_button"
            >
              {isPending ? "Adding…" : "Add Client"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CoachDashboardPage() {
  const { data: profile, isLoading: profileLoading } = useMyCoachProfile();
  const { data: clients = [], isLoading: clientsLoading } = useMyClients();
  const { data: earnings } = useCoachEarnings(
    profile ? String(profile.coach) : undefined,
  );
  const { data: aiTwinSubs = [] } = useMyAiTwinSubs();
  const removeClient = useRemoveClientFromCoach();

  const [showCreateProfile, setShowCreateProfile] = useState(false);
  const [showAddClient, setShowAddClient] = useState(false);
  const [editProfile, setEditProfile] = useState(false);

  const SAAS_FEE = 99;
  const SEAT_FEE = 10;
  const AI_TWIN_FEE = 50;

  const activeClients = clients.filter(
    (c) => c.status === CoachClientStatus.active,
  );
  const activeSubs = aiTwinSubs.filter((s) => s.status === "active");
  const seatRevenue = activeClients.length * SEAT_FEE;
  const aiTwinRevenue = activeSubs.length * AI_TWIN_FEE;
  const totalMrr = SAAS_FEE + seatRevenue + aiTwinRevenue;

  const isLoading = profileLoading;

  function handleRemoveClient(clientId: string) {
    removeClient.mutate(clientId, {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") toast.success("Client removed.");
        else toast.error(res.err);
      },
      onError: (err) => toast.error(err.message),
    });
  }

  const revenueRows = [
    {
      label: "Vault SaaS Fee",
      detail: "Platform subscription",
      amount: SAAS_FEE,
      ocid: "coach_dashboard.revenue.saas_fee",
    },
    {
      label: "Seat Fees",
      detail: `$${SEAT_FEE} × ${activeClients.length} clients`,
      amount: seatRevenue,
      ocid: "coach_dashboard.revenue.seat_fees",
    },
    {
      label: "AI Twin Subscriptions",
      detail: `$${AI_TWIN_FEE} × ${activeSubs.length} subscribers`,
      amount: aiTwinRevenue,
      ocid: "coach_dashboard.revenue.ai_twin",
    },
  ] as const;

  return (
    <div
      className="min-h-screen bg-background"
      data-ocid="coach_dashboard.page"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-secondary/20 bg-card shadow-elevated"
          data-ocid="coach_dashboard.hero.card"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" />

          <div className="relative flex flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Sparkles size={16} className="text-secondary" />
                <span className="text-xs font-medium uppercase tracking-widest text-secondary/80">
                  Coach Portal
                </span>
              </div>
              {isLoading ? (
                <Skeleton className="h-9 w-56" />
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-3xl font-bold text-foreground">
                    {profile
                      ? `Welcome, ${profile.displayName}`
                      : "Coach Dashboard"}
                  </h1>
                  {profile && (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/15 px-2.5 text-xs text-emerald-400"
                    >
                      Active Coach
                    </Badge>
                  )}
                </div>
              )}
              <p className="text-sm text-muted-foreground">
                Manage your clients, AI Twin subscriptions, and Vault revenue.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {profile && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditProfile(true)}
                  className="gap-2 border-secondary/30 text-secondary hover:bg-secondary/10"
                  data-ocid="coach_dashboard.edit_profile_button"
                >
                  <Edit2 size={15} />
                  Edit Profile
                </Button>
              )}
              <Button
                type="button"
                onClick={() => setShowAddClient(true)}
                className="gap-2 bg-accent text-accent-foreground shadow-lg hover:bg-accent/90"
                data-ocid="coach_dashboard.add_client_button"
              >
                <UserPlus size={15} />
                Add Client
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <div
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          data-ocid="coach_dashboard.stats.section"
        >
          <StatsCard
            icon={TrendingUp}
            label="Monthly MRR"
            value={isLoading ? "—" : `$${totalMrr.toLocaleString()}`}
            accent="gold"
            animateCount={!isLoading && totalMrr > 0}
            numericValue={totalMrr}
            data-ocid="coach_dashboard.stats.mrr"
          />
          <StatsCard
            icon={Users}
            label="Active Clients"
            value={isLoading ? "—" : activeClients.length.toString()}
            accent="blue"
            animateCount={!isLoading && activeClients.length > 0}
            numericValue={activeClients.length}
            data-ocid="coach_dashboard.stats.active_clients"
          />
          <StatsCard
            icon={BadgeDollarSign}
            label="Seat Fee Revenue"
            value={isLoading ? "—" : `$${seatRevenue.toLocaleString()}/mo`}
            accent="gold"
            animateCount={!isLoading && seatRevenue > 0}
            numericValue={seatRevenue}
            data-ocid="coach_dashboard.stats.seat_revenue"
          />
          <StatsCard
            icon={Bot}
            label="AI Twin Subscribers"
            value={isLoading ? "—" : activeSubs.length.toString()}
            accent="blue"
            animateCount={!isLoading && activeSubs.length > 0}
            numericValue={activeSubs.length}
            data-ocid="coach_dashboard.stats.ai_twin_subs"
          />
        </div>

        {/* Revenue Breakdown + Coach Profile */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Revenue Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
            data-ocid="coach_dashboard.revenue.section"
          >
            <Card className="overflow-hidden border-border/50 bg-card shadow-elevated">
              <div className="flex items-center gap-2.5 border-b border-border/50 px-6 py-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10">
                  <TrendingUp size={15} className="text-secondary" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Revenue Breakdown
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Monthly recurring charges
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border/30">
                {revenueRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between px-6 py-3.5"
                    data-ocid={row.ocid}
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {row.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {row.detail}
                      </p>
                    </div>
                    <p className="font-mono text-sm font-bold tabular-nums text-secondary">
                      ${row.amount.toLocaleString()}/mo
                    </p>
                  </div>
                ))}

                {/* Total MRR */}
                <div
                  className="flex items-center justify-between bg-secondary/5 px-6 py-4"
                  data-ocid="coach_dashboard.revenue.total_mrr"
                >
                  <p className="font-semibold text-foreground">Total MRR</p>
                  <p className="font-mono text-lg font-bold tabular-nums text-secondary">
                    ${totalMrr.toLocaleString()}/mo
                  </p>
                </div>
              </div>

              {earnings && (
                <div className="border-t border-border/30 px-6 py-3">
                  <p className="text-xs text-muted-foreground">
                    On-chain MRR:{" "}
                    <span className="font-mono font-semibold text-secondary">
                      {formatUSD(earnings.monthlyMrr)}
                    </span>
                    {" · Lifetime: "}
                    <span className="font-mono font-semibold text-secondary">
                      {formatUSD(earnings.totalRevenue)}
                    </span>
                  </p>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Coach Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
            data-ocid="coach_dashboard.profile.section"
          >
            {profileLoading ? (
              <Card className="space-y-4 border-border/50 bg-card p-6 shadow-elevated">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-56" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-8 w-32" />
              </Card>
            ) : profile ? (
              <Card className="overflow-hidden border-border/50 bg-card shadow-elevated">
                <div className="flex items-start justify-between border-b border-border/50 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-secondary/40 to-accent/30 text-sm font-bold text-foreground">
                      {profile.displayName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="font-semibold text-foreground">
                        {profile.displayName}
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        {profile.specialty}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditProfile(true)}
                    className="rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-muted/50 hover:text-foreground"
                    aria-label="Edit coach profile"
                    data-ocid="coach_dashboard.profile.edit_button"
                  >
                    <Edit2 size={15} />
                  </button>
                </div>

                <div className="space-y-4 px-6 py-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {profile.bio}
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg border border-border/40 bg-muted/20 px-3 py-2.5 text-center">
                      <p className="font-mono text-base font-bold text-secondary">
                        ${Number(profile.monthlyFee)}/mo
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        AI Twin Fee
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/40 bg-muted/20 px-3 py-2.5 text-center">
                      <p className="font-mono text-base font-bold text-accent">
                        {Number(profile.subscriberCount).toLocaleString()}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Subscribers
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/40 bg-muted/20 px-3 py-2.5 text-center">
                      <p className="font-mono text-base font-bold text-secondary">
                        {profile.rating.toFixed(1)}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Rating
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              /* No Profile CTA */
              <Card
                className="group cursor-pointer overflow-hidden border border-dashed border-secondary/40 bg-card shadow-gold-glow transition-all hover:border-secondary/70"
                onClick={() => setShowCreateProfile(true)}
                data-ocid="coach_dashboard.profile.setup_cta"
              >
                <div className="flex flex-col items-center gap-4 px-8 py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10 transition-smooth group-hover:bg-secondary/20">
                    <Shield size={24} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-foreground">
                      Set Up Your Coach Profile
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Launch your AI Twin and start earning $99/mo Vault SaaS +
                      $10 per client seat.
                    </p>
                  </div>
                  <Button
                    type="button"
                    className="mt-2 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    data-ocid="coach_dashboard.profile.create_button"
                  >
                    <PlusCircle size={15} />
                    Create Profile
                  </Button>
                </div>
              </Card>
            )}
          </motion.div>
        </div>

        {/* Active Clients Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
          data-ocid="coach_dashboard.clients.section"
        >
          <Card className="overflow-hidden border-border/50 bg-card shadow-elevated">
            <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                  <Users size={15} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Active Clients
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {activeClients.length} client
                    {activeClients.length !== 1 ? "s" : ""} · ${SEAT_FEE}
                    /seat/mo
                  </p>
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => setShowAddClient(true)}
                className="gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="coach_dashboard.clients.add_button"
              >
                <UserPlus size={13} />
                Add Client
              </Button>
            </div>

            {clientsLoading ? (
              <div
                className="space-y-0"
                data-ocid="coach_dashboard.clients.loading_state"
              >
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 border-b border-border/30 px-6 py-3.5 last:border-0"
                  >
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <Skeleton className="ml-auto h-4 w-20" />
                  </div>
                ))}
              </div>
            ) : clients.length === 0 ? (
              <div
                className="flex flex-col items-center gap-3 px-6 py-12 text-center"
                data-ocid="coach_dashboard.clients.empty_state"
              >
                <Users size={32} className="text-muted-foreground/30" />
                <p className="text-sm text-muted-foreground">
                  No clients yet. Add your first client to start earning seat
                  fees.
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setShowAddClient(true)}
                  className="gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90"
                  data-ocid="coach_dashboard.clients.first_add_button"
                >
                  <UserPlus size={13} />
                  Add First Client
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/30">
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        Client ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        Monthly Fee
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        Start Date
                      </th>
                      <th className="px-4 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/20">
                    {clients.map((client, i) => (
                      <tr
                        key={String(client.clientId)}
                        className="transition-colors hover:bg-muted/20"
                        data-ocid={`coach_dashboard.clients.item.${i + 1}`}
                      >
                        <td className="px-6 py-3.5">
                          <span className="font-mono text-xs text-muted-foreground">
                            {String(client.clientId).slice(0, 20)}…
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusChip status={client.status} />
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <span className="font-mono text-sm font-semibold tabular-nums text-secondary">
                            ${Number(client.monthlyFee).toLocaleString()}/mo
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <span className="text-xs text-muted-foreground">
                            {formatDate(client.startDate)}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveClient(String(client.clientId))
                            }
                            disabled={removeClient.isPending}
                            className="rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-destructive/15 hover:text-destructive"
                            aria-label="Remove client"
                            data-ocid={`coach_dashboard.clients.delete_button.${i + 1}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Billing Status Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.25 }}
        data-ocid="coach_dashboard.billing.section"
      >
        <Card className="overflow-hidden border-secondary/20 bg-card">
          <div className="flex items-center gap-2.5 border-b border-border/50 px-6 py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10">
              <CreditCard size={15} className="text-secondary" />
            </div>
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-foreground">
                Billing Status
              </h2>
              <p className="text-xs text-muted-foreground">
                Your active subscriptions and fees
              </p>
            </div>
            <Link
              to="/billing"
              className="text-xs text-secondary hover:underline flex items-center gap-1"
              data-ocid="coach_dashboard.billing.view_full_link"
            >
              View Full History
            </Link>
          </div>
          <div className="divide-y divide-border/30">
            {/* Coach SaaS Fee */}
            <div
              className="flex items-center justify-between px-6 py-4"
              data-ocid="coach_dashboard.billing.saas_status"
            >
              <div>
                <p className="text-sm font-medium text-foreground">
                  Coach Vault SaaS Fee
                </p>
                <p className="text-xs text-muted-foreground">
                  Platform subscription · billed monthly
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-secondary">
                  $99/mo
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                    profile
                      ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
                      : "border border-border bg-muted text-muted-foreground"
                  }`}
                >
                  {profile ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
            {/* Seat Fees */}
            <div
              className="flex items-center justify-between px-6 py-4"
              data-ocid="coach_dashboard.billing.seats_status"
            >
              <div>
                <p className="text-sm font-medium text-foreground">
                  Client Seat Fees
                </p>
                <p className="text-xs text-muted-foreground">
                  {activeClients.length} active client
                  {activeClients.length !== 1 ? "s" : ""} · $10/seat/mo
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-secondary">
                ${seatRevenue}/mo
              </span>
            </div>
            {/* Total */}
            <div
              className="flex items-center justify-between bg-secondary/5 px-6 py-3"
              data-ocid="coach_dashboard.billing.total"
            >
              <p className="text-xs text-muted-foreground font-medium">
                Total monthly outgoings
              </p>
              <span className="font-mono text-sm font-bold text-secondary">
                ${(SAAS_FEE + seatRevenue).toLocaleString()}/mo
              </span>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Modals */}
      <CreateProfileModal
        open={showCreateProfile || editProfile}
        onClose={() => {
          setShowCreateProfile(false);
          setEditProfile(false);
        }}
        onSuccess={() => {
          setShowCreateProfile(false);
          setEditProfile(false);
        }}
      />
      <AddClientModal
        open={showAddClient}
        onClose={() => setShowAddClient(false)}
      />
    </div>
  );
}
