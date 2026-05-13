import { Badge } from "@/components/ui/badge";
import { useGetPublicCredential } from "@/hooks/use-backend";
import { useParams } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Shield, XCircle } from "lucide-react";
import { motion } from "motion/react";

const MS_PER_NS = 1_000_000n;
function fmtDate(ts: bigint) {
  return new Date(Number(ts / MS_PER_NS)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function CredentialVerificationPage() {
  const { credentialId, principalId } = useParams({
    from: "/verify-credential/$credentialId/$principalId",
  });

  const {
    data: credential,
    isLoading,
    isError,
  } = useGetPublicCredential(credentialId, principalId);

  const isVerified = (credential?.isActive ?? false) && !credential?.isRevoked;

  return (
    <div
      data-ocid="credential_verification.page"
      className="min-h-screen bg-background flex flex-col"
    >
      {/* Minimal header */}
      <header className="border-b border-border bg-card px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg gradient-gold-accent flex items-center justify-center shrink-0">
          <Shield size={16} className="text-secondary-foreground" />
        </div>
        <span className="font-display font-semibold text-lg text-foreground">
          Cognito
        </span>
        <span className="ml-2 text-muted-foreground text-sm">
          · Credential Verification
        </span>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {isLoading ? (
            <LoadingState />
          ) : isError || !credential ? (
            <NotFoundState />
          ) : (
            <VerificationResult
              credential={credential}
              isVerified={isVerified}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-6 py-4 text-center">
        <p className="text-xs text-muted-foreground">
          This verification is powered by Cognito — privacy-preserving
          credential infrastructure on the Internet Computer.
        </p>
      </footer>
    </div>
  );
}

function LoadingState() {
  return (
    <div
      data-ocid="credential_verification.loading_state"
      className="text-center space-y-4"
    >
      <div className="w-20 h-20 rounded-full border-2 border-secondary/30 mx-auto flex items-center justify-center animate-pulse">
        <Shield size={32} className="text-secondary/60" />
      </div>
      <p className="text-muted-foreground">Verifying credential…</p>
    </div>
  );
}

function NotFoundState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      data-ocid="credential_verification.error_state"
      className="text-center space-y-5"
    >
      <div className="w-24 h-24 rounded-full border-2 border-destructive/40 bg-destructive/10 mx-auto flex items-center justify-center">
        <XCircle size={40} className="text-destructive" />
      </div>
      <div>
        <h1 className="font-display text-xl font-bold text-foreground mb-2">
          Credential Not Found
        </h1>
        <p className="text-sm text-muted-foreground">
          This credential could not be found or has been removed. The link may
          be expired, revoked, or incorrect.
        </p>
      </div>
      <Badge variant="destructive" className="gap-1">
        <AlertTriangle size={12} /> Invalid or Revoked
      </Badge>
    </motion.div>
  );
}

interface PublicCredView {
  credentialType: string;
  holderAlias: string;
  verificationDate: bigint;
  expiresAt?: bigint;
  isActive: boolean;
  isRevoked: boolean;
}

function VerificationResult({
  credential,
  isVerified,
}: {
  credential: PublicCredView;
  isVerified: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Status badge */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.15,
            type: "spring",
            stiffness: 220,
            damping: 16,
          }}
          className={`w-28 h-28 rounded-full mx-auto flex items-center justify-center mb-4 ${
            isVerified
              ? "gradient-gold-accent shadow-gold-glow"
              : "border-2 border-destructive/50 bg-destructive/10"
          }`}
        >
          {isVerified ? (
            <CheckCircle2 size={52} className="text-secondary-foreground" />
          ) : (
            <XCircle size={52} className="text-destructive" />
          )}
        </motion.div>
        <h1
          className={`font-display text-2xl font-bold mb-1 ${
            isVerified ? "text-foreground" : "text-destructive"
          }`}
        >
          {isVerified ? "Verified on Cognito" : "Credential Revoked"}
        </h1>
        <p className="text-muted-foreground text-sm">
          {isVerified
            ? "This credential has been cryptographically verified."
            : "This credential has been revoked by its holder."}
        </p>
      </div>

      {/* Credential details card */}
      <div
        data-ocid="credential_verification.card"
        className={`rounded-2xl border p-6 space-y-4 ${
          isVerified
            ? "border-secondary/30 bg-card shadow-gold-glow"
            : "border-destructive/30 bg-card"
        }`}
      >
        <DetailRow
          label="Credential Type"
          value={credential.credentialType}
          highlight={isVerified}
        />
        <DetailRow label="Holder" value={credential.holderAlias} />
        <DetailRow
          label="Verified On"
          value={fmtDate(credential.verificationDate)}
        />
        {credential.expiresAt !== undefined && (
          <DetailRow label="Expires" value={fmtDate(credential.expiresAt)} />
        )}
        <div className="pt-2 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Status</span>
          {isVerified ? (
            <Badge className="gap-1 bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
              <CheckCircle2 size={10} /> Active &amp; Verified
            </Badge>
          ) : (
            <Badge variant="destructive" className="gap-1">
              <XCircle size={10} /> Revoked
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function DetailRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs text-muted-foreground shrink-0">{label}</span>
      <span
        className={`text-sm font-medium text-right truncate ${
          highlight ? "text-secondary" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
