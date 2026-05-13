import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMySharedCredentials,
  useMyVerifiedCredentials,
  useRevokeCredentialShare,
  useShareCredential,
} from "@/hooks/use-backend";
import { formatDate } from "@/types";
import type { VerifiedCredential } from "@/types";
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Link2,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const MS_PER_NS = 1_000_000n;
function timestampToMs(ts: bigint) {
  return Number(ts / MS_PER_NS);
}
function isExpired(expiresAt: bigint) {
  return Date.now() > timestampToMs(expiresAt);
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="currentColor"
      aria-label="LinkedIn"
      role="img"
    >
      <title>LinkedIn</title>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface SharedRecord {
  credentialId: string;
  verificationUrl: string;
  isRevoked: boolean;
}

function CredentialCard({
  cred,
  sharedRecord,
  onShare,
  onRevoke,
  isSharing,
  isRevoking,
}: {
  cred: VerifiedCredential;
  sharedRecord: SharedRecord | undefined;
  onShare: (id: bigint) => void;
  onRevoke: (id: string) => void;
  isSharing: boolean;
  isRevoking: boolean;
}) {
  const expired = isExpired(cred.expiresAt);
  const activeShare = sharedRecord && !sharedRecord.isRevoked;

  function copyLink() {
    if (!sharedRecord) return;
    navigator.clipboard.writeText(sharedRecord.verificationUrl).then(() => {
      toast.success("Verification link copied!", { duration: 3000 });
    });
  }

  function openLinkedIn() {
    if (!sharedRecord) return;
    const text = `I'm verified on Cognito as ${cred.credentialType}. You can verify my credential here: ${sharedRecord.verificationUrl}`;
    const url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(sharedRecord.verificationUrl)}&summary=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      data-ocid="credential_sharing.card"
      className={`rounded-xl border p-5 flex flex-col gap-4 transition-all duration-200 ${
        activeShare
          ? "border-secondary/40 bg-card shadow-gold-glow"
          : "border-border bg-card hover:border-muted-foreground/30"
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-1.5 rounded-lg bg-secondary/10 shrink-0">
            <ShieldCheck size={16} className="text-secondary" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm text-foreground truncate">
              {cred.credentialType}
            </p>
            <p className="text-xs text-muted-foreground">
              Issued {formatDate(cred.issuedAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {expired ? (
            <Badge variant="destructive" className="gap-1 text-xs">
              <XCircle size={10} /> Expired
            </Badge>
          ) : (
            <Badge className="gap-1 text-xs bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
              <CheckCircle2 size={10} /> Active
            </Badge>
          )}
          {activeShare && (
            <Badge className="gap-1 text-xs bg-secondary/15 text-secondary border-secondary/30">
              <Link2 size={10} /> Shared
            </Badge>
          )}
        </div>
      </div>

      {/* Dates */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock size={11} /> Expires {formatDate(cred.expiresAt)}
        </span>
      </div>

      {/* Share URL preview */}
      {activeShare && (
        <div className="rounded-lg border border-secondary/20 bg-secondary/5 px-3 py-2">
          <p className="text-xs text-muted-foreground mb-1">Verification URL</p>
          <p className="text-xs font-mono text-foreground truncate">
            {sharedRecord.verificationUrl}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        {activeShare ? (
          <>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-ocid="credential_sharing.copy_link_button"
              onClick={copyLink}
              className="gap-1.5 border-border text-foreground hover:border-secondary/40 hover:text-secondary text-xs h-8"
            >
              <Copy size={12} /> Copy Link
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-ocid="credential_sharing.linkedin_button"
              onClick={openLinkedIn}
              className="gap-1.5 border-border text-foreground hover:border-accent/40 hover:text-accent text-xs h-8"
            >
              <LinkedInIcon /> LinkedIn
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              data-ocid="credential_sharing.revoke_button"
              disabled={isRevoking}
              onClick={() => onRevoke(sharedRecord.credentialId)}
              className="gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive text-xs h-8 ml-auto"
            >
              {isRevoking ? (
                <Clock size={12} className="animate-spin" />
              ) : (
                <Trash2 size={12} />
              )}
              Revoke
            </Button>
          </>
        ) : (
          <Button
            type="button"
            size="sm"
            data-ocid="credential_sharing.share_button"
            disabled={isSharing || expired}
            onClick={() => onShare(cred.id)}
            className="gap-1.5 bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary/20 text-xs h-8"
            variant="ghost"
          >
            {isSharing ? (
              <>
                <Clock size={12} className="animate-spin" /> Sharing…
              </>
            ) : (
              <>
                <ExternalLink size={12} /> Share Credential
              </>
            )}
          </Button>
        )}
      </div>
    </motion.div>
  );
}

function PageSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: 4 }, (_, i) => `sk-${i}`).map((k) => (
        <Skeleton key={k} className="h-48 rounded-xl" />
      ))}
    </div>
  );
}

export default function CredentialSharingPage() {
  const { data: verified = [], isLoading: loadingVerified } =
    useMyVerifiedCredentials();
  const { data: sharedRecords = [], isLoading: loadingShared } =
    useMySharedCredentials();

  const share = useShareCredential();
  const revoke = useRevokeCredentialShare();

  const [sharingId, setSharingId] = useState<bigint | null>(null);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  // Optimistic: track locally-revoked IDs until query refetches
  const [locallyRevoked, setLocallyRevoked] = useState<Set<string>>(new Set());

  const isLoading = loadingVerified || loadingShared;

  // Build map: credentialType → SharedRecord (non-revoked wins)
  const shareMap = new Map<string, SharedRecord>();
  for (const r of sharedRecords) {
    if (!r.isRevoked && !locallyRevoked.has(r.credentialId)) {
      shareMap.set(r.credentialType, {
        credentialId: r.credentialId,
        verificationUrl: r.verificationUrl,
        isRevoked: false,
      });
    }
  }

  async function handleShare(credentialId: bigint) {
    setSharingId(credentialId);
    try {
      const result = await share.mutateAsync(String(credentialId));
      if ("ok" in result) {
        toast.success("Credential shared!", {
          description: "Your verification link is ready to copy.",
        });
      } else {
        toast.error("Share failed", { description: result.err });
      }
    } catch {
      toast.error("Share failed", { description: "Please try again." });
    } finally {
      setSharingId(null);
    }
  }

  async function handleRevoke(credentialId: string) {
    setRevokingId(credentialId);
    // Optimistic update
    setLocallyRevoked((prev) => new Set([...prev, credentialId]));
    try {
      const result = await revoke.mutateAsync(credentialId);
      if ("ok" in result) {
        toast.success("Share revoked", {
          description: "The verification link is no longer active.",
        });
      } else {
        // Rollback optimistic update
        setLocallyRevoked((prev) => {
          const next = new Set(prev);
          next.delete(credentialId);
          return next;
        });
        toast.error("Revoke failed", { description: result.err });
      }
    } catch {
      setLocallyRevoked((prev) => {
        const next = new Set(prev);
        next.delete(credentialId);
        return next;
      });
      toast.error("Revoke failed", { description: "Please try again." });
    } finally {
      setRevokingId(null);
    }
  }

  return (
    <div
      data-ocid="credential_sharing.page"
      className="max-w-5xl mx-auto px-4 py-8 space-y-10"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/30">
            <ExternalLink className="text-secondary" size={22} />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Share Your Verified Credentials
          </h1>
        </div>
        <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">
          Generate a public verification link for any of your verified
          credentials. Share on LinkedIn, your résumé, or anywhere else. Revoke
          access at any time.
        </p>
      </motion.div>

      {/* Credentials grid */}
      <section data-ocid="credential_sharing.list">
        {isLoading ? (
          <PageSkeleton />
        ) : verified.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="credential_sharing.empty_state"
            className="border border-dashed border-border rounded-xl p-12 text-center"
          >
            <ShieldCheck
              size={40}
              className="mx-auto text-muted-foreground mb-4"
            />
            <p className="font-display font-semibold text-foreground mb-1">
              No verified credentials yet
            </p>
            <p className="text-sm text-muted-foreground">
              Verify your first credential on the{" "}
              <a
                href="/credentials"
                className="text-secondary underline underline-offset-2 hover:text-secondary/80"
              >
                Credentials page
              </a>{" "}
              to start sharing.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {verified.map((cred, idx) => (
              <motion.div
                key={String(cred.id)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07, duration: 0.32 }}
              >
                <CredentialCard
                  cred={cred}
                  sharedRecord={shareMap.get(cred.credentialType)}
                  onShare={handleShare}
                  onRevoke={handleRevoke}
                  isSharing={sharingId === cred.id}
                  isRevoking={revokingId !== null}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Info footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-xl border border-accent/20 bg-accent/5 px-5 py-4 flex items-start gap-3"
      >
        <ShieldCheck size={18} className="text-accent shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-accent">
            Privacy-preserving sharing
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Verification links expose only your credential type, alias, and
            status — never your underlying data or identity. You can revoke any
            link at any time and it will immediately stop working for external
            viewers.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
