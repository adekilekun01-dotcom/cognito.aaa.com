import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HowItWorksSectionProps {
  steps: (string | undefined)[];
  isLoading: boolean;
}

const FALLBACK_STEPS = [
  {
    title: "Create Your Account",
    desc: "Sign up with Internet Identity — no passwords, no email required. Your account is cryptographically secured.",
  },
  {
    title: "Contribute Your Data",
    desc: "Answer questions, share opinions, and provide structured data across our dynamic categories managed by platform admins.",
  },
  {
    title: "Earn & Grow Your Tier",
    desc: "Each approved contribution earns credits. Accumulate to unlock Silver then Gold tier status with higher reward multipliers.",
  },
  {
    title: "Collect Your UBI",
    desc: "Your data powers AI models globally. Watch your earnings grow in real time as a true shareholder of the data economy.",
  },
];

const STEP_ICONS = [
  <svg
    key="icon-account"
    role="img"
    aria-label="Create account"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>,
  <svg
    key="icon-contribute"
    role="img"
    aria-label="Contribute data"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
    />
  </svg>,
  <svg
    key="icon-tier"
    role="img"
    aria-label="Earn and grow tier"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
    />
  </svg>,
  <svg
    key="icon-collect"
    role="img"
    aria-label="Collect UBI"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
    />
  </svg>,
];

function parseStep(
  raw: string | undefined,
  fallback: { title: string; desc: string },
) {
  if (!raw) return fallback;
  const sep = raw.indexOf(":");
  if (sep > 0)
    return { title: raw.slice(0, sep).trim(), desc: raw.slice(sep + 1).trim() };
  return { title: raw, desc: fallback.desc };
}

export function HowItWorksSection({
  steps,
  isLoading,
}: HowItWorksSectionProps) {
  const { isAuthenticated, login } = useAuth();

  return (
    <section
      id="how-it-works"
      className="py-24 bg-muted/30"
      data-ocid="how_it_works.section"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-3">
            Get Started
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
            How It Works
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[calc(12.5%-0.5px)] right-[calc(12.5%-0.5px)] h-px bg-gradient-to-r from-secondary/10 via-secondary/40 to-secondary/10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FALLBACK_STEPS.map((fallback, i) => {
              const { title, desc } = parseStep(steps[i], fallback);
              return (
                <motion.div
                  key={fallback.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                  className="relative flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-smooth"
                  data-ocid={`how_it_works.step.${i + 1}`}
                >
                  {/* Step number + icon */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/25 flex items-center justify-center text-accent flex-shrink-0">
                      {STEP_ICONS[i]}
                    </div>
                    <span className="font-display font-bold text-2xl text-accent/40">
                      0{i + 1}
                    </span>
                  </div>

                  {isLoading ? (
                    <>
                      <Skeleton className="h-5 w-4/5 rounded" />
                      <Skeleton className="h-12 w-full rounded" />
                    </>
                  ) : (
                    <>
                      <h3 className="font-display font-semibold text-base text-foreground leading-snug">
                        {title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {desc}
                      </p>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold gap-2 shadow-elevated transition-smooth"
                data-ocid="how_it_works.cta_button"
              >
                Go to Dashboard <ArrowRight size={16} />
              </Button>
            </Link>
          ) : (
            <Button
              size="lg"
              onClick={login}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold gap-2 shadow-elevated transition-smooth"
              data-ocid="how_it_works.cta_button"
            >
              Start Earning Now <ArrowRight size={16} />
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
