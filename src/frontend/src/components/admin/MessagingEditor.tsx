import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminSetMessaging,
  usePlatformMessaging,
} from "@/hooks/use-backend";
import { Check, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const DEFAULT_KEYS = [
  "heroHeadline",
  "heroSubheading",
  "valueProp1Title",
  "valueProp1Desc",
  "valueProp2Title",
  "valueProp2Desc",
  "valueProp3Title",
  "valueProp3Desc",
  "howItWorksStep1",
  "howItWorksStep2",
  "howItWorksStep3",
  "howItWorksStep4",
];

function toLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

function isMultiline(key: string): boolean {
  return (
    key.toLowerCase().includes("desc") ||
    key.toLowerCase().includes("step") ||
    key.toLowerCase().includes("subheading")
  );
}

export function MessagingEditor() {
  const { data: messaging, isLoading } = usePlatformMessaging();
  const setMsg = useAdminSetMessaging();

  const [localValues, setLocalValues] = useState<Record<string, string>>({});
  const [savingKeys, setSavingKeys] = useState<Set<string>>(new Set());
  const [savedKeys, setSavedKeys] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (messaging) {
      const map: Record<string, string> = {};
      for (const [k, v] of messaging) {
        map[k] = v;
      }
      // Seed defaults for keys not yet in backend
      for (const key of DEFAULT_KEYS) {
        if (!(key in map)) map[key] = "";
      }
      setLocalValues(map);
    } else {
      const defaults: Record<string, string> = {};
      for (const key of DEFAULT_KEYS) defaults[key] = "";
      setLocalValues(defaults);
    }
  }, [messaging]);

  const allKeys = messaging
    ? [
        ...DEFAULT_KEYS,
        ...Array.from(
          new Set(
            messaging.map(([k]) => k).filter((k) => !DEFAULT_KEYS.includes(k)),
          ),
        ),
      ]
    : DEFAULT_KEYS;

  function handleSave(key: string) {
    const value = localValues[key] ?? "";
    setSavingKeys((s) => new Set(s).add(key));
    setMsg.mutate(
      { key, value },
      {
        onSuccess: () => {
          setSavingKeys((s) => {
            const n = new Set(s);
            n.delete(key);
            return n;
          });
          setSavedKeys((s) => new Set(s).add(key));
          toast.success(`"${toLabel(key)}" saved.`);
          setTimeout(
            () =>
              setSavedKeys((s) => {
                const n = new Set(s);
                n.delete(key);
                return n;
              }),
            2500,
          );
        },
        onError: () => {
          setSavingKeys((s) => {
            const n = new Set(s);
            n.delete(key);
            return n;
          });
          toast.error(`Failed to save "${toLabel(key)}".`);
        },
      },
    );
  }

  return (
    <div className="space-y-4" data-ocid="admin.cms.messaging.section">
      <div>
        <h2 className="font-display font-semibold text-foreground">
          Platform Messaging
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Edit copy shown to users across the platform. Save each field
          individually.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-6">
            {Array.from({ length: 6 }, (_, i) => i).map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
        ) : (
          <div className="divide-y divide-border">
            {allKeys.map((key, idx) => {
              const multiline = isMultiline(key);
              const isSaving = savingKeys.has(key);
              const isSaved = savedKeys.has(key);
              return (
                <div
                  key={key}
                  className="p-4 flex flex-col gap-2"
                  data-ocid={`admin.cms.messaging.item.${idx + 1}`}
                >
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor={`msg-${key}`}
                      className="text-xs font-semibold text-foreground"
                    >
                      {toLabel(key)}
                      <span className="ml-2 text-muted-foreground font-normal font-mono text-[10px]">
                        {key}
                      </span>
                    </Label>
                    <Button
                      type="button"
                      size="sm"
                      variant={isSaved ? "outline" : "ghost"}
                      disabled={isSaving}
                      onClick={() => handleSave(key)}
                      className={
                        isSaved
                          ? "h-7 px-3 gap-1.5 text-xs border-secondary/30 text-secondary"
                          : "h-7 px-3 gap-1.5 text-xs text-accent"
                      }
                      data-ocid={`admin.cms.messaging.save_button.${idx + 1}`}
                    >
                      {isSaving ? (
                        <RefreshCw size={11} className="animate-spin" />
                      ) : isSaved ? (
                        <Check size={11} />
                      ) : null}
                      {isSaving ? "Saving…" : isSaved ? "Saved" : "Save"}
                    </Button>
                  </div>
                  {multiline ? (
                    <Textarea
                      id={`msg-${key}`}
                      rows={2}
                      value={localValues[key] ?? ""}
                      onChange={(e) =>
                        setLocalValues((v) => ({ ...v, [key]: e.target.value }))
                      }
                      className="bg-background border-input resize-none text-sm"
                      placeholder={`Enter ${toLabel(key).toLowerCase()}…`}
                      data-ocid={`admin.cms.messaging.textarea.${idx + 1}`}
                    />
                  ) : (
                    <Textarea
                      id={`msg-${key}`}
                      rows={1}
                      value={localValues[key] ?? ""}
                      onChange={(e) =>
                        setLocalValues((v) => ({ ...v, [key]: e.target.value }))
                      }
                      className="bg-background border-input resize-none text-sm"
                      placeholder={`Enter ${toLabel(key).toLowerCase()}…`}
                      data-ocid={`admin.cms.messaging.input.${idx + 1}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
