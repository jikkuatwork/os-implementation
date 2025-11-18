# Onesource - Feature Evaluation Matrix

## Evaluation Criteria

- **Effort:** Development work required (Low, Medium, High, Very High)
- **Time:** Estimated development duration in weeks
- **Complexity:** Technical and architectural complexity (Low, Medium, High, Very High)
- **Order:** Suggested implementation sequence
- **Business Priority:** Strategic importance (Critical, High, Medium, Low)
- **Dependencies:** What must be built first
- **Risk Level:** Implementation and delivery risk (Low, Medium, High)

---

## Feature Evaluation

### 1. Deal Flow Engine Features

#### 1.1 Universal Deal Submission System
 | Criterion             | Rating                                        | Notes                                            |
 | -----------           | --------                                      | -------                                          |
 | **Effort**            | Medium                                        | Standard CRUD with file uploads                  |
 | **Time**              | 2-3 weeks                                     | Including pitch deck upload and questionnaires   |
 | **Complexity**        | Medium                                        | Multi-step forms, file handling, data validation |
 | **Order**             | 1                                             | Foundation for entire platform - must be first   |
 | **Business Priority** | **CRITICAL**                                  | Core value proposition, no platform without this |
 | **Dependencies**      | Authentication, database schema, file storage |
 | **Risk Level**        | Low                                           | Well-understood patterns                         |

**Recommendation:** Absolute first priority. This is the core of the platform.

---

#### 1.2 Antler-Specific Deal Flow

 | Criterion             | Rating                          | Notes                                                       |
 | -----------           | --------                        | -------                                                     |
 | **Effort**            | Low                             | Conditional workflow on top of base system                  |
 | **Time**              | 1 week                          | Relatively simple verification flow                         |
 | **Complexity**        | Low                             | Business logic layer on existing system                     |
 | **Order**             | 6                               | After base deal flow is solid                               |
 | **Business Priority** | **High**                        | Specifically mentioned in requirements with "High" priority |
 | **Dependencies**      | Universal deal submission (1.1) |                                                             |
 | **Risk Level**        | Low                             | Straightforward implementation                              |

**Recommendation:** Build after core deal flow is proven. Important for Antler partnership but not blocking other features.

---

#### 1.3 Automated Deal Classification (Taxonomy)

  | Criterion             | Rating                            | Notes                                             |
  | -----------           | --------                          | -------                                           |
  | **Effort**            | High                              | LLM integration, prompt engineering,              |
  | **Time**              | 3-4 weeks                         | Document processing + classification + refinement |
  | **Complexity**        | High                              | AI model integration, classification              |
  | **Order**             | 3                                 | After basic deal flow works, before benchmarking  |
  | **Business Priority** | **High**                          | Marked "ASAP" in requirements, key differentiator |
  | **Dependencies**      | Submission (1.1), deck processing |                                                   |
  | **Risk Level**        | Medium                            | AI accuracy may need iteration                    |

**Recommendation:** High priority value-add. The "ASAP" designation suggests this is critical for Investigate VC's workflow. Budget extra time for accuracy tuning.

---

#### 1.4 Startup Feedback Loop (Taxonomy)

 | Criterion             | Rating                  | Notes                                         |
 | -----------           | --------                | -------                                       |
 | **Effort**            | Low                     | Simple UI for review and feedback             |
 | **Time**              | 1 week                  | Form + feedback storage                       |
 | **Complexity**        | Low                     | CRUD operations on classifications            |
 | **Order**             | 7                       | After AI classification is working            |
 | **Business Priority** | Medium                  | Nice-to-have for improving accuracy over time |
 | **Dependencies**      | AI Classification (1.3) |
 | **Risk Level**        | Low                     | Simple feature                                |

**Recommendation:** Include in same phase as classification but can be simplified for v1. Focus on collection, not immediate model improvement.

---

