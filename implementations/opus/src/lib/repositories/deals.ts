/**
 * Deals Repository
 *
 * Repository pattern for accessing deal data.
 * Currently uses mock data; will be replaced with Supabase in backend phase.
 */

import type {
  Deal,
  DealStatus,
  DealDocument,
  DealComment,
  DealTag,
  DealStatusHistory,
  DealWithRelations,
  CreateDeal,
  UpdateDeal,
} from "@/types/database";
import {
  mockDeals,
  getDealById as getMockDealById,
  getDealsByFund as getMockDealsByFund,
  getDealsByStartup as getMockDealsByStartup,
  getDealsByStatus as getMockDealsByStatus,
  getDocumentsByDeal,
  getCommentsByDeal,
  getTagsByDeal,
  getStatusHistoryByDeal,
  getOrganizationById,
} from "@/lib/mock-data";

const delay = (ms: number = 100) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export interface DealsFilters {
  fundId?: string;
  startupId?: string;
  status?: DealStatus | DealStatus[];
  minAlignmentScore?: number;
  search?: string;
}

export interface DealsSortOptions {
  field: "created_at" | "submitted_at" | "alignment_score" | "startup_name";
  direction: "asc" | "desc";
}

export interface DealsRepository {
  getById(id: string): Promise<Deal | null>;
  getByIdWithRelations(id: string): Promise<DealWithRelations | null>;
  getByFund(fundId: string): Promise<Deal[]>;
  getByStartup(startupId: string): Promise<Deal[]>;
  getByStatus(status: DealStatus): Promise<Deal[]>;
  getAll(
    filters?: DealsFilters,
    sort?: DealsSortOptions
  ): Promise<Deal[]>;
  create(data: CreateDeal): Promise<Deal>;
  update(data: UpdateDeal): Promise<Deal>;
  updateStatus(
    id: string,
    status: DealStatus,
    notes?: string
  ): Promise<Deal>;
  getDocuments(dealId: string): Promise<DealDocument[]>;
  getComments(dealId: string): Promise<DealComment[]>;
  getTags(dealId: string): Promise<DealTag[]>;
  getStatusHistory(dealId: string): Promise<DealStatusHistory[]>;
  addComment(
    dealId: string,
    content: string,
    authorId: string,
    isInternal?: boolean
  ): Promise<DealComment>;
  addTag(
    dealId: string,
    tagName: string,
    fundId: string,
    color?: string
  ): Promise<DealTag>;
  removeTag(tagId: string): Promise<void>;
}

