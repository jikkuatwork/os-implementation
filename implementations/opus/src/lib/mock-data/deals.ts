import type {
  Deal,
  DealStatus,
  FundingStage,
  DealDocument,
  DealComment,
  DealTag,
  DealStatusHistory,
  TeamMember,
} from "@/types/database";

export const mockDeals: Deal[] = [
  // NeuralFlow AI - Submitted to Horizon Ventures
  {
    id: "deal-001",
    startup_id: "aaaa1111-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    fund_id: "11111111-1111-1111-1111-111111111111",
    submitted_by: "user-founder-001",
    startup_name: "NeuralFlow AI",
    one_liner:
      "AI-powered workflow automation that reduces enterprise manual processing by 80%",
    description:
      "NeuralFlow AI is building the next generation of enterprise workflow automation. Our proprietary ML models can understand, learn, and automate complex business processes that currently require manual intervention. We've already deployed with 3 Fortune 500 customers and are seeing 10x improvement in processing efficiency.\n\nOur technology stack includes custom transformer models trained on enterprise workflow data, combined with a no-code interface that allows business users to define automation rules. We're targeting the $50B enterprise automation market.",
    current_stage: "seed" as FundingStage,
    fundraising_stage: "series_a" as FundingStage,
    target_amount: 8000000,
    amount_raised: 2500000,
    team_size: 12,
    founding_year: 2023,
    team_info: [
      {
        name: "Jordan Lee",
        role: "CEO & Co-founder",
        linkedin_url: "https://linkedin.com/in/jordanlee",
        bio: "Ex-ML engineer at Meta. PhD in ML from Stanford.",
      },
      {
        name: "Sam Kim",
        role: "CTO & Co-founder",
        linkedin_url: "https://linkedin.com/in/samkim",
        bio: "Ex-Staff Engineer at Google. Built ML infrastructure at scale.",
      },
    ] as TeamMember[],
    website: "https://neuralflow.ai",
    product_url: "https://app.neuralflow.ai/demo",
    demo_video_url: "https://youtube.com/watch?v=demo123",
    status: "reviewing" as DealStatus,
    questionnaire_data: {
      revenue_model: "Enterprise SaaS - annual contracts",
      customer_acquisition: "Direct sales + channel partnerships",
      competitive_advantage: "Proprietary ML models, 2-year head start",
    },
    classifications: {
      industry: ["enterprise_software", "artificial_intelligence"],
      business_model: ["b2b_saas"],
    },
    classification_confidence: {
      industry: 0.95,
      business_model: 0.92,
    },
    alignment_score: 87,
    alignment_breakdown: {
      industry: 95,
      stage: 85,
      geography: 90,
      check_size: 78,
    },
    pitch_quality_score: 82,
    pitch_quality_feedback: {
      strengths: ["Clear problem statement", "Strong team credentials"],
      improvements: ["Add more competitive analysis"],
    },
    is_antler_portfolio: false,
    antler_verification_status: null,
    created_at: "2024-05-01T10:00:00Z",
    updated_at: "2024-06-10T14:30:00Z",
    submitted_at: "2024-05-02T09:00:00Z",
    reviewed_at: "2024-05-05T11:00:00Z",
    archived_at: null,
  },
  // GreenGrid Energy - Meeting Scheduled with Catalyst Capital
  {
    id: "deal-002",
    startup_id: "bbbb2222-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    fund_id: "22222222-2222-2222-2222-222222222222",
    submitted_by: "user-founder-002",
    startup_name: "GreenGrid Energy",
    one_liner:
      "Smart energy management reducing commercial building costs by 30%",
    description:
      "GreenGrid Energy provides an intelligent energy management platform for commercial buildings. Using IoT sensors and machine learning, we optimize HVAC, lighting, and power consumption in real-time. Our customers see average energy cost reductions of 30% while achieving their sustainability targets.\n\nWe've deployed in 50+ buildings across Texas and California, managing over 2M sqft of commercial space. Our software integrates with all major building management systems.",
    current_stage: "seed" as FundingStage,
    fundraising_stage: "seed" as FundingStage,
    target_amount: 3000000,
    amount_raised: 750000,
    team_size: 8,
    founding_year: 2023,
    team_info: [
      {
        name: "Priya Sharma",
        role: "Founder & CEO",
        bio: "Former sustainability lead at Tesla. MBA from Wharton.",
      },
      {
        name: "Tom Chen",
        role: "CTO",
        bio: "IoT architect, ex-Honeywell. MS in EE from MIT.",
      },
    ] as TeamMember[],
    website: "https://greengrid.energy",
    product_url: null,
    demo_video_url: null,
    status: "meeting_scheduled" as DealStatus,
    questionnaire_data: {
      revenue_model: "SaaS + hardware installation",
      customer_acquisition: "Direct sales to property managers",
      competitive_advantage: "Best-in-class ML models, hardware-agnostic",
    },
    classifications: {
      industry: ["climate_tech", "proptech"],
      business_model: ["b2b_saas", "hardware"],
    },
    classification_confidence: {
      industry: 0.88,
      business_model: 0.85,
    },
    alignment_score: 92,
    alignment_breakdown: {
      industry: 98,
      stage: 100,
      geography: 85,
      check_size: 85,
    },
    pitch_quality_score: 78,
    pitch_quality_feedback: null,
    is_antler_portfolio: false,
    antler_verification_status: null,
    created_at: "2024-04-15T14:00:00Z",
    updated_at: "2024-06-08T16:00:00Z",
    submitted_at: "2024-04-16T10:00:00Z",
    reviewed_at: "2024-04-20T09:00:00Z",
    archived_at: null,
  },
  // HealthSync - New submission to Horizon Ventures
  {
    id: "deal-003",
    startup_id: "cccc3333-cccc-cccc-cccc-cccccccccccc",
    fund_id: "11111111-1111-1111-1111-111111111111",
    submitted_by: "user-founder-003",
    startup_name: "HealthSync",
    one_liner:
      "Seamless health record integration for healthcare providers",
    description:
      "HealthSync enables healthcare providers to share patient data securely and seamlessly across different EHR systems. Our platform acts as a universal translator, connecting disparate health record systems while maintaining HIPAA compliance and data integrity.\n\nWe currently integrate with Epic, Cerner, and Allscripts, covering 70% of the US hospital market. Our API-first approach allows for rapid deployment and minimal IT overhead.",
    current_stage: "pre_seed" as FundingStage,
    fundraising_stage: "seed" as FundingStage,
    target_amount: 2000000,
    amount_raised: 400000,
    team_size: 6,
    founding_year: 2024,
    team_info: [
      {
        name: "Marcus Johnson",
        role: "Co-founder & CTO",
        bio: "10 years at Epic Systems. Deep EHR integration expertise.",
      },
      {
        name: "Lisa Wang",
        role: "Co-founder & CEO",
        bio: "Former healthcare consultant at McKinsey.",
      },
    ] as TeamMember[],
    website: "https://healthsync.io",
    product_url: null,
    demo_video_url: "https://vimeo.com/healthsync-demo",
    status: "new" as DealStatus,
    questionnaire_data: {
      revenue_model: "Per-transaction pricing + enterprise contracts",
      customer_acquisition: "Healthcare system partnerships",
      competitive_advantage: "Deepest EHR integrations in market",
    },
    classifications: {
      industry: ["healthcare", "enterprise_software"],
      business_model: ["b2b_saas"],
    },
    classification_confidence: {
      industry: 0.91,
      business_model: 0.89,
    },
    alignment_score: 72,
    alignment_breakdown: {
      industry: 70,
      stage: 75,
      geography: 80,
      check_size: 65,
    },
    pitch_quality_score: null,
    pitch_quality_feedback: null,
    is_antler_portfolio: false,
    antler_verification_status: null,
    created_at: "2024-06-10T08:00:00Z",
    updated_at: "2024-06-10T08:00:00Z",
    submitted_at: "2024-06-10T08:00:00Z",
    reviewed_at: null,
    archived_at: null,
  },
  // CodeShip Labs - Partner Review at Horizon
  {
    id: "deal-004",
    startup_id: "dddd4444-dddd-dddd-dddd-dddddddddddd",
    fund_id: "11111111-1111-1111-1111-111111111111",
    submitted_by: "user-founder-004",
    startup_name: "CodeShip Labs",
    one_liner:
      "AI code review and security scanning catching vulnerabilities before production",
    description:
      "CodeShip Labs provides AI-powered code review and security scanning that integrates directly into the development workflow. Our platform identifies security vulnerabilities, code quality issues, and potential bugs before code reaches production.\n\nWe support all major programming languages and integrate with GitHub, GitLab, and Bitbucket. Our ML models are trained on millions of code reviews and security advisories.",
    current_stage: "seed" as FundingStage,
    fundraising_stage: "series_a" as FundingStage,
    target_amount: 10000000,
    amount_raised: 3000000,
    team_size: 15,
    founding_year: 2023,
    team_info: [
      {
        name: "Aisha Patel",
        role: "CEO",
        bio: "Led security team at GitHub. Expert in DevSecOps.",
      },
      {
        name: "Ryan Thompson",
        role: "CTO",
        bio: "Ex-principal engineer at Snyk. Built security scanning tools.",
      },
    ] as TeamMember[],
    website: "https://codeship.dev",
    product_url: "https://app.codeship.dev",
    demo_video_url: null,
    status: "partner_review" as DealStatus,
    questionnaire_data: {
      revenue_model: "Per-seat SaaS pricing",
      customer_acquisition: "PLG + enterprise sales",
      competitive_advantage: "Best accuracy, lowest false positives",
    },
    classifications: {
      industry: ["developer_tools", "cybersecurity"],
      business_model: ["b2b_saas"],
    },
    classification_confidence: {
      industry: 0.94,
      business_model: 0.96,
    },
    alignment_score: 94,
    alignment_breakdown: {
      industry: 98,
      stage: 90,
      geography: 95,
      check_size: 93,
    },
    pitch_quality_score: 89,
    pitch_quality_feedback: {
      strengths: [
        "Strong product traction",
        "Experienced team",
        "Clear market fit",
      ],
      improvements: [],
    },
    is_antler_portfolio: false,
    antler_verification_status: null,
    created_at: "2024-04-20T11:00:00Z",
    updated_at: "2024-06-12T10:00:00Z",
    submitted_at: "2024-04-21T09:30:00Z",
    reviewed_at: "2024-04-25T14:00:00Z",
    archived_at: null,
  },
  // SupplyChain.ai - Draft
  {
    id: "deal-005",
    startup_id: "eeee5555-eeee-eeee-eeee-eeeeeeeeeeee",
    fund_id: "22222222-2222-2222-2222-222222222222",
    submitted_by: "user-founder-005",
    startup_name: "SupplyChain.ai",
    one_liner:
      "Predictive supply chain optimization reducing inventory costs by 25%",
    description:
      "SupplyChain.ai uses machine learning to predict demand and optimize inventory across complex supply chains. Our platform helps retailers and manufacturers reduce inventory costs while maintaining high fulfillment rates.\n\nWe've proven our technology with 5 mid-market retailers, achieving average inventory cost reductions of 25% while improving fulfillment rates to 99%.",
    current_stage: "pre_seed" as FundingStage,
    fundraising_stage: "seed" as FundingStage,
    target_amount: 2500000,
    amount_raised: 200000,
    team_size: 5,
    founding_year: 2024,
    team_info: [
      {
        name: "Carlos Rodriguez",
        role: "Founder",
        bio: "Former ops lead at Amazon. Built demand forecasting systems.",
      },
    ] as TeamMember[],
    website: "https://supplychain.ai",
    product_url: null,
    demo_video_url: null,
    status: "draft" as DealStatus,
    questionnaire_data: {},
    classifications: {},
    classification_confidence: {},
    alignment_score: null,
    alignment_breakdown: null,
    pitch_quality_score: null,
    pitch_quality_feedback: null,
    is_antler_portfolio: false,
    antler_verification_status: null,
    created_at: "2024-06-14T15:00:00Z",
    updated_at: "2024-06-14T15:00:00Z",
    submitted_at: null,
    reviewed_at: null,
    archived_at: null,
  },
  // Pass example
  {
    id: "deal-006",
    startup_id: "cccc3333-cccc-cccc-cccc-cccccccccccc",
    fund_id: "22222222-2222-2222-2222-222222222222",
    submitted_by: "user-founder-003",
    startup_name: "HealthSync",
    one_liner:
      "Seamless health record integration for healthcare providers",
    description:
      "HealthSync enables healthcare providers to share patient data securely across EHR systems.",
    current_stage: "pre_seed" as FundingStage,
    fundraising_stage: "seed" as FundingStage,
    target_amount: 2000000,
    amount_raised: 400000,
    team_size: 6,
    founding_year: 2024,
    team_info: [] as TeamMember[],
    website: "https://healthsync.io",
    product_url: null,
    demo_video_url: null,
    status: "pass" as DealStatus,
    questionnaire_data: {},
    classifications: {
      industry: ["healthcare"],
    },
    classification_confidence: {
      industry: 0.91,
    },
    alignment_score: 45,
    alignment_breakdown: {
      industry: 30,
      stage: 60,
      geography: 50,
      check_size: 40,
    },
    pitch_quality_score: null,
    pitch_quality_feedback: null,
    is_antler_portfolio: false,
    antler_verification_status: null,
    created_at: "2024-05-20T09:00:00Z",
    updated_at: "2024-05-28T11:00:00Z",
    submitted_at: "2024-05-20T09:00:00Z",
    reviewed_at: "2024-05-22T10:00:00Z",
    archived_at: null,
  },
];

