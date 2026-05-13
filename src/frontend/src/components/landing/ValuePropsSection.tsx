import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";

interface ValueProp {
  title?: string;
  desc?: string;
}

interface ValuePropsSectionProps {
  props: ValueProp[];
  isLoading: boolean;
}

const FALLBACK_PROPS = [
  {
    title: "Own Your AI Data",
    desc: "Every query, preference, and opinion you contribute is yours. Cognito treats you as a valued shareholder — not a data point.",
    icon: (
      <svg
        role="img"
        aria-label="Own your AI data"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-7 h-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 10c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.249-8.25-3.286z"
        />
      </svg>
    ),
  },
  {
    title: "Earn Real UBI Income",
    desc: "Get rewarded in platform credits for every approved contribution. Grow your tier — Bronze, Silver, Gold — and unlock higher multipliers.",
    icon: (
      <svg
        role="img"
        aria-label="Earn real UBI income"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-7 h-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Tamperproof & Secure",
    desc: "Built on the Internet Computer. Your contributions and earnings are immutably stored — no centralized server, no single point of failure.",
    icon: (
      <svg
        role="img"
        aria-label="Tamperproof and secure"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-7 h-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
  },
];

export function ValuePropsSection({
  props,
  isLoading,
}: ValuePropsSectionProps) {
  return (
    <section
      id="value-props"
      className="py-24 bg-background"
      data-ocid="value_props.section"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-secondary font-medium mb-3">
            Why Cognito
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
            The Data Economy, Reimagined
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FALLBACK_PROPS.map((fallback, i) => {
            const title = props[i]?.title ?? fallback.title;
            const desc = props[i]?.desc ?? fallback.desc;
            return (
              <motion.div
                key={fallback.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative group rounded-2xl bg-card border border-secondary/20 hover:border-secondary/50 p-8 flex flex-col gap-5 transition-smooth shadow-premium hover:shadow-elevated"
                data-ocid={`value_props.card.${i + 1}`}
              >
                {/* Gold top accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary/15 transition-smooth">
                  {fallback.icon}
                </div>

                {isLoading ? (
                  <>
                    <Skeleton className="h-6 w-3/4 rounded" />
                    <Skeleton className="h-16 w-full rounded" />
                  </>
                ) : (
                  <>
                    <h3 className="font-display font-semibold text-xl text-foreground">
                      {title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {desc}
                    </p>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
