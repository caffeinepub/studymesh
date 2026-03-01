import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { DashboardPage } from "./pages/DashboardPage";
import { GroupFeedPage } from "./pages/GroupFeedPage";
import { GroupsPage } from "./pages/GroupsPage";
import { LandingPage } from "./pages/LandingPage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { ProblemDetailPage } from "./pages/ProblemDetailPage";
import { ProfilePage } from "./pages/ProfilePage";
import { RegistrationWizard } from "./pages/RegistrationWizard";
import { WalletPage } from "./pages/WalletPage";

// Root route wraps with providers
const rootRoute = createRootRoute({
  component: () => (
    <AppProvider>
      <Outlet />
      <Toaster richColors position="top-right" />
    </AppProvider>
  ),
});

// Auth guard wrapper
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { identity, isInitializing } = useInternetIdentity();
  const { getStudent } = useApp();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <img
              src="/assets/generated/studymesh-logo-transparent.dim_200x200.png"
              alt="StudyMesh"
              className="w-16 h-16 object-contain"
            />
          </div>
          <Loader2 className="h-6 w-6 text-primary animate-spin" />
          <p className="text-muted-foreground text-sm">Loading StudyMesh...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return <LandingPage />;
  }

  const principalId = identity.getPrincipal().toString();
  const student = getStudent(principalId);

  if (!student || !student.registrationComplete) {
    return <RegistrationWizard />;
  }

  return <>{children}</>;
}

// Landing
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => {
    const { identity } = useInternetIdentity();
    if (identity) {
      return null; // redirect handled by AuthGuard
    }
    return <LandingPage />;
  },
});

// Dashboard
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <AuthGuard>
      <DashboardPage />
    </AuthGuard>
  ),
});

// Groups
const groupsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/groups",
  component: () => (
    <AuthGuard>
      <GroupsPage />
    </AuthGuard>
  ),
});

// Group Feed
const groupFeedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/groups/$groupId",
  component: () => (
    <AuthGuard>
      <GroupFeedPage />
    </AuthGuard>
  ),
});

// Problem Detail
const problemDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/problems/$problemId",
  component: () => (
    <AuthGuard>
      <ProblemDetailPage />
    </AuthGuard>
  ),
});

// Wallet
const walletRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallet",
  component: () => (
    <AuthGuard>
      <WalletPage />
    </AuthGuard>
  ),
});

// Leaderboard
const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/leaderboard",
  component: () => (
    <AuthGuard>
      <LeaderboardPage />
    </AuthGuard>
  ),
});

// Profile
const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <AuthGuard>
      <ProfilePage />
    </AuthGuard>
  ),
});

// Router
const routeTree = rootRoute.addChildren([
  landingRoute,
  dashboardRoute,
  groupsRoute,
  groupFeedRoute,
  problemDetailRoute,
  walletRoute,
  leaderboardRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Root component with redirect logic
function AppWithRedirect() {
  const { identity, isInitializing } = useInternetIdentity();

  useEffect(() => {
    if (!isInitializing && identity) {
      const path = window.location.pathname;
      if (path === "/" || path === "") {
        router.navigate({ to: "/dashboard" });
      }
    }
  }, [identity, isInitializing]);

  return <RouterProvider router={router} />;
}

export default function App() {
  return <AppWithRedirect />;
}