export const mockDealDocuments: DealDocument[] = [
  {
    id: "doc-001",
    deal_id: "deal-001",
    filename: "NeuralFlow_Pitch_Deck_Q2_2024.pdf",
    file_url: "/mock/documents/neuralflow-pitch.pdf",
    file_size: 4500000,
    file_type: "pitch_deck",
    mime_type: "application/pdf",
    is_processed: true,
    processed_at: "2024-05-02T10:00:00Z",
    processing_error: null,
    extracted_text: "NeuralFlow AI - Series A Pitch Deck...",
    extraction_metadata: { pages: 25, images: 12 },
    uploaded_by: "user-founder-001",
    uploaded_at: "2024-05-02T09:00:00Z",
    deleted_at: null,
  },
  {
    id: "doc-002",
    deal_id: "deal-001",
    filename: "NeuralFlow_Financials_2024.xlsx",
    file_url: "/mock/documents/neuralflow-financials.xlsx",
    file_size: 850000,
    file_type: "financial_model",
    mime_type:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    is_processed: true,
    processed_at: "2024-05-02T10:30:00Z",
    processing_error: null,
    extracted_text: null,
    extraction_metadata: { sheets: 5 },
    uploaded_by: "user-founder-001",
    uploaded_at: "2024-05-02T09:15:00Z",
    deleted_at: null,
  },
  {
    id: "doc-003",
    deal_id: "deal-002",
    filename: "GreenGrid_Deck.pdf",
    file_url: "/mock/documents/greengrid-pitch.pdf",
    file_size: 3200000,
    file_type: "pitch_deck",
    mime_type: "application/pdf",
    is_processed: true,
    processed_at: "2024-04-16T11:00:00Z",
    processing_error: null,
    extracted_text: "GreenGrid Energy - Seed Round...",
    extraction_metadata: { pages: 18, images: 8 },
    uploaded_by: "user-founder-002",
    uploaded_at: "2024-04-16T10:00:00Z",
    deleted_at: null,
  },
  {
    id: "doc-004",
    deal_id: "deal-004",
    filename: "CodeShip_Series_A_Deck.pdf",
    file_url: "/mock/documents/codeship-pitch.pdf",
    file_size: 5800000,
    file_type: "pitch_deck",
    mime_type: "application/pdf",
    is_processed: true,
    processed_at: "2024-04-21T10:00:00Z",
    processing_error: null,
    extracted_text: "CodeShip Labs - Series A...",
    extraction_metadata: { pages: 30, images: 15 },
    uploaded_by: "user-founder-004",
    uploaded_at: "2024-04-21T09:30:00Z",
    deleted_at: null,
  },
];