#### 1.5.1 Team Skill Mapping

 | Criterion             | Rating                | Notes                                              |
 | -----------           | --------              | -------                                            |
 | **Effort**            | Medium-High           | LinkedIn scraping, skill extraction, analysis      |
 | **Time**              | 2-3 weeks             | Data extraction + analysis + visualization         |
 | **Complexity**        | Medium-High           | External API integration, NLP for skill extraction |
 | **Order**             | 8                     | After core features are solid                      |
 | **Business Priority** | Medium                | Valuable insight but not critical for MVP          |
 | **Dependencies**      | Deal submission (1.1) |
 | **Risk Level**        | Medium                | LinkedIn API access may be limited                 |

**Recommendation:** Consider for v2 unless investors strongly request it. Can start simple with manual team entry.

---

#### 1.5.2 Pitch Deck Quality Assessment

  | Criterion             | Rating                             | Notes                                             |
  | -----------           | --------                           | -------                                           |
  | **Effort**            | Medium-High                        | Document analysis/detection, feedback generation  |
  | **Time**              | 2-3 weeks                          | Overlaps with classification work                 |
  | **Complexity**        | Medium-High                        | LLM-based analysis, quality criteria definition   |
  | **Order**             | 4                                  | Can be built alongside classification             |
  | **Business Priority** | **High**                           | Helps both investors and startups; differentiator |
  | **Dependencies**      | Deck processing, AI infrastructure |
  | **Risk Level**        | Medium                             | Subjective quality assessment may need refinement |

**Recommendation:** Include in MVP. Helps investors quickly assess applications and helps startups improve. Can start simple and enhance over time.

---

#### 1.5.3 Fundraising Round Benchmarking
   | Criterion             | Rating                                  | Notes                                      |
   | -----------           | --------                                | -------                                    |
   | **Effort**            | High                                    | Data sourcing, integration, analysis       |
   | **Time**              | 3-4 weeks                               | Data pipeline + benchmark calculation + UI |
   | **Complexity**        | High                                    | Data quality, normalization, stats         |
   | **Order**             | 9                                       | After core features are proven             |
   | **Business Priority** | **High**                                | Valuable for investment decisions          |
   | **Dependencies**      | Benchmark sources (eg: Crunchbase etc.) |
   | **Risk Level**        | Medium-High                             | Data availability and cost uncertain       |

**Recommendation:** High value but can wait for v2. Focus MVP on core deal flow. Benchmark data may be expensive or hard to source.

---

#### 1.6 Investor Theme Alignment
  | Criterion             | Rating                                 | Notes                                          |
  | -----------           | --------                               | -------                                        |
  | **Effort**            | Medium                                 | Matching algorithm, scoring logic              |
  | **Time**              | 2 weeks                                | Criteria definition + matching + UI            |
  | **Complexity**        | Medium                                 | Algorithmic matching, potentially LLM-assisted |
  | **Order**             | 5                                      | After classification exists                    |
  | **Business Priority** | **High**                               | Helps investors focus on relevant deals        |
  | **Dependencies**      | AI Classification (1.3), fund profiles |
  | **Risk Level**        | Low-Medium                             | Algorithm accuracy may need tuning             |

**Recommendation:** Include in MVP. Relatively straightforward and high value for filtering deal flow.

---

#### 1.7 Alternative Investor Suggestions
| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Effort** | Medium | Investor database + matching algorithm |
| **Time** | 1-2 weeks | Can reuse alignment logic (1.6) |
| **Complexity** | Medium | Network effects require investor database |
| **Order** | 10 | After investor alignment works |
| **Business Priority** | Medium | Nice-to-have, startup-friendly feature |
| **Dependencies** | Investor alignment (1.6), investor database |
| **Risk Level** | Low | Simple matching reverse of 1.6 |

**Recommendation:** v2 feature. Requires critical mass of investor profiles to be valuable. Can manually suggest alternatives in v1.

---

### 2. Startup Dashboard Features

#### 2.1.1 Standard KPI Tracking
| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Effort** | Medium | Forms, validation, storage, charts |
| **Time** | 2-3 weeks | Data entry + visualization |
| **Complexity** | Medium | Time-series data, chart libraries |
| **Order** | 11 | After deal flow MVP is complete |
| **Business Priority** | **High** | Core value for funded startups |
| **Dependencies** | Startup profiles, authentication |
| **Risk Level** | Low | Well-understood problem |

**Recommendation:** Phase 2 priority after core deal flow. Essential for startup retention and investor value.

