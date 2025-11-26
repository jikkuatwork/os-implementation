import type {
  Investment,
  InvestmentRound,
  InvestorProfile,
  FundingStage,
  InvestmentType,
} from "@/types/database";

export const mockInvestorProfiles: InvestorProfile[] = [
  {
    id: "profile-001",
    organization_id: "11111111-1111-1111-1111-111111111111",
    thesis:
      "We invest in technical founders building enterprise infrastructure and developer tools. We look for deep technical differentiation, strong product-market fit signals, and teams with relevant domain expertise. Our sweet spot is Series A rounds where we can lead and add value through our network of enterprise customers.",
    anti_thesis:
      "We generally avoid B2C, crypto/web3, and capital-intensive hardware businesses. We also pass on markets we don't understand deeply.",
    preferred_stages: ["seed", "series_a"] as FundingStage[],
    preferred_industries: [
      "enterprise_software",
      "developer_tools",
      "cybersecurity",
      "artificial_intelligence",
    ],
    preferred_geographies: ["North America", "Europe"],
    check_size_min: 1000000,
    check_size_max: 15000000,
    matching_weights: {
      industry: 0.4,
      stage: 0.3,
      geography: 0.2,
      check_size: 0.1,
    },
    created_by: "user-vc-001",
    created_at: "2024-01-20T10:00:00Z",
    updated_at: "2024-05-01T14:00:00Z",
  },
  {
    id: "profile-002",
    organization_id: "22222222-2222-2222-2222-222222222222",
    thesis:
      "Catalyst Capital backs ambitious seed-stage founders tackling big problems in AI/ML, climate tech, and healthcare. We write $500K-$2M first checks and actively help with hiring, go-to-market strategy, and follow-on fundraising. We prefer technical founders with unique insights into their markets.",
    anti_thesis:
      "We don't invest in pure marketplaces, adtech, or companies without a clear technological moat.",
    preferred_stages: ["pre_seed", "seed"] as FundingStage[],
    preferred_industries: [
      "artificial_intelligence",
      "climate_tech",
      "healthcare",
      "enterprise_software",
    ],
    preferred_geographies: ["North America", "Asia"],
    check_size_min: 500000,
    check_size_max: 2000000,
    matching_weights: {
      industry: 0.45,
      stage: 0.25,
      geography: 0.2,
      check_size: 0.1,
    },
    created_by: "user-vc-004",
    created_at: "2024-02-05T09:00:00Z",
    updated_at: "2024-04-15T11:00:00Z",
  },
];