export const mockDealComments: DealComment[] = [
  {
    id: "comment-001",
    deal_id: "deal-001",
    content:
      "Strong team with relevant experience. The ML approach looks differentiated. Would like to understand customer acquisition cost better.",
    author_id: "user-vc-001",
    is_internal: true,
    parent_comment_id: null,
    created_at: "2024-05-06T09:00:00Z",
    updated_at: "2024-05-06T09:00:00Z",
    deleted_at: null,
  },
  {
    id: "comment-002",
    deal_id: "deal-001",
    content:
      "Agreed. The enterprise traction is impressive for such an early stage. Let's schedule a call.",
    author_id: "user-vc-002",
    is_internal: true,
    parent_comment_id: "comment-001",
    created_at: "2024-05-06T11:30:00Z",
    updated_at: "2024-05-06T11:30:00Z",
    deleted_at: null,
  },
  {
    id: "comment-003",
    deal_id: "deal-004",
    content:
      "This is exactly the type of developer tools company we want in our portfolio. Strong product-market fit signals.",
    author_id: "user-vc-001",
    is_internal: true,
    parent_comment_id: null,
    created_at: "2024-05-01T14:00:00Z",
    updated_at: "2024-05-01T14:00:00Z",
    deleted_at: null,
  },
  {
    id: "comment-004",
    deal_id: "deal-004",
    content:
      "Moving to partner review. Emily, can you prepare the investment memo?",
    author_id: "user-vc-002",
    is_internal: true,
    parent_comment_id: null,
    created_at: "2024-06-10T10:00:00Z",
    updated_at: "2024-06-10T10:00:00Z",
    deleted_at: null,
  },
  {
    id: "comment-005",
    deal_id: "deal-002",
    content:
      "Climate tech is a priority for us. The unit economics look solid. Meeting scheduled for next week.",
    author_id: "user-vc-004",
    is_internal: true,
    parent_comment_id: null,
    created_at: "2024-05-15T16:00:00Z",
    updated_at: "2024-05-15T16:00:00Z",
    deleted_at: null,
  },
];

