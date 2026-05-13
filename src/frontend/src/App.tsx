import { AppLayout } from "@/components/Layout/AppLayout";
import { LandingLayout } from "@/components/Layout/LandingLayout";
import { PageLoader } from "@/components/ui/LoadingSpinner";
import { AuthProvider } from "@/hooks/use-auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy page imports
const LandingPage = lazy(() => import("@/pages/LandingPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const ContributePage = lazy(() => import("@/pages/ContributePage"));
const ShareholderPage = lazy(() => import("@/pages/ShareholderPage"));
const LeaderboardPage = lazy(() => import("@/pages/LeaderboardPage"));
const AdminOverviewPage = lazy(() => import("@/pages/admin/AdminOverviewPage"));
const AdminUsersPage = lazy(() => import("@/pages/admin/AdminUsersPage"));
const AdminContributionsPage = lazy(
  () => import("@/pages/admin/AdminContributionsPage"),
);
const AdminCMSPage = lazy(() => import("@/pages/admin/AdminCMSPage"));
const MarketplacePage = lazy(() => import("@/pages/MarketplacePage"));
const CompanyIntakePage = lazy(() => import("@/pages/CompanyIntakePage"));
const CredentialsPage = lazy(() => import("@/pages/CredentialsPage"));
const AdminMarketplacePage = lazy(
  () => import("@/pages/admin/AdminMarketplacePage"),
);
const AdminCredentialsPage = lazy(
  () => import("@/pages/admin/AdminCredentialsPage"),
);
const VaultPage = lazy(() => import("@/pages/VaultPage"));
const AiTwinsPage = lazy(() => import("@/pages/AiTwinsPage"));
const CoachDashboardPage = lazy(() => import("@/pages/CoachDashboardPage"));
const AdminRevenuePage = lazy(() => import("@/pages/admin/AdminRevenuePage"));
const BillingPage = lazy(() => import("@/pages/BillingPage"));
const CompanyPortalPage = lazy(() => import("@/pages/CompanyPortalPage"));
const PublicProfilePage = lazy(() => import("@/pages/PublicProfilePage"));
const CredentialSharingPage = lazy(
  () => import("@/pages/CredentialSharingPage"),
);
const CredentialVerificationPage = lazy(
  () => import("@/pages/CredentialVerificationPage"),
);
const DataExportPage = lazy(() => import("@/pages/DataExportPage"));

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// Landing layout routes
const landingLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "landing-layout",
  component: LandingLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => landingLayoutRoute,
  path: "/",
  component: LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// App layout routes (authenticated)
const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app-layout",
  component: AppLayout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const contributeRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/contribute",
  component: ContributePage,
});

const shareholderRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/shareholder",
  component: ShareholderPage,
});

const leaderboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/leaderboard",
  component: LeaderboardPage,
});

// Admin routes
const adminLayoutRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  id: "admin-layout",
  component: Outlet,
});

const adminRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin",
  component: AdminOverviewPage,
});

const adminUsersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/users",
  component: AdminUsersPage,
});

const adminContributionsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/contributions",
  component: AdminContributionsPage,
});

const adminCMSRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/cms",
  component: AdminCMSPage,
});

const marketplaceRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/marketplace",
  component: MarketplacePage,
});

const companyIntakeRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/marketplace/company-intake",
  component: CompanyIntakePage,
});

const credentialsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/credentials",
  component: CredentialsPage,
});

const vaultRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/vault",
  component: VaultPage,
});

const aiTwinsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/ai-twins",
  component: AiTwinsPage,
});

const coachDashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/coach-dashboard",
  component: CoachDashboardPage,
});

const adminMarketplaceRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/marketplace",
  component: AdminMarketplacePage,
});

const adminCredentialsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/credentials",
  component: AdminCredentialsPage,
});

const companyPortalRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/company-portal",
  component: CompanyPortalPage,
});
const adminRevenueRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/revenue",
  component: AdminRevenuePage,
});
const billingRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/billing",
  component: BillingPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$userId",
  component: PublicProfilePage,
});
const credentialSharingRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/credentials/share",
  component: CredentialSharingPage,
});

const credentialVerificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/verify-credential/$credentialId/$principalId",
  component: CredentialVerificationPage,
});

const dataExportRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/data-export",
  component: DataExportPage,
});

const routeTree = rootRoute.addChildren([
  landingLayoutRoute.addChildren([indexRoute]),
  loginRoute,
  profileRoute,
  credentialVerificationRoute,
  appLayoutRoute.addChildren([
    dashboardRoute,
    contributeRoute,
    shareholderRoute,
    leaderboardRoute,
    marketplaceRoute,
    companyIntakeRoute,
    credentialsRoute,
    credentialSharingRoute,
    vaultRoute,
    aiTwinsRoute,
    coachDashboardRoute,
    billingRoute,
    companyPortalRoute,
    dataExportRoute,
    adminLayoutRoute.addChildren([
      adminRoute,
      adminUsersRoute,
      adminContributionsRoute,
      adminCMSRoute,
      adminMarketplaceRoute,
      adminCredentialsRoute,
      adminRevenueRoute,
    ]),
  ]),
]);

const router = createRouter({
  routeTree,
  history: createMemoryHistory({ initialEntries: [window.location.pathname] }),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  );
}
