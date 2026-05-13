import type { CheckoutRequest } from "@/backend";
import { SubscriptionType } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCancelAiTwinSubscription,
  useCoachProfiles,
  useMyAiTwinSubscriptions,
  useSubscribeAiTwin,
} from "@/hooks/use-ai-twins";
import {
  useConfirmCheckoutSession,
  useCreateCheckoutSession,
} from "@/hooks/use-backend";
import {
  AlertTriangle,
  BarChart2,
  Brain,
  Megaphone,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const SPECIALTY_COLORS: Record<string, string> = {
  "Sales Strategy": "bg-secondary/15 text-secondary border-secondary/40",
  "Executive Leadership": "bg-accent/15 text-accent border-accent/40",
  "Data Science": "bg-accent/15 text-accent border-accent/40",
  "Marketing Growth":
    "bg-primary/20 text-primary-foreground/80 border-primary/40",
  "Sales & Negotiation": "bg-secondary/15 text-secondary border-secondary/40",
  "Product & Innovation": "bg-muted text-muted-foreground border-border",
};

const SPECIALTY_ICONS: Record<string, React.ReactNode> = {
  "Sales Strategy": <TrendingUp className="w-3 h-3" />,
  "Executive Leadership": <Brain className="w-3 h-3" />,
  "Data Science": <BarChart2 className="w-3 h-3" />,
  "Marketing Growth": <Megaphone className="w-3 h-3" />,
  "Sales & Negotiation": <TrendingUp className="w-3 h-3" />,
  "Product & Innovation": <Zap className="w-3 h-3" />,
};

type TabId = "browse" | "my-subscriptions";

export default function AiTwinsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("browse");
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);

  const { data: coaches = [], isLoading: coachesLoading } = useCoachProfiles();
  const { data: subscriptions = [], isLoading: subsLoading } =
    useMyAiTwinSubscriptions();
  const subscribeMutation = useSubscribeAiTwin();
  const cancelMutation = useCancelAiTwinSubscription();
  const createCheckout = useCreateCheckoutSession();
  const confirmCheckout = useConfirmCheckoutSession();

  // On return from Stripe checkout, confirm the AI Twin subscription
  useState(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    const coachId = params.get("coach_id");
    if (sessionId) {
      confirmCheckout.mutate(
        {
          sessionId,
          subscriptionType: SubscriptionType.aiTwin,
          subscriptionRef: coachId ?? "",
        },
        {
          onSuccess: () => {
            toast.success("AI Twin subscription activated!");
            window.history.replaceState({}, "", window.location.pathname);
          },
          onError: () => toast.error("Could not confirm subscription."),
        },
      );
    }
  });

  function handleSubscribe(coachId: string, coachName: string) {
    const req: CheckoutRequest = {
      subscriptionType: SubscriptionType.aiTwin,
      coachId,
      successUrl: `${window.location.href}?session_id={CHECKOUT_SESSION_ID}&coach_id=${coachId}`,
      cancelUrl: window.location.href,
    };
    createCheckout.mutate(req, {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") {
          window.location.href = res.ok.sessionUrl;
        } else {
          // Fall back to local mock subscribe when Stripe isn't configured
          subscribeMutation.mutate(coachId, {
            onSuccess: () =>
              toast.success(`Subscribed to ${coachName}'s AI Twin!`, {
                description:
                  "Personalized coaching sessions are now available.",
              }),
            onError: () =>
              toast.error("Subscription failed. Please try again."),
          });
        }
      },
      onError: () => {
        // Fall back to local mock subscribe
        subscribeMutation.mutate(coachId, {
          onSuccess: () =>
            toast.success(`Subscribed to ${coachName}'s AI Twin!`, {
              description: "Personalized coaching sessions are now available.",
            }),
          onError: () => toast.error("Subscription failed. Please try again."),
        });
      },
    });
  }

  function handleCancelConfirm() {
    if (!cancelTarget) return;
    cancelMutation.mutate(cancelTarget, {
      onSuccess: () => {
        toast.success("Subscription cancelled.");
        setCancelTarget(null);
      },
      onError: () => {
        toast.error("Failed to cancel. Please try again.");
        setCancelTarget(null);
      },
    });
  }

  const isSubscribed = (coachId: string) =>
    subscriptions.some((s) => s.coachId === coachId && s.status === "active");

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-secondary/15 border border-secondary/40 flex items-center justify-center">
              <Zap className="w-5 h-5 text-secondary" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">
              AI Twin Marketplace
            </h1>
          </div>
          <p className="text-muted-foreground text-base max-w-2xl mt-1">
            Subscribe to an AI-powered coach and get personalized guidance —
            available 24/7, trained on each expert’s methodology and real-world
            experience.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-card border border-border rounded-lg w-fit mb-8">
          {(["browse", "my-subscriptions"] as TabId[]).map((tab) => (
            <button
              key={tab}
              type="button"
              data-ocid={`ai-twins.${tab}.tab`}
              onClick={() => setActiveTab(tab)}
              className={[
                "px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 capitalize",
                activeTab === tab
                  ? "bg-secondary/15 text-secondary shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {tab === "browse" ? "Browse Coaches" : "My Subscriptions"}
              {tab === "my-subscriptions" && subscriptions.length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                  {subscriptions.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Browse Coaches Tab */}
        {activeTab === "browse" && (
          <div>
            {coachesLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-72 rounded-xl bg-card" />
                ))}
              </div>
            ) : (
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.08 } },
                }}
              >
                {coaches.map((coach, i) => (
                  <motion.div
                    key={coach.id}
                    data-ocid={`ai-twins.coach.item.${i + 1}`}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: "easeOut" },
                      },
                    }}
                  >
                    <CoachCard
                      coach={coach}
                      subscribed={isSubscribed(coach.id)}
                      pending={
                        subscribeMutation.isPending &&
                        subscribeMutation.variables === coach.id
                      }
                      onSubscribe={() => handleSubscribe(coach.id, coach.name)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        )}

        {/* My Subscriptions Tab */}
        {activeTab === "my-subscriptions" && (
          <div>
            {subsLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-24 rounded-xl bg-card" />
                ))}
              </div>
            ) : subscriptions.length === 0 ? (
              <motion.div
                data-ocid="ai-twins.subscriptions.empty_state"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-foreground font-semibold text-lg mb-2">
                  No active subscriptions
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                  Browse coaches above and subscribe to an AI Twin for
                  personalized guidance.
                </p>
                <Button
                  type="button"
                  data-ocid="ai-twins.empty.browse_button"
                  onClick={() => setActiveTab("browse")}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                >
                  Browse Coaches
                </Button>
              </motion.div>
            ) : (
              <motion.div
                className="space-y-4"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.07 } },
                }}
              >
                {subscriptions.map((sub, i) => (
                  <motion.div
                    key={sub.id}
                    data-ocid={`ai-twins.subscription.item.${i + 1}`}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.3, ease: "easeOut" },
                      },
                    }}
                  >
                    <SubscriptionRow
                      sub={sub}
                      cancelling={
                        cancelMutation.isPending &&
                        cancelMutation.variables === sub.id
                      }
                      onCancel={() => setCancelTarget(sub.id)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Cancel Confirm Dialog */}
      {cancelTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          aria-modal="true"
          data-ocid="ai-twins.cancel.dialog"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-card border border-border rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-destructive/15 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Cancel Subscription
                </h3>
                <p className="text-sm text-muted-foreground">
                  This action cannot be undone.
                </p>
              </div>
            </div>
            <Separator className="my-4 bg-border" />
            <p className="text-sm text-muted-foreground mb-6">
              Are you sure you want to cancel this AI Twin subscription? You’ll
              lose access at the end of the current billing period.
            </p>
            <div className="flex gap-3 justify-end">
              <Button
                type="button"
                variant="outline"
                data-ocid="ai-twins.cancel.cancel_button"
                onClick={() => setCancelTarget(null)}
                className="border-border text-foreground hover:bg-muted"
              >
                Keep Subscription
              </Button>
              <Button
                type="button"
                data-ocid="ai-twins.cancel.confirm_button"
                onClick={handleCancelConfirm}
                disabled={cancelMutation.isPending}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {cancelMutation.isPending
                  ? "Cancelling…"
                  : "Cancel Subscription"}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// ─── Coach Card ───────────────────────────────────────────────────────────────

import type {
  AiTwinSubscription as AiTwinSub,
  CoachProfile,
} from "@/hooks/use-ai-twins";

function CoachCard({
  coach,
  subscribed,
  pending,
  onSubscribe,
}: {
  coach: CoachProfile;
  subscribed: boolean;
  pending: boolean;
  onSubscribe: () => void;
}) {
  const specialtyColor =
    SPECIALTY_COLORS[coach.specialty] ??
    "bg-muted text-muted-foreground border-border";
  const specialtyIcon = SPECIALTY_ICONS[coach.specialty];

  return (
    <Card className="bg-card border-border flex flex-col h-full overflow-hidden group hover:border-secondary/50 transition-colors duration-200">
      <div className="p-5 flex-1 flex flex-col">
        {/* Avatar + Name */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold font-display flex-shrink-0 border bg-accent/15 border-accent/40 text-accent">
            {coach.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate">
              {coach.name}
            </h3>
            <span
              className={`inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${specialtyColor}`}
            >
              {specialtyIcon}
              {coach.specialty}
            </span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1">
          {coach.bio}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-secondary fill-secondary" />
            <span className="text-sm font-medium text-foreground">
              {coach.rating.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {Number(coach.subscriberCount).toLocaleString()} subscribers
            </span>
          </div>
          <div className="ml-auto">
            <span className="font-mono text-secondary font-bold text-base">
              ${Number(coach.monthlyFee)}
              <span className="text-muted-foreground font-normal text-xs">
                /mo
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Subscribe button */}
      <div className="px-5 pb-5">
        {subscribed ? (
          <Button
            type="button"
            disabled
            className="w-full bg-accent/15 text-accent border border-accent/40 cursor-default"
          >
            <Zap className="w-4 h-4 mr-2" />
            Subscribed
          </Button>
        ) : (
          <Button
            type="button"
            data-ocid="ai-twins.coach.subscribe_button"
            onClick={onSubscribe}
            disabled={pending}
            className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-all duration-200"
          >
            {pending
              ? "Subscribing…"
              : `Subscribe — ${Number(coach.monthlyFee)}/mo`}
          </Button>
        )}
      </div>
    </Card>
  );
}

// ─── Subscription Row ─────────────────────────────────────────────────────────

function SubscriptionRow({
  sub,
  cancelling,
  onCancel,
}: {
  sub: AiTwinSub;
  cancelling: boolean;
  onCancel: () => void;
}) {
  return (
    <Card className="bg-card border-border hover:border-accent/40 transition-colors duration-200">
      <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-display font-semibold text-foreground">
              Subscription #{sub.id.slice(0, 8)}
            </span>
            <Badge
              variant="outline"
              className="text-xs border-secondary/40 text-secondary bg-secondary/10"
            >
              {sub.status === "active" ? "Active" : "Cancelled"}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-4 mt-1">
            <span className="text-xs text-muted-foreground">
              Coach ID: {sub.coachId.toString().slice(0, 12)}…
            </span>
            <span className="font-mono text-secondary text-sm font-semibold">
              ${Number(sub.monthlyFee)}/mo
            </span>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-ocid="ai-twins.subscription.cancel_button"
          onClick={onCancel}
          disabled={cancelling || sub.status !== "active"}
          className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive flex-shrink-0"
        >
          {cancelling ? "Cancelling…" : "Cancel"}
        </Button>
      </div>
    </Card>
  );
}
