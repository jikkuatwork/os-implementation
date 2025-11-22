-- Onesource Database Schema
-- Version: 1.0.0
-- Target: PostgreSQL 15+ (Supabase)
-- Schema designed for features in Phase v0.010
--
-- This schema supports:
-- - Multi-tenant isolation (VCs and Startups are separate organizations)
-- - Role-based access control (7 roles)
-- - Row-level security (RLS) for data protection
-- - Document processing pipeline
-- - Investment tracking
-- - Deal flow management

-- ============================================================================
-- EXTENSIONS
-- ============================================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable full-text search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================================================
-- ENUMS
-- ============================================================================

-- User roles in the system
CREATE TYPE user_role AS ENUM (
  'platform_admin',      -- Onesource internal admin
  'fund_admin',          -- VC fund administrator
  'fund_partner',        -- VC partner (decision maker)
  'fund_analyst',        -- VC analyst (researcher)
  'startup_founder',     -- Startup founder/CEO
  'startup_team',        -- Startup team member
  'antler_partner'       -- Antler-specific role
);

-- Organization types
CREATE TYPE organization_type AS ENUM (
  'vc_fund',             -- Venture capital fund
  'startup',             -- Startup company
  'accelerator',         -- Accelerator (e.g., Antler)
  'platform'             -- Onesource platform
);

-- Deal statuses
CREATE TYPE deal_status AS ENUM (
  'draft',               -- Startup is still editing
  'submitted',           -- Submitted by startup
  'new',                 -- New deal for VC review
  'reviewing',           -- VC is reviewing
  'pass',                -- VC passed
  'meeting_scheduled',   -- Meeting set up
  'partner_review',      -- Escalated to partners
  'due_diligence',       -- In due diligence
  'investment',          -- Moving to investment
  'rejected',            -- Rejected after DD
  'archived'             -- Archived
);

-- Investment types
CREATE TYPE investment_type AS ENUM (
  'equity',              -- Equity investment
  'convertible_note',    -- Convertible note
  'safe',                -- SAFE agreement
  'warrant',             -- Warrant
  'other'                -- Other instrument
);

-- Funding stages
CREATE TYPE funding_stage AS ENUM (
  'pre_seed',
  'seed',
  'series_a',
  'series_b',
  'series_c',
  'series_d_plus',
  'growth',
  'ipo'
);

-- Document types
CREATE TYPE document_type AS ENUM (
  'pitch_deck',
  'financial_model',
  'cap_table',
  'product_demo',
  'legal_doc',
  'other'
);

-- Notification types
CREATE TYPE notification_type AS ENUM (
  'deal_submitted',
  'deal_status_changed',
  'meeting_scheduled',
  'comment_added',
  'classification_complete',
  'monthly_report_ready',
  'invitation_received'
);

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Organizations (VCs, Startups, Accelerators)
-- ----------------------------------------------------------------------------
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  type organization_type NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL, -- URL-friendly identifier
  logo_url TEXT,
  website TEXT,
  description TEXT,

  -- Contact information
  primary_email VARCHAR(255),
  phone VARCHAR(50),

  -- Address
  address_line1 VARCHAR(255),
  address_line2 VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  postal_code VARCHAR(20),

  -- Settings (JSON for flexibility)
  settings JSONB DEFAULT '{}',

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ, -- Soft delete

  -- Indexes
  CONSTRAINT valid_slug CHECK (slug ~ '^[a-z0-9-]+$')
);

CREATE INDEX idx_organizations_type ON organizations(type) WHERE deleted_at IS NULL;
CREATE INDEX idx_organizations_slug ON organizations(slug) WHERE deleted_at IS NULL;

-- ----------------------------------------------------------------------------
-- User Profiles (extends Supabase auth.users)
-- ----------------------------------------------------------------------------
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Basic info
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  avatar_url TEXT,
  bio TEXT,
  title VARCHAR(100), -- Job title

  -- Contact
  phone VARCHAR(50),
  linkedin_url TEXT,
  twitter_url TEXT,

  -- Default organization (users can belong to multiple orgs via organization_members)
  default_organization_id UUID REFERENCES organizations(id),

  -- Settings
  preferences JSONB DEFAULT '{}', -- UI preferences, notification settings, etc.
  timezone VARCHAR(50) DEFAULT 'UTC',

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ
);

CREATE INDEX idx_user_profiles_org ON user_profiles(default_organization_id);