---

#### 2.1.2 Custom KPI Definition
| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Effort** | Low-Medium | Extends standard KPI system |
| **Time** | 1 week | Incremental to 2.1.1 |
| **Complexity** | Low-Medium | Dynamic schema, JSON storage |
| **Order** | 12 | Right after standard KPIs |
| **Business Priority** | Medium | Flexibility for different business models |
| **Dependencies** | Standard KPI tracking (2.1.1) |
| **Risk Level** | Low | Simple extension |

**Recommendation:** Include with standard KPIs. Small effort for significant flexibility.

---

#### 2.1.3 Accounting Integration (QuickBooks/Xero)
| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Effort** | **Very High** | OAuth, API integration, data mapping, error handling |
| **Time** | 3-5 weeks | Marked as "?" in requirements for complexity |
| **Complexity** | **Very High** | Third-party APIs, data synchronization, edge cases |
| **Order** | 16 | Much later, after manual entry works |
| **Business Priority** | Medium | Nice-to-have, not essential |
| **Dependencies** | KPI system (2.1.1), OAuth infrastructure |
| **Risk Level** | **High** | API complexity, vendor dependencies |

**Recommendation:** **Defer to v2 or v3.** Start with manual CSV import instead. Integration is complex and risky. The "?" notation suggests uncertainty about feasibility. Consider using an aggregator like Plaid or Finch if pursued.

---

#### 2.2 Monthly Investor Reporting
| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Effort** | Medium | Template system, PDF generation, email delivery |
| **Time** | 2 weeks | Report builder + distribution |
| **Complexity** | Medium | PDF generation, email tracking |
| **Order** | 13 | After KPI tracking exists |
| **Business Priority** | **High** | Key startup retention feature |
| **Dependencies** | KPI tracking (2.1.1) |
| **Risk Level** | Low | Standard functionality |

**Recommendation:** Include in same phase as KPI tracking. High value for startup users.

---

#### 2.3 Startup Benchmarking
| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Effort** | Medium | Reuses benchmark data from 1.5.3 |
| **Time** | 1-2 weeks | Comparison logic + UI |
| **Complexity** | Medium | Statistical comparisons |
| **Order** | 14 | After fundraising benchmarking (1.5.3) |
| **Business Priority** | Medium | Marked as "<IMP>" (important?) in requirements |
| **Dependencies** | KPI tracking (2.1.1), market benchmarks (1.5.3) |
| **Risk Level** | Low | Reuses existing data |

**Recommendation:** Include if fundraising benchmarking (1.5.3) is built. Otherwise defer to v2.

---

### 3. Portfolio Management Features

#### 3.1.1 AI Company Intelligence

 | Criterion             | Rating                               | Notes                                            |
 | -----------           | --------                             | -------                                          |
 | **Effort**            | Medium-High                          | Web scraping, API integration, LLM summarization |
 | **Time**              | 2-3 weeks                            | Data collection + processing + storage           |
 | **Complexity**        | Medium-High                          | Multiple data sources, scraping challenges       |
 | **Order**             | 15                                   | After core portfolio features                    |
 | **Business Priority** | Medium                               | Nice-to-have automation                          |
 | **Dependencies**      | Portfolio management basic structure |
 | **Risk Level**        | Medium                               | Scraping reliability, API rate limits            |

**Recommendation:** v2 feature. Start with manual company entry. AI enhancement can come later.

---

#### 3.1.2 Investment Entry Point Tracking

 | Criterion             | Rating                           | Notes                                             |
 | -----------           | --------                         | -------                                           |
 | **Effort**            | High                             | Complex data model for various investment types   |
 | **Time**              | 3-4 weeks                        | Forms + calculations + data model                 |
 | **Complexity**        | High                             | Financial calculations, multiple instrument types |
 | **Order**             | 2                                | Early priority for VC users                       |
 | **Business Priority** | **CRITICAL**                     | Core portfolio management functionality           |
 | **Dependencies**      | Authentication, startup profiles |
 | **Risk Level**        | Medium                           | Complex financial logic must be correct           |

**Recommendation:** Build in parallel with deal flow. VCs need this from day one to track investments. Can start with equity only, add convertibles later.

