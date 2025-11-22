# Onesource - Technical Implementation Plan

## Technology Stack

### Core Infrastructure
- **Frontend:** Next.js 14+ (App Router), React 18+, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui components
- **Backend:** Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **Deployment:** Vercel (frontend), Supabase Cloud (backend)
- **File Storage:** Supabase Storage (pitch decks, documents)

### AI/ML Services
- **LLM:** OpenAI GPT-4 or Anthropic Claude (for analysis, classification, insights)
- **Document Processing:** OpenAI Vision API or Claude Vision (pitch deck analysis)
- **Embeddings:** OpenAI text-embedding-3-large (semantic search)
- **Vector Database:** Supabase pgvector (for similarity search)

### Integrations
- **Accounting:** QuickBooks API, Xero API
- **Data Enrichment:** Clearbit, LinkedIn API, Crunchbase API
- **Email:** Resend or SendGrid
- **Analytics:** PostHog or Mixpanel

### Development Tools
- **Version Control:** Git/GitHub
- **CI/CD:** Vercel (automatic deployments)
- **Testing:** Jest, React Testing Library, Playwright
- **Code Quality:** ESLint, Prettier, TypeScript strict mode

---

## Database Schema (High-Level)

### Core Tables

#### Users & Authentication
```
users (Supabase Auth)
- id (uuid)
- email
- role (startup | investor | admin)
- created_at

user_profiles
- user_id (fk)
- full_name
- avatar_url
- bio
- linkedin_url
- twitter_url
```

#### Organizations
```
organizations
- id (uuid)
- name
- type (vc_fund | accelerator | angel_group | corporate_vc)
- website
- description
- investment_thesis
- created_at

organization_members
- organization_id (fk)
- user_id (fk)
- role (admin | partner | analyst | viewer)
```

#### Startups
```
startups
- id (uuid)
- name
- website
- one_liner
- founded_date
- headquarters
- team_size
- created_by (fk to users)
- created_at

startup_team_members
- startup_id (fk)
- name
- role
- linkedin_url
- skills (jsonb)

startup_pitch_decks
- id (uuid)
- startup_id (fk)
- file_url
- version
- uploaded_at
- analysis_results (jsonb)
```

#### Deal Flow
```
deal_applications
- id (uuid)
- startup_id (fk)
- organization_id (fk)
- status (submitted | under_review | passed | rejected | invested)
- submitted_at
- reviewed_at
- reviewed_by (fk to users)

standard_questions
- id (uuid)
- question_text
- question_type (text | number | multi_choice)
- is_required
- order

custom_questions
- id (uuid)
- organization_id (fk)
- question_text
- question_type
- is_required
- order

application_answers
- id (uuid)
- application_id (fk)
- question_id (fk)
- answer (jsonb)
```

#### Taxonomy/Classification
```
taxonomy_classifications
- id (uuid)
- startup_id (fk)
- dimension (industries | business_models | revenue_models | technologies | funding_stages)
- category
- confidence_score (0-1)
- classified_at
- classified_by (ai | manual | startup_feedback)
- is_validated (boolean)
```

#### Benchmarking Data
```
market_benchmarks
- id (uuid)
- metric_name
- industry
- funding_stage
- geography
- percentile_25
- percentile_50 (median)
- percentile_75
- sample_size
- last_updated

pitch_deck_analyses
- id (uuid)
- startup_id (fk)
- pitch_deck_id (fk)
- completeness_score
- missing_sections (jsonb)
- suggestions (jsonb)
- analyzed_at
```

#### KPIs & Metrics (Startup Dashboard)
```
startup_kpis
- id (uuid)
- startup_id (fk)
- period_start_date
- period_end_date
- revenue_onetime (numeric)
- revenue_recurring (numeric)
- profit_loss (numeric)
- mrr (numeric)
- arr (numeric)
- cash_balance (numeric)
- cac (numeric)
- paying_customers (integer)
- total_users (integer)
- custom_metrics (jsonb)
- created_at

startup_milestones
- id (uuid)
- startup_id (fk)
- title
- description
- target_date
- completed_date
- responsible_person
- status (pending | in_progress | completed)

investor_reports
- id (uuid)
- startup_id (fk)
- period (YYYY-MM)
- report_content (jsonb)
- sent_at
- sent_to (jsonb array of emails)
- views (jsonb)
```