-- ----------------------------------------------------------------------------
-- Organization Members (many-to-many: users <-> organizations)
-- ----------------------------------------------------------------------------
CREATE TABLE organization_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL,

  -- Invitation tracking
  invited_by UUID REFERENCES auth.users(id),
  invited_at TIMESTAMPTZ,
  joined_at TIMESTAMPTZ DEFAULT NOW(),

  -- Status
  is_active BOOLEAN DEFAULT TRUE,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  UNIQUE(organization_id, user_id)
);

CREATE INDEX idx_org_members_org ON organization_members(organization_id) WHERE is_active = TRUE;
CREATE INDEX idx_org_members_user ON organization_members(user_id) WHERE is_active = TRUE;
CREATE INDEX idx_org_members_role ON organization_members(role);

-- ----------------------------------------------------------------------------
-- Invitations (for inviting users to organizations)
-- ----------------------------------------------------------------------------
CREATE TABLE invitations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  role user_role NOT NULL,

  -- Invitation details
  invited_by UUID NOT NULL REFERENCES auth.users(id),
  token VARCHAR(255) UNIQUE NOT NULL, -- Secure token for invitation link
  expires_at TIMESTAMPTZ NOT NULL,

  -- Status
  accepted_at TIMESTAMPTZ,
  accepted_by UUID REFERENCES auth.users(id),

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_expiry CHECK (expires_at > created_at)
);

CREATE INDEX idx_invitations_token ON invitations(token) WHERE accepted_at IS NULL;
CREATE INDEX idx_invitations_email ON invitations(email) WHERE accepted_at IS NULL;
CREATE INDEX idx_invitations_org ON invitations(organization_id);

-- ============================================================================
-- INVESTOR PROFILE & THESIS (Feature 0.5)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Investor Profiles (Investment thesis for VCs)
-- ----------------------------------------------------------------------------
CREATE TABLE investor_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,

  -- Investment thesis
  thesis TEXT NOT NULL, -- Free-form investment thesis
  anti_thesis TEXT, -- What they won't invest in

  -- Stage preferences
  preferred_stages funding_stage[] NOT NULL DEFAULT '{}',

  -- Industry preferences (stored as taxonomy codes from taxonomy.json)
  preferred_industries JSONB DEFAULT '[]', -- Array of industry codes

  -- Geography preferences
  preferred_geographies TEXT[] DEFAULT '{}', -- e.g., ['North America', 'Europe']

  -- Check size (USD)
  check_size_min DECIMAL(15, 2),
  check_size_max DECIMAL(15, 2),

  -- Matching weights (for alignment scoring algorithm)
  matching_weights JSONB DEFAULT '{
    "industry": 0.4,
    "stage": 0.3,
    "geography": 0.2,
    "check_size": 0.1
  }',

  -- Metadata
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_check_size CHECK (check_size_max IS NULL OR check_size_min IS NULL OR check_size_max >= check_size_min),
  UNIQUE(organization_id) -- One profile per fund
);

CREATE INDEX idx_investor_profiles_org ON investor_profiles(organization_id);

-- ============================================================================
-- DEAL FLOW (Features 1.1, 1.8)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Deals (Startup applications to VCs)
-- ----------------------------------------------------------------------------
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Relationships
  startup_id UUID NOT NULL REFERENCES organizations(id), -- Startup submitting
  fund_id UUID NOT NULL REFERENCES organizations(id), -- VC receiving
  submitted_by UUID REFERENCES auth.users(id), -- User who submitted

  -- Basic information
  startup_name VARCHAR(255) NOT NULL, -- Cached from organization
  one_liner TEXT NOT NULL, -- Short pitch
  description TEXT, -- Detailed description

  -- Stage and funding
  current_stage funding_stage NOT NULL,
  fundraising_stage funding_stage, -- Stage they're raising for
  target_amount DECIMAL(15, 2), -- Fundraising target (USD)
  amount_raised DECIMAL(15, 2), -- Already raised (USD)

  -- Team information
  team_size INTEGER,
  founding_year INTEGER,
  team_info JSONB DEFAULT '[]', -- Array of team members with roles

  -- Product information
  website TEXT,
  product_url TEXT,
  demo_video_url TEXT,

  -- Deal flow specific
  status deal_status NOT NULL DEFAULT 'draft',

  -- Questionnaire answers (flexible JSON structure)
  questionnaire_data JSONB DEFAULT '{}',

  -- Classification results (from AI - Feature 1.3)
  classifications JSONB DEFAULT '{}', -- Populated later by Feature 1.3.1
  classification_confidence JSONB DEFAULT '{}',

  -- Alignment score (from Feature 1.6)
  alignment_score DECIMAL(5, 2), -- 0-100
  alignment_breakdown JSONB, -- Detailed scoring

  -- Pitch deck quality (from Feature 1.10)
  pitch_quality_score DECIMAL(5, 2), -- 0-100
  pitch_quality_feedback JSONB,

  -- Antler-specific (for Feature 1.2)
  is_antler_portfolio BOOLEAN DEFAULT FALSE,
  antler_verification_status VARCHAR(50),

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  submitted_at TIMESTAMPTZ, -- When status changed from draft to submitted
  reviewed_at TIMESTAMPTZ, -- When VC first opened it
  archived_at TIMESTAMPTZ,

  -- Search optimization
  search_vector tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(startup_name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(one_liner, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'C')
  ) STORED,

  -- Constraints
  CONSTRAINT valid_fundraising CHECK (
    target_amount IS NULL OR
    amount_raised IS NULL OR
    target_amount >= amount_raised
  ),
  CONSTRAINT valid_alignment_score CHECK (
    alignment_score IS NULL OR
    (alignment_score >= 0 AND alignment_score <= 100)
  )
);

