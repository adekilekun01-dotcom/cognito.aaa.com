import type { AiQualityMetadata } from "@/backend";
import { useCallback, useRef, useState } from "react";

// Transition words that signal coherence / logical flow
const TRANSITION_WORDS = [
  "however",
  "therefore",
  "additionally",
  "furthermore",
  "consequently",
  "moreover",
  "nevertheless",
  "nonetheless",
  "although",
  "whereas",
  "alternatively",
  "specifically",
  "notably",
  "similarly",
  "conversely",
  "ultimately",
  "essentially",
  "accordingly",
  "subsequently",
  "particularly",
];

const POSITIVE_WORDS = [
  "great",
  "excellent",
  "love",
  "positive",
  "good",
  "helpful",
  "interesting",
  "valuable",
  "amazing",
  "benefit",
  "improve",
  "happy",
  "wonderful",
  "outstanding",
  "effective",
  "efficient",
  "clear",
  "useful",
  "innovative",
  "insightful",
];

const NEGATIVE_WORDS = [
  "bad",
  "terrible",
  "hate",
  "awful",
  "negative",
  "poor",
  "useless",
  "boring",
  "problem",
  "difficult",
  "fail",
  "disappointing",
  "wrong",
  "worse",
  "confusing",
  "complex",
  "broken",
  "lacking",
  "unreliable",
  "frustrating",
];

function stdDev(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance =
    values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

function sigmoid(x: number, midpoint: number, steepness: number): number {
  return 1 / (1 + Math.exp(-steepness * (x - midpoint)));
}

function analyzeTextSync(text: string): AiQualityMetadata {
  const trimmed = text.trim();

  // ── Word count ────────────────────────────────────────────────────────────
  const words = trimmed
    .split(/\s+/)
    .filter((w) => w.replace(/[^a-z0-9]/gi, "").length > 0);
  const wordCount = words.length;

  if (wordCount === 0) {
    return {
      wordCount: BigInt(0),
      qualityScore: 0,
      gradeLetter: "F",
      sentimentLabel: "Neutral",
    };
  }

  // ── Length score (sigmoid centered at 150 words, soft floor at 50) ────────
  const lengthScore =
    wordCount < 50
      ? sigmoid(wordCount, 25, 0.12) * 0.5
      : sigmoid(wordCount, 150, 0.02);

  // ── Vocabulary richness: unique / total, capped contribution at 0.8 ──────
  const normalized = words
    .map((w) => w.toLowerCase().replace(/[^a-z]/g, ""))
    .filter((w) => w.length > 0);
  const uniqueWords = new Set(normalized).size;
  const rawRichness = wordCount > 0 ? uniqueWords / wordCount : 0;
  // Richness naturally decreases with length — scale by a gentle curve
  const richnessScore = Math.min(rawRichness * 1.4, 0.8);

  // ── Sentence variety: std-dev of sentence lengths, normalized ─────────────
  const sentences = trimmed
    .split(/[.!?]+/)
    .map(
      (s) =>
        s
          .trim()
          .split(/\s+/)
          .filter((w) => w.length > 0).length,
    )
    .filter((len) => len > 0);

  const sentenceCount = sentences.length;
  const avgSentenceLen =
    sentenceCount > 0
      ? sentences.reduce((a, b) => a + b, 0) / sentenceCount
      : 0;
  const sentenceVariety =
    sentenceCount >= 3 ? Math.min(stdDev(sentences) / 10, 1) : 0;

  // ── Avg sentence length appropriateness ───────────────────────────────────
  // Ideal range: 10–25 words/sentence. Penalize <5 or >40
  let sentenceLenScore = 1;
  if (avgSentenceLen < 5 && avgSentenceLen > 0)
    sentenceLenScore = avgSentenceLen / 5;
  else if (avgSentenceLen > 40)
    sentenceLenScore = Math.max(0, 1 - (avgSentenceLen - 40) / 30);

  // ── Coherence proxy: transition word density ──────────────────────────────
  const lowerText = trimmed.toLowerCase();
  const transitionHits = TRANSITION_WORDS.filter((w) =>
    new RegExp(`\\b${w}\\b`).test(lowerText),
  ).length;
  // 3+ transition words → coherence bonus maxes out at 1.0
  const coherenceScore = Math.min(transitionHits / 3, 1);

  // ── Weighted composite ────────────────────────────────────────────────────
  // Weights: length 35%, richness 25%, variety 15%, sentence len 15%, coherence 10%
  const qualityScore = Math.min(
    1,
    Math.max(
      0,
      lengthScore * 0.35 +
        richnessScore * 0.25 +
        sentenceVariety * 0.15 +
        sentenceLenScore * 0.15 +
        coherenceScore * 0.1,
    ),
  );

  // ── Grade letter ─────────────────────────────────────────────────────────
  let gradeLetter: string;
  if (qualityScore >= 0.85) gradeLetter = "A";
  else if (qualityScore >= 0.7) gradeLetter = "B";
  else if (qualityScore >= 0.55) gradeLetter = "C";
  else if (qualityScore >= 0.4) gradeLetter = "D";
  else gradeLetter = "F";

  // ── Sentiment: keyword counting ───────────────────────────────────────────
  const wordTokens = new Set(normalized);
  const posCount = POSITIVE_WORDS.filter((w) => wordTokens.has(w)).length;
  const negCount = NEGATIVE_WORDS.filter((w) => wordTokens.has(w)).length;
  let sentimentLabel: string;
  if (posCount > negCount) sentimentLabel = "Positive";
  else if (negCount > posCount) sentimentLabel = "Critical";
  else sentimentLabel = "Neutral";

  return {
    wordCount: BigInt(wordCount),
    qualityScore,
    gradeLetter,
    sentimentLabel,
  };
}

export function useAiInference() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const processingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const analyzeText = useCallback(
    (text: string): Promise<AiQualityMetadata> =>
      new Promise((resolve) => {
        // Clear any pending debounce / processing
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        if (processingTimer.current) clearTimeout(processingTimer.current);

        debounceTimer.current = setTimeout(() => {
          setIsAnalyzing(true);
          processingTimer.current = setTimeout(() => {
            const result = analyzeTextSync(text);
            setIsAnalyzing(false);
            resolve(result);
          }, 300);
        }, 250);
      }),
    [],
  );

  return { analyzeText, isAnalyzing };
}