#### Portfolio Management
```
investments
- id (uuid)
- organization_id (fk)
- startup_id (fk)
- investment_date
- investment_type (equity | convertible | safe)
- amount (numeric)
- currency

equity_investments
- investment_id (fk)
- price_per_share (numeric)
- shares_purchased (numeric)
- total_shares_post_funding (numeric)
- ownership_percentage (numeric)
- board_seat (boolean)
- special_rights (jsonb)

convertible_investments
- investment_id (fk)
- valuation_cap_pre (numeric)
- valuation_cap_post (numeric)
- discount_rate (numeric)
- conversion_scenarios (jsonb)
- maturity_date
- interest_rate (numeric)
- qualified_round_definition

portfolio_valuations
- id (uuid)
- startup_id (fk)
- valuation_date
- share_price (numeric)
- total_shares (numeric)
- total_valuation (numeric)
- funding_round_name
- source (funding_round | manual | estimate)

company_intelligence
- id (uuid)
- startup_id (fk)
- description
- products (jsonb)
- target_market
- recent_news (jsonb)
- social_sentiment
- team_info (jsonb)
- last_updated
```

---

## Implementation Phases

### Phase 1: Foundation (Weeks 1-4)
**Estimated Time:** 4 weeks
**Complexity:** Medium
**Priority:** Critical

#### Technical Tasks:

1. **Project Setup** (Week 1, 3-5 days)
   - Initialize Next.js project with TypeScript
   - Set up Supabase project and configure auth
   - Configure Vercel deployment pipeline
   - Set up development, staging, production environments
   - Install and configure core dependencies (Tailwind, shadcn/ui)
   - Set up ESLint, Prettier, Git hooks

2. **Authentication & Authorization** (Week 1-2, 5-7 days)
   - Implement Supabase Auth integration
   - Create user registration flows (startup vs investor)
   - Build login/logout functionality
   - Set up role-based access control (RBAC)
   - Implement RLS policies in Supabase
   - Create user profile management pages
   - Build organization creation and management

3. **Database Schema** (Week 2-3, 5-7 days)
   - Create all core tables in Supabase
   - Set up foreign key relationships
   - Implement RLS policies for multi-tenant security
   - Create indexes for performance
   - Set up database migrations system
   - Write seed data for development

4. **Core UI Components** (Week 3-4, 5-7 days)
   - Build design system with shadcn/ui
   - Create reusable components (forms, tables, cards, modals)
   - Implement responsive layouts
   - Build navigation and routing structure
   - Create empty states and loading skeletons
   - Implement toast notifications and error handling

**Deliverable:** Working authentication system, database schema, and base UI components

---

### Phase 2: Deal Flow Engine - Core (Weeks 5-9)
**Estimated Time:** 5 weeks
**Complexity:** High
**Priority:** Critical

#### Technical Tasks:

1. **Pitch Deck Upload & Storage** (Week 5, 4-5 days)
   - Implement file upload to Supabase Storage
   - Create progress indicators for large files
   - Handle PDF validation and size limits
   - Generate thumbnails/previews
   - Implement version control for pitch decks
   - Build pitch deck viewer component

2. **Questionnaire System** (Week 5-6, 5-7 days)
   - Build question builder for standard questions
   - Build question builder for custom questions (investor-defined)
   - Support multiple question types (text, number, multi-choice, file upload)
   - Implement conditional logic (show question based on previous answer)
   - Create questionnaire response forms for startups
   - Build validation and required field handling
   - Implement auto-save drafts

3. **Application Submission Flow** (Week 6-7, 5-7 days)
   - Create multi-step application wizard
   - Implement form state management
   - Build application review interface for startups
   - Create submission confirmation and tracking
   - Build email notifications for submission
   - Implement application status tracking
   - Create application listing for investors

