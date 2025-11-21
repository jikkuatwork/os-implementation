Based on the documents provided (`brain-dump.csv`, `taxonomy.json`, and `rough.md`), I have analyzed the requirements for **Onesource**.

It is clear that this is a **two-sided platform** (Investor/VC vs. Startup) centered around **structured data ingestion**, **AI-driven classification**, and **benchmarking**.

Here is the evaluation of the features to initiate our discussion. I have grouped the raw "brain dump" items into logical modules and scored them based on your criteria.

### Evaluation Legend
*   **Priority:** **P0** (Critical/MVP), **P1** (Important/Differentiation), **P2** (Nice to have/Future).
*   **Complexity:** **Low** (CRUD/Standard), **Med** (Logic/AI Integration), **High** (External APIs/Complex Algorithms).
*   **Est. Time:** Rough relative sizing (Weeks).

---

### 1. Core Dealflow Engine (The Foundation)
*Dependency: None*

| Feature ID | Feature Name | Evaluation | Analysis |
| :--- | :--- | :--- | :--- |
| **1.10 - 1.12** | **General Dealflow & Ingestion**<br>(Dynamic Forms, Pitch Deck Upload, VC-specific Qs) | **Priority:** P0<br>**Complexity:** Low-Med<br>**Effort:** 2 weeks | **The absolute MVP.** We need a dynamic form builder (like Typeform but internal) to allow VCs to set fixed questions + custom questions. We also need secure file storage for pitch decks. |
| **1.20** | **Antler Specific Logic**<br>(Partner Verification steps) | **Priority:** P0 (If client driven)<br>**Complexity:** Med<br>**Effort:** 1 week | This implies a workflow engine where a deal enters a "Pending Verification" state before being accepted. It suggests a need for **Role-Based Access Control (RBAC)** early on. |

### 2. AI Taxonomy & Intelligence (The Brain)
*Dependency: Core Dealflow*

| Feature ID | Feature Name | Evaluation | Analysis |
| :--- | :--- | :--- | :--- |
| **1.30 - 1.32** | **Auto-Taxonomy**<br>(AI Classification using `taxonomy.json`) | **Priority:** P0<br>**Complexity:** Med<br>**Effort:** 1-2 weeks | **High Value.** utilizing the detailed `taxonomy.json` provided. We will send the Pitch Deck text + Form answers to an LLM (OpenAI/Anthropic) to auto-tag Industries, Business Models, etc. Startups must be able to edit this (Feedback loop). |
| **3.11** | **AI Company Overview**<br>(Scraping + Summarization) | **Priority:** P1<br>**Complexity:** Med<br>**Effort:** 1 week | Auto-fill company details by scraping their website and parsing the uploaded deck to save the investor manual entry time. |

### 3. Investor Dashboard & Portfolio (The VC Value)
*Dependency: AI Taxonomy*

| Feature ID | Feature Name | Evaluation | Analysis |
| :--- | :--- | :--- | :--- |
| **3.00 - 3.30** | **Portfolio Management**<br>(Cap Table, Round Pricing, Overview) | **Priority:** P1<br>**Complexity:** Low-Med<br>**Effort:** 2-3 weeks | This turns the tool from a "funnel" into a "CRM." We need data structures for Equity vs. Convertible notes. **Note:** Calculating "Cap post-money" and dilution requires rigorous math validation, not AI. |
| **1.50** | **Alignment Scoring**<br>(Yes/No/Uncertain) | **Priority:** P1<br>**Complexity:** Med<br>**Effort:** 1 week | Simple logic matching Investor Thesis tags vs. Startup Taxonomy tags. |

### 4. Startup Dashboard & Benchmarking (The Founder Value)
*Dependency: Aggregated Data*

| Feature ID | Feature Name | Evaluation | Analysis |
| :--- | :--- | :--- | :--- |
| **2.10 - 2.12** | **KPI Reporting**<br>(MRR, Cash, Burn, etc.) | **Priority:** P1<br>**Complexity:** Low<br>**Effort:** 2 weeks | Essential for the "Monthly Report" feature. Needs a clean UI for founders to input numbers manually initially. |
| **1.41 - 1.43** | **Benchmarking & Skill Mapping** | **Priority:** P2<br>**Complexity:** High<br>**Effort:** 3+ weeks | **Data Dependency Risk.** You cannot benchmark effectively until you have a critical mass of data (e.g., 500+ startups). I suggest deferring this until post-launch or using synthetic/external datasets initially. |
| **2.13** | **Accounting API (Xero/QB)** | **Priority:** P3<br>**Complexity:** Very High<br>**Effort:** 4+ weeks | **Major Bottleneck.** Maintaining OAuth tokens and normalizing data from different accounting standards is a massive project. Recommendation: **Push to Phase 2.** |

### 5. Advanced/Experimental (The "Moat")
*Dependency: Mature Platform*

| Feature ID | Feature Name | Evaluation | Analysis |
| :--- | :--- | :--- | :--- |
| **1.51** | **Investor Recommendations** | **Priority:** P2<br>**Complexity:** High | Requires a network of investors on the platform to make valid recommendations. |
| **N/A** | **IP Review / Domain Scoring** | **Priority:** P3<br>**Complexity:** Med | "Nice to have" plugins. Domain scoring is easy (APIs exist), but IP review is legally risky if AI-driven. |

---

### Discussion Points & Strategy

1.  **The "Antler" Constraint (1.20):** The brain dump specifically mentions "Antler." Is this being built *for* Antler as the pilot client? If so, their specific workflow (Partner Verification) takes precedence over generic features.
2.  **Data Privacy (1.11):** Investors are sensitive about Pitch Decks. Since we are using AI to parse these decks for Taxonomy (1.31), we need to ensure the Terms of Service allow data processing by LLMs.
3.  **The Chicken-and-Egg Problem (1.40):** The "Benchmarking" features are high priority in the doc, but technically impossible to do *accurately* without a populated database.
    *   *Proposal:* Can we launch with "Static Benchmarks" (hardcoded industry averages) before moving to dynamic "Real-time Benchmarks"?
4.  **Quickbooks/Xero (2.13):** The client marked this with a `?`.
    *   *Recommendation:* Kill this for MVP. It adds massive complexity. Stick to manual CSV upload or manual entry for the first version.

### Proposed Execution Order (The Plan)

1.  **Cycle 1: The Ingestion Engine.** (Founders upload deck -> AI Tags it -> VC sees it).
2.  **Cycle 2: The Decision Workflow.** (VC reviews -> Verify (Antler) -> Pass/Meeting).
3.  **Cycle 3: The Portfolio CRM.** (VC records investment details -> Cap table updates).
4.  **Cycle 4: The Feedback Loop.** (Founder Dashboard -> Monthly Updates -> Benchmarking).

Does this assessment align with your view? If so, I will proceed to write the detailed Feature Spec and Technical Plan based on "Cycle 1 & 2" as the primary scope.
