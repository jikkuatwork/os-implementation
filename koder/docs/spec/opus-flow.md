# OneSource Platform Flow Documentation

> **Author**: Agent Opus
> **Date**: January 2025
> **Purpose**: Comprehensive flow diagrams showing user journeys for both investors and startups

---

## Table of Contents

1. [Platform Architecture](#platform-architecture)
2. [Investor/Fund User Flow](#investorfund-user-flow)
3. [Startup/Founder User Flow](#startupfounder-user-flow)
4. [Data Flow & AI Architecture](#data-flow--ai-architecture)
5. [Key Features Summary](#key-features-summary)

---

## Platform Architecture

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                        ONESOURCE PLATFORM ARCHITECTURE                        ║
║                        VC Deal Flow Management System                         ║
╚══════════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────────┐
│                          DUAL USER PERSONA SYSTEM                             │
└──────────────────────────────────────────────────────────────────────────────┘

                    ┌─────────────────┐              ┌─────────────────┐
                    │   INVESTORS     │              │    STARTUPS     │
                    │   (VC Funds)    │              │   (Founders)    │
                    └────────┬────────┘              └────────┬────────┘
                             │                                │
                             v                                v
                    ┌────────────────┐              ┌────────────────┐
                    │  UserRole:     │              │  UserRole:     │
                    │  - fund_admin  │              │  - startup_    │
                    │  - fund_partner│              │    founder     │
                    │  - fund_analyst│              │  - startup_team│
                    └────────────────┘              └────────────────┘
```

---

## Investor/Fund User Flow

### Overview
Dashboard → Deal Pipeline → Deal Review → Portfolio Tracking

### Step 1: Investor Dashboard (/dashboard)
**Purpose**: High-level overview of deal flow and portfolio

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Welcome back, Sarah!                                             ┃
┃  Here's what's happening with your deal flow today.               ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Active Deals │  │  Portfolio   │  │Pipeline Value│  │ Total Deals  │
│      42      │  │      18      │  │   $24.5M     │  │     156      │
│              │  │              │  │              │  │              │
│ 🔼 8 new     │  │  Companies   │  │  Potential   │  │    All       │
│  this week   │  │   tracked    │  │ investments  │  │ submissions  │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  PIPELINE ANALYTICS                                               ┃
┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃                                                                   ┃
┃  ┌─────────────────────┐    ┌──────────────────────┐            ┃
┃  │ Pipeline Status     │    │  Alignment Scores    │            ┃
┃  ├─────────────────────┤    ├──────────────────────┤            ┃
┃  │ New            ████ │    │ High (80+)      ████ │            ┃
┃  │ Reviewing      ███  │    │ Medium (60-79)  ███  │            ┃
┃  │ Partner Review ██   │    │ Low (40-59)     ██   │            ┃
┃  │ Due Diligence  █    │    │ Very Low (<40)  █    │            ┃
┃  └─────────────────────┘    └──────────────────────┘            ┃
┃                                                                   ┃
┃  ┌───────────────────────────────────────────────────────────┐  ┃
┃  │ Deal Flow Trend - Last 6 months          🔼 22% vs last   │  ┃
┃  ├───────────────────────────────────────────────────────────┤  ┃
┃  │  █                                                     █  │  ┃
┃  │  █         █                                           █  │  ┃
┃  │  █    █    █         █              █         █        █  │  ┃
┃  │  █    █    █    █    █         █    █    █    █   █    █  │  ┃
┃  │ ─┴────┴────┴────┴────┴─────────┴────┴────┴────┴───┴────┴─ │  ┃
┃  │ Jun  Jul  Aug  Sep  Oct      Nov  Dec  Jan  Feb Mar  Apr  │  ┃
┃  └───────────────────────────────────────────────────────────┘  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Recent Deals              ┃  ┃  Quick Actions              ┃
┃  ─────────────             ┃  ┃  ─────────────              ┃
┃  🏢 HealthSync     [New]   ┃  ┃  Review new submissions  8  ┃
┃  🏢 DataFlow AI [Reviewing]┃  ┃  Pending partner reviews 3  ┃
┃  🏢 CloudMesh   [Meeting]  ┃  ┃  Scheduled meetings      2  ┃
┃                            ┃  ┃  Due diligence          1  ┃
┃  [View All →]              ┃  ┃  [View All Deals]           ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Step 2: Deal Pipeline View (/deals)
**Purpose**: Browse, filter, and manage all deal submissions
**Features**: Advanced filtering, bulk actions, alignment scoring

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Deal Pipeline                            [🎛️ Filters (2)]       ┃
┃  Review and manage incoming deal submissions from startups.      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌───────────────────────────────────────────────────────────────────┐
│ 🎛️ FILTERS                                                        │
├───────────────────────────────────────────────────────────────────┤
│ [Status: New ▼] [Stage: All ▼] [Min Alignment: 60% ─────●───]   │
│                                          [✕ Clear All Filters]    │
└───────────────────────────────────────────────────────────────────┘

Showing 24 of 156 deals

┌───────────────────────────────────────────────────────────────────┐
│ 📦 BULK ACTIONS: 3 deals selected                                 │
│                    [🗄️ Archive] [📥 Export CSV] [Clear Selection] │
└───────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  ☑️  STARTUP             STAGE      STATUS        SUBMITTED  ALIGN ┃
┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃  ☐  🏢 HealthSync       [Seed]     [New]         Jan 15     85%  ┃
┃      AI health tracking                                           ┃
┃                                                                    ┃
┃  ☑️  🏢 DataFlow AI      [Series A] [Reviewing]   Jan 12     72%  ┃
┃      Real-time analytics                                          ┃
┃                                                                    ┃
┃  ☐  🏢 CloudMesh        [Seed]     [Meeting]     Jan 10     91%  ┃
┃      Cloud infrastructure                                         ┃
┃                                                                    ┃
┃  ☑️  🏢 PayFlow         [Pre-Seed] [New]         Jan 8      68%  ┃
┃      Payment processing                                           ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

[< Previous]  Page 1 of 6  [Next >]
```

### Step 3: Deal Detail View (/deals/[id])
**Purpose**: Deep dive into deal, manage status, add comments, review docs
**Features**: Status workflow, comments, tags, documents, alignment breakdown

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  [← Back]  HealthSync                               [Change Status]┃
┃                                                                     ┃
┃  AI-powered health tracking and wellness platform                  ┃
┃  [Seed]  [New]  [🎯 85% Match]                                     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌────────────────────────────────┐  ┌─────────────────────────────┐
│ 📊 KEY METRICS                 │  │ 🎯 ALIGNMENT BREAKDOWN      │
│ ────────────────────           │  │ ───────────────────         │
│ • Raising: $2M                 │  │ • Industry Match:    95%    │
│ • Valuation: $8M               │  │ • Stage Match:       85%    │
│ • Team Size: 12                │  │ • Geography Match:   90%    │
│ • Founded: 2022                │  │ • Check Size Match:  70%    │
│ • Revenue: $50K MRR            │  │                             │
│ • Website: healthsync.ai       │  │ ⚖️ Overall: 85%             │
└────────────────────────────────┘  └─────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  DESCRIPTION                                                        ┃
┃  ───────────                                                        ┃
┃  HealthSync uses AI to provide personalized health tracking...     ┃
┃  The platform integrates with wearables and provides actionable...  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  👥 TEAM                                                            ┃
┃  ────                                                               ┃
┃  • Sarah Chen - CEO & Co-founder                                   ┃
┃    Previous: Head of Product at HealthTech Inc                     ┃
┃    [LinkedIn]                                                       ┃
┃                                                                     ┃
┃  • Michael Brown - CTO & Co-founder                                ┃
┃    Previous: Senior Engineer at Google Health                      ┃
┃    [LinkedIn]                                                       ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  📄 DOCUMENTS                                                       ┃
┃  ─────────                                                          ┃
┃  📊 pitch_deck.pdf         [View]  [Download]                      ┃
┃  📈 financial_model.xlsx   [View]  [Download]                      ┃
┃  📋 cap_table.pdf          [View]  [Download]                      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  💬 INTERNAL COMMENTS (Team Only)                                  ┃
┃  ────────────────────────────                                      ┃
┃  👤 John (Partner) - 2 hours ago                                   ┃
┃  Strong team, good traction. Let's schedule a meeting.             ┃
┃                                                                     ┃
┃  👤 Emma (Analyst) - 1 day ago                                     ┃
┃  Market size is impressive. $50B TAM according to their deck.      ┃
┃                                                                     ┃
┃  ┌──────────────────────────────────────────────────────────────┐ ┃
┃  │ Add your comment...                              [🔒 Internal] │ ┃
┃  └──────────────────────────────────────────────────────────────┘ ┃
┃  [Post Comment]                                                    ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  🏷️ TAGS                                                            ┃
┃  ────                                                               ┃
┃  [AI/ML] [Healthcare] [B2C] [+ Add Tag]                            ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  📋 STATUS HISTORY                                                  ┃
┃  ──────────────                                                     ┃
┃  • New            ← Jan 15 (submitted)                             ┃
┃  • Submitted      ← Jan 15 (auto)                                  ┃
┃  • Draft          ← Jan 14 (created)                               ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

[✅ Move to Reviewing]  [📅 Schedule Meeting]  [❌ Pass]
```

### Step 4: Deal Status Workflow
**Purpose**: Move deals through investment pipeline stages

```
DEAL STATUS PIPELINE (11 stages):

┌────────┐   ┌──────────┐   ┌─────┐   ┌──────────┐   ┌──────┐
│ Draft  │──>│Submitted │──>│ New │──>│Reviewing │──>│ Pass │
└────────┘   └──────────┘   └─────┘   └──────────┘   └──────┘
                                │
                                v
                          ┌──────────────────┐
                          │ Meeting Scheduled│
                          └────────┬─────────┘
                                   │
                                   v
                          ┌────────────────┐
                          │Partner Review  │
                          └───────┬────────┘
                                  │
                       ┌──────────┼──────────┐
                       v          v          v
                  ┌──────┐  ┌──────────┐  ┌─────────┐
                  │Reject│  │Due Dili- │  │Archived │
                  │  ed  │  │  gence   │  └─────────┘
                  └──────┘  └────┬─────┘
                                 v
                            ┌──────────┐
                            │Investment│ ──> Becomes Portfolio Company
                            └──────────┘
```

### Step 5: Portfolio Management (/portfolio)
**Purpose**: Track invested companies and their progress

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Portfolio Companies                                                ┃
┃  Track performance and updates from your investments                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌────────────────────────────────────────────────────────────────────┐
│ 🏢 HealthSync                                   [🟢 Active]        │
│ ────────────                                                       │
│ • Investment: $2M (Seed Round, Jan 2024)                          │
│ • Ownership: 15%                                                   │
│ • Valuation: $8M → $12M (+50%)                                    │
│ • Latest Update: Dec 2024 - "Hit $100K MRR milestone"            │
│                                                                    │
│ [View Details]  [View Updates]                                    │
└────────────────────────────────────────────────────────────────────┘
```

---

## Startup/Founder User Flow

### Overview
Submit Deal → Track Status → Dashboard → Send Updates

### Step 1: Discover Funds (/funds)
**Purpose**: Browse available VC funds to submit deals to

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Find Investors                                                     ┃
┃  Discover VC funds that match your startup                          ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌────────────────────────────────────────────────────────────────────┐
│ 💼 Horizon Ventures                                   [Submit Deal]│
│ ────────────────                                                   │
│ Early-stage VC focused on AI, SaaS, and healthcare                │
│ • Check Size: $1M - $5M                                           │
│ • Stages: Seed, Series A                                          │
│ • Geography: Global                                               │
│ • Industries: AI/ML, Healthcare, Enterprise SaaS                  │
└────────────────────────────────────────────────────────────────────┘
```

### Step 2: Submit Deal (/submit/[fundSlug])
**Purpose**: Fill out deal submission form with company information
**Features**: Multi-step form, document upload, auto-save as draft

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Submit to Horizon Ventures                                         ┃
┃  ○━━━●━━━○━━━○  Step 2 of 4: Company Details                       ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌────────────────────────────────────────────────────────────────────┐
│ COMPANY INFORMATION                                                │
├────────────────────────────────────────────────────────────────────┤
│ Company Name: [HealthSync                                        ] │
│                                                                    │
│ One-liner: [AI-powered health tracking and wellness platform    ] │
│                                                                    │
│ Description:                                                       │
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ HealthSync uses AI to provide personalized health tracking... │ │
│ │                                                                │ │
│ │                                                                │ │
│ └────────────────────────────────────────────────────────────────┘ │
│                                                                    │
│ Current Stage: [Seed ▼]                                           │
│ Fundraising Stage: [Seed ▼]                                       │
│ Target Amount: [$2,000,000                                      ] │
│ Amount Raised So Far: [$500,000                                 ] │
│                                                                    │
│ Website: [https://healthsync.ai                                 ] │
│ Product URL: [https://app.healthsync.ai                         ] │
│ Demo Video: [https://youtube.com/...                            ] │
│                                                                    │
│ Team Size: [12    ]                                               │
│ Founded Year: [2022]                                              │
└────────────────────────────────────────────────────────────────────┘

[← Back]  [Save as Draft]  [Continue →]
```

### Step 3: Track Submissions (/my-deals)
**Purpose**: View all submitted deals and their current status

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  My Deals                                     [+ New Submission]   ┃
┃  View and manage your deal submissions to investors                 ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌────────────────────────────────────────────────────────────────────┐
│ 📊 VIEW YOUR ANALYTICS                                        [→] │
│ Track your progress, success rate, and fundraising journey        │
└────────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  DEAL                   STAGE      STATUS           MATCH SCORE    ┃
┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃  🏢 HealthSync         [Seed]     [Meeting]  Jan 15      85% ✅   ┃
┃  → Horizon Ventures                                                ┃
┃                                                                     ┃
┃  🏢 HealthSync         [Seed]     [Reviewing] Jan 10     72% ✅   ┃
┃  → Catalyst Capital                                                ┃
┃                                                                     ┃
┃  🏢 HealthSync         [Seed]     [New]      Jan 8       68% ✅   ┃
┃  → Summit Ventures                                                 ┃
┃                                                                     ┃
┃  🏢 HealthSync         [Seed]     [Draft]    -          Pending   ┃
┃  → Nexus Partners                                                  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Step 4: Startup Dashboard (/my-deals/analytics)
**Purpose**: Track company metrics, send updates to investors
**Features**: KPI tracking, charts, investor updates, visibility management

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Dashboard                                     [📧 Send Update]    ┃
┃  Track your key metrics and keep investors updated                 ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  KEY METRICS                                                        ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│    $250K     │  │     450      │  │    $120      │  │    18mo      │
│    ─────     │  │    ─────     │  │   ─────      │  │   ─────      │
│     📈       │  │     📈       │  │    📉        │  │              │
│              │  │              │  │              │  │              │
│ Monthly      │  │   Active     │  │  Customer    │  │   Runway     │
│ Recurring    │  │  Customers   │  │ Acquisition  │  │  Remaining   │
│  Revenue     │  │              │  │    Cost      │  │              │
│              │  │              │  │              │  │              │
│ ↑ 25% from   │  │ ↑ 15% from   │  │ ↓ 8% from    │  │ At current   │
│  last month  │  │  last month  │  │  last month  │  │    burn      │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘

┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   $850K      │  │     95%      │  │      32      │  │   $180K      │
│  Lifetime    │  │ Net Revenue  │  │  Team Size   │  │   Monthly    │
│    Value     │  │  Retention   │  │              │  │    Burn      │
│              │  │              │  │ ↑ 5% this    │  │ ↑ 5% from    │
│ LTV/CAC:     │  │ Last 12      │  │  quarter     │  │  last month  │
│   7.1x       │  │   months     │  │              │  │              │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  REVENUE GROWTH                     ┃  ┃  QUICK ACTIONS            ┃
┃  Monthly recurring revenue trend    ┃  ┃  ─────────────            ┃
┃  ┌────────────────────────────────┐ ┃  ┃  [📧 Send New Update]     ┃
┃  │        █                       │ ┃  ┃  [✏️ Update Metrics]      ┃
┃  │      █ █                       │ ┃  ┃  [👥 View Investors]      ┃
┃  │    █ █ █   █                  │ ┃  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┃  │  █ █ █ █ █ █ █               │ ┃
┃  │─┴─┴─┴─┴─┴─┴─┴─              │ ┃  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  │Jul Aug Sep Oct Nov Dec        │ ┃  ┃  INVESTOR VISIBILITY      ┃
┃  └────────────────────────────────┘ ┃  ┃  ───────────────────      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  ┃  Horizon Ventures         ┃
                                         ┃    [Full access]          ┃
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  ┃  Catalyst Capital         ┃
┃  CUSTOMER GROWTH                    ┃  ┃    [Full access]          ┃
┃  Active customers vs target         ┃  ┃  Angels (3)               ┃
┃  ┌────────────────────────────────┐ ┃  ┃    [Basic metrics]        ┃
┃  │   ╱─────                       │ ┃  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┃  │ ─╱  Target (dotted)            │ ┃
┃  │╱ Actual (solid)                │ ┃  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  │─┴─┴─┴─┴─┴─┴─                  │ ┃  ┃  RECENT UPDATES SENT      ┃
┃  │Jul Aug Sep Oct Nov Dec         │ ┃  ┃  ───────────────────      ┃
┃  └────────────────────────────────┘ ┃  ┃  Dec 2024 Update          ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  ┃  Strong finish to 2024!   ┃
                                         ┃  Sent to 8 • 6 views      ┃
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  ┃  ──────────────────────   ┃
┃  RECENT UPDATES SENT                ┃  ┃  Nov 2024 Update          ┃
┃  Communication history with investors┃  ┃  Continued momentum...    ┃
┃  ──────────────────────────────────  ┃  ┃  Sent to 8 • 8 views      ┃
┃  📧 December 2024 Update  Jan 5     ┃  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┃  Strong finish to 2024! We hit...   ┃
┃  Sent to 8 investors • 6 views      ┃
┃  ──────────────────────────────────  ┃
┃  📧 November 2024 Update  Dec 3     ┃
┃  Continued momentum with 20% MoM... ┃
┃  Sent to 8 investors • 8 views      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Step 5: Send Investor Updates (Dialog)
**Purpose**: Keep investors informed about company progress

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  Send Update to Investors                                     [✕]  ┃
┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃                                                                     ┃
┃  Title: [January 2025 Update                                    ]  ┃
┃                                                                     ┃
┃  Content:                                                           ┃
┃  ┌─────────────────────────────────────────────────────────────┐  ┃
┃  │ Key Highlights:                                             │  ┃
┃  │ - Hit $250K MRR milestone (25% growth MoM)                 │  ┃
┃  │ - Onboarded 50 new customers                               │  ┃
┃  │ - Launched new AI features                                  │  ┃
┃  │                                                             │  ┃
┃  │ Next Steps:                                                 │  ┃
┃  │ - Expanding to enterprise segment                           │  ┃
┃  │ - Hiring 3 senior engineers                                 │  ┃
┃  └─────────────────────────────────────────────────────────────┘  ┃
┃                                                                     ┃
┃  Recipients: ☑️ All investors (8)                                   ┃
┃                                                                     ┃
┃  [Cancel]                                        [Send Update]     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

---

## Data Flow & AI Architecture

### AI-Powered Alignment Scoring System

```
STARTUP SUBMITS DEAL
       │
       v
┌──────────────────┐
│ Deal Submission  │──┐
│ ───────────────  │  │
│ • Company info   │  │
│ • Description    │  │
│ • Stage          │  │
│ • Amount raising │  │
│ • Documents      │  │
└──────────────────┘  │
                      │
                      v
          ┌───────────────────────┐
          │ AI Classification     │
          │ ────────────────────  │
          │ 1. Extract industries │
          │ 2. Analyze stage fit  │
          │ 3. Check geography    │
          │ 4. Validate check size│
          └───────────┬───────────┘
                      │
                      v
          ┌───────────────────────┐
          │ Investor Profile      │
          │ ────────────────────  │
          │ • Thesis             │
          │ • Anti-thesis        │
          │ • Preferred stages   │
          │ • Industries         │
          │ • Geographies        │
          │ • Check size range   │
          │ • Matching weights   │
          └───────────┬───────────┘
                      │
                      v
          ┌───────────────────────┐
          │ Calculate Alignment   │
          │ ────────────────────  │
          │ Industry:    95% ×0.4 │
          │ Stage:       85% ×0.3 │
          │ Geography:   90% ×0.2 │
          │ Check Size:  70% ×0.1 │
          │ ─────────────────────│
          │ Overall:     85%      │
          └───────────┬───────────┘
                      │
                      v
          ┌───────────────────────┐
          │ Store in Database     │
          │ ────────────────────  │
          │ deal.alignment_score  │
          │ deal.alignment_       │
          │      breakdown        │
          └───────────────────────┘
```

### Database Schema (Core Tables)

```
organizations              user_profiles              deals
──────────────            ──────────────            ──────
• id (PK)                 • id (PK)                 • id (PK)
• name                    • first_name              • startup_id (FK)
• type                    • last_name               • fund_id (FK)
• slug                    • avatar_url              • startup_name
• logo_url                • default_org_id          • one_liner
• website                 • preferences             • description
• settings                                          • current_stage
                                                    • fundraising_stage
                                                    • target_amount
investor_profiles                                   • team_info
─────────────────                                   • status
• id (PK)                                           • alignment_score
• organization_id (FK)                              • alignment_breakdown
• thesis                                            • submitted_at
• anti_thesis
• preferred_stages[]
• preferred_industries[]     investments
• preferred_geographies[]    ───────────
• check_size_min             • id (PK)
• check_size_max             • fund_id (FK)
• matching_weights           • startup_id (FK)
                             • deal_id (FK)
                             • investment_type
deal_documents               • amount
──────────────               • valuation
• id (PK)                    • ownership_%
• deal_id (FK)               • status
• filename                   • exit_info
• file_url
• file_type                  deal_comments
• extracted_text             ─────────────
                             • id (PK)
                             • deal_id (FK)
deal_status_history          • content
───────────────────          • author_id (FK)
• id (PK)                    • is_internal
• deal_id (FK)               • created_at
• from_status
• to_status                  notifications
• changed_by (FK)            ─────────────
• notes                      • id (PK)
                             • user_id (FK)
                             • type
                             • title
                             • message
                             • is_read
```

---

## Key Features Summary

### For Investors (VC Funds)

- ✅ Dashboard with pipeline analytics and deal flow trends
- ✅ Deal pipeline management with advanced filtering
- ✅ AI-powered alignment scoring (matches deals to thesis)
- ✅ Deal detail view with documents, comments, tags
- ✅ Status workflow management (11 stages)
- ✅ Bulk actions (archive, export deals)
- ✅ Internal collaboration (comments, tags)
- ✅ Portfolio tracking and performance monitoring
- ✅ Investment thesis configuration
- ✅ Team member management with role-based access
- ✅ Notifications for deal submissions and status changes

### For Startups (Founders)

- ✅ Discover funds that match company profile
- ✅ Submit deals with multi-step form + document upload
- ✅ Track submission status across multiple funds
- ✅ View alignment scores (how well they match fund thesis)
- ✅ Startup dashboard with KPI tracking
- ✅ Send periodic updates to investors
- ✅ Track metrics (MRR, customers, burn, runway, etc.)
- ✅ Analytics charts (revenue growth, customer growth)
- ✅ Manage investor visibility levels
- ✅ View update engagement (sent, viewed stats)

### Key Differentiators

- 🤖 AI-powered deal-thesis matching with weighted scoring
- 📊 Real-time analytics for both investors and startups
- 🔄 Complete deal lifecycle management (draft → investment)
- 📈 Startup performance tracking and investor communication
- 🎯 Configurable matching weights for custom fund preferences
- 👥 Role-based access control (admin, partner, analyst, founder)
- 📁 Document management with text extraction
- 💬 Internal collaboration tools for investment teams

---

## Notes

This documentation represents the **current implementation** of the OneSource platform as built by Agent Opus. The flow diagrams are based on actual code analysis from:

- Database types: `/src/types/database.ts`
- Route implementations: `/src/app/(dashboard)/*/page.tsx`
- Component structure: `/src/components/**/*.tsx`
- Authentication context: `/src/contexts/auth.tsx`
- Repository patterns: `/src/lib/repositories/`

The platform functions as a **two-sided marketplace** connecting startups with VC funds, using AI to intelligently match deals to investment theses, and providing comprehensive tools for both sides to manage the entire fundraising lifecycle.