4. **Investor Deal Review Interface** (Week 7-8, 7-10 days)
   - Build deal pipeline view (kanban or list)
   - Create detailed application review page
   - Implement filtering and sorting
   - Build side-by-side pitch deck viewer with notes
   - Create decision actions (pass, forward, request more info)
   - Implement collaborative review (comments, tags)
   - Build analytics dashboard (deal flow metrics)

5. **Antler-Specific Workflow** (Week 8-9, 3-5 days)
   - Implement Antler company detection logic
   - Build Northeast region verification
   - Create special approval workflow
   - Build partner notification system
   - Implement routing logic based on verification status

**Deliverable:** Complete deal submission and review system with basic workflows

---

### Phase 3: AI-Powered Classification (Weeks 10-13)
**Estimated Time:** 4 weeks
**Complexity:** High
**Priority:** High

#### Technical Tasks:

1. **Document Processing Pipeline** (Week 10, 5-7 days)
   - Implement PDF text extraction
   - Set up OpenAI Vision API or Claude Vision for slide analysis
   - Build prompt engineering for pitch deck analysis
   - Extract key information (problem, solution, market, team, etc.)
   - Store extracted data in structured format
   - Handle errors and retries

2. **Taxonomy Classification Engine** (Week 10-11, 5-7 days)
   - Load taxonomy.json into system
   - Build LLM-based classification prompt
   - Implement multi-label classification
   - Calculate confidence scores
   - Handle industries, business models, revenue models, technologies
   - Implement funding stage detection
   - Store classifications with confidence scores

3. **"Lens" Manual Review (Investigate VC)** (Week 11-12, 3-5 days)
   - Build review interface for AI classifications
   - Allow manual override and corrections
   - Track human feedback on classifications
   - Create approval workflow
   - Implement batch approval for high-confidence classifications

4. **Startup Feedback Loop** (Week 12, 3-5 days)
   - Build UI for startups to view their classifications
   - Allow startups to suggest corrections
   - Store feedback for model improvement
   - Create notification when classifications are available

5. **Semantic Search** (Week 12-13, 5-7 days)
   - Generate embeddings for pitch decks and applications
   - Set up pgvector in Supabase
   - Build semantic search functionality
   - Allow investors to search by concepts not just keywords
   - Implement similar company finder

**Deliverable:** AI classification system with manual review and feedback

---

### Phase 4: Benchmarking & Insights (Weeks 14-17)
**Estimated Time:** 4 weeks
**Complexity:** High
**Priority:** High

#### Technical Tasks:

1. **Team Skill Mapping** (Week 14, 5-7 days)
   - Extract team information from pitch deck and LinkedIn
   - Build LinkedIn API integration (if available)
   - Implement skill extraction from job titles/bios
   - Create skill taxonomy
   - Analyze team composition
   - Identify strengths and gaps
   - Build visualization for skill matrix

2. **Pitch Deck Quality Assessment** (Week 14-15, 5-7 days)
   - Define required deck sections (market, team, traction, etc.)
   - Implement LLM-based section detection
   - Score completeness of each section
   - Generate specific suggestions for improvements
   - Create report template for feedback
   - Build UI to display assessment results

3. **Market Benchmarking Data Collection** (Week 15-16, 7-10 days)
   - Research benchmark data sources
   - Integrate with Crunchbase API or similar
   - Build data ingestion pipeline
   - Calculate percentiles by industry/stage/geography
   - Store benchmark data with metadata
   - Implement data refresh mechanism
   - Handle missing data gracefully

4. **Fundraising Round Benchmarking** (Week 16-17, 5-7 days)
   - Compare valuation against stage benchmarks
   - Analyze amount raised vs. averages
   - Compare traction metrics against benchmarks
   - Calculate outlier scores
   - Generate insights and flags
   - Build visualization for comparisons
   - Create benchmark report template

**Deliverable:** Comprehensive benchmarking and insights features

---

