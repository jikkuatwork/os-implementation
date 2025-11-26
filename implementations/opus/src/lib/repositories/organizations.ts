/**
 * Organizations Repository
 *
 * Repository pattern for accessing organization data.
 * Currently uses mock data; will be replaced with Supabase in backend phase.
 */

import type {
  Organization,
  OrganizationType,
  CreateOrganization,
  UpdateOrganization,
} from "@/types/database";
import {
  mockOrganizations,
  getOrganizationById as getMockOrgById,
  getOrganizationsByType as getMockOrgsByType,
} from "@/lib/mock-data";

// Simulate async operations with small delay
const delay = (ms: number = 100) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export interface OrganizationsRepository {
  getById(id: string): Promise<Organization | null>;
  getBySlug(slug: string): Promise<Organization | null>;
  getByType(type: OrganizationType): Promise<Organization[]>;
  getAll(): Promise<Organization[]>;
  create(data: CreateOrganization): Promise<Organization>;
  update(data: UpdateOrganization): Promise<Organization>;
  delete(id: string): Promise<void>;
}

export const organizationsRepository: OrganizationsRepository = {
  async getById(id: string): Promise<Organization | null> {
    await delay();
    const org = getMockOrgById(id);
    return org ?? null;
  },

  async getBySlug(slug: string): Promise<Organization | null> {
    await delay();
    const org = mockOrganizations.find(
      (o) => o.slug === slug && !o.deleted_at
    );
    return org ?? null;
  },

  async getByType(type: OrganizationType): Promise<Organization[]> {
    await delay();
    return getMockOrgsByType(type).filter((o) => !o.deleted_at);
  },

  async getAll(): Promise<Organization[]> {
    await delay();
    return mockOrganizations.filter((o) => !o.deleted_at);
  },

  async create(data: CreateOrganization): Promise<Organization> {
    await delay(200);
    const now = new Date().toISOString();
    const newOrg: Organization = {
      ...data,
      id: `org-${Date.now()}`,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
    // In mock mode, we don't persist
    return newOrg;
  },

  async update(data: UpdateOrganization): Promise<Organization> {
    await delay(200);
    const existing = getMockOrgById(data.id);
    if (!existing) {
      throw new Error(`Organization not found: ${data.id}`);
    }
    const updated: Organization = {
      ...existing,
      ...data,
      updated_at: new Date().toISOString(),
    };
    return updated;
  },

  async delete(id: string): Promise<void> {
    await delay(200);
    const existing = getMockOrgById(id);
    if (!existing) {
      throw new Error(`Organization not found: ${id}`);
    }
    // Soft delete - in mock mode this doesn't persist
  },
};

// Convenience functions
export async function getVCFunds(): Promise<Organization[]> {
  return organizationsRepository.getByType("vc_fund");
}

export async function getStartups(): Promise<Organization[]> {
  return organizationsRepository.getByType("startup");
}

export async function getAccelerators(): Promise<Organization[]> {
  return organizationsRepository.getByType("accelerator");
}
