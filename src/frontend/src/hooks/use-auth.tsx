import { createActor } from "@/backend";
import type { UserProfilePublic } from "@/types";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { createContext, useContext } from "react";

interface AuthContextValue {
  profile: UserProfilePublic | null;
  isLoading: boolean;
  isAdmin: boolean;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  refetchProfile: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { loginStatus, login, clear } = useInternetIdentity();
  const isAuthenticated = loginStatus === "success";
  const { actor, isFetching } = useActor(createActor);

  const {
    data: profile = null,
    isLoading,
    refetch: refetchProfile,
  } = useQuery({
    queryKey: ["profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const actorAny = actor as any;
        const result = await actorAny.getCallerUserProfile();
        if (Array.isArray(result)) {
          return (result[0] as UserProfilePublic) ?? null;
        }
        if (result && typeof result === "object" && "__kind__" in result) {
          const v = result as { __kind__: string; value?: UserProfilePublic };
          return v.__kind__ === "Some" ? (v.value ?? null) : null;
        }
        return (result as UserProfilePublic | null) ?? null;
      } catch {
        return null;
      }
    },
    enabled: isAuthenticated && !!actor && !isFetching,
    staleTime: 30_000,
  });

  const { data: isAdmin = false } = useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (actor as any).isCallerAdmin() as Promise<boolean>;
      } catch {
        return false;
      }
    },
    enabled: isAuthenticated && !!actor && !isFetching,
    staleTime: 60_000,
  });

  return (
    <AuthContext.Provider
      value={{
        profile,
        isLoading: isLoading || isFetching,
        isAdmin,
        isAuthenticated,
        login,
        logout: clear,
        refetchProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useCurrentUser() {
  const { profile, isLoading } = useAuth();
  return { profile, isLoading };
}

export function useIsAdmin() {
  const { isAdmin } = useAuth();
  return isAdmin;
}
