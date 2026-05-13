import { ContributionType } from "@/types";
import { CheckCircle2, MessageSquare, Star, ThumbsUp } from "lucide-react";

interface TypeOption {
  type: ContributionType;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const TYPE_OPTIONS: TypeOption[] = [
  {
    type: ContributionType.text,
    label: "Text Response",
    description: "Write a detailed textual answer or narrative.",
    icon: <MessageSquare className="h-6 w-6" />,
  },
  {
    type: ContributionType.opinion,
    label: "Opinion",
    description: "Share your personal perspective or viewpoint.",
    icon: <ThumbsUp className="h-6 w-6" />,
  },
  {
    type: ContributionType.preference,
    label: "Preference",
    description: "Indicate what you prefer between options or scenarios.",
    icon: <Star className="h-6 w-6" />,
  },
];

function typeKey(type: ContributionType): string {
  return String(type);
}

interface ContributionTypeSelectorProps {
  selected: ContributionType | null;
  onSelect: (type: ContributionType) => void;
}

export function ContributionTypeSelector({
  selected,
  onSelect,
}: ContributionTypeSelectorProps) {
  const selectedKey = selected ? typeKey(selected) : null;

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {TYPE_OPTIONS.map((opt, i) => {
        const key = typeKey(opt.type);
        const isSelected = selectedKey === key;
        return (
          <button
            key={key}
            type="button"
            data-ocid={`contribute.type.item.${i + 1}`}
            onClick={() => onSelect(opt.type)}
            className={[
              "group relative flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200",
              "hover:border-accent/60 hover:bg-accent/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isSelected
                ? "border-accent bg-accent/10 shadow-[0_0_0_1px_hsl(var(--accent))]"
                : "border-border bg-card",
            ].join(" ")}
          >
            {isSelected && (
              <CheckCircle2 className="absolute right-3 top-3 h-4 w-4 text-accent" />
            )}
            <span
              className={[
                "rounded-lg p-2 transition-colors",
                isSelected
                  ? "bg-accent/20 text-accent"
                  : "bg-muted text-muted-foreground group-hover:text-accent",
              ].join(" ")}
            >
              {opt.icon}
            </span>
            <div>
              <p className="font-semibold text-foreground">{opt.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {opt.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