CREATE INDEX idx_deals_startup ON deals(startup_id);
CREATE INDEX idx_deals_fund ON deals(fund_id);
CREATE INDEX idx_deals_status ON deals(status);
CREATE INDEX idx_deals_submitted_at ON deals(submitted_at DESC);
CREATE INDEX idx_deals_alignment_score ON deals(alignment_score DESC NULLS LAST);
CREATE INDEX idx_deals_search ON deals USING GIN(search_vector);
CREATE INDEX idx_deals_stage ON deals(current_stage);

-- ----------------------------------------------------------------------------
-- Deal Documents (Pitch decks, financials, etc.)
-- ----------------------------------------------------------------------------
CREATE TABLE deal_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,

  -- File information
  filename VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL, -- Supabase Storage URL
  file_size BIGINT, -- bytes
  file_type document_type NOT NULL,
  mime_type VARCHAR(100),

  -- Processing status (Feature 0.6)
  is_processed BOOLEAN DEFAULT FALSE,
  processed_at TIMESTAMPTZ,
  processing_error TEXT,

  -- Extracted data (from Feature 0.6)
  extracted_text TEXT, -- Full text extraction
  extraction_metadata JSONB, -- Pages, images, tables, etc.

  -- Metadata
  uploaded_by UUID REFERENCES auth.users(id),
  uploaded_at TIMESTAMPTZ DEFAULT NOW(),

  -- Soft delete
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_deal_documents_deal ON deal_documents(deal_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_deal_documents_type ON deal_documents(file_type);
CREATE INDEX idx_deal_documents_processed ON deal_documents(is_processed) WHERE is_processed = FALSE;

-- ----------------------------------------------------------------------------
-- Deal Status History (Audit trail)
-- ----------------------------------------------------------------------------
CREATE TABLE deal_status_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,

  -- Status change
  from_status deal_status,
  to_status deal_status NOT NULL,

  -- Context
  changed_by UUID REFERENCES auth.users(id),
  changed_at TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT,

  -- Metadata
  metadata JSONB DEFAULT '{}'
);

CREATE INDEX idx_deal_status_history_deal ON deal_status_history(deal_id, changed_at DESC);
CREATE INDEX idx_deal_status_history_changed_by ON deal_status_history(changed_by);

-- ----------------------------------------------------------------------------
-- Deal Comments & Notes
-- ----------------------------------------------------------------------------
CREATE TABLE deal_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,

  -- Comment content
  content TEXT NOT NULL,

  -- Authorship
  author_id UUID NOT NULL REFERENCES auth.users(id),

  -- Visibility
  is_internal BOOLEAN DEFAULT TRUE, -- Internal notes vs shared with startup

  -- Threading (optional for future)
  parent_comment_id UUID REFERENCES deal_comments(id),

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_deal_comments_deal ON deal_comments(deal_id, created_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX idx_deal_comments_author ON deal_comments(author_id);

-- ----------------------------------------------------------------------------
-- Deal Tags (Custom tags per fund)
-- ----------------------------------------------------------------------------
CREATE TABLE deal_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,

  -- Tag information
  tag_name VARCHAR(50) NOT NULL,
  tag_color VARCHAR(7), -- Hex color code

  -- Ownership (tags are per-fund)
  fund_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,

  -- Metadata
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  UNIQUE(deal_id, tag_name, fund_id)
);