---

#### 3.2 Portfolio Valuation Tracking

 | Criterion             | Rating                      | Notes                                      |
 | -----------           | --------                    | -------                                    |
 | **Effort**            | Medium-High                 | Valuation calculations, multiple scenarios |
 | **Time**              | 2-3 weeks                   | Extends investment tracking                |
 | **Complexity**        | Medium-High                 | Financial calculations, cap table math     |
 | **Order**             | 17                          | After investment tracking solid            |
 | **Business Priority** | **High**                    | Essential for LP reporting                 |
 | **Dependencies**      | Investment tracking (3.1.2) |
 | **Risk Level**        | Medium                      | Calculations must be accurate              |

**Recommendation:** Include in portfolio management phase. Critical for fund managers.

---

#### 3.3 Portfolio Dashboard

 | Criterion             | Rating                                        | Notes                                     |
 | -----------           | --------                                      | -------                                   |
 | **Effort**            | Medium                                        | Aggregation queries, charts, filters      |
 | **Time**              | 2-3 weeks                                     | Dashboard + visualizations                |
 | **Complexity**        | Medium                                        | Performance optimization for aggregations |
 | **Order**             | 18                                            | After valuation tracking                  |
 | **Business Priority** | **High**                                      | Executive view for fund managers          |
 | **Dependencies**      | Investment tracking (3.1.2), valuations (3.2) |
 | **Risk Level**        | Low                                           | Standard dashboard patterns               |

**Recommendation:** Include in portfolio management phase. Ties everything together for VCs.

---

### 4. Future Opportunity Features

#### 4.1 IP Review Module

 | Criterion             | Rating                     | Notes                                    |
 | -----------           | --------                   | -------                                  |
 | **Effort**            | Very High                  | Specialized domain, complex integrations |
 | **Time**              | 4-5 weeks                  | Patent DB integration + analysis         |
 | **Complexity**        | Very High                  | Requires legal/patent expertise          |
 | **Order**             | 20+                        | Much later, specialized feature          |
 | **Business Priority** | Low                        | Niche use case (biotech, deep tech)      |
 | **Dependencies**      | All core features complete |
 | **Risk Level**        | High                       | Requires domain expertise                |

**Recommendation:** **v3 or later.** Very specialized. Consider partnering with IP analysis firm instead of building in-house.

---

#### 4.2 Domain Property Scoring

 | Criterion             | Rating            | Notes                                 |
 | -----------           | --------          | -------                               |
 | **Effort**            | Low-Medium        | API integrations for domain/SEO data  |
 | **Time**              | 2-3 weeks         | Extends existing social media scoring |
 | **Complexity**        | Low-Medium        | API integration, scoring algorithm    |
 | **Order**             | 19                | After core features                   |
 | **Business Priority** | Low               | Interesting but not critical          |
 | **Dependencies**      | None (standalone) |
 | **Risk Level**        | Low               | Straightforward APIs                  |

**Recommendation:** **v2 feature.** Quick win if time permits. Mentioned that LinkedIn/Twitter scoring already exists, so this extends that work.

---

#### 4.3 AI-Generated Pitch Materials

 | Criterion             | Rating                    | Notes                                           |
 | -----------           | --------                  | -------                                         |
 | **Effort**            | Very High                 | Complex document generation, design system      |
 | **Time**              | 5-6 weeks                 | Template system + AI generation + interactivity |
 | **Complexity**        | Very High                 | Design, AI, real-time data integration          |
 | **Order**             | 21+                       | Much later, polish feature                      |
 | **Business Priority** | Low                       | Nice-to-have automation                         |
 | **Dependencies**      | All data systems in place |
 | **Risk Level**        | Medium-High               | Quality expectations will be high               |

**Recommendation:** **v3 or partnership.** Very complex. Consider integration with Pitch, Beautiful.ai, or similar instead of building from scratch.

---

## Recommended Implementation Sequence