### Phase 5: Investor Alignment (Weeks 18-19)
**Estimated Time:** 2 weeks
**Complexity:** Medium
**Priority:** Medium

#### Technical Tasks:

1. **Investment Thesis Extraction** (Week 18, 3-5 days)
   - Build form for investors to define criteria:
     - Industries of interest
     - Stage preferences
     - Geography restrictions
     - Check size ranges
     - Key themes or technologies
   - Store criteria in structured format
   - Allow multiple thesis profiles per fund

2. **Alignment Scoring** (Week 18-19, 5-7 days)
   - Build matching algorithm
   - Compare startup profile vs. investor criteria
   - Calculate alignment score
   - Classify as Yes/Uncertain/No
   - Generate explanation for score
   - Build UI to display alignment results
   - Allow investors to provide feedback on accuracy

3. **Alternative Investor Suggestions** (Week 19, 3-5 days)
   - Build investor database with criteria
   - Implement matching algorithm
   - Find better-fit investors for mismatched startups
   - Rank suggestions by fit quality
   - Display investor profiles and contact info
   - (Optional) Build warm intro request system

**Deliverable:** Investor matching and suggestion system

---

### Phase 6: Startup Dashboard - KPIs (Weeks 20-24)
**Estimated Time:** 5 weeks
**Complexity:** Medium-High
**Priority:** High

#### Technical Tasks:

1. **KPI Data Entry** (Week 20-21, 5-7 days)
   - Build KPI entry forms (standard metrics)
   - Create custom KPI definition interface
   - Implement period selection (monthly)
   - Build data validation
   - Create bulk import from CSV
   - Implement auto-save and drafts

2. **Accounting Integration** (Week 21-23, 10-15 days)
   - Research QuickBooks API and Xero API
   - Implement OAuth flows for both
   - Map accounting data to KPI fields
   - Build sync mechanism
   - Handle data conflicts and overrides
   - Implement error handling and retry logic
   - Create connection status monitoring
   - Build disconnect/reconnect flows
   - **Note:** Complex integration, may require specialist

3. **KPI Visualization** (Week 23-24, 5-7 days)
   - Build charts for KPI trends (Chart.js or Recharts)
   - Create month-over-month comparison views
   - Implement year-over-year comparisons
   - Build target vs. actual tracking
   - Create alerts for concerning trends
   - Build export to PDF/Excel

4. **Milestone Tracking** (Week 24, 3-5 days)
   - Build milestone creation and management
   - Implement status tracking
   - Create assignment to team members
   - Build timeline visualization
   - Create notifications for upcoming/overdue milestones

**Deliverable:** Complete KPI tracking system with optional accounting integration

---

### Phase 7: Investor Reporting (Weeks 25-26)
**Estimated Time:** 2 weeks
**Complexity:** Medium
**Priority:** Medium

#### Technical Tasks:

1. **Report Template Builder** (Week 25, 5-7 days)
   - Create default report template
   - Allow customization of sections
   - Include all KPIs automatically
   - Add sections for narrative updates
   - Build preview functionality
   - Implement PDF generation

2. **Report Distribution** (Week 25-26, 3-5 days)
   - Build investor list management
   - Create send functionality
   - Implement email delivery (Resend/SendGrid)
   - Build public view link (secured)
   - Track email opens and link clicks
   - Create report archive/history

3. **Startup Benchmarking** (Week 26, 2-3 days)
   - Compare startup's KPIs against benchmarks
   - Calculate percentile rankings
   - Generate insights and alerts
   - Build visualization for peer comparison
   - Include in monthly reports

**Deliverable:** Automated investor reporting system

---

### Phase 8: Portfolio Management (Weeks 27-31)
**Estimated Time:** 5 weeks
**Complexity:** High
**Priority:** High

#### Technical Tasks:

1. **Investment Recording** (Week 27-28, 7-10 days)
   - Build investment entry forms
   - Support equity and convertible instruments
   - Implement multi-round tracking
   - Build cap table functionality
   - Calculate ownership percentages
   - Handle dilution calculations
   - Build investment document upload
   - Create investment timeline view

