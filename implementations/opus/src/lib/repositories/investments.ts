/**
 * Investments Repository
 *
 * Repository pattern for accessing investment data.
 * Currently uses mock data; will be replaced with Supabase in backend phase.
 */

import type {
  Investment,
  InvestmentRound,
  InvestorProfile,
  InvestmentWithRelations,
  CreateInvestment,
  UpdateInvestment,
} from "@/types/database";
import {
  mockInvestments,
  mockInvestmentRounds,
  mockInvestorProfiles,
  getInvestorProfileByOrg as getMockInvestorProfile,
  getInvestmentsByFund as getMockInvestmentsByFund,
  getInvestmentsByStartup as getMockInvestmentsByStartup,
  getRoundsByStartup as getMockRoundsByStartup,
  getOrganizationById,
  getDealById,
} from "@/lib/mock-data";

const delay = (ms: number = 100) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export interface InvestmentsFilters {
  fundId?: string;
  startupId?: string;
  status?: "active" | "exited" | "written_off";
  roundStage?: string;
}

export interface InvestmentsRepository {
  getById(id: string): Promise<Investment | null>;
  getByIdWithRelations(id: string): Promise<InvestmentWithRelations | null>;
  getByFund(fundId: string): Promise<Investment[]>;
  getByStartup(startupId: string): Promise<Investment[]>;
  getAll(filters?: InvestmentsFilters): Promise<Investment[]>;
  create(data: CreateInvestment): Promise<Investment>;
  update(data: UpdateInvestment): Promise<Investment>;
  getInvestorProfile(orgId: string): Promise<InvestorProfile | null>;
  updateInvestorProfile(
    orgId: string,
    data: Partial<InvestorProfile>
  ): Promise<InvestorProfile>;
  getRoundsByStartup(startupId: string): Promise<InvestmentRound[]>;
}

export const investmentsRepository: InvestmentsRepository = {
  async getById(id: string): Promise<Investment | null> {
    await delay();
    const investment = mockInvestments.find((i) => i.id === id);
    return investment ?? null;
  },

  async getByIdWithRelations(
    id: string
  ): Promise<InvestmentWithRelations | null> {
    await delay();
    const investment = mockInvestments.find((i) => i.id === id);
    if (!investment) return null;

    return {
      ...investment,
      fund: getOrganizationById(investment.fund_id),
      startup: getOrganizationById(investment.startup_id),
      deal: investment.deal_id ? getDealById(investment.deal_id) : undefined,
    };
  },

  async getByFund(fundId: string): Promise<Investment[]> {
    await delay();
    return getMockInvestmentsByFund(fundId);
  },

  async getByStartup(startupId: string): Promise<Investment[]> {
    await delay();
    return getMockInvestmentsByStartup(startupId);
  },

  async getAll(filters?: InvestmentsFilters): Promise<Investment[]> {
    await delay();
    let investments = [...mockInvestments];

    if (filters) {
      if (filters.fundId) {
        investments = investments.filter((i) => i.fund_id === filters.fundId);
      }
      if (filters.startupId) {
        investments = investments.filter(
          (i) => i.startup_id === filters.startupId
        );
      }
      if (filters.status) {
        investments = investments.filter((i) => i.status === filters.status);
      }
      if (filters.roundStage) {
        investments = investments.filter(
          (i) => i.round_stage === filters.roundStage
        );
      }
    }

    return investments.sort(
      (a, b) =>
        new Date(b.investment_date).getTime() -
        new Date(a.investment_date).getTime()
    );
  },

  async create(data: CreateInvestment): Promise<Investment> {
    await delay(200);
    const now = new Date().toISOString();
    const newInvestment: Investment = {
      ...data,
      id: `inv-${Date.now()}`,
      created_at: now,
      updated_at: now,
    };
    return newInvestment;
  },

  async update(data: UpdateInvestment): Promise<Investment> {
    await delay(200);
    const existing = mockInvestments.find((i) => i.id === data.id);
    if (!existing) {
      throw new Error(`Investment not found: ${data.id}`);
    }
    const updated: Investment = {
      ...existing,
      ...data,
      updated_at: new Date().toISOString(),
    };
    return updated;
  },

  async getInvestorProfile(orgId: string): Promise<InvestorProfile | null> {
    await delay();
    const profile = getMockInvestorProfile(orgId);
    return profile ?? null;
  },

  async updateInvestorProfile(
    orgId: string,
    data: Partial<InvestorProfile>
  ): Promise<InvestorProfile> {
    await delay(200);
    const existing = getMockInvestorProfile(orgId);
    if (!existing) {
      throw new Error(`Investor profile not found for org: ${orgId}`);
    }
    const updated: InvestorProfile = {
      ...existing,
      ...data,
      updated_at: new Date().toISOString(),
    };
    return updated;
  },

  async getRoundsByStartup(startupId: string): Promise<InvestmentRound[]> {
    await delay();
    return getMockRoundsByStartup(startupId);
  },
};

// Portfolio statistics
export interface PortfolioStats {
  totalInvested: number;
  activeInvestments: number;
  exitedInvestments: number;
  totalExitValue: number;
  unrealizedValue: number;
}

export async function getPortfolioStats(fundId: string): Promise<PortfolioStats> {
  const investments = await investmentsRepository.getByFund(fundId);

  const stats: PortfolioStats = {
    totalInvested: 0,
    activeInvestments: 0,
    exitedInvestments: 0,
    totalExitValue: 0,
    unrealizedValue: 0,
  };

  for (const inv of investments) {
    stats.totalInvested += inv.amount;

    if (inv.status === "active") {
      stats.activeInvestments++;
      // Simplified unrealized value (in reality would use latest valuation)
      stats.unrealizedValue += inv.amount;
    } else if (inv.status === "exited") {
      stats.exitedInvestments++;
      stats.totalExitValue += inv.exit_amount ?? 0;
    }
  }

  return stats;
}
