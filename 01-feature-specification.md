# Onesource - Feature Specification

## Overview

Onesource is a comprehensive deal flow and portfolio management platform designed for investment funds (VCs, accelerators, and other investors). It streamlines the entire investment lifecycle from initial deal submission through portfolio monitoring and reporting.

The platform serves three primary user groups:
- **Startups** seeking investment
- **Investors/VCs** evaluating and managing deals
- **Fund Partners** (e.g., Antler) with specialized workflows

---

## Feature Categories

### 1. Deal Flow Engine

The deal flow engine helps investors collect, evaluate, and classify startup applications efficiently.

#### 1.1 Universal Deal Submission System
**Purpose:** Enable any type of investor to collect standardized information from startups

**Core Capabilities:**
- Startups upload their pitch deck
- Startups answer a standard set of questions common across all investors
- Investors can create custom questionnaires specific to their investment thesis
- Support for various investor types (VCs, angel groups, accelerators, family offices)

**Value:** Creates a consistent baseline of information while allowing customization per fund

#### 1.2 Antler-Specific Deal Flow
**Purpose:** Specialized workflow for Antler portfolio companies with verification requirements

**Core Capabilities:**
- Identify if a startup is an Antler company
- Verify if Antler startup is from Northeast region
- Route to Antler partner for verification before proceeding
- Custom approval workflow for Antler-originated deals

**Value:** Maintains quality control and proper attribution for accelerator-originated deals

#### 1.3 Automated Deal Classification (Taxonomy)
**Purpose:** Automatically categorize and tag incoming deals for better organization and discovery

**Core Capabilities:**
- AI analyzes pitch decks and questionnaire responses
- Classifies startups across multiple dimensions:
  - Industry vertical (FinTech, HealthTech, ClimateTech, etc.)
  - Business model (B2B, B2C, SaaS, Platform, Marketplace, etc.)
  - Revenue model (Subscription, Transaction, Commission, etc.)
  - Core technologies (AI/ML, Blockchain, IoT, etc.)
  - Funding stage (Pre-seed through Series D+)
- Multi-label classification (startups can belong to multiple categories)
- Confidence scores for each classification
- Manual override capability for fund managers

**Value:** Saves hours of manual categorization and enables sophisticated filtering and search

**Special Note for Investigate VC:**
- Initial version includes an intermediary "Lens" step for manual review
- Investigate VC can validate AI classifications before they're finalized
- Future versions will be fully automated

#### 1.4 Startup Feedback Loop
**Purpose:** Improve classification accuracy through startup input

**Core Capabilities:**
- Startups can review how they've been classified
- Suggest corrections or additional categories
- Platform learns from feedback to improve future classifications

**Value:** Crowd-sourced accuracy improvement and startup engagement

#### 1.5 Benchmarking and Insights

##### 1.5.1 Team Skill Mapping
**Purpose:** Understand the strengths and gaps in a startup's team composition

**Core Capabilities:**
- Map key team members and their expertise
- Identify skill strengths (e.g., strong technical team, marketing expertise)
- Highlight skill gaps (e.g., lacks CFO, no sales leadership)
- Compare to typical team composition at their stage

**Value:** Quickly assess team completeness and identify hiring needs

##### 1.5.2 Pitch Deck Quality Assessment
**Purpose:** Evaluate pitch deck completeness and provide improvement suggestions

**Core Capabilities:**
- Analyze if deck covers essential elements:
  - Market size and opportunity
  - Financial projections
  - Competitive landscape
  - Team credentials
  - Traction metrics
  - Business model
  - Go-to-market strategy
- Identify missing or weak sections
- Suggest specific improvements (e.g., "Add a slide addressing competitive differentiation")
- Provide examples of how to present missing information

**Value:** Helps startups improve their pitch before investor meetings; helps investors quickly spot incomplete applications

##### 1.5.3 Fundraising Round Benchmarking
**Purpose:** Contextualize a startup's valuation and fundraising terms against market standards

**Core Capabilities:**
- Compare against benchmarks:
  - Amount raised vs. stage average
  - Valuation vs. traction metrics
  - Deal terms vs. market standards
  - Geography-specific comparisons
  - Industry-specific comparisons
- Analyze if valuation is justified by:
  - Revenue/ARR
  - Growth rate
  - Market opportunity
  - Team strength
  - Competitive position
- Flag outliers (overpriced or potential bargains)

**Value:** Data-driven assessment of whether deal terms are reasonable

#### 1.6 Investor Theme Alignment
**Purpose:** Match startups with investors whose thesis they fit

**Core Capabilities:**
- Analyze investor's stated investment themes and criteria
- Compare against startup's profile, industry, stage, geography
- Provide alignment score:
  - **Yes** - Strong fit with investor thesis
  - **Uncertain** - Partial fit or needs more information
  - **No** - Clear mismatch