2. **AI Company Intelligence** (Week 28-29, 5-7 days)
   - Build web scraping for company websites
   - Implement LinkedIn scraping (cautiously, follow ToS)
   - Integrate news APIs (Google News, NewsAPI)
   - Use LLM to summarize company info
   - Extract key data points
   - Store in structured format
   - Implement periodic refresh

3. **Portfolio Valuation** (Week 29-30, 5-7 days)
   - Record new funding rounds
   - Calculate share price updates
   - Compute current portfolio value
   - Track unrealized gains/losses
   - Support manual valuation entries
   - Calculate multiples (MOIC)
   - Build IRR calculation
   - Handle currency conversions

4. **Portfolio Dashboard** (Week 30-31, 5-7 days)
   - Build overview page with key metrics
   - Create portfolio company cards
   - Implement filtering and sorting
   - Build drill-down to company details
   - Create performance charts
   - Build export for LP reports
   - Create alerts for companies needing attention

**Deliverable:** Complete portfolio management system

---

### Phase 9: Future Features (Weeks 32+)
**Estimated Time:** 4-6 weeks each
**Complexity:** High
**Priority:** Low (Future)

#### 9.1 IP Review Module (4-5 weeks)
- Integrate with patent databases (USPTO, EPO)
- Build patent analysis tools
- Implement freedom-to-operate analysis
- Create risk scoring
- Build IP portfolio valuation

#### 9.2 Domain Property Scoring (2-3 weeks)
- Implement domain analysis APIs
- Build SEO ranking checks
- Create social media account analysis
- Expand LinkedIn/Twitter scoring
- Build comprehensive digital presence score

#### 9.3 AI-Generated Pitch Materials (5-6 weeks)
- Build presentation template system
- Implement data-to-slide generation
- Create interactive elements
- Build customization options
- Support both startup and VC use cases
- Implement real-time data updates

**Deliverable:** Additional value-add features

---

## Technical Challenges & Mitigations

### 1. LLM Cost Management
**Challenge:** AI analysis of every pitch deck could be expensive
**Mitigation:**
- Use cheaper models (GPT-4-mini) for classification
- Implement caching for similar documents
- Batch processing where possible
- Use embeddings for similarity before full analysis
- Set per-organization usage limits

### 2. Data Privacy & Security
**Challenge:** Handling sensitive financial and proprietary information
**Mitigation:**
- End-to-end encryption for sensitive data
- Strict RLS policies in Supabase
- SOC 2 compliance preparation
- Data retention policies
- Audit logging for all data access
- GDPR compliance mechanisms

### 3. Accounting API Complexity
**Challenge:** QuickBooks and Xero integrations can be complex
**Mitigation:**
- Start with read-only access
- Use official SDKs
- Implement robust error handling
- Provide manual override options
- Consider using aggregator like Plaid or Finch
- Budget extra time (marked as uncertain in requirements)

### 4. Real-time Data Accuracy
**Challenge:** Market benchmarks and company intelligence can become stale
**Mitigation:**
- Implement scheduled refresh jobs
- Show "last updated" timestamps
- Allow manual refresh triggers
- Cache external API calls
- Graceful degradation if APIs are down

### 5. Multi-tenancy Isolation
**Challenge:** Ensuring organizations can't see each other's data
**Mitigation:**
- Comprehensive RLS policies
- Organization ID in all queries
- Security audits before launch
- Automated testing of access controls
- Regular penetration testing

### 6. Scalability
**Challenge:** As deal flow increases, performance may degrade
**Mitigation:**
- Implement proper database indexing
- Use edge functions for compute-heavy tasks
- CDN for static assets
- Pagination for large lists
- Background jobs for slow operations
- Consider Supabase Pro plan for scale

---

## Resource Requirements

### Team Composition

**Minimum Viable Team:**
- 1x Full-stack Developer (Next.js + Supabase)
- 1x AI/ML Engineer (LLM integration, prompt engineering)
- 1x Product Manager / Designer
- 1x QA / Testing (can be part-time)