CREATE INDEX idx_deal_tags_deal ON deal_tags(deal_id);
CREATE INDEX idx_deal_tags_fund ON deal_tags(fund_id);
CREATE INDEX idx_deal_tags_name ON deal_tags(tag_name);

-- ============================================================================
-- INVESTMENT TRACKING (Feature 3.1)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Investments (Investment entry points)
-- ----------------------------------------------------------------------------
CREATE TABLE investments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Relationships
  fund_id UUID NOT NULL REFERENCES organizations(id), -- Investor
  startup_id UUID NOT NULL REFERENCES organizations(id), -- Investee
  deal_id UUID REFERENCES deals(id), -- Original deal (if came through platform)

  -- Investment details
  investment_type investment_type NOT NULL,
  investment_date DATE NOT NULL,

  -- Financial terms
  amount DECIMAL(15, 2) NOT NULL, -- Investment amount (USD)
  currency VARCHAR(3) DEFAULT 'USD',

  -- Equity terms
  pre_money_valuation DECIMAL(15, 2),
  post_money_valuation DECIMAL(15, 2),
  ownership_percentage DECIMAL(5, 2), -- Percentage owned
  shares_purchased BIGINT,
  price_per_share DECIMAL(10, 4),

  -- Convertible note / SAFE terms
  valuation_cap DECIMAL(15, 2),
  discount_rate DECIMAL(5, 2), -- e.g., 20% = 20.00
  interest_rate DECIMAL(5, 2), -- for convertible notes
  maturity_date DATE,

  -- Round information
  round_name VARCHAR(100), -- e.g., "Seed Round", "Series A"
  round_stage funding_stage,
  is_lead_investor BOOLEAN DEFAULT FALSE,

  -- Legal
  legal_entity VARCHAR(255), -- Legal entity that made the investment

  -- Additional terms (flexible JSON)
  terms JSONB DEFAULT '{}',

  -- Documents
  term_sheet_url TEXT,
  signed_docs_url TEXT,

  -- Status
  status VARCHAR(50) DEFAULT 'active', -- active, exited, written_off
  exit_date DATE,
  exit_amount DECIMAL(15, 2),
  exit_type VARCHAR(50), -- acquisition, ipo, secondary, write_off

  -- Metadata
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_valuations CHECK (
    pre_money_valuation IS NULL OR
    post_money_valuation IS NULL OR
    post_money_valuation > pre_money_valuation
  ),
  CONSTRAINT valid_ownership CHECK (
    ownership_percentage IS NULL OR
    (ownership_percentage >= 0 AND ownership_percentage <= 100)
  ),
  CONSTRAINT valid_exit CHECK (
    (status != 'exited') OR
    (exit_date IS NOT NULL AND exit_amount IS NOT NULL)
  )
);

CREATE INDEX idx_investments_fund ON investments(fund_id);
CREATE INDEX idx_investments_startup ON investments(startup_id);
CREATE INDEX idx_investments_date ON investments(investment_date DESC);
CREATE INDEX idx_investments_status ON investments(status);
CREATE INDEX idx_investments_round_stage ON investments(round_stage);

-- ----------------------------------------------------------------------------
-- Investment Rounds (Track multiple investors in same round)
-- ----------------------------------------------------------------------------
CREATE TABLE investment_rounds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  startup_id UUID NOT NULL REFERENCES organizations(id),

  -- Round details
  round_name VARCHAR(100) NOT NULL,
  round_stage funding_stage NOT NULL,
  close_date DATE NOT NULL,

  -- Totals
  total_raised DECIMAL(15, 2) NOT NULL,
  pre_money_valuation DECIMAL(15, 2),
  post_money_valuation DECIMAL(15, 2),

  -- Lead investor
  lead_investor_id UUID REFERENCES organizations(id),

  -- Additional info
  notes TEXT,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_investment_rounds_startup ON investment_rounds(startup_id);
CREATE INDEX idx_investment_rounds_stage ON investment_rounds(round_stage);
CREATE INDEX idx_investment_rounds_date ON investment_rounds(close_date DESC);

-- ============================================================================
-- NOTIFICATIONS & EMAILS (Feature 0.7)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Notifications (In-app notifications)
-- ----------------------------------------------------------------------------
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Recipient
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Notification content
  type notification_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,

  -- Context (link to related entity)
  entity_type VARCHAR(50), -- 'deal', 'investment', 'comment', etc.
  entity_id UUID,

  -- Status
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMPTZ,

  -- Delivery
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ -- Auto-delete old notifications
);

