import { CategoryEditor } from "@/components/admin/CategoryEditor";
import { MessagingEditor } from "@/components/admin/MessagingEditor";
import { RewardConfigEditor } from "@/components/admin/RewardConfigEditor";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useIsAdmin } from "@/hooks/use-auth";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, LayoutGrid, MessageSquare, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function AdminCMSPage() {
  const isAdmin = useIsAdmin();

  if (!isAdmin) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
        data-ocid="admin.cms.access_denied"
      >
        <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
          <AlertTriangle size={28} className="text-destructive" />
        </div>
        <div className="text-center">
          <h2 className="font-display font-bold text-xl text-foreground">
            Access Restricted
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Admin privileges are required to view this page.
          </p>
        </div>
        <Link to="/dashboard">
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium transition-smooth hover:opacity-90"
            data-ocid="admin.cms.back_to_dashboard"
          >
            Back to Dashboard
          </button>
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 max-w-6xl mx-auto space-y-6"
      data-ocid="admin.cms.page"
    >
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Content Management
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage contribution categories, reward rates, and platform messaging.
        </p>
      </div>

      <Tabs defaultValue="categories" data-ocid="admin.cms.tabs">
        <TabsList className="bg-card border border-border">
          <TabsTrigger
            value="categories"
            className="gap-2"
            data-ocid="admin.cms.categories.tab"
          >
            <LayoutGrid size={14} />
            Categories
          </TabsTrigger>
          <TabsTrigger
            value="reward-rates"
            className="gap-2"
            data-ocid="admin.cms.reward_rates.tab"
          >
            <Zap size={14} />
            Reward Rates
          </TabsTrigger>
          <TabsTrigger
            value="messaging"
            className="gap-2"
            data-ocid="admin.cms.messaging.tab"
          >
            <MessageSquare size={14} />
            Platform Messaging
          </TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="mt-6">
          <CategoryEditor />
        </TabsContent>

        <TabsContent value="reward-rates" className="mt-6">
          <RewardConfigEditor />
        </TabsContent>

        <TabsContent value="messaging" className="mt-6">
          <MessagingEditor />
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
