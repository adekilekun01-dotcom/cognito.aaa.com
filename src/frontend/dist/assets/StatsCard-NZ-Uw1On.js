import { j as jsxRuntimeExports, r as reactExports } from "./index-CLZl3THC.js";
import { C as Card } from "./card-CfFxIBL4.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
function useCountUp(target, duration = 1200, enabled = true) {
  const [count, setCount] = reactExports.useState(0);
  const frameRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (!enabled || target === 0) {
      setCount(target);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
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
function StatsCard({
  icon: Icon,
  label,
  value,
  subLabel,
  accent = "default",
  animateCount = false,
  numericValue,
  "data-ocid": ocid
}) {
  const animated = useCountUp(
    animateCount && numericValue !== void 0 ? numericValue : 0,
    1200,
    animateCount && numericValue !== void 0
  );
  const displayValue = animateCount && numericValue !== void 0 ? numericValue > 9999 ? animated.toLocaleString() : animated : value;
  const accentClasses = {
    gold: "text-secondary border-secondary/30 bg-secondary/10",
    blue: "text-accent border-accent/30 bg-accent/10",
    default: "text-foreground border-border bg-muted/30"
  };
  const iconClasses = {
    gold: "text-secondary",
    blue: "text-accent",
    default: "text-muted-foreground"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, ease: "easeOut" },
      "data-ocid": ocid,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "relative overflow-hidden border-border/50 bg-card p-5 shadow-elevated transition-all duration-200 hover:border-accent/30 hover:shadow-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `font-display text-2xl font-bold tabular-nums leading-none ${accent === "gold" ? "text-secondary" : accent === "blue" ? "text-accent" : "text-foreground"}`,
                children: displayValue
              }
            ),
            subLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-xs text-muted-foreground", children: subLabel })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${accentClasses[accent]}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: iconClasses[accent] })
            }
          )
        ] }),
        accent !== "default" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute bottom-0 left-0 h-0.5 w-full ${accent === "gold" ? "bg-gradient-to-r from-secondary/60 to-transparent" : "bg-gradient-to-r from-accent/60 to-transparent"}`
          }
        )
      ] })
    }
  );
}
export {
  StatsCard as S
};
