import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminUpdateRewardConfig,
  useRewardConfig,
} from "@/hooks/use-backend";
import type { RewardConfigPublic } from "@/types";
import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function bpsToLabel(bps: bigint): string {
  const multiplier = Number(bps) / 10000;
  return `x${multiplier.toFixed(1)}`;
}

interface FormValues {
  baseReward: string;
  bronzeMultiplierBps: string;
  silverMultiplierBps: string;
  goldMultiplierBps: string;
  silverThreshold: string;
  goldThreshold: string;
}

const FIELDS: {
  key: keyof FormValues;
  label: string;
  hint?: string;
  min: number;
}[] = [
  {
    key: "baseReward",
    label: "Base Reward (credits)",
    hint: "Default reward per approved contribution",
    min: 0,
  },
  {
    key: "bronzeMultiplierBps",
    label: "Bronze Multiplier (basis points)",
    hint: "10000 bps = x1.0",
    min: 1,
  },
  {
    key: "silverMultiplierBps",
    label: "Silver Multiplier (basis points)",
    hint: "12000 bps = x1.2",
    min: 1,
  },
  {
    key: "goldMultiplierBps",
    label: "Gold Multiplier (basis points)",
    hint: "15000 bps = x1.5",
    min: 1,
  },
  {
    key: "silverThreshold",
    label: "Silver Threshold (contributions)",
    hint: "Contributions needed to reach Silver tier",
    min: 1,
  },
  {
    key: "goldThreshold",
    label: "Gold Threshold (contributions)",
    hint: "Contributions needed to reach Gold tier",
    min: 1,
  },
];

function validate(form: FormValues): string | null {
  for (const field of FIELDS) {
    const val = Number(form[field.key]);
    if (Number.isNaN(val)) return `${field.label} must be a number.`;
    if (val < field.min) return `${field.label} must be at least ${field.min}.`;
  }
  if (Number(form.silverThreshold) >= Number(form.goldThreshold)) {
    return "Gold Threshold must be greater than Silver Threshold.";
  }
  return null;
}

export function RewardConfigEditor() {
  const { data: config, isLoading } = useRewardConfig();
  const update = useAdminUpdateRewardConfig();

  const [form, setForm] = useState<FormValues>({
    baseReward: "10",
    bronzeMultiplierBps: "10000",
    silverMultiplierBps: "12000",
    goldMultiplierBps: "15000",
    silverThreshold: "20",
    goldThreshold: "50",
  });
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (config) {
      setForm({
        baseReward: String(Number(config.baseReward)),
        bronzeMultiplierBps: String(Number(config.bronzeMultiplierBps)),
        silverMultiplierBps: String(Number(config.silverMultiplierBps)),
        goldMultiplierBps: String(Number(config.goldMultiplierBps)),
        silverThreshold: String(Number(config.silverThreshold)),
        goldThreshold: String(Number(config.goldThreshold)),
      });
    }
  }, [config]);

  function handleSave() {
    const err = validate(form);
    if (err) {
      setFormError(err);
      return;
    }
    setFormError(null);

    const payload: RewardConfigPublic = {
      baseReward: BigInt(Math.round(Number(form.baseReward))),
      bronzeMultiplierBps: BigInt(Math.round(Number(form.bronzeMultiplierBps))),
      silverMultiplierBps: BigInt(Math.round(Number(form.silverMultiplierBps))),
      goldMultiplierBps: BigInt(Math.round(Number(form.goldMultiplierBps))),
      silverThreshold: BigInt(Math.round(Number(form.silverThreshold))),
      goldThreshold: BigInt(Math.round(Number(form.goldThreshold))),
    };

    update.mutate(payload, {
      onSuccess: () => toast.success("Reward configuration saved."),
      onError: () => toast.error("Failed to save reward configuration."),
    });
  }

  return (
    <div className="space-y-4" data-ocid="admin.cms.reward_rates.section">
      <div>
        <h2 className="font-display font-semibold text-foreground">
          Reward Configuration
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Set base rewards and tier multipliers. Changes apply to future
          approved contributions.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-subtle">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 6 }, (_, i) => i).map((i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {formError && (
              <p
                className="text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2"
                data-ocid="admin.cms.reward_rates.field_error"
              >
                {formError}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FIELDS.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor={`rw-${field.key}`}
                      className="text-xs font-medium"
                    >
                      {field.label}
                    </Label>
                    {(field.key === "bronzeMultiplierBps" ||
                      field.key === "silverMultiplierBps" ||
                      field.key === "goldMultiplierBps") && (
                      <span className="text-xs text-secondary font-mono">
                        {bpsToLabel(BigInt(Number(form[field.key]) || 0))}
                      </span>
                    )}
                  </div>
                  <Input
                    id={`rw-${field.key}`}
                    type="number"
                    min={field.min}
                    value={form[field.key]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [field.key]: e.target.value }))
                    }
                    className="bg-background border-input font-mono"
                    data-ocid={`admin.cms.reward_rates.${field.key}.input`}
                  />
                  {field.hint && (
                    <p className="text-xs text-muted-foreground">
                      {field.hint}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Tier summary */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {(
                [
                  {
                    tier: "Bronze",
                    bps: form.bronzeMultiplierBps,
                    textColor: "text-orange-400",
                    swatchStyle: { background: "oklch(0.55 0.12 40)" },
                    borderColor: "border-orange-800/40",
                  },
                  {
                    tier: "Silver",
                    bps: form.silverMultiplierBps,
                    textColor: "text-slate-300",
                    swatchStyle: { background: "oklch(0.72 0.01 260)" },
                    borderColor: "border-slate-500/40",
                  },
                  {
                    tier: "Gold",
                    bps: form.goldMultiplierBps,
                    textColor: "text-secondary",
                    swatchStyle: { background: "oklch(0.7 0.15 60)" },
                    borderColor: "border-secondary/40",
                  },
                ] as const
              ).map(({ tier, bps, textColor, swatchStyle, borderColor }) => (
                <div
                  key={tier}
                  className={`bg-muted/20 border ${borderColor} rounded-lg px-3 py-2.5 text-center flex flex-col items-center gap-1.5`}
                >
                  <div
                    className="w-6 h-6 rounded-full shrink-0 border border-white/10"
                    style={swatchStyle}
                    aria-label={`${tier} tier color`}
                  />
                  <p
                    className={`font-display font-bold text-lg leading-tight ${textColor}`}
                  >
                    {bpsToLabel(BigInt(Number(bps) || 0))}
                  </p>
                  <p className="text-xs text-muted-foreground">{tier}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Button
                onClick={handleSave}
                disabled={update.isPending}
                className="gap-2 bg-accent text-accent-foreground hover:opacity-90"
                data-ocid="admin.cms.reward_rates.save_button"
              >
                <Save size={14} />
                {update.isPending ? "Saving…" : "Save Configuration"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
