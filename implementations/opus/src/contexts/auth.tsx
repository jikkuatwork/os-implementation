"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type {
  UserProfile,
  Organization,
  OrganizationMember,
  UserRole,
} from "@/types/database";
import {
  mockUserProfiles,
  mockOrganizationMembers,
  getOrganizationById,
} from "@/lib/mock-data";

// ============================================================================
// Types
// ============================================================================

export interface AuthUser {
  id: string;
  email: string;
  profile: UserProfile;
  currentOrganization: Organization;
  currentRole: UserRole;
  memberships: (OrganizationMember & { organization: Organization })[];
}

export interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => void;
  switchOrganization: (orgId: string) => void;
  hasRole: (role: UserRole | UserRole[]) => boolean;
  isAdmin: boolean;
  isPartner: boolean;
  isAnalyst: boolean;
  isFounder: boolean;
}

// ============================================================================
// Context
// ============================================================================

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ============================================================================
// Mock Auth Data Builder
// ============================================================================

function buildAuthUser(userId: string, orgId?: string): AuthUser | null {
  const profile = mockUserProfiles.find((u) => u.id === userId);
  if (!profile) return null;

  const memberships = mockOrganizationMembers
    .filter((m) => m.user_id === userId && m.is_active)
    .map((m) => ({
      ...m,
      organization: getOrganizationById(m.organization_id)!,
    }))
    .filter((m) => m.organization);

  if (memberships.length === 0) return null;

  // Find the current organization
  const targetOrgId = orgId || profile.default_organization_id || memberships[0].organization_id;
  const currentMembership = memberships.find(
    (m) => m.organization_id === targetOrgId
  );

  if (!currentMembership) return null;

  return {
    id: userId,
    email: `${profile.first_name?.toLowerCase()}.${profile.last_name?.toLowerCase()}@example.com`,
    profile,
    currentOrganization: currentMembership.organization,
    currentRole: currentMembership.role,
    memberships,
  };
}

// ============================================================================
// Provider Component
// ============================================================================

interface AuthProviderProps {
  children: ReactNode;
  defaultUserId?: string;
}

export function AuthProvider({
  children,
  defaultUserId = "user-vc-001", // Sarah Mitchell from Horizon Ventures
}: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize with default user
  useEffect(() => {
    const savedUserId = typeof window !== "undefined"
      ? localStorage.getItem("onesource_user_id")
      : null;

    const authUser = buildAuthUser(savedUserId || defaultUserId);
    setUser(authUser);
    setIsLoading(false);
  }, [defaultUserId]);

  const login = useCallback(async (userId: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const authUser = buildAuthUser(userId);
    if (authUser) {
      setUser(authUser);
      if (typeof window !== "undefined") {
        localStorage.setItem("onesource_user_id", userId);
      }
    }
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("onesource_user_id");
    }
  }, []);

  const switchOrganization = useCallback((orgId: string) => {
    if (!user) return;

    const membership = user.memberships.find(
      (m) => m.organization_id === orgId
    );
    if (!membership) return;

    setUser({
      ...user,
      currentOrganization: membership.organization,
      currentRole: membership.role,
    });
  }, [user]);

  const hasRole = useCallback((role: UserRole | UserRole[]): boolean => {
    if (!user) return false;
    const roles = Array.isArray(role) ? role : [role];
    return roles.includes(user.currentRole);
  }, [user]);

  const isAdmin = user?.currentRole === "platform_admin" ||
                  user?.currentRole === "fund_admin";

  const isPartner = user?.currentRole === "fund_partner" ||
                    user?.currentRole === "antler_partner";

  const isAnalyst = user?.currentRole === "fund_analyst";

  const isFounder = user?.currentRole === "startup_founder" ||
                    user?.currentRole === "startup_team";

  const value: AuthContextValue = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    switchOrganization,
    hasRole,
    isAdmin,
    isPartner,
    isAnalyst,
    isFounder,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ============================================================================
// Hook
// ============================================================================

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// ============================================================================
// Additional Hooks
// ============================================================================

export function useCurrentUser(): AuthUser | null {
  const { user } = useAuth();
  return user;
}

export function useCurrentOrganization(): Organization | null {
  const { user } = useAuth();
  return user?.currentOrganization ?? null;
}

export function useCurrentRole(): UserRole | null {
  const { user } = useAuth();
  return user?.currentRole ?? null;
}

// ============================================================================
// Mock User Switcher (for development)
// ============================================================================

export interface MockUserOption {
  id: string;
  name: string;
  role: string;
  organization: string;
}

export const MOCK_USERS: MockUserOption[] = [
  {
    id: "user-vc-001",
    name: "Sarah Mitchell",
    role: "Partner",
    organization: "Horizon Ventures",
  },
  {
    id: "user-vc-002",
    name: "David Park",
    role: "Partner",
    organization: "Horizon Ventures",
  },
  {
    id: "user-vc-003",
    name: "Emily Roberts",
    role: "Analyst",
    organization: "Horizon Ventures",
  },
  {
    id: "user-vc-004",
    name: "Michael Torres",
    role: "Managing Partner",
    organization: "Catalyst Capital",
  },
  {
    id: "user-acc-001",
    name: "Wei Lin",
    role: "Partner",
    organization: "Antler Singapore",
  },
  {
    id: "user-founder-001",
    name: "Jordan Lee",
    role: "Founder",
    organization: "NeuralFlow AI",
  },
  {
    id: "user-founder-002",
    name: "Priya Sharma",
    role: "Founder",
    organization: "GreenGrid Energy",
  },
  {
    id: "user-founder-003",
    name: "Marcus Johnson",
    role: "Founder",
    organization: "HealthSync",
  },
  {
    id: "user-founder-004",
    name: "Aisha Patel",
    role: "Founder",
    organization: "CodeShip Labs",
  },
  {
    id: "user-admin-001",
    name: "Alex Chen",
    role: "Platform Admin",
    organization: "OneSource Platform",
  },
];
