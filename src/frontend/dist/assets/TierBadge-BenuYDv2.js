import { o as UserTier, n as getTierLabel, j as jsxRuntimeExports, p as Crown, l as cn } from "./index-CLZl3THC.js";
import { S as Star } from "./star-C207imU9.js";
const tierStyles = {
  gold: {
    badge: "bg-secondary/15 text-secondary border border-secondary/30",
    icon: "text-secondary",
    glow: "shadow-[0_0_12px_oklch(var(--secondary)/0.3)]"
  },
  silver: {
    badge: "bg-muted-foreground/10 text-muted-foreground border border-muted-foreground/30",
    icon: "text-muted-foreground",
    glow: ""
  },
  bronze: {
    badge: "bg-orange-900/20 text-orange-400 border border-orange-800/30",
    icon: "text-orange-400",
    glow: ""
  }
};
const sizeStyles = {
  sm: "px-2 py-0.5 text-xs gap-1",
  md: "px-2.5 py-1 text-xs gap-1.5",
  lg: "px-3 py-1.5 text-sm gap-2"
};
function TierBadge({
  tier,
  size = "md",
  showIcon = true,
  className
}) {
  const isGold = tier === UserTier.gold;
  const isSilver = tier === UserTier.silver;
  const tierKey = isGold ? "gold" : isSilver ? "silver" : "bronze";
  const styles = tierStyles[tierKey];
  const label = getTierLabel(tier);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full font-medium",
        styles.badge,
        sizeStyles[size],
        isGold && styles.glow,
        className
      ),
      children: [
        showIcon && (isGold ? /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: size === "lg" ? 14 : 11, className: styles.icon }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: size === "lg" ? 14 : 11, className: styles.icon })),
        label
      ]
    }
  );
}
export {
  TierBadge as T
};