CREATE INDEX idx_notifications_user ON notifications(user_id, created_at DESC) WHERE is_read = FALSE;
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_entity ON notifications(entity_type, entity_id);

-- ----------------------------------------------------------------------------
-- Email Logs (Track sent emails)
-- ----------------------------------------------------------------------------
CREATE TABLE email_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Recipient
  to_email VARCHAR(255) NOT NULL,
  user_id UUID REFERENCES auth.users(id), -- If email is for a registered user

  -- Email details
  type notification_type NOT NULL,
  subject VARCHAR(255) NOT NULL,

  -- External service tracking
  external_id VARCHAR(255), -- Resend email ID

  -- Status
  status VARCHAR(50) DEFAULT 'pending', -- pending, sent, failed, bounced
  sent_at TIMESTAMPTZ,
  failed_at TIMESTAMPTZ,
  error_message TEXT,

  -- Context
  entity_type VARCHAR(50),
  entity_id UUID,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_email_logs_user ON email_logs(user_id, created_at DESC);
CREATE INDEX idx_email_logs_email ON email_logs(to_email, created_at DESC);
CREATE INDEX idx_email_logs_status ON email_logs(status) WHERE status = 'failed';
CREATE INDEX idx_email_logs_type ON email_logs(type);

-- ============================================================================
-- SYSTEM TABLES
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Audit Log (Track all significant actions)
-- ----------------------------------------------------------------------------
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Actor
  user_id UUID REFERENCES auth.users(id),
  organization_id UUID REFERENCES organizations(id),

  -- Action
  action VARCHAR(100) NOT NULL, -- e.g., 'deal.created', 'investment.updated'
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID NOT NULL,

  -- Changes (JSON diff of before/after)
  changes JSONB,

  -- Context
  ip_address INET,
  user_agent TEXT,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id, created_at DESC);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id, created_at DESC);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Update updated_at timestamp automatically
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_organization_members_updated_at BEFORE UPDATE ON organization_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_investor_profiles_updated_at BEFORE UPDATE ON investor_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_deals_updated_at BEFORE UPDATE ON deals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_deal_comments_updated_at BEFORE UPDATE ON deal_comments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_investments_updated_at BEFORE UPDATE ON investments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_investment_rounds_updated_at BEFORE UPDATE ON investment_rounds FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ----------------------------------------------------------------------------
-- Track deal status changes automatically
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION track_deal_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO deal_status_history (deal_id, from_status, to_status, changed_by)
    VALUES (NEW.id, OLD.status, NEW.status, auth.uid());

    -- Set submitted_at timestamp
    IF NEW.status = 'submitted' AND OLD.status = 'draft' THEN
      NEW.submitted_at = NOW();
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER track_deal_status BEFORE UPDATE ON deals FOR EACH ROW EXECUTE FUNCTION track_deal_status_change();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE investment_rounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- Helper function: Get user's organizations
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION user_organizations(user_uuid UUID)
RETURNS SETOF UUID AS $$
  SELECT organization_id
  FROM organization_members
  WHERE user_id = user_uuid AND is_active = TRUE;
$$ LANGUAGE sql SECURITY DEFINER;

-- ----------------------------------------------------------------------------
-- Helper function: Get user's role in organization
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION user_role_in_org(user_uuid UUID, org_uuid UUID)
RETURNS user_role AS $$
  SELECT role
  FROM organization_members
  WHERE user_id = user_uuid
    AND organization_id = org_uuid
    AND is_active = TRUE
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER;

