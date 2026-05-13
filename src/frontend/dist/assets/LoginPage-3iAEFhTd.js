import { u as useAuth, a as useNavigate, D as Database, T as TrendingUp, L as Lock, r as reactExports, j as jsxRuntimeExports, S as Shield, B as Button } from "./index-CLZl3THC.js";
import { u as usePlatformMessaging } from "./index-m_pRHqsn.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import "./useMutation-fWHqMSNQ.js";
const DEFAULT_FEATURES = [
  {
    icon: Database,
    title: "Your Data, Your Value",
    desc: "Contribute AI training data and earn fair compensation as a platform shareholder."
  },
  {
    icon: TrendingUp,
    title: "Grow Your Stake",
    desc: "The more you contribute, the higher your tier and the greater your earnings multiplier."
  },
  {
    icon: Lock,
    title: "Secure by Design",
    desc: "Powered by the Internet Computer — tamperproof infrastructure with no traditional attack surface."
  }
];
function LoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();
  const { data: messagingRaw = [] } = usePlatformMessaging();
  const messaging = Object.fromEntries(messagingRaw);
  const features = [
    {
      icon: Database,
      title: messaging.valueProp1Title ?? DEFAULT_FEATURES[0].title,
      desc: messaging.valueProp1Desc ?? DEFAULT_FEATURES[0].desc
    },
    {
      icon: TrendingUp,
      title: messaging.valueProp2Title ?? DEFAULT_FEATURES[1].title,
      desc: messaging.valueProp2Desc ?? DEFAULT_FEATURES[1].desc
    },
    {
      icon: Lock,
      title: messaging.valueProp3Title ?? DEFAULT_FEATURES[2].title,
      desc: messaging.valueProp3Desc ?? DEFAULT_FEATURES[2].desc
    }
  ];
  reactExports.useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, isLoading, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex flex-col w-1/2 bg-card border-r border-border p-12 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 left-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent rounded-full blur-3xl" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-gold-accent flex items-center justify-center shadow-premium", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 20, className: "text-secondary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl text-foreground", children: "Cognito" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col justify-center relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl text-foreground leading-tight mb-4", children: [
                "Own a Piece of the",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "AI Economy" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed mb-10", children: "Cognito transforms your everyday opinions and preferences into verifiable AI training contributions — paying you UBI as a true data shareholder." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: features.map((f, i) => {
          const Icon = f.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -24 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.5, delay: 0.2 + i * 0.1 },
              className: "flex items-start gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-0.5", children: f.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: f.desc })
                ] })
              ]
            },
            f.title
          );
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex flex-col items-center justify-center p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "w-full max-w-md",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-10 lg:hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl gradient-gold-accent flex items-center justify-center shadow-premium", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18, className: "text-secondary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl text-foreground", children: "Cognito" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground mb-2", children: "Welcome back" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Sign in with Internet Identity to access your shareholder account." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-8 shadow-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 p-4 bg-secondary/5 border border-secondary/20 rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Lock,
                {
                  size: 16,
                  className: "text-secondary mt-0.5 flex-shrink-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-secondary mb-0.5", children: "Secure Authentication" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Internet Identity provides cryptographic login with no passwords — your identity stays under your control." })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: login,
                disabled: isLoading,
                "data-ocid": "login.signin_button",
                className: "w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold h-12 text-base shadow-premium transition-smooth",
                children: isLoading ? "Connecting..." : "Sign In with Internet Identity"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-4", children: "New to Cognito? Your profile is created automatically on first sign-in." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-6", children: [
            "Secured by the Internet Computer Protocol.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "Tamperproof. Decentralized. Always available."
          ] })
        ]
      }
    ) })
  ] });
}
export {
  LoginPage as default
};
