# Spec Review & Pre-Implementation Analysis

**Author:** Gemini 2.5
**Date:** 2025-11-26
**Purpose:** Critical review of v0.010 spec before implementation kickoff.

## Executive Summary

The project is well-structured with a clear "UI-First" strategy supported by a Mock Data infrastructure. This approach minimizes dependency on backend readiness (Supabase) for the initial phase.

However, I have identified **3 minor adjustments** required to ensure smooth execution by LLM agents, particularly regarding the "Test Infrastructure" and "Mock Data" tasks.

## Findings & Recommendations

### 1. Ambiguity in Task 0.0.1 (Type Definitions)
**Issue:** Task 0.0.1 is named "Generate TypeScript types from database schema". The term "Generate" usually implies using codegen tools (like `supabase gen types`). However, the database (Task 0.3.1) does not exist yet in the UI phase.
**Risk:** An agent might try to run `supabase gen types`, fail because Supabase isn't running, and get stuck.
**Recommendation:**
*   Treat Task 0.0.1 as **"Manually define TypeScript interfaces"**.
*   The source of truth is `koder/versions/v0.010/artefacts/schema.sql`.
*   The agent must read this SQL file and manually transcribe table definitions into TypeScript interfaces in `types/database.ts`.

### 2. Flakiness Risk in Task 0.8.2 (Test Harness)
**Issue:** The acceptance criteria requires "Actions: exists, visible, click...". It mentions "Actions should wait for React updates" but is not prescriptive.
**Risk:** A naive implementation might check `document.querySelector` immediately. If React hasn't hydrated or re-rendered yet, the test fails. This leads to "flaky tests" which confuse LLM agents during verification.
**Recommendation:**
*   The `OnesourceTestHarness` **MUST** implement robust polling/retry logic.
*   **Pattern:** `await waitFor(() => document.querySelector(...))` with a default timeout (e.g., 1000ms).
*   Do not rely on `setTimeout(0)`. Use `requestAnimationFrame` or `setInterval` checks.

### 3. Missing Theme Infrastructure
**Issue:** Task 0.1.2 sets up Shadcn/UI but doesn't explicitly mention `next-themes`.
**Risk:** Dark mode toggling (common in modern dashboards) won't work out of the box, potentially conflicting with later UI tasks if they assume a theme provider exists.
**Recommendation:**
*   When executing Task 0.1.2, install `next-themes`.
*   Wrap the root layout in a `<ThemeProvider>` component.

## Execution Strategy

1.  **Phase 0 (Init):** Tasks 0.1.1 (Next.js) -> 0.1.2 (Shadcn + Theme)
2.  **Phase 1 (Data Layer):** Task 0.0.1 (Manual Types) -> 0.0.2 (JSON Mocks) -> 0.0.3 (Repo Pattern).
3.  **Phase 2 (Test Infra):** Task 0.8.1 (Vitest) -> 0.8.2 (Harness).
    *   *Note:* I will prioritize the Harness early so I can use it to verify the subsequent UI components.

## Conclusion
The project is **READY** for implementation. The issues above are instructional nuances rather than blockers. I will self-correct for them during execution.