- Explain reasoning for the match/mismatch

**Value:** Saves time by filtering out poor-fit opportunities early

#### 1.7 Alternative Investor Suggestions
**Purpose:** Help startups find better-fit investors if they don't match

**Core Capabilities:**
- When a startup doesn't align with the current investor
- Suggest other investors who might be a better fit
- Based on:
  - Industry focus
  - Stage preference
  - Geography
  - Check size
  - Investment thesis
- Provide contact information and warm introduction paths when available

**Value:** Helpful to startups even when rejected; positions platform as startup-friendly

---

### 2. Startup Dashboard

A comprehensive dashboard for startups to track their performance and communicate with investors.

#### 2.1 KPI and Milestone Tracking

##### 2.1.1 Standard Financial and Growth Metrics
**Purpose:** Track the metrics every investor wants to see

**Core Capabilities:**
- Track essential metrics:
  - Revenue (one-time and recurring split)
  - Profit & Loss
  - MRR (Monthly Recurring Revenue)
  - ARR (Annual Recurring Revenue)
  - Cash balance and runway
  - CAC (Customer Acquisition Cost)
  - Number of paying customers
  - Total number of users
- Historical tracking with trend visualization
- Month-over-month and year-over-year comparisons
- Set targets and track progress

**Value:** Standardized metrics that all investors expect to see

##### 2.1.2 Custom KPIs
**Purpose:** Allow startups to track metrics specific to their business model

**Core Capabilities:**
- Define custom metrics relevant to the business
- Examples: App downloads, active sessions, NPS score, inventory turnover
- Set targets and milestones
- Track responsible team members
- Add context and notes to explain changes

**Value:** Flexibility for different business models and unique value drivers

##### 2.1.3 Accounting Integration
**Purpose:** Automatically pull financial data rather than manual entry

**Core Capabilities:**
- API integration with QuickBooks
- API integration with Xero
- Automatic sync of:
  - Revenue figures
  - Expenses
  - Cash balance
  - P&L statements
- Reduce manual data entry errors

**Value:** Saves time and ensures accuracy; reduces reporting burden

**Note:** Marked as uncertain in terms of complexity and resource requirements - needs technical evaluation

#### 2.2 Monthly Investor Reporting
**Purpose:** Streamline the monthly update process to investors

**Core Capabilities:**
- Automatically compile monthly performance report
- Include:
  - All tracked KPIs and changes
  - Milestones achieved
  - Key wins and challenges
  - Cash runway
  - Ask/needs from investors
- Customizable report template
- One-click send to all investors
- Track who has viewed the report

**Value:** Dramatically reduces time spent on investor updates; maintains investor relationships

#### 2.3 Startup-Specific Benchmarking
**Purpose:** Help startups understand how they compare to peers

**Core Capabilities:**
- Compare metrics against similar companies:
  - Same stage
  - Same industry
  - Same geography
- Show percentile rankings (e.g., "Your CAC is in the top 25%")
- Identify areas of strength and weakness
- Provide actionable suggestions for improvement

**Value:** Context for performance; identify areas needing attention

---

### 3. Portfolio Management (Investor View)

Tools for VCs and investors to track and manage their portfolio companies.

#### 3.1 Portfolio Company Overview

##### 3.1.1 AI-Powered Company Intelligence
**Purpose:** Quickly gather information on any company in the portfolio

**Core Capabilities:**
- Input: Company name + website URL
- AI automatically extracts and analyzes:
  - Company description and value proposition
  - Product/service offerings
  - Target market and customers
  - Recent news and announcements
  - Social media presence and sentiment
  - Team information from LinkedIn
  - Funding history
- Creates a comprehensive company snapshot
- Updates periodically to track changes

**Value:** Instant intelligence on portfolio companies without manual research

##### 3.1.2 Investment Entry Point Tracking
**Purpose:** Record and track all investment transactions and terms

**For Equity Investments:**
- Investment date
- Amount invested
- Price per share
- Total number of shares post-funding
- Ownership percentage
- Support for multiple rounds in same company
- Board seat information
- Special rights or provisions

**For Convertible Notes/SAFE:**
- Investment date
- Amount invested
- Valuation cap (pre-money and post-money)
- Discount rate
- Conversion price calculations (multiple scenarios)
- Qualified equity round definition
- Maturity date
- Interest rate (if applicable)

**Value:** Complete record of all investment terms for portfolio tracking and reporting

#### 3.2 Portfolio Valuation Tracking
**Purpose:** Monitor the current value of portfolio investments

