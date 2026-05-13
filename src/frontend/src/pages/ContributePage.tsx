import { CategorySelector } from "@/components/contribute/CategorySelector";
import {
  ContributionForm,
  MAX_CHARS,
  MIN_CHARS,
} from "@/components/contribute/ContributionForm";
import { ContributionPreview } from "@/components/contribute/ContributionPreview";
import { ContributionTypeSelector } from "@/components/contribute/ContributionTypeSelector";
import { SuccessConfirmation } from "@/components/contribute/SuccessConfirmation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAiInference } from "@/hooks/use-ai-inference";
import {
  useCategories,
  useMyProfile,
  useSubmitContribution,
} from "@/hooks/use-backend";
import type { AiQualityMetadata } from "@/types";
import { ContributionType, UserTier, getGradeBadgeClass } from "@/types";
import type { ContributionType as CT, CategoryPublic } from "@/types";
import { useRouter } from "@tanstack/react-router";
import { ArrowRight, Brain, Lock, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type Step = "category" | "type" | "content" | "preview" | "success";

const STEPS: { id: Step; label: string }[] = [
  { id: "category", label: "Category" },
  { id: "type", label: "Type" },
  { id: "content", label: "Content" },
  { id: "preview", label: "Review" },
];

function stepIndex(step: Step): number {
  const idx = STEPS.findIndex((s) => s.id === step);
  return idx === -1 ? 0 : idx;
}

export default function ContributePage() {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: profile } = useMyProfile();
  const submitMutation = useSubmitContribution();

  const { analyzeText, isAnalyzing } = useAiInference();

  const [step, setStep] = useState<Step>("category");
  const [selectedCategoryId, setSelectedCategoryId] = useState<bigint | null>(
    null,
  );
  const [selectedType, setSelectedType] = useState<CT | null>(null);
  const [content, setContent] = useState("");
  const [contentError, setContentError] = useState<string | null>(null);
  const [lastReward, setLastReward] = useState(0);
  const [aiMetadata, setAiMetadata] = useState<AiQualityMetadata | null>(null);
  const analyzeTextRef = useRef(analyzeText);

  const selectedCategory: CategoryPublic | null =
    categories?.find((c) => c.id === selectedCategoryId) ?? null;

  // Keep ref stable so useEffect doesn't re-run on every render
  useEffect(() => {
    analyzeTextRef.current = analyzeText;
  });

  useEffect(() => {
    if (!content.trim()) {
      setAiMetadata(null);
      return;
    }
    analyzeTextRef.current(content).then(setAiMetadata);
  }, [content]);

  function validateContent(val: string): string | null {
    const trimmed = val.trim();
    if (!trimmed) return "Content cannot be empty.";
    if (trimmed.length < MIN_CHARS)
      return `Minimum ${MIN_CHARS} characters required.`;
    if (trimmed.length > MAX_CHARS)
      return `Maximum ${MAX_CHARS} characters allowed.`;
    return null;
  }

  function handleNextFromCategory() {
    if (!selectedCategoryId) {
      toast.error("Please select a category.");
      return;
    }
    setStep("type");
  }

  function handleNextFromType() {
    if (!selectedType) {
      toast.error("Please select a contribution type.");
      return;
    }
    setStep("content");
  }

  function handleNextFromContent() {
    const err = validateContent(content);
    setContentError(err);
    if (err) return;
    setStep("preview");
  }

  function handleContentChange(val: string) {
    setContent(val);
    if (contentError) setContentError(validateContent(val));
  }

  async function handleSubmit() {
    if (!selectedCategory || !selectedType) return;
    const trimmed = content.trim();
    const err = validateContent(trimmed);
    if (err) {
      setContentError(err);
      setStep("content");
      return;
    }

    const multiplier = profile?.tier
      ? profile.tier === UserTier.gold
        ? 1.5
        : profile.tier === UserTier.silver
          ? 1.25
          : 1.0
      : 1.0;
    const reward = Math.round(Number(selectedCategory.rewardRate) * multiplier);
    setLastReward(reward);

    try {
      await submitMutation.mutateAsync({
        categoryId: selectedCategory.id,
        content: trimmed,
        contributionType: selectedType,
        ...(aiMetadata ? { aiQualityMetadata: aiMetadata } : {}),
      });
      setStep("success");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Submission failed. Please try again.";
      toast.error(msg);
    }
  }

  function handleReset() {
    setStep("category");
    setSelectedCategoryId(null);
    setSelectedType(null);
    setContent("");
    setContentError(null);
    setLastReward(0);
    setAiMetadata(null);
  }

  const currentStepIdx = step === "success" ? STEPS.length : stepIndex(step);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8" data-ocid="contribute.page">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15">
            <Upload className="h-5 w-5 text-accent" />
          </div>
          <h1 className="text-2xl font-bold text-foreground font-display">
            Contribute Data
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Share your knowledge and earn UBI credits. High-quality contributions
          are reviewed and rewarded.
        </p>
      </div>

      {/* Step indicator */}
      {step !== "success" && (
        <div className="mb-8" data-ocid="contribute.step_indicator">
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => {
              const done = i < currentStepIdx;
              const active = i === currentStepIdx;
              return (
                <div
                  key={s.id}
                  className="flex items-center flex-1 last:flex-none"
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={[
                        "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300",
                        done
                          ? "bg-accent text-accent-foreground"
                          : active
                            ? "bg-accent/20 text-accent ring-2 ring-accent"
                            : "bg-muted text-muted-foreground",
                      ].join(" ")}
                    >
                      {done ? "✓" : i + 1}
                    </div>
                    <span
                      className={[
                        "text-xs font-medium hidden sm:block",
                        active
                          ? "text-foreground"
                          : done
                            ? "text-accent"
                            : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={[
                        "flex-1 h-0.5 mx-2 mb-5 transition-all duration-300",
                        done ? "bg-accent" : "bg-border",
                      ].join(" ")}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step content */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        {step === "category" && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Select a Category
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose the data type that best fits your contribution.
              </p>
            </div>
            <CategorySelector
              categories={categories}
              isLoading={categoriesLoading}
              selectedId={selectedCategoryId}
              onSelect={setSelectedCategoryId}
            />
            <div className="flex justify-end">
              <Button
                type="button"
                data-ocid="contribute.category.next_button"
                onClick={handleNextFromCategory}
                disabled={!selectedCategoryId}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold disabled:opacity-40"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === "type" && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Contribution Type
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                How do you want to share your insight?
              </p>
            </div>
            <ContributionTypeSelector
              selected={selectedType}
              onSelect={setSelectedType}
            />
            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                data-ocid="contribute.type.back_button"
                onClick={() => setStep("category")}
                className="border-border hover:bg-muted/50"
              >
                Back
              </Button>
              <Button
                type="button"
                data-ocid="contribute.type.next_button"
                onClick={handleNextFromType}
                disabled={!selectedType}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold disabled:opacity-40"
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === "content" && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Write Your Response
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Be detailed and specific. Longer, thoughtful responses score
                higher.
              </p>
            </div>
            <ContributionForm
              value={content}
              onChange={handleContentChange}
              error={contentError}
            />

            {/* AI Quality Analysis panel */}
            {content.trim().length > 0 && (
              <AiQualityCard metadata={aiMetadata} isAnalyzing={isAnalyzing} />
            )}
            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                data-ocid="contribute.content.back_button"
                onClick={() => setStep("type")}
                className="border-border hover:bg-muted/50"
              >
                Back
              </Button>
              <Button
                type="button"
                data-ocid="contribute.content.next_button"
                onClick={handleNextFromContent}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                Review <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === "preview" && selectedCategory && selectedType && (
          <ContributionPreview
            category={selectedCategory}
            contributionType={selectedType}
            content={content}
            userTier={profile?.tier ?? null}
            isSubmitting={submitMutation.isPending}
            onEdit={() => setStep("content")}
            onSubmit={handleSubmit}
          />
        )}

        {step === "success" && (
          <SuccessConfirmation
            estimatedReward={lastReward}
            onSubmitAnother={handleReset}
            onViewDashboard={() => router.navigate({ to: "/dashboard" })}
          />
        )}
      </div>
    </div>
  );
}

// ── AiQualityCard ──────────────────────────────────────────────────────────
interface AiQualityCardProps {
  metadata: AiQualityMetadata | null;
  isAnalyzing: boolean;
}

function gradeTip(grade: string): string {
  if (grade === "A" || grade === "B")
    return "Excellent contribution — ready to submit.";
  if (grade === "C")
    return "Good contribution. Adding more detail or examples could improve your score.";
  if (grade === "D")
    return "Moderate quality. Consider expanding your response with specific examples.";
  return "This contribution needs more content. Aim for at least 150 words with clear, detailed explanations.";
}

function sentimentChipClass(sentiment: string): string {
  if (sentiment === "Positive") return "sentiment-positive";
  if (sentiment === "Critical") return "sentiment-critical";
  return "bg-muted text-muted-foreground border border-border";
}

function AiQualityCard({ metadata, isAnalyzing }: AiQualityCardProps) {
  return (
    <div
      data-ocid="contribute.ai_quality.card"
      className="rounded-xl border border-border bg-card/60 p-4 space-y-3 transition-smooth"
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15">
          <Brain className="h-4 w-4 text-accent" aria-hidden="true" />
        </div>
        <span className="text-sm font-semibold text-foreground">
          AI Quality Analysis
        </span>
        <span className="ml-auto text-xs text-muted-foreground">on-device</span>
      </div>

      {/* Body: loading shimmer or results */}
      {isAnalyzing || !metadata ? (
        <div
          data-ocid="contribute.ai_quality.loading_state"
          className="grid grid-cols-3 gap-3"
          aria-label="Analyzing quality…"
        >
          {Array.from({ length: 3 }, (_, i) => `skel-${i}`).map((key) => (
            <div key={key} className="shimmer h-10 rounded-lg" />
          ))}
        </div>
      ) : (
        <>
          {/* Metrics row */}
          <div className="flex flex-wrap gap-3 items-center">
            {/* Grade */}
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs text-muted-foreground">Grade</span>
              <Badge
                data-ocid="contribute.ai_quality.grade_badge"
                className={`text-base font-bold px-3 py-0.5 ${getGradeBadgeClass(metadata.gradeLetter)}`}
              >
                {metadata.gradeLetter}
              </Badge>
            </div>

            {/* Separator */}
            <div className="h-8 w-px bg-border" />

            {/* Sentiment */}
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs text-muted-foreground">Sentiment</span>
              <span
                data-ocid="contribute.ai_quality.sentiment_chip"
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${sentimentChipClass(metadata.sentimentLabel)}`}
              >
                {metadata.sentimentLabel}
              </span>
            </div>

            {/* Separator */}
            <div className="h-8 w-px bg-border" />

            {/* Word count */}
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs text-muted-foreground">Words</span>
              <span
                data-ocid="contribute.ai_quality.word_count"
                className="text-sm font-semibold text-foreground tabular-nums"
              >
                {Number(metadata.wordCount).toLocaleString()}
              </span>
            </div>

            {/* Score bar */}
            <div className="flex-1 min-w-[80px]">
              <div className="flex justify-between mb-0.5">
                <span className="text-xs text-muted-foreground">Score</span>
                <span className="text-xs font-semibold text-foreground tabular-nums">
                  {Math.round(metadata.qualityScore * 100)}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-700"
                  style={{
                    width: `${Math.round(metadata.qualityScore * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Tip */}
          <p
            data-ocid="contribute.ai_quality.tip_text"
            className={`text-xs px-3 py-2 rounded-lg ${
              metadata.gradeLetter === "A" || metadata.gradeLetter === "B"
                ? "sentiment-positive"
                : metadata.gradeLetter === "C"
                  ? "bg-secondary/10 text-secondary"
                  : metadata.gradeLetter === "D"
                    ? "sentiment-critical"
                    : "bg-destructive/10 text-destructive"
            }`}
          >
            {gradeTip(metadata.gradeLetter)}
          </p>
        </>
      )}

      {/* Privacy note */}
      <div
        data-ocid="contribute.ai_quality.privacy_note"
        className="flex items-center gap-1.5 text-xs text-muted-foreground/70"
      >
        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>
          Analysis runs locally on your device. Your text is never sent to any
          server for analysis.
        </span>
      </div>
    </div>
  );
}