### MVP Phase 1: Core Deal Flow + Portfolio Basics (Months 1-4)

 | Priority   | Feature                           | Weeks   | Why                         |
 | ---------- | ---------                         | ------- | -----                       |
 | 1          | Foundation (Auth, DB, UI)         | 4       | Must have infrastructure    |
 | 2          | Universal Deal Submission (1.1)   | 2-3     | Core value proposition      |
 | 3          | Investment Entry Tracking (3.1.2) | 3-4     | Core for VC users           |
 | 4          | Investor Review Interface         | 2-3     | Complete the deal flow loop |

**Deliverable:** Functional platform where startups can apply and VCs can review and track investments.

**Duration:** ~16 weeks (4 months) with 2 developers

---

### MVP Phase 2: AI & Insights (Months 5-6)

 | Priority   | Feature                                 | Weeks   | Why                                          |
 | ---------- | ---------                               | ------- | -----                                        |
 | 5          | AI Classification (1.3) + "Lens" Review | 4       | Marked "ASAP", key differentiator            |
 | 6          | Pitch Deck Quality Assessment (1.5.2)   | 2-3     | High-value insight, reuses AI infrastructure |
 | 7          | Investor Theme Alignment (1.6)          | 2       | Helps VCs focus on relevant deals            |

**Deliverable:** AI-powered intelligence that differentiates Onesource from basic deal flow tools.

**Duration:** ~8 weeks (2 months)

---

### MVP Phase 3: Startup Dashboard (Months 7-8)

 | Priority   | Feature                                             | Weeks   | Why                            |
 | ---------- | ---------                                           | ------- | -----                          |
 | 8          | Standard KPI Tracking (2.1.1) + Custom KPIs (2.1.2) | 3       | Core value for funded startups |
 | 9          | Monthly Investor Reporting (2.2)                    | 2       | Startup retention feature      |

**Deliverable:** Startups have reason to stay on platform post-funding.

**Duration:** ~5 weeks

---

### MVP Phase 4: Portfolio Management (Months 9-10)

 | Priority   | Feature                   | Weeks   | Why                         |
 | ---------- | ---------                 | ------- | -----                       |
 | 10         | Portfolio Valuation (3.2) | 2-3     | Extends investment tracking |
 | 11         | Portfolio Dashboard (3.3) | 2-3     | Executive view              |

**Deliverable:** Complete portfolio management for VCs.

**Duration:** ~5 weeks

---

### Post-MVP Enhancements (Month 11+)

 | Priority   | Feature                                | Weeks   | Why                          |
 | ---------- | ---------                              | ------- | -----                        |
 | 12         | Antler-Specific Workflow (1.2)         | 1       | Partner requirement          |
 | 13         | Startup Feedback Loop (1.4)            | 1       | Improve AI accuracy          |
 | 14         | Fundraising Benchmarking (1.5.3)       | 3-4     | High value if data available |
 | 15         | Startup Benchmarking (2.3)             | 1-2     | Extends 1.5.3                |
 | 16         | Alternative Investor Suggestions (1.7) | 1-2     | Startup-friendly feature     |
 | 17         | Domain Property Scoring (4.2)          | 2-3     | Quick win                    |

---

## Features to Defer or Reconsider

### Defer to Much Later (v3+)
- **Team Skill Mapping (1.5.1)** - Medium value, high complexity. Start with manual team entry.
- **AI Company Intelligence (3.1.1)** - Nice automation but not essential. Manual entry works for MVP.
- **IP Review Module (4.1)** - Very specialized, consider partnership instead.
- **AI-Generated Pitch Materials (4.3)** - Complex, consider integration partnership.

### Defer Indefinitely or Cut
- **Accounting Integration (2.1.3)** - Very high complexity, marked as uncertain. Start with CSV import instead. Only pursue if customers demand it and budget allows for specialist developer.

---

## Risk vs. Value Matrix

### High Value, Low Risk (Do First)
- Universal Deal Submission (1.1)
- Investor Review Interface
- Investment Tracking (3.1.2)
- Investor Theme Alignment (1.6)
- KPI Tracking (2.1.1)
- Monthly Reporting (2.2)

### High Value, Medium Risk (Do Early, Manage Carefully)
- AI Classification (1.3)
- Pitch Deck Assessment (1.5.2)
- Portfolio Valuation (3.2)

