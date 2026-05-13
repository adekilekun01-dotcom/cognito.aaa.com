import { Textarea } from "@/components/ui/textarea";

const MIN_CHARS = 10;
const MAX_CHARS = 5000;

interface ContributionFormProps {
  value: string;
  onChange: (value: string) => void;
  error: string | null;
}

export function ContributionForm({
  value,
  onChange,
  error,
}: ContributionFormProps) {
  const count = value.length;
  const isNearLimit = count > MAX_CHARS * 0.9;
  const isOverLimit = count > MAX_CHARS;
  const isTooShort = count > 0 && count < MIN_CHARS;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor="contribution-content"
        className="text-sm font-medium text-foreground"
      >
        Your Response
        <span className="ml-1 text-destructive">*</span>
      </label>
      <div className="relative">
        <Textarea
          id="contribution-content"
          data-ocid="contribute.content.textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your detailed response here. Be specific, honest, and thoughtful — quality responses earn more."
          rows={8}
          maxLength={MAX_CHARS + 50}
          className={[
            "resize-none rounded-xl border bg-card text-foreground placeholder:text-muted-foreground/50",
            "transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent",
            error || isOverLimit ? "border-destructive" : "border-input",
          ].join(" ")}
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="min-h-[1.25rem]">
          {error && (
            <p
              data-ocid="contribute.content.field_error"
              className="text-xs text-destructive"
            >
              {error}
            </p>
          )}
          {!error && isTooShort && (
            <p className="text-xs text-muted-foreground">
              Minimum {MIN_CHARS} characters required.
            </p>
          )}
        </div>
        <span
          className={[
            "text-xs tabular-nums",
            isOverLimit
              ? "text-destructive font-semibold"
              : isNearLimit
                ? "text-secondary"
                : "text-muted-foreground",
          ].join(" ")}
        >
          {count.toLocaleString()} / {MAX_CHARS.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export { MAX_CHARS, MIN_CHARS };
