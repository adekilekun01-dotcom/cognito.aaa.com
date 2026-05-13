import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  headline?: string;
  subheading?: string;
  isLoading: boolean;
}

const FALLBACK_HEADLINE = "Own Your Data.\nEarn Your Share.";
const FALLBACK_SUBHEADING =
  "Cognito turns your AI training contributions into real income. Become a shareholder of the data economy and earn Universal Basic Income.";

export function HeroSection({
  headline,
  subheading,
  isLoading,
}: HeroSectionProps) {
  const { isAuthenticated, login } = useAuth();

  function scrollToHowItWorks() {
    document
      .getElementById("how-it-works")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  const headlineText = headline ?? FALLBACK_HEADLINE;
  const subheadingText = subheading ?? FALLBACK_SUBHEADING;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/generated/hero-abstract.dim_1600x700.jpg')`,
        }}
      />
      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.7 0.15 60 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.15 60 / 0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8 pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary/15 border border-secondary/30 text-secondary tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            Universal Basic Income Platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full"
        >
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-14 w-3/4 mx-auto rounded-lg" />
              <Skeleton className="h-14 w-1/2 mx-auto rounded-lg" />
            </div>
          ) : (
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground leading-tight tracking-tight whitespace-pre-line">
              {headlineText.split("\n").map((line, i) =>
                i === 1 ? (
                  <span
                    key={`headline-accent-${line}`}
                    className="block text-transparent bg-clip-text"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, oklch(0.7 0.15 60), oklch(0.7 0.2 190))",
                    }}
                  >
                    {line}
                  </span>
                ) : (
                  <span key={`headline-${line}`} className="block">
                    {line}
                  </span>
                ),
              )}
            </h1>
          )}
        </motion.div>

        {/* Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="max-w-2xl"
        >
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-5 w-full rounded" />
              <Skeleton className="h-5 w-5/6 mx-auto rounded" />
            </div>
          ) : (
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {subheadingText}
            </p>
          )}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 gap-2 shadow-elevated transition-smooth"
                data-ocid="hero.start_earning_button"
              >
                Go to Dashboard <ArrowRight size={16} />
              </Button>
            </Link>
          ) : (
            <Button
              size="lg"
              onClick={login}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 gap-2 shadow-elevated transition-smooth"
              data-ocid="hero.start_earning_button"
            >
              Start Earning <ArrowRight size={16} />
            </Button>
          )}
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToHowItWorks}
            className="border-border/60 text-muted-foreground hover:text-foreground hover:border-border transition-smooth px-8"
            data-ocid="hero.learn_more_button"
          >
            Learn More
          </Button>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="pt-8"
        >
          <button
            type="button"
            onClick={scrollToHowItWorks}
            aria-label="Scroll down"
            className="flex flex-col items-center gap-1 text-muted-foreground/50 hover:text-muted-foreground transition-smooth"
          >
            <ChevronDown size={20} className="animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
