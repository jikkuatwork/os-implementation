# Onesource Documentation

This directory contains comprehensive specifications and planning documents for the Onesource platform.

## Documents

### 📄 Core Specifications

1. **[01-feature-specification.md](./01-feature-specification.md)**
   - User-friendly feature descriptions (no technical jargon)
   - What gets built and why
   - User journeys and success metrics
   - Competitive differentiation

2. **[02-technical-implementation-plan.md](./02-technical-implementation-plan.md)**
   - Technical architecture and technology stack
   - Database schema design
   - Implementation phases with timelines
   - Resource requirements and team composition
   - Risk assessment and mitigation strategies

3. **[03-feature-evaluation-matrix.md](./03-feature-evaluation-matrix.md)**
   - Feature-by-feature analysis
   - Effort, time, complexity, and priority ratings
   - Risk vs. value matrix
   - Recommended implementation sequence

### 📊 Structured Data

4. **[features-evaluation.json](./features-evaluation.json)**
   - Machine-readable version of feature evaluation
   - Queryable data structure for programmatic use
   - Can be used for building dashboards, filtering, reporting

### 🛠️ Utility Scripts

5. **[query-features.js](./query-features.js)**
   - Command-line tool to query the feature data
   - See usage examples below

### 📁 Source Documents

- **[koder/docs/brain-dump.csv](./koder/docs/brain-dump.csv)** - Original requirements
- **[koder/docs/taxonomy.json](./koder/docs/taxonomy.json)** - Startup classification taxonomy

---

## Quick Reference

### MVP Timeline

**Total Duration:** ~31 weeks (7-8 months) sequential, or ~20-24 weeks (5-6 months) with parallel development

| Phase | Duration | Focus |
|-------|----------|-------|
| Phase 1 | 16 weeks | Foundation + Core Deal Flow + Investment Tracking |
| Phase 2 | 8 weeks | AI Classification & Insights |
| Phase 3 | 5 weeks | Startup Dashboard & KPIs |
| Phase 4 | 5 weeks | Portfolio Management |

### Critical Features (Must Have)

- ✅ Universal Deal Submission (1.1)
- ✅ Investment Entry Tracking (3.1.2)
- ✅ AI Classification (1.3) - marked "ASAP"
- ✅ Pitch Deck Assessment (1.5.2)
- ✅ Investor Theme Alignment (1.6)
- ✅ KPI Tracking (2.1.1)
- ✅ Monthly Reporting (2.2)
- ✅ Portfolio Valuation (3.2)
- ✅ Portfolio Dashboard (3.3)

### Features to Defer or Cut

- 🔴 Accounting Integration (2.1.3) - Too complex
- 🔴 Team Skill Mapping (1.5.1) - Medium value, high effort
- 🔴 AI Company Intelligence (3.1.1) - Can start manual
- 🔴 IP Review Module (4.1) - Very specialized
- 🔴 AI-Generated Presentations (4.3) - Too complex

---

## Using the Query Tool

### Installation

No installation needed! Just make sure you have Node.js installed, then run:

```bash
chmod +x query-features.js
```

### Usage Examples

**Show all features in MVP Phase 1:**
```bash
node query-features.js --phase "MVP Phase 1"
```

**Find all Critical priority features:**
```bash
node query-features.js --priority Critical
```

**Find high-risk features:**
```bash
node query-features.js --risk High
```

**Show all deal flow features:**
```bash
node query-features.js --category deal_flow
```

**Find quick wins (≤2 weeks):**
```bash
node query-features.js --max-weeks 2
```

**Show comprehensive summary:**
```bash
node query-features.js --summary
```

**Show risk-value matrix:**
```bash
node query-features.js --risk-value
```

### Available Categories

- `foundation` - Core infrastructure
- `deal_flow` - Deal flow engine features
- `startup_dashboard` - Startup dashboard features
- `portfolio_management` - Portfolio management features
- `future_opportunities` - Future enhancement ideas

---

## Technology Stack

### Core
- **Frontend:** Next.js 14+, React 18+, TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **Deployment:** Vercel

### AI/ML
- **LLM:** OpenAI GPT-4 / Anthropic Claude
- **Document Processing:** OpenAI Vision API / Claude Vision
- **Vector Search:** Supabase pgvector

### Integrations (Future)
- QuickBooks API, Xero API (Phase 2+)
- Crunchbase, LinkedIn API
- Email: Resend/SendGrid

---

## Cost Estimates

### Monthly Operating Costs (at scale)

| Service | Estimated Cost |
|---------|---------------|
| Supabase | $25-$100 |
| Vercel | $20-$150 |
| OpenAI API | $500-$2,000 |
| Data Services (Crunchbase, etc.) | $300-$1,000 |
| Email & Monitoring | $60-$250 |
| **Total** | **$900-$3,500/month** |

---

## Key Stakeholder Questions

Before proceeding, clarify:

1. **Is Antler partnership critical for launch?** (Affects 1.2 priority)
2. **Do you have access to benchmark data?** (Affects 1.5.3 feasibility)
3. **Is accounting integration required?** (Affects 2.1.3 decision)
4. **Primary user: VCs or startups?** (Affects feature sequencing)
5. **Target launch date?** (Affects scope)
6. **Budget for external services?** (Affects AI usage)
7. **Is "Lens" review temporary or permanent?** (Affects AI design)

---

## Next Steps

1. ✅ Review and approve specifications
2. ⬜ Answer stakeholder questions
3. ⬜ Assemble development team
4. ⬜ Set up development environments
5. ⬜ Begin Phase 1: Foundation

---

## JSON Schema Reference

The `features-evaluation.json` file has the following structure:

```javascript
{
  "metadata": { /* project info */ },
  "evaluation_criteria": { /* definitions of rating scales */ },
  "feature_categories": {
    "category_name": {
      "name": "Display Name",
      "description": "...",
      "features": [
        {
          "id": "1.1",
          "name": "Feature Name",
          "description": "...",
          "evaluation": {
            "effort": "Medium",
            "time_weeks": "2-3",
            "complexity": "Medium",
            "order": 1,
            "business_priority": "Critical",
            "risk_level": "Low"
          },
          "dependencies": ["..."],
          "notes": "...",
          "recommendation": "...",
          "recommendation_phase": "MVP Phase 1"
        }
      ]
    }
  },
  "implementation_phases": [ /* ... */ ],
  "risk_value_matrix": { /* ... */ },
  "cost_considerations": { /* ... */ },
  "stakeholder_questions": [ /* ... */ ]
}
```

---

## Contact & Feedback

For questions or suggestions about these specifications, please contact the product team.

---

*Last updated: 2025-11-18*