export const mockDealTags: DealTag[] = [
  {
    id: "tag-001",
    deal_id: "deal-001",
    tag_name: "Enterprise AI",
    tag_color: "#8B5CF6",
    fund_id: "11111111-1111-1111-1111-111111111111",
    created_by: "user-vc-001",
    created_at: "2024-05-05T12:00:00Z",
  },
  {
    id: "tag-002",
    deal_id: "deal-001",
    tag_name: "High Priority",
    tag_color: "#EF4444",
    fund_id: "11111111-1111-1111-1111-111111111111",
    created_by: "user-vc-001",
    created_at: "2024-05-06T09:30:00Z",
  },
  {
    id: "tag-003",
    deal_id: "deal-004",
    tag_name: "DevTools",
    tag_color: "#3B82F6",
    fund_id: "11111111-1111-1111-1111-111111111111",
    created_by: "user-vc-002",
    created_at: "2024-04-25T14:30:00Z",
  },
  {
    id: "tag-004",
    deal_id: "deal-004",
    tag_name: "High Priority",
    tag_color: "#EF4444",
    fund_id: "11111111-1111-1111-1111-111111111111",
    created_by: "user-vc-001",
    created_at: "2024-06-10T10:30:00Z",
  },
  {
    id: "tag-005",
    deal_id: "deal-002",
    tag_name: "Climate",
    tag_color: "#10B981",
    fund_id: "22222222-2222-2222-2222-222222222222",
    created_by: "user-vc-004",
    created_at: "2024-04-22T11:00:00Z",
  },
];