export const dealsRepository: DealsRepository = {
  async getById(id: string): Promise<Deal | null> {
    await delay();
    const deal = getMockDealById(id);
    return deal ?? null;
  },

  async getByIdWithRelations(id: string): Promise<DealWithRelations | null> {
    await delay();
    const deal = getMockDealById(id);
    if (!deal) return null;

    return {
      ...deal,
      startup: getOrganizationById(deal.startup_id),
      fund: getOrganizationById(deal.fund_id),
      documents: getDocumentsByDeal(id),
      comments: getCommentsByDeal(id),
      tags: getTagsByDeal(id),
      status_history: getStatusHistoryByDeal(id),
    };
  },

  async getByFund(fundId: string): Promise<Deal[]> {
    await delay();
    return getMockDealsByFund(fundId);
  },

  async getByStartup(startupId: string): Promise<Deal[]> {
    await delay();
    return getMockDealsByStartup(startupId);
  },

  async getByStatus(status: DealStatus): Promise<Deal[]> {
    await delay();
    return getMockDealsByStatus(status);
  },

  async getAll(
    filters?: DealsFilters,
    sort?: DealsSortOptions
  ): Promise<Deal[]> {
    await delay();
    let deals = [...mockDeals];

    // Apply filters
    if (filters) {
      if (filters.fundId) {
        deals = deals.filter((d) => d.fund_id === filters.fundId);
      }
      if (filters.startupId) {
        deals = deals.filter((d) => d.startup_id === filters.startupId);
      }
      if (filters.status) {
        const statuses = Array.isArray(filters.status)
          ? filters.status
          : [filters.status];
        deals = deals.filter((d) => statuses.includes(d.status));
      }
      if (filters.minAlignmentScore !== undefined) {
        deals = deals.filter(
          (d) =>
            d.alignment_score !== null &&
            d.alignment_score >= filters.minAlignmentScore!
        );
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        deals = deals.filter(
          (d) =>
            d.startup_name.toLowerCase().includes(search) ||
            d.one_liner.toLowerCase().includes(search) ||
            d.description?.toLowerCase().includes(search)
        );
      }
    }

    // Apply sorting
    if (sort) {
      deals.sort((a, b) => {
        let aVal: string | number | null;
        let bVal: string | number | null;

        switch (sort.field) {
          case "alignment_score":
            aVal = a.alignment_score;
            bVal = b.alignment_score;
            break;
          case "startup_name":
            aVal = a.startup_name;
            bVal = b.startup_name;
            break;
          case "submitted_at":
            aVal = a.submitted_at;
            bVal = b.submitted_at;
            break;
          case "created_at":
          default:
            aVal = a.created_at;
            bVal = b.created_at;
        }

        if (aVal === null) return sort.direction === "desc" ? 1 : -1;
        if (bVal === null) return sort.direction === "desc" ? -1 : 1;

        const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
        return sort.direction === "desc" ? -comparison : comparison;
      });
    }

    return deals;
  },

  async create(data: CreateDeal): Promise<Deal> {
    await delay(200);
    const now = new Date().toISOString();
    const newDeal: Deal = {
      ...data,
      id: `deal-${Date.now()}`,
      status: "draft",
      classifications: {},
      classification_confidence: {},
      alignment_score: null,
      alignment_breakdown: null,
      pitch_quality_score: null,
      pitch_quality_feedback: null,
      created_at: now,
      updated_at: now,
      submitted_at: null,
      reviewed_at: null,
      archived_at: null,
    };
    return newDeal;
  },

  async update(data: UpdateDeal): Promise<Deal> {
    await delay(200);
    const existing = getMockDealById(data.id);
    if (!existing) {
      throw new Error(`Deal not found: ${data.id}`);
    }
    const updated: Deal = {
      ...existing,
      ...data,
      updated_at: new Date().toISOString(),
    };
    return updated;
  },

  async updateStatus(
    id: string,
    status: DealStatus,
    notes?: string
  ): Promise<Deal> {
    await delay(200);
    const existing = getMockDealById(id);
    if (!existing) {
      throw new Error(`Deal not found: ${id}`);
    }
    const now = new Date().toISOString();
    const updated: Deal = {
      ...existing,
      status,
      updated_at: now,
      submitted_at:
        status === "submitted" && !existing.submitted_at
          ? now
          : existing.submitted_at,
      reviewed_at:
        status === "reviewing" && !existing.reviewed_at
          ? now
          : existing.reviewed_at,
    };
    return updated;
  },

  async getDocuments(dealId: string): Promise<DealDocument[]> {
    await delay();
    return getDocumentsByDeal(dealId);
  },

  async getComments(dealId: string): Promise<DealComment[]> {
    await delay();
    return getCommentsByDeal(dealId);
  },

  async getTags(dealId: string): Promise<DealTag[]> {
    await delay();
    return getTagsByDeal(dealId);
  },

  async getStatusHistory(dealId: string): Promise<DealStatusHistory[]> {
    await delay();
    return getStatusHistoryByDeal(dealId);
  },

  async addComment(
    dealId: string,
    content: string,
    authorId: string,
    isInternal: boolean = true
  ): Promise<DealComment> {
    await delay(200);
    const now = new Date().toISOString();
    const comment: DealComment = {
      id: `comment-${Date.now()}`,
      deal_id: dealId,
      content,
      author_id: authorId,
      is_internal: isInternal,
      parent_comment_id: null,
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
    return comment;
  },

  async addTag(
    dealId: string,
    tagName: string,
    fundId: string,
    color?: string
  ): Promise<DealTag> {
    await delay(200);
    const tag: DealTag = {
      id: `tag-${Date.now()}`,
      deal_id: dealId,
      tag_name: tagName,
      tag_color: color ?? null,
      fund_id: fundId,
      created_by: null,
      created_at: new Date().toISOString(),
    };
    return tag;
  },

  async removeTag(tagId: string): Promise<void> {
    await delay(200);
    // In mock mode, we don't persist
  },
};

// Convenience functions
export async function getActiveDealsByFund(fundId: string): Promise<Deal[]> {
  const deals = await dealsRepository.getByFund(fundId);
  return deals.filter(
    (d) => d.status !== "archived" && d.status !== "draft"
  );
}

export async function getNewDealsForReview(fundId: string): Promise<Deal[]> {
  return dealsRepository.getAll(
    { fundId, status: "new" },
    { field: "submitted_at", direction: "desc" }
  );
}

export async function getHighAlignmentDeals(
  fundId: string,
  minScore: number = 80
): Promise<Deal[]> {
  return dealsRepository.getAll(
    { fundId, minAlignmentScore: minScore },
    { field: "alignment_score", direction: "desc" }
  );
}