### High Value, High Risk (Defer or De-scope)
- Fundraising Benchmarking (1.5.3) - Data sourcing uncertain
- Accounting Integration (2.1.3) - Very complex

### Medium Value, Low Risk (Do Later)
- Antler Workflow (1.2)
- Startup Feedback Loop (1.4)
- Custom KPIs (2.1.2)
- Alternative Investor Suggestions (1.7)

### Low Value or High Risk (Defer to v2/v3 or Cut)
- Team Skill Mapping (1.5.1)
- AI Company Intelligence (3.1.1)
- IP Review Module (4.1)
- AI-Generated Presentations (4.3)

---

## Budget Considerations

### High Cost Features (Monitor Carefully)
1. **AI Classification & Analysis** - LLM API costs can scale quickly
   - **Mitigation:** Use cheaper models, implement caching, batch processing
   - **Estimated:** $500-$2000/month depending on volume

2. **Fundraising Benchmarking** - May require expensive data subscriptions (Crunchbase, PitchBook)
   - **Mitigation:** Start with free/cheap sources, only upgrade if critical
   - **Estimated:** $300-$1000/month for data access

3. **Accounting Integration** - May require specialist developer
   - **Mitigation:** Defer to v2, use CSV import instead
   - **Estimated:** Additional $10-20k in dev costs if pursued

### Cost-Effective Features
- Most CRUD operations (deal submission, KPI tracking, investment tracking)
- Manual workflows with good UX
- Dashboard and reporting features
- Classification review interfaces

---

## Success Metrics by Feature

### Deal Flow Engine
- **Application completion rate** > 80%
- **Time to submit application** < 10 minutes
- **Investor review time** < 5 minutes per application
- **AI classification accuracy** > 85%

### Startup Dashboard
- **Monthly report send rate** > 70% of funded startups
- **Time to create report** < 5 minutes
- **Investor engagement** with reports > 60% open rate

### Portfolio Management
- **Portfolio companies tracked** > 90% of fund's investments
- **Dashboard load time** < 3 seconds
- **Valuation accuracy** matches manual calculations 100%

---

## Final Recommendations

### Must Have for MVP (Months 1-6)
1. ✅ Universal Deal Submission (1.1)
2. ✅ Investment Entry Tracking (3.1.2)
3. ✅ Investor Review Interface
4. ✅ AI Classification (1.3) - marked "ASAP"
5. ✅ Pitch Deck Assessment (1.5.2)
6. ✅ Investor Theme Alignment (1.6)

**This gives you:** A differentiated deal flow platform with AI insights that serves both startups and VCs.

### Should Have for v1.0 (Months 7-10)
1. ✅ KPI Tracking (2.1.1 + 2.1.2)
2. ✅ Monthly Reporting (2.2)
3. ✅ Portfolio Valuation (3.2)
4. ✅ Portfolio Dashboard (3.3)

**This adds:** Startup retention and complete portfolio management.

### Nice to Have for v1.x (Months 11-14)
1. 🟡 Fundraising Benchmarking (1.5.3) - if data available
2. 🟡 Startup Benchmarking (2.3) - depends on 1.5.3
3. 🟡 Antler Workflow (1.2) - if partnership critical
4. 🟡 Domain Scoring (4.2) - quick win

### Consider for v2+ or Cut
1. 🔴 Accounting Integration (2.1.3) - too complex for MVP
2. 🔴 Team Skill Mapping (1.5.1) - medium value, high effort
3. 🔴 AI Company Intelligence (3.1.1) - automation can wait
4. 🔴 IP Review (4.1) - very specialized
5. 🔴 AI Presentations (4.3) - very complex

---

## Questions for Stakeholders

Before proceeding, clarify:

1. **Is Antler partnership critical for launch?** (Affects priority of 1.2)
2. **Do you have access to benchmark data?** (Affects feasibility of 1.5.3)
3. **Is accounting integration a customer requirement?** (Affects whether to pursue 2.1.3)
4. **What's the primary user focus: VCs or startups?** (Affects sequencing of features)
5. **What's the target launch date?** (Affects scope decisions)
6. **What's the budget for external services?** (Affects AI usage and data subscriptions)
7. **Is the "Lens" review step temporary or permanent?** (Affects AI classification design)
