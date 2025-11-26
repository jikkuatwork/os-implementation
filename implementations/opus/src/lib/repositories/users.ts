/**
 * Users Repository
 *
 * Repository pattern for accessing user profile and membership data.
 * Currently uses mock data; will be replaced with Supabase in backend phase.
 */

import type {
  UserProfile,
  OrganizationMember,
  UserRole,
  UserProfileWithRelations,
} from "@/types/database";
import {
  mockUserProfiles,
  mockOrganizationMembers,
  getUserProfileById as getMockUserById,
  getMembersByOrganization as getMockMembersByOrg,
  getUserOrganizations as getMockUserOrgs,
  getOrganizationById,
} from "@/lib/mock-data";

const delay = (ms: number = 100) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export interface UsersRepository {
  getById(id: string): Promise<UserProfile | null>;
  getByIdWithRelations(id: string): Promise<UserProfileWithRelations | null>;
  getAll(): Promise<UserProfile[]>;
  getMembersByOrganization(orgId: string): Promise<OrganizationMember[]>;
  getUserOrganizations(userId: string): Promise<OrganizationMember[]>;
  getUserRole(userId: string, orgId: string): Promise<UserRole | null>;
  updateProfile(id: string, data: Partial<UserProfile>): Promise<UserProfile>;
  updateLastSeen(id: string): Promise<void>;
}

export const usersRepository: UsersRepository = {
  async getById(id: string): Promise<UserProfile | null> {
    await delay();
    const user = getMockUserById(id);
    return user ?? null;
  },

  async getByIdWithRelations(
    id: string
  ): Promise<UserProfileWithRelations | null> {
    await delay();
    const user = getMockUserById(id);
    if (!user) return null;

    const memberships = getMockUserOrgs(id).map((membership) => ({
      ...membership,
      organization: getOrganizationById(membership.organization_id)!,
    }));

    const defaultOrg = user.default_organization_id
      ? getOrganizationById(user.default_organization_id)
      : undefined;

    return {
      ...user,
      default_organization: defaultOrg,
      memberships,
    };
  },

  async getAll(): Promise<UserProfile[]> {
    await delay();
    return mockUserProfiles;
  },

  async getMembersByOrganization(orgId: string): Promise<OrganizationMember[]> {
    await delay();
    return getMockMembersByOrg(orgId);
  },

  async getUserOrganizations(userId: string): Promise<OrganizationMember[]> {
    await delay();
    return getMockUserOrgs(userId);
  },

  async getUserRole(userId: string, orgId: string): Promise<UserRole | null> {
    await delay();
    const membership = mockOrganizationMembers.find(
      (m) =>
        m.user_id === userId && m.organization_id === orgId && m.is_active
    );
    return membership?.role ?? null;
  },

  async updateProfile(
    id: string,
    data: Partial<UserProfile>
  ): Promise<UserProfile> {
    await delay(200);
    const existing = getMockUserById(id);
    if (!existing) {
      throw new Error(`User not found: ${id}`);
    }
    const updated: UserProfile = {
      ...existing,
      ...data,
      updated_at: new Date().toISOString(),
    };
    return updated;
  },

  async updateLastSeen(id: string): Promise<void> {
    await delay(50);
    // In mock mode, we don't persist
  },
};

// Convenience functions
export async function isUserInOrganization(
  userId: string,
  orgId: string
): Promise<boolean> {
  const role = await usersRepository.getUserRole(userId, orgId);
  return role !== null;
}

export async function isUserAdmin(
  userId: string,
  orgId: string
): Promise<boolean> {
  const role = await usersRepository.getUserRole(userId, orgId);
  return role === "platform_admin" || role === "fund_admin";
}

export async function isUserPartner(
  userId: string,
  orgId: string
): Promise<boolean> {
  const role = await usersRepository.getUserRole(userId, orgId);
  return role === "fund_partner" || role === "antler_partner";
}