-- ----------------------------------------------------------------------------
-- Helper function: Is user platform admin?
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION is_platform_admin(user_uuid UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1
    FROM organization_members
    WHERE user_id = user_uuid
      AND role = 'platform_admin'
      AND is_active = TRUE
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- ----------------------------------------------------------------------------
-- RLS Policies: Organizations
-- ----------------------------------------------------------------------------

-- Users can read organizations they belong to
CREATE POLICY org_read_members ON organizations
  FOR SELECT
  USING (
    id IN (SELECT user_organizations(auth.uid())) OR
    is_platform_admin(auth.uid())
  );

-- Platform admins can do everything
CREATE POLICY org_admin_all ON organizations
  FOR ALL
  USING (is_platform_admin(auth.uid()))
  WITH CHECK (is_platform_admin(auth.uid()));

-- Fund admins can update their own organization
CREATE POLICY org_update_admin ON organizations
  FOR UPDATE
  USING (
    id IN (SELECT user_organizations(auth.uid())) AND
    user_role_in_org(auth.uid(), id) IN ('fund_admin', 'startup_founder')
  );

-- ----------------------------------------------------------------------------
-- RLS Policies: Deals
-- ----------------------------------------------------------------------------

-- Startups can read their own deals
CREATE POLICY deal_read_startup ON deals
  FOR SELECT
  USING (
    startup_id IN (SELECT user_organizations(auth.uid()))
  );

-- VCs can read deals submitted to them
CREATE POLICY deal_read_vc ON deals
  FOR SELECT
  USING (
    fund_id IN (SELECT user_organizations(auth.uid()))
  );

-- Startups can create deals
CREATE POLICY deal_create_startup ON deals
  FOR INSERT
  WITH CHECK (
    startup_id IN (SELECT user_organizations(auth.uid())) AND
    submitted_by = auth.uid()
  );

-- Startups can update their own draft deals
CREATE POLICY deal_update_startup ON deals
  FOR UPDATE
  USING (
    startup_id IN (SELECT user_organizations(auth.uid())) AND
    status = 'draft'
  );

-- VCs can update deals submitted to them (status changes, comments, etc.)
CREATE POLICY deal_update_vc ON deals
  FOR UPDATE
  USING (
    fund_id IN (SELECT user_organizations(auth.uid()))
  );

-- Platform admins can do everything
CREATE POLICY deal_admin_all ON deals
  FOR ALL
  USING (is_platform_admin(auth.uid()))
  WITH CHECK (is_platform_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- RLS Policies: Investments
-- ----------------------------------------------------------------------------

-- VCs can read investments they made
CREATE POLICY investment_read_vc ON investments
  FOR SELECT
  USING (
    fund_id IN (SELECT user_organizations(auth.uid()))
  );

-- Startups can read investments in their company
CREATE POLICY investment_read_startup ON investments
  FOR SELECT
  USING (
    startup_id IN (SELECT user_organizations(auth.uid()))
  );

-- Fund partners/admins can create investments
CREATE POLICY investment_create_vc ON investments
  FOR INSERT
  WITH CHECK (
    fund_id IN (SELECT user_organizations(auth.uid())) AND
    user_role_in_org(auth.uid(), fund_id) IN ('fund_partner', 'fund_admin')
  );

-- Fund partners/admins can update their investments
CREATE POLICY investment_update_vc ON investments
  FOR UPDATE
  USING (
    fund_id IN (SELECT user_organizations(auth.uid())) AND
    user_role_in_org(auth.uid(), fund_id) IN ('fund_partner', 'fund_admin')
  );

-- ----------------------------------------------------------------------------
-- RLS Policies: Notifications
-- ----------------------------------------------------------------------------

-- Users can only read their own notifications
CREATE POLICY notification_read_own ON notifications
  FOR SELECT
  USING (user_id = auth.uid());

-- Users can update their own notifications (mark as read)
CREATE POLICY notification_update_own ON notifications
  FOR UPDATE
  USING (user_id = auth.uid());

-- System can create notifications for any user
CREATE POLICY notification_create_system ON notifications
  FOR INSERT
  WITH CHECK (TRUE); -- Will be restricted by service role

-- ============================================================================
-- SEED DATA (for development/testing)
-- ============================================================================

-- Platform organization
INSERT INTO organizations (id, name, type, slug)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Onesource Platform',
  'platform',
  'onesource'
);

-- ============================================================================
-- COMMENTS & DOCUMENTATION
-- ============================================================================

COMMENT ON TABLE organizations IS 'Multi-tenant organizations (VCs, startups, accelerators)';
COMMENT ON TABLE user_profiles IS 'Extended user profile data (supplements Supabase auth.users)';
COMMENT ON TABLE organization_members IS 'Many-to-many relationship between users and organizations with roles';
COMMENT ON TABLE investor_profiles IS 'Investment thesis and preferences for VC funds (Feature 0.5)';
COMMENT ON TABLE deals IS 'Startup applications to VCs (Features 1.1, 1.8)';
COMMENT ON TABLE deal_documents IS 'Documents attached to deals (pitch decks, financials)';
COMMENT ON TABLE investments IS 'Investment transactions and terms (Feature 3.1)';
COMMENT ON TABLE notifications IS 'In-app notification system (Feature 0.7)';
COMMENT ON TABLE email_logs IS 'Email delivery tracking (Feature 0.7)';

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================