**Core Capabilities:**
- Track latest funding round for each portfolio company
- Record current price per share
- Calculate current valuation
- Track total shares outstanding
- Calculate current value of fund's holdings
- Support for multiple rounds and cap table complexity
- Track unrealized gains/losses
- Mark-to-market portfolio reporting

**Value:** Real-time portfolio valuation for fund reporting and LP updates

#### 3.3 Consolidated Portfolio Dashboard
**Purpose:** Single view of entire portfolio performance

**Core Capabilities:**
- Overview of all portfolio companies
- Key metrics at-a-glance:
  - Total deployed capital
  - Current portfolio value
  - Unrealized return multiple
  - IRR tracking
  - Top performers and struggling companies
- Filterable by stage, industry, vintage year
- Alerts for companies needing attention
- Export capabilities for LP reporting

**Value:** Executive view of fund performance and portfolio health

---

### 4. Future Opportunities

These features have been identified as valuable additions but are not prioritized in the initial roadmap.

#### 4.1 IP Review Module
**Purpose:** Assess intellectual property strength and risks

**Core Capabilities:**
- Analyze patent portfolio
- Identify "freedom to operate" risks
- Assess risk of IP-related litigation
- Evaluate value of IP portfolio
- Integrate with due diligence process
- Include in portfolio management "command center"

**Value:** Critical for deep tech and biotech investments; risk mitigation

#### 4.2 Domain Property Scoring
**Purpose:** Evaluate quality of startup's digital presence and domain assets

**Core Capabilities:**
- Score domain quality:
  - Top-level domain assessment (.com vs .co vs others)
  - Domain name relevance and memorability
  - Domain authority and SEO ranking
  - Traffic comparison to competitors
  - Social media handle consistency
- LinkedIn profile quality scoring (already developed)
- Twitter/X account analysis (already developed)
- Roadmap for additional platform analysis

**Value:** Digital brand strength as a proxy for market sophistication

#### 4.3 AI-Generated Pitch Materials
**Purpose:** Create compelling presentations for fundraising or M&A

**Core Capabilities:**
- For Startups:
  - Pull data from uploaded pitch deck
  - Incorporate actual financial performance from dashboard
  - Add proprietary metrics (CAC, retention, growth rate)
  - Create interactive, data-rich presentations for investors

- For VCs:
  - Portfolio overview presentations
  - Individual company deep-dives
  - Combine public information with actual performance data
  - Create materials for LP presentations or to show potential acquirers

**Value:** Professional, data-backed presentation materials with minimal manual work

---

## User Journeys

### Startup Submitting to Multiple Funds
1. Create profile on Onesource
2. Upload pitch deck once
3. Answer standard questions once
4. Customize answers for each fund's specific questions
5. Submit to multiple funds through the platform
6. Track application status with each fund
7. Once funded, begin using startup dashboard for investor reporting

### VC Evaluating Deal Flow
1. Review incoming applications in queue
2. AI taxonomy has already categorized and flagged relevant deals
3. Review pitch deck quality assessment
4. Check team skill mapping for gaps
5. Review fundraising benchmarking to assess valuation
6. Check investor theme alignment score
7. Make pass/forward decision
8. For forwarded deals, share with investment committee
9. If doesn't fit, system suggests alternative investors to refer startup to

### Fund Manager Tracking Portfolio
1. Dashboard shows all portfolio companies
2. AI updates company intelligence weekly
3. Review monthly KPI reports from each company
4. Identify companies with declining metrics or runway concerns
5. Calculate current portfolio valuation for LP report
6. Export portfolio summary for quarterly board meeting
7. Drill into specific company to review full history and investment terms

---

## Success Metrics

The platform's success will be measured by:

**For Deal Flow:**
- Number of applications processed
- Time to initial evaluation (target: <24 hours)
- Investor satisfaction with deal quality
- Classification accuracy rate
- Conversion rate from application to investment

**For Startups:**
- Time saved on investor reporting (target: 80% reduction)
- Startup satisfaction with dashboard
- Engagement with benchmarking features
- Number of monthly reports sent

**For Portfolio Management:**
- Portfolio companies actively reporting
- Time saved on portfolio tracking
- Accuracy of portfolio valuation
- LP satisfaction with reporting

---

## Competitive Differentiation

What makes Onesource unique:

1. **End-to-end platform** - From deal flow through portfolio management, not just one piece
2. **AI-powered intelligence** - Automated classification, analysis, and insights
3. **Multi-sided network** - Benefits for both startups and investors
4. **Startup-friendly** - Helps startups even when rejected (alternative investor suggestions)
5. **Data-driven decisions** - Benchmarking against real market data
6. **Integration-first** - Pulls data automatically rather than manual entry
7. **Customizable** - Works for different types of investors and fund strategies
