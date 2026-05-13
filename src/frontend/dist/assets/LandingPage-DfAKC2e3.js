import { u as useAuth, j as jsxRuntimeExports, f as Skeleton, _ as Link, B as Button, U as Users, D as Database, h as formatCredits } from "./index-CLZl3THC.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { A as ArrowRight } from "./arrow-right-fvX-pjF8.js";
import { C as ChevronDown } from "./chevron-down-B_RcWFk-.js";
import { C as Coins } from "./coins-xek3yB-G.js";
import { u as usePlatformMessaging, W as usePlatformStats } from "./index-m_pRHqsn.js";
import "./useMutation-fWHqMSNQ.js";
const FALLBACK_HEADLINE = "Own Your Data.\nEarn Your Share.";
const FALLBACK_SUBHEADING = "Cognito turns your AI training contributions into real income. Become a shareholder of the data economy and earn Universal Basic Income.";
function HeroSection({
  headline,
  subheading,
  isLoading
}) {
  const { isAuthenticated, login } = useAuth();
  function scrollToHowItWorks() {
    var _a;
    (_a = document.getElementById("how-it-works")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }
  const headlineText = headline ?? FALLBACK_HEADLINE;
  const subheadingText = subheading ?? FALLBACK_SUBHEADING;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "hero",
      className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden",
      "data-ocid": "hero.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
            style: {
              backgroundImage: `url('/assets/generated/hero-abstract.dim_1600x700.jpg')`
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "linear-gradient(oklch(0.7 0.15 60 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.15 60 / 0.3) 1px, transparent 1px)",
              backgroundSize: "48px 48px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8 pt-24 pb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, delay: 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary/15 border border-secondary/30 text-secondary tracking-wide uppercase", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" }),
                "Universal Basic Income Platform"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.2 },
              className: "w-full",
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-3/4 mx-auto rounded-lg" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-1/2 mx-auto rounded-lg" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground leading-tight tracking-tight whitespace-pre-line", children: headlineText.split("\n").map(
                (line, i) => i === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "block text-transparent bg-clip-text",
                    style: {
                      backgroundImage: "linear-gradient(135deg, oklch(0.7 0.15 60), oklch(0.7 0.2 190))"
                    },
                    children: line
                  },
                  `headline-accent-${line}`
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: line }, `headline-${line}`)
              ) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.35 },
              className: "max-w-2xl",
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full rounded" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-5/6 mx-auto rounded" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg sm:text-xl text-muted-foreground leading-relaxed", children: subheadingText })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, delay: 0.5 },
              className: "flex flex-col sm:flex-row items-center gap-3",
              children: [
                isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 gap-2 shadow-elevated transition-smooth",
                    "data-ocid": "hero.start_earning_button",
                    children: [
                      "Go to Dashboard ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                    ]
                  }
                ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    onClick: login,
                    className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 gap-2 shadow-elevated transition-smooth",
                    "data-ocid": "hero.start_earning_button",
                    children: [
                      "Start Earning ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    onClick: scrollToHowItWorks,
                    className: "border-border/60 text-muted-foreground hover:text-foreground hover:border-border transition-smooth px-8",
                    "data-ocid": "hero.learn_more_button",
                    children: "Learn More"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.5, delay: 0.8 },
              className: "pt-8",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: scrollToHowItWorks,
                  "aria-label": "Scroll down",
                  className: "flex flex-col items-center gap-1 text-muted-foreground/50 hover:text-muted-foreground transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 20, className: "animate-bounce" })
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
const FALLBACK_STEPS = [
  {
    title: "Create Your Account",
    desc: "Sign up with Internet Identity — no passwords, no email required. Your account is cryptographically secured."
  },
  {
    title: "Contribute Your Data",
    desc: "Answer questions, share opinions, and provide structured data across our dynamic categories managed by platform admins."
  },
  {
    title: "Earn & Grow Your Tier",
    desc: "Each approved contribution earns credits. Accumulate to unlock Silver then Gold tier status with higher reward multipliers."
  },
  {
    title: "Collect Your UBI",
    desc: "Your data powers AI models globally. Watch your earnings grow in real time as a true shareholder of the data economy."
  }
];
const STEP_ICONS = [
  /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      role: "img",
      "aria-label": "Create account",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      className: "w-5 h-5",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        }
      )
    },
    "icon-account"
  ),
  /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      role: "img",
      "aria-label": "Contribute data",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      className: "w-5 h-5",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        }
      )
    },
    "icon-contribute"
  ),
  /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      role: "img",
      "aria-label": "Earn and grow tier",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      className: "w-5 h-5",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
        }
      )
    },
    "icon-tier"
  ),
  /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      role: "img",
      "aria-label": "Collect UBI",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      className: "w-5 h-5",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
        }
      )
    },
    "icon-collect"
  )
];
function parseStep(raw, fallback) {
  if (!raw) return fallback;
  const sep = raw.indexOf(":");
  if (sep > 0)
    return { title: raw.slice(0, sep).trim(), desc: raw.slice(sep + 1).trim() };
  return { title: raw, desc: fallback.desc };
}
function HowItWorksSection({
  steps,
  isLoading
}) {
  const { isAuthenticated, login } = useAuth();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "how-it-works",
      className: "py-24 bg-muted/30",
      "data-ocid": "how_it_works.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "text-center mb-16",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-accent font-medium mb-3", children: "Get Started" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground", children: "How It Works" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block absolute top-8 left-[calc(12.5%-0.5px)] right-[calc(12.5%-0.5px)] h-px bg-gradient-to-r from-secondary/10 via-secondary/40 to-secondary/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: FALLBACK_STEPS.map((fallback, i) => {
            const { title, desc } = parseStep(steps[i], fallback);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 32 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.55, delay: i * 0.12 },
                className: "relative flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-smooth",
                "data-ocid": `how_it_works.step.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/10 border border-accent/25 flex items-center justify-center text-accent flex-shrink-0", children: STEP_ICONS[i] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-2xl text-accent/40", children: [
                      "0",
                      i + 1
                    ] })
                  ] }),
                  isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-4/5 rounded" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground leading-snug", children: title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc })
                  ] })
                ]
              },
              fallback.title
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: 0.5 },
            className: "flex justify-center mt-12",
            children: isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold gap-2 shadow-elevated transition-smooth",
                "data-ocid": "how_it_works.cta_button",
                children: [
                  "Go to Dashboard ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                ]
              }
            ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                onClick: login,
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold gap-2 shadow-elevated transition-smooth",
                "data-ocid": "how_it_works.cta_button",
                children: [
                  "Start Earning Now ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                ]
              }
            )
          }
        )
      ] })
    }
  );
}
const STATS_CONFIG = [
  {
    key: "totalUsers",
    icon: Users,
    label: "Active Shareholders",
    suffix: "",
    gold: true
  },
  {
    key: "totalContributions",
    icon: Database,
    label: "Data Contributions",
    suffix: "",
    gold: false
  },
  {
    key: "totalRewardsAllocated",
    icon: Coins,
    label: "Total Rewards Allocated",
    suffix: " credits",
    gold: true
  }
];
function StatsSection({ stats, isLoading }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "stats",
      className: "bg-card border-y border-border py-10",
      "data-ocid": "stats.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-px bg-border", children: STATS_CONFIG.map(({ key, icon: Icon, label, suffix, gold }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.45, delay: i * 0.1 },
          className: "bg-card px-8 py-7 flex flex-col gap-2",
          "data-ocid": `stats.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-widest", children: label })
            ] }),
            isLoading || !stats ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-32 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `font-display font-bold text-3xl tracking-tight ${gold ? "text-secondary" : "text-accent"}`,
                children: [
                  formatCredits(stats[key]),
                  suffix
                ]
              }
            )
          ]
        },
        key
      )) }) })
    }
  );
}
const FALLBACK_PROPS = [
  {
    title: "Own Your AI Data",
    desc: "Every query, preference, and opinion you contribute is yours. Cognito treats you as a valued shareholder — not a data point.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        role: "img",
        "aria-label": "Own your AI data",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        className: "w-7 h-7",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 10c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.249-8.25-3.286z"
          }
        )
      }
    )
  },
  {
    title: "Earn Real UBI Income",
    desc: "Get rewarded in platform credits for every approved contribution. Grow your tier — Bronze, Silver, Gold — and unlock higher multipliers.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        role: "img",
        "aria-label": "Earn real UBI income",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        className: "w-7 h-7",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          }
        )
      }
    )
  },
  {
    title: "Tamperproof & Secure",
    desc: "Built on the Internet Computer. Your contributions and earnings are immutably stored — no centralized server, no single point of failure.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        role: "img",
        "aria-label": "Tamperproof and secure",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        className: "w-7 h-7",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
          }
        )
      }
    )
  }
];
function ValuePropsSection({
  props,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "value-props",
      className: "py-24 bg-background",
      "data-ocid": "value_props.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "text-center mb-16",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-secondary font-medium mb-3", children: "Why Cognito" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground", children: "The Data Economy, Reimagined" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: FALLBACK_PROPS.map((fallback, i) => {
          var _a, _b;
          const title = ((_a = props[i]) == null ? void 0 : _a.title) ?? fallback.title;
          const desc = ((_b = props[i]) == null ? void 0 : _b.desc) ?? fallback.desc;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.12 },
              className: "relative group rounded-2xl bg-card border border-secondary/20 hover:border-secondary/50 p-8 flex flex-col gap-5 transition-smooth shadow-premium hover:shadow-elevated",
              "data-ocid": `value_props.card.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary/15 transition-smooth", children: fallback.icon }),
                isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4 rounded" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded" })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-sm", children: desc })
                ] })
              ]
            },
            fallback.title
          );
        }) })
      ] })
    }
  );
}
function LandingPage() {
  const { data: messaging, isLoading: msgLoading } = usePlatformMessaging();
  const { data: stats, isLoading: statsLoading } = usePlatformStats();
  function cms(key) {
    var _a;
    return (_a = messaging == null ? void 0 : messaging.find(([k]) => k === key)) == null ? void 0 : _a[1];
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "landing.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      HeroSection,
      {
        headline: cms("heroHeadline"),
        subheading: cms("heroSubheading"),
        isLoading: msgLoading
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatsSection, { stats: stats ?? null, isLoading: statsLoading }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ValuePropsSection,
      {
        props: [
          { title: cms("valueProp1Title"), desc: cms("valueProp1Desc") },
          { title: cms("valueProp2Title"), desc: cms("valueProp2Desc") },
          { title: cms("valueProp3Title"), desc: cms("valueProp3Desc") }
        ],
        isLoading: msgLoading
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      HowItWorksSection,
      {
        steps: [
          cms("howItWorksStep1"),
          cms("howItWorksStep2"),
          cms("howItWorksStep3"),
          cms("howItWorksStep4")
        ],
        isLoading: msgLoading
      }
    )
  ] });
}
export {
  LandingPage as default
};