**Optimal Team:**
- 2x Full-stack Developers
- 1x AI/ML Engineer
- 1x Backend Specialist (for complex integrations)
- 1x Product Manager
- 1x UI/UX Designer
- 1x QA Engineer
- 1x DevOps (part-time, for monitoring and scaling)

### External Services Budget (Monthly)

- **Supabase:** $25-$100 (Pro plan as you scale)
- **Vercel:** $20-$150 (Pro plan)
- **OpenAI API:** $500-$2000 (depends on usage)
- **Anthropic Claude:** $300-$1500 (if using as alternative/supplement)
- **QuickBooks/Xero API:** Free for development, varies for production
- **Clearbit/Crunchbase:** $300-$1000
- **Email Service:** $10-$50
- **Monitoring/Analytics:** $50-$200

**Total Estimated:** $1,200-$5,000/month depending on usage and scale

---

## Timeline Summary

| Phase | Features | Duration | Complexity | Priority |
|-------|----------|----------|------------|----------|
| 1 | Foundation | 4 weeks | Medium | Critical |
| 2 | Deal Flow Core | 5 weeks | High | Critical |
| 3 | AI Classification | 4 weeks | High | High |
| 4 | Benchmarking | 4 weeks | High | High |
| 5 | Investor Alignment | 2 weeks | Medium | Medium |
| 6 | Startup KPIs | 5 weeks | Medium-High | High |
| 7 | Investor Reporting | 2 weeks | Medium | Medium |
| 8 | Portfolio Management | 5 weeks | High | High |
| **Total MVP** | **All Core Features** | **31 weeks (~7-8 months)** | | |
| 9 | Future Features | 12+ weeks | High | Low |

### Accelerated Timeline (Parallel Development)

With a team of 3-4 developers working in parallel:
- **MVP delivery:** 20-24 weeks (~5-6 months)
- Some phases can overlap (e.g., Phases 6, 7, 8 can be partially parallelized)

---

## Development Approach

### Agile Methodology
- 2-week sprints
- Daily standups
- Sprint planning and retrospectives
- Continuous deployment to staging
- User testing every 2-3 sprints

### Quality Assurance
- Unit tests for critical business logic (80%+ coverage goal)
- Integration tests for API endpoints
- E2E tests for critical user journeys
- Manual QA before each release
- Beta testing with select users before general availability

### Documentation
- API documentation with OpenAPI/Swagger
- User guides and help center
- Developer onboarding docs
- Architecture decision records (ADRs)
- Database schema documentation

---

## Risk Assessment

### High Risk Items
1. **Accounting API Integration** - Complex, vendor-dependent, may take longer than estimated
2. **AI Cost Overruns** - LLM usage could exceed budget if not monitored
3. **Data Quality** - Benchmark data may be hard to source or expensive

### Medium Risk Items
1. **Feature Scope Creep** - Stakeholders may request additions mid-development
2. **Third-party API Changes** - External APIs may change unexpectedly
3. **Performance Issues** - May need optimization at scale

### Mitigation Strategies
- Build in 20% buffer time for unknowns
- Start with MVP features only
- Regular stakeholder check-ins to manage expectations
- Monitor costs daily
- Have fallback options for critical integrations

---

## Success Criteria

### Technical Metrics
- Page load time < 2 seconds (P95)
- API response time < 500ms (P95)
- Uptime > 99.5%
- Zero critical security vulnerabilities
- Mobile responsive on all screens

### Product Metrics
- User can submit application in < 10 minutes
- Investor can review application in < 5 minutes
- AI classification accuracy > 85%
- Monthly report generation in < 30 seconds
- Portfolio dashboard loads in < 3 seconds

---

## Next Steps

1. **Stakeholder Approval** - Review and approve this plan
2. **Team Assembly** - Hire or assign team members
3. **Environment Setup** - Set up all development tools and accounts
4. **Sprint 0** - Architecture finalization, design system creation
5. **Phase 1 Kickoff** - Begin foundation development
