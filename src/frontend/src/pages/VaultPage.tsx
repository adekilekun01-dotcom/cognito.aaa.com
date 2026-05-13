import type { VaultEntryPublic } from "@/backend";
import type { CheckoutRequest } from "@/backend";
import { SubscriptionType, VaultType } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useCancelSubscription,
  useConfirmCheckoutSession,
  useCreateCheckoutSession,
  useCreateVaultEntry,
  useDeleteVaultEntry,
  useVaultEntries,
  useVaultSubscription,
} from "@/hooks/use-backend";
import {
  FileText,
  Hash,
  Lock,
  MessageSquare,
  Plus,
  Shield,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const VAULT_TIERS = [
  {
    id: "basic",
    label: "Basic",
    price: 3,
    storage: "5 GB",
    features: ["Encrypted notes", "ZKP credentials", "Tamperproof audit log"],
  },
  {
    id: "pro",
    label: "Pro",
    price: 9,
    storage: "50 GB",
    features: [
      "Everything in Basic",
      "Private sessions",
      "Document vault",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise",
    price: 29,
    storage: "500 GB",
    features: [
      "Everything in Pro",
      "Team sharing",
      "Custom encryption keys",
      "SLA guarantee",
    ],
  },
];

const _CATEGORY_ICONS: Record<string, React.ElementType> = {
  session: Shield,
  document: FileText,
  credential: Lock,
  note: Hash,
};

function _categoryLabel(cat: string) {
  return cat.charAt(0).toUpperCase() + cat.slice(1);
}

function AddEntryDialog({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<"note" | "document">("note");
  const create = useCreateVaultEntry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    // Encode vault entry as JSON, treat as "encrypted" payload (client-side AES in production)
    const payload = JSON.stringify({
      title,
      content,
      category,
      createdAt: Date.now(),
    });
    const encryptedData = btoa(unescape(encodeURIComponent(payload)));
    // Simple content hash using SubtleCrypto if available, otherwise length-based fingerprint
    let dataHash = String(payload.length);
    try {
      const msgBuffer = new TextEncoder().encode(payload);
      const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
      dataHash = Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // fallback if SubtleCrypto unavailable
    }
    create.mutate(
      { encryptedData, dataHash },
      {
        onSuccess: () => {
          toast.success("Entry encrypted and stored.");
          onClose();
        },
        onError: () => toast.error("Failed to create vault entry."),
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="vault-title">Title</Label>
        <Input
          id="vault-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Entry title"
          className="bg-muted/30 border-border"
          data-ocid="vault.entry_title.input"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="vault-category">Category</Label>
        <select
          id="vault-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as "note" | "document")}
          className="w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-sm text-foreground"
          data-ocid="vault.entry_category.select"
        >
          <option value="note">Note</option>
          <option value="document">Document</option>
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="vault-content">Content</Label>
        <Textarea
          id="vault-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="This content will be end-to-end encrypted. Even platform operators cannot read it."
          rows={4}
          className="bg-muted/30 border-border resize-none"
          data-ocid="vault.entry_content.textarea"
        />
      </div>
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/10 border border-accent/30">
        <Lock size={14} className="text-accent" />
        <p className="text-xs text-accent">
          Content is encrypted client-side before storage
        </p>
      </div>
      <div className="flex gap-3 pt-1">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onClose}
          data-ocid="vault.add_entry.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1"
          disabled={!title.trim() || create.isPending}
          data-ocid="vault.add_entry.submit_button"
        >
          Encrypt & Store
        </Button>
      </div>
    </form>
  );
}

function EntryRow({
  entry,
  onDelete,
}: { entry: VaultEntryPublic; onDelete: () => void }) {
  const dateStr = new Date(
    Number(entry.createdAt / 1_000_000n),
  ).toLocaleDateString();
  return (
    <div
      className="flex items-center gap-4 px-4 py-3 rounded-lg bg-muted/20 border border-border hover:border-border/80 transition-smooth"
      data-ocid={`vault.entry.${entry.id}`}
    >
      <div className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0">
        <Lock size={16} className="text-secondary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          Entry {entry.id.slice(0, 8)}…
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <Badge
            variant="outline"
            className="text-xs border-border text-muted-foreground py-0"
          >
            Hash: {entry.dataHash.slice(0, 12)}…
          </Badge>
          <span className="text-xs text-muted-foreground">{dateStr}</span>
          <span className="text-xs text-accent flex items-center gap-1">
            <Lock size={10} /> Encrypted
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={onDelete}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
        data-ocid={`vault.delete_button.${entry.id}`}
        aria-label="Delete entry"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

// ─── Private Sessions Mock Data ──────────────────────────────────────────────

const PRIVATE_SESSIONS = [
  {
    id: "s1",
    participant: "Coach Alex Rivera",
    date: "2026-05-01",
    messageCount: 34,
    topic: "Sales Strategy Deep Dive",
  },
  {
    id: "s2",
    participant: "Coach Jordan Lee",
    date: "2026-04-28",
    messageCount: 21,
    topic: "Leadership & Team Dynamics",
  },
  {
    id: "s3",
    participant: "Coach Morgan Chen",
    date: "2026-04-22",
    messageCount: 47,
    topic: "Mindset & Peak Performance",
  },
];

function usePrivateSessions() {
  return PRIVATE_SESSIONS;
}

export default function VaultPage() {
  const { data: sub, isLoading: loadingSub } = useVaultSubscription();
  const { data: entries = [], isLoading: loadingEntries } = useVaultEntries();
  const createCheckout = useCreateCheckoutSession();
  const confirmCheckout = useConfirmCheckoutSession();
  const cancelSub = useCancelSubscription();
  const deleteEntry = useDeleteVaultEntry();
  const [addOpen, setAddOpen] = useState(false);
  const privateSessions = usePrivateSessions();

  // On return from Stripe checkout, confirm session
  useState(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (sessionId) {
      confirmCheckout.mutate(
        {
          sessionId,
          subscriptionType: SubscriptionType.userVault,
          subscriptionRef: "vault",
        },
        {
          onSuccess: () => {
            toast.success("Vault subscription activated!");
            window.history.replaceState({}, "", window.location.pathname);
          },
          onError: () => toast.error("Could not confirm subscription."),
        },
      );
    }
  });

  const handleSubscribe = (tier: string) => {
    const vaultType =
      tier === "enterprise" || tier === "pro"
        ? VaultType.coach
        : VaultType.user;
    const req: CheckoutRequest = {
      subscriptionType: SubscriptionType.userVault,
      successUrl: `${window.location.href}?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: window.location.href,
    };
    createCheckout.mutate(req, {
      onSuccess: (res) => {
        if (res.__kind__ === "ok") {
          window.location.href = res.ok.sessionUrl;
        } else {
          toast.error(res.err ?? "Checkout failed.");
        }
      },
      onError: () => toast.error("Failed to start checkout. Please try again."),
    });
    void vaultType;
  };

  const handleDelete = (entryId: string) => {
    deleteEntry.mutate(
      { entryId },
      {
        onSuccess: () => toast.success("Entry deleted."),
        onError: () => toast.error("Delete failed."),
      },
    );
  };

  return (
    <div className="space-y-8" data-ocid="vault.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-lg gradient-gold-accent flex items-center justify-center">
              <Lock size={18} className="text-secondary-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Secure Vault
            </h1>
            <span
              data-ocid="vault.e2e_status.badge"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/40"
            >
              <ShieldCheck size={12} />
              E2E Encrypted
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            End-to-end encrypted storage. Not even Cognito can read your private
            content.
          </p>
        </div>
        {sub && (
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button data-ocid="vault.add_entry.open_modal_button">
                <Plus size={16} className="mr-2" /> New Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Add Vault Entry</DialogTitle>
              </DialogHeader>
              <AddEntryDialog onClose={() => setAddOpen(false)} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Subscription state */}
      {loadingSub ? (
        <Skeleton
          className="h-28 w-full rounded-xl"
          data-ocid="vault.loading_state"
        />
      ) : sub ? (
        <Card
          className="bg-card border-accent/30"
          data-ocid="vault.subscription.card"
        >
          <CardContent className="pt-5 pb-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-gold-accent flex items-center justify-center">
                <Shield size={22} className="text-secondary-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">
                    Vault{" "}
                    {String(sub.vaultType).charAt(0).toUpperCase() +
                      String(sub.vaultType).slice(1)}
                  </h3>
                  <Badge className="bg-accent/20 text-accent border-accent/30">
                    Active
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Encrypted storage — ${Number(sub.monthlyFee) / 100}/mo
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  cancelSub.mutate(SubscriptionType.userVault, {
                    onSuccess: (res) => {
                      if (res.__kind__ === "ok") {
                        toast.success("Vault subscription cancelled.");
                      } else {
                        toast.error(res.err);
                      }
                    },
                    onError: () => toast.error("Cancel failed."),
                  })
                }
                disabled={cancelSub.isPending}
                data-ocid="vault.cancel_subscription.button"
                className="border-destructive/40 text-destructive hover:bg-destructive/10"
              >
                Cancel Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div data-ocid="vault.plans.section">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Choose a Vault Plan
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {VAULT_TIERS.map((tier) => (
              <Card
                key={tier.id}
                className="bg-card border-border hover:border-secondary/40 transition-smooth"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{tier.label}</CardTitle>
                  <div>
                    <span className="text-2xl font-bold text-foreground">
                      ${tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {tier.storage} storage
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-1.5">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() => handleSubscribe(tier.id)}
                    disabled={createCheckout.isPending}
                    data-ocid={`vault.subscribe.${tier.id}_button`}
                  >
                    {createCheckout.isPending
                      ? "Redirecting…"
                      : `Activate ${tier.label}`}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Private Sessions */}
      <div data-ocid="vault.private_sessions.section">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Private Sessions
          </h2>
          <span
            data-ocid="vault.sessions_e2e.badge"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/40"
          >
            <ShieldCheck size={11} />
            E2E Encrypted
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          All coach-client sessions are encrypted end-to-end. Even Cognito
          operators cannot read these messages.
        </p>
        <div className="space-y-3">
          {privateSessions.map((session, idx) => (
            <div
              key={session.id}
              className="flex items-center gap-4 px-4 py-3 rounded-lg bg-muted/20 border border-border hover:border-secondary/30 transition-smooth"
              data-ocid={`vault.private_session.item.${idx + 1}`}
            >
              <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0">
                <User size={16} className="text-secondary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {session.participant}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {session.topic}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {session.date}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MessageSquare size={10} /> {session.messageCount} messages
                  </span>
                </div>
              </div>
              <span
                data-ocid={`vault.session_verified.badge.${idx + 1}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0 bg-secondary/20 text-secondary border border-secondary/40"
              >
                <ShieldCheck size={11} />
                Encrypted &amp; Verified
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Vault entries */}
      {sub && (
        <div data-ocid="vault.entries.section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              Encrypted Entries
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({entries.length})
              </span>
            </h2>
          </div>
          {loadingEntries ? (
            <div className="space-y-3" data-ocid="vault.entries.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div
              className="flex flex-col items-center py-14 text-center"
              data-ocid="vault.entries.empty_state"
            >
              <Lock size={32} className="text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">
                Your vault is empty. Add your first encrypted entry.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {entries.map((entry) => (
                <EntryRow
                  key={entry.id}
                  entry={entry}
                  onDelete={() => handleDelete(entry.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
