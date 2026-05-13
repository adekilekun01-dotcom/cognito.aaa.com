import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, ae as LeaderboardPeriod, l as cn, p as Crown, f as Skeleton, a2 as Trophy, B as Button, a as useNavigate, h as formatCredits, af as useCurrentUser, U as Users, z as ChartColumn } from "./index-CLZl3THC.js";
import { C as CalendarDays } from "./calendar-days-BVn6L-iQ.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { T as TierBadge } from "./TierBadge-BenuYDv2.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-DPYDOd2y.js";
import { C as ChevronDown } from "./chevron-down-B_RcWFk-.js";
import { aa as useLeaderboard, W as usePlatformStats } from "./index-m_pRHqsn.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import "./star-C207imU9.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8", key: "18ogeb" }]
];
const Infinity = createLucideIcon("infinity", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10 12h11", key: "6m4ad9" }],
  ["path", { d: "M10 18h11", key: "11hvi2" }],
  ["path", { d: "M10 6h11", key: "c7qv1k" }],
  ["path", { d: "M4 10h2", key: "16xx2s" }],
  ["path", { d: "M4 6h1v4", key: "cnovpq" }],
  ["path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1", key: "m9a95d" }]
];
const ListOrdered = createLucideIcon("list-ordered", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza"
    }
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
];
const Medal = createLucideIcon("medal", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const PERIODS = [
  {
    value: LeaderboardPeriod.allTime,
    label: "All Time",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Infinity, { size: 14 })
  },
  {
    value: LeaderboardPeriod.monthly,
    label: "This Month",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 14 })
  },
  {
    value: LeaderboardPeriod.weekly,
    label: "This Week",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 })
  }
];
function LeaderboardFilters({
  period,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex gap-1 p-1 bg-muted/30 border border-border rounded-xl w-fit",
      "data-ocid": "leaderboard.filters",
      children: PERIODS.map((p) => {
        const isActive = period === p.value;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onChange(p.value),
            "data-ocid": `leaderboard.filter.${p.label.toLowerCase().replace(/\s/g, "_")}`,
            className: cn(
              "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              isActive ? "bg-accent text-accent-foreground shadow-[0_0_14px_oklch(var(--accent)/0.3)]" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    isActive ? "text-accent-foreground" : "text-muted-foreground"
                  ),
                  children: p.icon
                }
              ),
              p.label
            ]
          },
          p.label
        );
      })
    }
  );
}
function RankBadge({ rank, size = "md", className }) {
  const iconSize = size === "sm" ? 14 : 18;
  if (rank === 1) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "flex items-center justify-center rounded-full",
          size === "md" ? "w-8 h-8" : "w-6 h-6",
          "bg-secondary/15 border border-secondary/40",
          "shadow-[0_0_12px_oklch(var(--secondary)/0.35)]",
          className
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: iconSize, className: "text-secondary" })
      }
    );
  }
  if (rank === 2) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "flex items-center justify-center rounded-full",
          size === "md" ? "w-8 h-8" : "w-6 h-6",
          "bg-muted/40 border border-muted-foreground/20",
          className
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { size: iconSize, className: "text-muted-foreground" })
      }
    );
  }
  if (rank === 3) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "flex items-center justify-center rounded-full",
          size === "md" ? "w-8 h-8" : "w-6 h-6",
          "bg-orange-900/20 border border-orange-800/30",
          className
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { size: iconSize, className: "text-orange-400" })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "flex items-center justify-center",
        size === "md" ? "w-8 h-8" : "w-6 h-6",
        className
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: cn(
            "font-mono font-semibold text-muted-foreground",
            size === "sm" ? "text-xs" : "text-sm"
          ),
          children: [
            "#",
            rank
          ]
        }
      )
    }
  );
}
function UserAvatar({
  name,
  isHighlighted
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all",
        isHighlighted ? "bg-accent/20 text-accent border border-accent/40" : "bg-muted/50 text-muted-foreground border border-border"
      ),
      children: name.slice(0, 2).toUpperCase()
    }
  );
}
function EntryRow({
  entry,
  isCurrentUser,
  index,
  isCurrentUserPinned = false
}) {
  const navigate = useNavigate();
  const rank = Number(entry.rank);
  const isTop3 = rank <= 3;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.li,
    {
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: Math.min(index * 0.03, 0.45), duration: 0.25 },
      className: cn(
        "flex items-center gap-4 px-5 py-3.5 transition-all duration-150 group",
        isCurrentUser && !isCurrentUserPinned ? "bg-accent/8 border-l-2 border-l-accent" : isCurrentUserPinned ? "bg-accent/10 border-l-2 border-l-accent" : "hover:bg-muted/15",
        isTop3 && !isCurrentUser && "bg-secondary/4"
      ),
      "data-ocid": isCurrentUserPinned ? "leaderboard.my_rank.row" : `leaderboard.entry.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 flex-shrink-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RankBadge, { rank }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: entry.displayName, isHighlighted: isCurrentUser }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({
                to: "/profile/$userId",
                params: { userId: String(entry.userId) }
              }),
              className: cn(
                "text-sm font-semibold truncate transition-colors hover:underline focus-visible:underline",
                isCurrentUser ? "text-accent" : isTop3 ? "text-foreground" : "text-foreground/90"
              ),
              "data-ocid": `leaderboard.entry.profile_link.${index + 1}`,
              children: [
                entry.displayName,
                isCurrentUser && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-xs font-normal text-accent/70", children: "(you)" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TierBadge,
            {
              tier: entry.tier,
              size: "sm",
              showIcon: false,
              className: "mt-0.5"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex flex-col items-end flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatCredits(entry.totalContributions) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/60", children: "contributions" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end flex-shrink-0 min-w-[80px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "text-sm font-bold",
                isTop3 || isCurrentUser ? "text-secondary" : "text-foreground/80"
              ),
              children: formatCredits(entry.totalEarnings)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/60", children: "credits" })
        ] })
      ]
    },
    String(entry.userId)
  );
}
function LeaderboardTable({
  entries,
  isLoading,
  currentUserId,
  currentUserEntry,
  visibleCount,
  onLoadMore
}) {
  const visible = entries.slice(0, visibleCount);
  const hasMore = entries.length > visibleCount;
  const currentUserInVisible = currentUserId ? visible.some((e) => e.userId === currentUserId) : false;
  const showPinnedCurrentUser = !!currentUserEntry && !!currentUserId && !currentUserInVisible;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-2.5", "data-ocid": "leaderboard.loading_state", children: Array.from({ length: 8 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) });
  }
  if (entries.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 px-6 text-center",
        "data-ocid": "leaderboard.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 28, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground mb-1", children: "No rankings yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Be the first to contribute data and claim the top spot on the leaderboard." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-5 py-2.5 bg-muted/20 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "flex-1 text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Contributor" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hidden sm:block text-xs font-medium text-muted-foreground uppercase tracking-wider text-right w-24 flex-shrink-0", children: "Submissions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider text-right w-20 flex-shrink-0", children: "Credits" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: visible.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      EntryRow,
      {
        entry,
        isCurrentUser: String(entry.userId) === String(currentUserId),
        index: idx
      },
      String(entry.userId)
    )) }) }),
    hasMore && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        size: "sm",
        className: "w-full",
        onClick: onLoadMore,
        "data-ocid": "leaderboard.load_more_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14, className: "mr-1.5" }),
          "Show more (",
          entries.length - visibleCount,
          " remaining)"
        ]
      }
    ) }),
    showPinnedCurrentUser && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-2 border-t-2 border-dashed border-accent/30 bg-accent/5 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ListOrdered, { size: 13, className: "text-accent/70" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent/70 font-medium", children: "Your current rank" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        EntryRow,
        {
          entry: currentUserEntry,
          isCurrentUser: true,
          index: Number(currentUserEntry.rank) - 1,
          isCurrentUserPinned: true
        },
        String(currentUserEntry.userId)
      ) })
    ] })
  ] });
}
const PAGE_SIZE = 50;
const LOAD_MORE_STEP = 50;
function StatCard({
  icon,
  label,
  value,
  isLoading,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.3 },
      className: "bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 mb-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-14" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-foreground tabular-nums", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
        ] }) })
      ]
    }
  );
}
function LeaderboardPage() {
  const [period, setPeriod] = reactExports.useState(LeaderboardPeriod.allTime);
  const [visibleCount, setVisibleCount] = reactExports.useState(PAGE_SIZE);
  const { profile } = useCurrentUser();
  const currentUserId = (profile == null ? void 0 : profile.id) ?? null;
  const { data: entries = [], isLoading: isEntriesLoading } = useLeaderboard(
    period,
    PAGE_SIZE
  );
  const { data: stats, isLoading: isStatsLoading } = usePlatformStats();
  const currentUserEntry = currentUserId ? entries.find((e) => String(e.userId) === String(currentUserId)) ?? null : null;
  function handlePeriodChange(next) {
    setPeriod(next);
    setVisibleCount(PAGE_SIZE);
  }
  function handleLoadMore() {
    setVisibleCount((c) => c + LOAD_MORE_STEP);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-7",
      "data-ocid": "leaderboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-secondary/15 border border-secondary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 16, className: "text-secondary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Leaderboard" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm ml-11", children: "Contributors ranked by approved submissions and total credits earned. Top performers earn shareholder tier upgrades." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
            "data-ocid": "leaderboard.stats.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18, className: "text-accent" }),
                  label: "Total Members",
                  value: stats ? Number(stats.totalUsers).toLocaleString() : "—",
                  isLoading: isStatsLoading,
                  delay: 0.05
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 18, className: "text-accent" }),
                  label: "Contributions",
                  value: stats ? formatCredits(stats.totalContributions) : "—",
                  isLoading: isStatsLoading,
                  delay: 0.1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 18, className: "text-secondary" }),
                  label: "Approved",
                  value: stats ? formatCredits(stats.totalApprovedContributions) : "—",
                  isLoading: isStatsLoading,
                  delay: 0.15
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 18, className: "text-secondary" }),
                  label: "Rewards Allocated",
                  value: stats ? `${formatCredits(stats.totalRewardsAllocated)} cr` : "—",
                  isLoading: isStatsLoading,
                  delay: 0.2
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 6 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15, duration: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(LeaderboardFilters, { period, onChange: handlePeriodChange })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.22, duration: 0.35 },
            className: "bg-card border border-border rounded-2xl shadow-subtle overflow-hidden",
            "data-ocid": "leaderboard.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 15, className: "text-secondary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-foreground", children: "Full Rankings" })
                ] }),
                !isEntriesLoading && entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-2 py-0.5 bg-muted/30 rounded-full", children: [
                  entries.length,
                  " contributors"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                LeaderboardTable,
                {
                  entries,
                  isLoading: isEntriesLoading,
                  currentUserId,
                  currentUserEntry,
                  visibleCount,
                  onLoadMore: handleLoadMore
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  LeaderboardPage as default
};
