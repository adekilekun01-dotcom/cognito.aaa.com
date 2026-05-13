import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  subLabel?: string;
  accent?: "gold" | "blue" | "default";
  animateCount?: boolean;
  numericValue?: number;
  "data-ocid"?: string;
}

function useCountUp(target: number, duration = 1200, enabled = true) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!enabled || target === 0) {
      setCount(target);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration, enabled]);

  return count;
}

export function StatsCard({
  icon: Icon,
  label,
  value,
  subLabel,
  accent = "default",
  animateCount = false,
  numericValue,
  "data-ocid": ocid,
}: StatsCardProps) {
  const animated = useCountUp(
    animateCount && numericValue !== undefined ? numericValue : 0,
    1200,
    animateCount && numericValue !== undefined,
  );

  const displayValue =
    animateCount && numericValue !== undefined
      ? numericValue > 9999
        ? animated.toLocaleString()
        : animated
      : value;

  const accentClasses = {
    gold: "text-secondary border-secondary/30 bg-secondary/10",
    blue: "text-accent border-accent/30 bg-accent/10",
    default: "text-foreground border-border bg-muted/30",
  };

  const iconClasses = {
    gold: "text-secondary",
    blue: "text-accent",
    default: "text-muted-foreground",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      data-ocid={ocid}
    >
      <Card className="relative overflow-hidden border-border/50 bg-card p-5 shadow-elevated transition-all duration-200 hover:border-accent/30 hover:shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">
              {label}
            </p>
            <p
              className={`font-display text-2xl font-bold tabular-nums leading-none ${
                accent === "gold"
                  ? "text-secondary"
                  : accent === "blue"
                    ? "text-accent"
                    : "text-foreground"
              }`}
            >
              {displayValue}
            </p>
            {subLabel && (
              <p className="mt-1.5 text-xs text-muted-foreground">{subLabel}</p>
            )}
          </div>
          <div
            className={`ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${accentClasses[accent]}`}
          >
            <Icon size={18} className={iconClasses[accent]} />
          </div>
        </div>
        {accent !== "default" && (
          <div
            className={`absolute bottom-0 left-0 h-0.5 w-full ${
              accent === "gold"
                ? "bg-gradient-to-r from-secondary/60 to-transparent"
                : "bg-gradient-to-r from-accent/60 to-transparent"
            }`}
          />
        )}
      </Card>
    </motion.div>
  );
}
