import { Button } from "@/components/ui/button";
import { CheckCircle2, Coins, LayoutDashboard, PlusCircle } from "lucide-react";
import { motion } from "motion/react";

interface SuccessConfirmationProps {
  estimatedReward: number;
  onSubmitAnother: () => void;
  onViewDashboard: () => void;
}

export function SuccessConfirmation({
  estimatedReward,
  onSubmitAnother,
  onViewDashboard,
}: SuccessConfirmationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      data-ocid="contribute.success_state"
      className="flex flex-col items-center gap-6 py-8 text-center"
    >
      {/* Animated check */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          delay: 0.15,
          type: "spring",
          stiffness: 200,
          damping: 15,
        }}
        className="relative"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 ring-4 ring-accent/20">
          <CheckCircle2 className="h-10 w-10 text-accent" />
        </div>
        {/* Glow ring */}
        <motion.div
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0 rounded-full bg-accent/30"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.35 }}
        className="flex flex-col items-center gap-2"
      >
        <h3 className="text-2xl font-bold text-foreground">
          Contribution Submitted!
        </h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Your response is now in the review queue. You'll earn credits once
          it's approved by our team.
        </p>
      </motion.div>

      {/* Reward badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.35 }}
        className="flex items-center gap-3 rounded-xl border border-secondary/30 bg-secondary/10 px-6 py-4"
      >
        <Coins className="h-6 w-6 text-secondary" />
        <div className="text-left">
          <p className="text-xs text-muted-foreground">Estimated reward</p>
          <p className="text-2xl font-bold text-secondary">
            +{estimatedReward.toLocaleString()} credits
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.35 }}
        className="flex w-full max-w-sm flex-col gap-3 sm:flex-row"
      >
        <Button
          type="button"
          variant="outline"
          data-ocid="contribute.success.submit_another_button"
          onClick={onSubmitAnother}
          className="flex-1 border-border hover:bg-muted/50"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Submit Another
        </Button>
        <Button
          type="button"
          data-ocid="contribute.success.dashboard_button"
          onClick={onViewDashboard}
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
        >
          <LayoutDashboard className="mr-2 h-4 w-4" />
          View Dashboard
        </Button>
      </motion.div>
    </motion.div>
  );
}