export const mockInvestments: Investment[] = [
  // Horizon's investment in a previous company (not in current deals)
  {
    id: "inv-001",
    fund_id: "11111111-1111-1111-1111-111111111111",
    startup_id: "aaaa1111-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    deal_id: null,
    investment_type: "safe" as InvestmentType,
    investment_date: "2023-06-15",
    amount: 750000,
    currency: "USD",
    pre_money_valuation: null,
    post_money_valuation: null,
    ownership_percentage: null,
    shares_purchased: null,
    price_per_share: null,
    valuation_cap: 8000000,
    discount_rate: 20,
    interest_rate: null,
    maturity_date: null,
    round_name: "Pre-Seed SAFE",
    round_stage: "pre_seed" as FundingStage,
    is_lead_investor: true,
    legal_entity: "Horizon Ventures Fund II LP",
    terms: {
      pro_rata_rights: true,
      information_rights: true,
      board_observer: false,
    },
    term_sheet_url: null,
    signed_docs_url: null,
    status: "active",
    exit_date: null,
    exit_amount: null,
    exit_type: null,
    created_by: "user-vc-001",
    created_at: "2023-06-15T10:00:00Z",
    updated_at: "2023-06-15T10:00:00Z",
  },
  // Catalyst's investment in GreenGrid
  {
    id: "inv-002",
    fund_id: "22222222-2222-2222-2222-222222222222",
    startup_id: "bbbb2222-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    deal_id: null,
    investment_type: "safe" as InvestmentType,
    investment_date: "2024-02-01",
    amount: 500000,
    currency: "USD",
    pre_money_valuation: null,
    post_money_valuation: null,
    ownership_percentage: null,
    shares_purchased: null,
    price_per_share: null,
    valuation_cap: 6000000,
    discount_rate: 20,
    interest_rate: null,
    maturity_date: null,
    round_name: "Pre-Seed",
    round_stage: "pre_seed" as FundingStage,
    is_lead_investor: false,
    legal_entity: "Catalyst Capital I LP",
    terms: {
      pro_rata_rights: true,
    },
    term_sheet_url: null,
    signed_docs_url: null,
    status: "active",
    exit_date: null,
    exit_amount: null,
    exit_type: null,
    created_by: "user-vc-004",
    created_at: "2024-02-01T14:00:00Z",
    updated_at: "2024-02-01T14:00:00Z",
  },
  // An exited investment example
  {
    id: "inv-003",
    fund_id: "11111111-1111-1111-1111-111111111111",
    startup_id: "00000000-0000-0000-0000-000000000099", // fictional exited company
    deal_id: null,
    investment_type: "equity" as InvestmentType,
    investment_date: "2020-03-15",
    amount: 3000000,
    currency: "USD",
    pre_money_valuation: 12000000,
    post_money_valuation: 15000000,
    ownership_percentage: 20,
    shares_purchased: 1500000,
    price_per_share: 2.0,
    valuation_cap: null,
    discount_rate: null,
    interest_rate: null,
    maturity_date: null,
    round_name: "Series A",
    round_stage: "series_a" as FundingStage,
    is_lead_investor: true,
    legal_entity: "Horizon Ventures Fund I LP",
    terms: {
      board_seat: true,
      pro_rata_rights: true,
      anti_dilution: "broad-based weighted average",
    },
    term_sheet_url: null,
    signed_docs_url: null,
    status: "exited",
    exit_date: "2023-09-01",
    exit_amount: 15000000,
    exit_type: "acquisition",
    created_by: "user-vc-001",
    created_at: "2020-03-15T10:00:00Z",
    updated_at: "2023-09-01T16:00:00Z",
  },
];

export const mockInvestmentRounds: InvestmentRound[] = [
  {
    id: "round-001",
    startup_id: "aaaa1111-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    round_name: "Seed Round",
    round_stage: "seed" as FundingStage,
    close_date: "2024-01-15",
    total_raised: 2500000,
    pre_money_valuation: 10000000,
    post_money_valuation: 12500000,
    lead_investor_id: "11111111-1111-1111-1111-111111111111",
    notes: "Seed round led by Horizon Ventures",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "round-002",
    startup_id: "bbbb2222-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    round_name: "Pre-Seed",
    round_stage: "pre_seed" as FundingStage,
    close_date: "2024-02-01",
    total_raised: 750000,
    pre_money_valuation: null,
    post_money_valuation: null,
    lead_investor_id: null,
    notes: "Pre-seed SAFE round with multiple angels",
    created_at: "2024-02-01T14:00:00Z",
    updated_at: "2024-02-01T14:00:00Z",
  },
];

export function getInvestorProfileByOrg(
  orgId: string
): InvestorProfile | undefined {
  return mockInvestorProfiles.find((p) => p.organization_id === orgId);
}

export function getInvestmentsByFund(fundId: string): Investment[] {
  return mockInvestments.filter((inv) => inv.fund_id === fundId);
}

export function getInvestmentsByStartup(startupId: string): Investment[] {
  return mockInvestments.filter((inv) => inv.startup_id === startupId);
}

export function getRoundsByStartup(startupId: string): InvestmentRound[] {
  return mockInvestmentRounds
    .filter((r) => r.startup_id === startupId)
    .sort(
      (a, b) =>
        new Date(b.close_date).getTime() - new Date(a.close_date).getTime()
    );
}