export const mockDealStatusHistory: DealStatusHistory[] = [
  {
    id: "history-001",
    deal_id: "deal-001",
    from_status: null,
    to_status: "draft",
    changed_by: "user-founder-001",
    changed_at: "2024-05-01T10:00:00Z",
    notes: "Deal created",
    metadata: {},
  },
  {
    id: "history-002",
    deal_id: "deal-001",
    from_status: "draft",
    to_status: "submitted",
    changed_by: "user-founder-001",
    changed_at: "2024-05-02T09:00:00Z",
    notes: null,
    metadata: {},
  },
  {
    id: "history-003",
    deal_id: "deal-001",
    from_status: "submitted",
    to_status: "new",
    changed_by: null,
    changed_at: "2024-05-02T09:00:00Z",
    notes: "Auto-transitioned on submission",
    metadata: {},
  },
  {
    id: "history-004",
    deal_id: "deal-001",
    from_status: "new",
    to_status: "reviewing",
    changed_by: "user-vc-001",
    changed_at: "2024-05-05T11:00:00Z",
    notes: "Started review",
    metadata: {},
  },
  {
    id: "history-005",
    deal_id: "deal-004",
    from_status: "reviewing",
    to_status: "partner_review",
    changed_by: "user-vc-002",
    changed_at: "2024-06-10T10:00:00Z",
    notes: "Escalated to partner review",
    metadata: {},
  },
];

export function getDealById(id: string): Deal | undefined {
  return mockDeals.find((deal) => deal.id === id);
}

export function getDealsByFund(fundId: string): Deal[] {
  return mockDeals.filter((deal) => deal.fund_id === fundId);
}

export function getDealsByStartup(startupId: string): Deal[] {
  return mockDeals.filter((deal) => deal.startup_id === startupId);
}

export function getDealsByStatus(status: DealStatus): Deal[] {
  return mockDeals.filter((deal) => deal.status === status);
}

export function getDocumentsByDeal(dealId: string): DealDocument[] {
  return mockDealDocuments.filter((doc) => doc.deal_id === dealId);
}

export function getCommentsByDeal(dealId: string): DealComment[] {
  return mockDealComments.filter(
    (comment) => comment.deal_id === dealId && !comment.deleted_at
  );
}

export function getTagsByDeal(dealId: string): DealTag[] {
  return mockDealTags.filter((tag) => tag.deal_id === dealId);
}

export function getStatusHistoryByDeal(dealId: string): DealStatusHistory[] {
  return mockDealStatusHistory
    .filter((h) => h.deal_id === dealId)
    .sort(
      (a, b) =>
        new Date(b.changed_at).getTime() - new Date(a.changed_at).getTime()
    );
}
