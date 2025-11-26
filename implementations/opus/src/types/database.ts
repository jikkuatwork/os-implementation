/**
 * OneSource Database Types
 * Based on schema.sql version 1.0.0
 *
 * These types mirror the PostgreSQL database schema for type-safe
 * frontend development with mock data.
 */

// ============================================================================
// ENUMS
// ============================================================================

export type UserRole =
  | "platform_admin"
  | "fund_admin"
  | "fund_partner"
  | "fund_analyst"
  | "startup_founder"
  | "startup_team"
  | "antler_partner";

export type OrganizationType =
  | "vc_fund"
  | "startup"
  | "accelerator"
  | "platform";

export type DealStatus =
  | "draft"
  | "submitted"
  | "new"
  | "reviewing"
  | "pass"
  | "meeting_scheduled"
  | "partner_review"
  | "due_diligence"
  | "investment"
  | "rejected"
  | "archived";

export type InvestmentType =
  | "equity"
  | "convertible_note"
  | "safe"
  | "warrant"
  | "other";

export type FundingStage =
  | "pre_seed"
  | "seed"
  | "series_a"
  | "series_b"
  | "series_c"
  | "series_d_plus"
  | "growth"
  | "ipo";

export type DocumentType =
  | "pitch_deck"
  | "financial_model"
  | "cap_table"
  | "product_demo"
  | "legal_doc"
  | "other";

export type NotificationType =
  | "deal_submitted"
  | "deal_status_changed"
  | "meeting_scheduled"
  | "comment_added"
  | "classification_complete"
  | "monthly_report_ready"
  | "invitation_received";

// ============================================================================
// CORE TABLES
// ============================================================================

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
  slug: string;
  logo_url: string | null;
  website: string | null;
  description: string | null;
  primary_email: string | null;
  phone: string | null;
  address_line1: string | null;
  address_line2: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  postal_code: string | null;
  settings: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface UserProfile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  title: string | null;
  phone: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  default_organization_id: string | null;
  preferences: Record<string, unknown>;
  timezone: string;
  created_at: string;
  updated_at: string;
  last_seen_at: string | null;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: UserRole;
  invited_by: string | null;
  invited_at: string | null;
  joined_at: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Invitation {
  id: string;
  organization_id: string;
  email: string;
  role: UserRole;
  invited_by: string;
  token: string;
  expires_at: string;
  accepted_at: string | null;
  accepted_by: string | null;
  created_at: string;
}

// ============================================================================
// INVESTOR PROFILE & THESIS
// ============================================================================

export interface InvestorProfile {
  id: string;
  organization_id: string;
  thesis: string;
  anti_thesis: string | null;
  preferred_stages: FundingStage[];
  preferred_industries: string[];
  preferred_geographies: string[];
  check_size_min: number | null;
  check_size_max: number | null;
  matching_weights: {
    industry: number;
    stage: number;
    geography: number;
    check_size: number;
  };
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

// ============================================================================
// DEAL FLOW
// ============================================================================

export interface TeamMember {
  name: string;
  role: string;
  linkedin_url?: string;
  bio?: string;
}

export interface Deal {
  id: string;
  startup_id: string;
  fund_id: string;
  submitted_by: string | null;
  startup_name: string;
  one_liner: string;
  description: string | null;
  current_stage: FundingStage;
  fundraising_stage: FundingStage | null;
  target_amount: number | null;
  amount_raised: number | null;
  team_size: number | null;
  founding_year: number | null;
  team_info: TeamMember[];
  website: string | null;
  product_url: string | null;
  demo_video_url: string | null;
  status: DealStatus;
  questionnaire_data: Record<string, unknown>;
  classifications: Record<string, string[]>;
  classification_confidence: Record<string, number>;
  alignment_score: number | null;
  alignment_breakdown: Record<string, number> | null;
  pitch_quality_score: number | null;
  pitch_quality_feedback: Record<string, unknown> | null;
  is_antler_portfolio: boolean;
  antler_verification_status: string | null;
  created_at: string;
  updated_at: string;
  submitted_at: string | null;
  reviewed_at: string | null;
  archived_at: string | null;
}

export interface DealDocument {
  id: string;
  deal_id: string;
  filename: string;
  file_url: string;
  file_size: number | null;
  file_type: DocumentType;
  mime_type: string | null;
  is_processed: boolean;
  processed_at: string | null;
  processing_error: string | null;
  extracted_text: string | null;
  extraction_metadata: Record<string, unknown> | null;
  uploaded_by: string | null;
  uploaded_at: string;
  deleted_at: string | null;
}

export interface DealStatusHistory {
  id: string;
  deal_id: string;
  from_status: DealStatus | null;
  to_status: DealStatus;
  changed_by: string | null;
  changed_at: string;
  notes: string | null;
  metadata: Record<string, unknown>;
}

export interface DealComment {
  id: string;
  deal_id: string;
  content: string;
  author_id: string;
  is_internal: boolean;
  parent_comment_id: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface DealTag {
  id: string;
  deal_id: string;
  tag_name: string;
  tag_color: string | null;
  fund_id: string;
  created_by: string | null;
  created_at: string;
}

// ============================================================================
// INVESTMENT TRACKING
// ============================================================================

export interface Investment {
  id: string;
  fund_id: string;
  startup_id: string;
  deal_id: string | null;
  investment_type: InvestmentType;
  investment_date: string;
  amount: number;
  currency: string;
  pre_money_valuation: number | null;
  post_money_valuation: number | null;
  ownership_percentage: number | null;
  shares_purchased: number | null;
  price_per_share: number | null;
  valuation_cap: number | null;
  discount_rate: number | null;
  interest_rate: number | null;
  maturity_date: string | null;
  round_name: string | null;
  round_stage: FundingStage | null;
  is_lead_investor: boolean;
  legal_entity: string | null;
  terms: Record<string, unknown>;
  term_sheet_url: string | null;
  signed_docs_url: string | null;
  status: "active" | "exited" | "written_off";
  exit_date: string | null;
  exit_amount: number | null;
  exit_type: "acquisition" | "ipo" | "secondary" | "write_off" | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface InvestmentRound {
  id: string;
  startup_id: string;
  round_name: string;
  round_stage: FundingStage;
  close_date: string;
  total_raised: number;
  pre_money_valuation: number | null;
  post_money_valuation: number | null;
  lead_investor_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// ============================================================================
// NOTIFICATIONS & EMAILS
// ============================================================================

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  entity_type: string | null;
  entity_id: string | null;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
  expires_at: string | null;
}

export interface EmailLog {
  id: string;
  to_email: string;
  user_id: string | null;
  type: NotificationType;
  subject: string;
  external_id: string | null;
  status: "pending" | "sent" | "failed" | "bounced";
  sent_at: string | null;
  failed_at: string | null;
  error_message: string | null;
  entity_type: string | null;
  entity_id: string | null;
  created_at: string;
}

// ============================================================================
// AUDIT LOG
// ============================================================================

export interface AuditLog {
  id: string;
  user_id: string | null;
  organization_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string;
  changes: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

// ============================================================================
// EXTENDED TYPES (with joined data for UI convenience)
// ============================================================================

export interface DealWithRelations extends Deal {
  startup?: Organization;
  fund?: Organization;
  documents?: DealDocument[];
  comments?: DealComment[];
  tags?: DealTag[];
  status_history?: DealStatusHistory[];
}

export interface InvestmentWithRelations extends Investment {
  fund?: Organization;
  startup?: Organization;
  deal?: Deal;
}

export interface UserProfileWithRelations extends UserProfile {
  default_organization?: Organization;
  memberships?: (OrganizationMember & { organization: Organization })[];
}

export interface OrganizationWithRelations extends Organization {
  members?: (OrganizationMember & { user: UserProfile })[];
  investor_profile?: InvestorProfile;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/** Create type - omit auto-generated fields */
export type CreateOrganization = Omit<
  Organization,
  "id" | "created_at" | "updated_at" | "deleted_at"
>;

export type CreateDeal = Omit<
  Deal,
  | "id"
  | "created_at"
  | "updated_at"
  | "submitted_at"
  | "reviewed_at"
  | "archived_at"
  | "classifications"
  | "classification_confidence"
  | "alignment_score"
  | "alignment_breakdown"
  | "pitch_quality_score"
  | "pitch_quality_feedback"
>;

export type CreateInvestment = Omit<
  Investment,
  "id" | "created_at" | "updated_at"
>;

/** Update type - all fields optional except id */
export type UpdateOrganization = Partial<Omit<Organization, "id">> & {
  id: string;
};

export type UpdateDeal = Partial<Omit<Deal, "id">> & { id: string };

export type UpdateInvestment = Partial<Omit<Investment, "id">> & { id: string };

// ============================================================================
// DISPLAY HELPERS
// ============================================================================

export const DEAL_STATUS_LABELS: Record<DealStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  new: "New",
  reviewing: "Reviewing",
  pass: "Pass",
  meeting_scheduled: "Meeting Scheduled",
  partner_review: "Partner Review",
  due_diligence: "Due Diligence",
  investment: "Investment",
  rejected: "Rejected",
  archived: "Archived",
};

export const FUNDING_STAGE_LABELS: Record<FundingStage, string> = {
  pre_seed: "Pre-Seed",
  seed: "Seed",
  series_a: "Series A",
  series_b: "Series B",
  series_c: "Series C",
  series_d_plus: "Series D+",
  growth: "Growth",
  ipo: "IPO",
};

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  platform_admin: "Platform Admin",
  fund_admin: "Fund Admin",
  fund_partner: "Partner",
  fund_analyst: "Analyst",
  startup_founder: "Founder",
  startup_team: "Team Member",
  antler_partner: "Antler Partner",
};

export const ORGANIZATION_TYPE_LABELS: Record<OrganizationType, string> = {
  vc_fund: "VC Fund",
  startup: "Startup",
  accelerator: "Accelerator",
  platform: "Platform",
};

export const INVESTMENT_TYPE_LABELS: Record<InvestmentType, string> = {
  equity: "Equity",
  convertible_note: "Convertible Note",
  safe: "SAFE",
  warrant: "Warrant",
  other: "Other",
};

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  pitch_deck: "Pitch Deck",
  financial_model: "Financial Model",
  cap_table: "Cap Table",
  product_demo: "Product Demo",
  legal_doc: "Legal Document",
  other: "Other",
};
