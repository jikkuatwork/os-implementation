# OneSource Alpha Release Specification

**Release Date**: December 20, 2025
**Version**: Alpha 1.0
**Status**: Clickable Wireframe Ready

---

## What We're Building

OneSource is a platform that connects startups with venture capital
funds. Think of it as a smart matchmaking service where:

- **Startups** submit their company information once and reach
  multiple investors
- **Investors** receive qualified deal submissions that match their
  investment focus

The platform uses AI to score how well each startup matches what an
investor is looking for, saving time for everyone.

---

## For Investors: What You Can Do

### 1. See Your Deal Pipeline at a Glance

When you log in, you'll see:

- How many new deals came in this week
- Active deals you're reviewing
- Your portfolio companies
- Charts showing deal flow trends

Everything on one page. No digging through emails.

### 2. Filter and Find Deals Quickly

Browse all incoming deals with smart filters:

- By status (new, reviewing, meeting scheduled, etc.)
- By funding stage (seed, Series A, etc.)
- By match score (how well they fit your thesis)

Select multiple deals and archive or export them in bulk.

### 3. Review Each Deal in Detail

Click any deal to see:

- Company overview and team backgrounds
- How well they match your investment thesis (scored 0-100%)
- Their pitch deck and financial documents
- A breakdown of why the match score is what it is

### 4. Collaborate with Your Team

On each deal, you can:

- Add internal comments (founders can't see these)
- Tag deals with custom labels
- Move deals through your review process
- See the full history of status changes

### 5. Track Your Portfolio

After investing, monitor your portfolio companies:

- See their latest metrics and updates
- Track how they're performing
- View all communications in one place

---

## For Startups: What You Can Do

### 1. Find the Right Investors

Browse venture funds and see:

- What they invest in (industries, stages, check sizes)
- Where they invest (geographies)
- Their investment thesis in plain language

Pick the ones that match your company.

### 2. Submit Your Information Once

Fill out a simple form with:

- Your company story and one-liner
- Stage and fundraising goals
- Team information
- Upload your pitch deck and financials

Save as draft and come back anytime. Submit when ready.

### 3. Track All Your Submissions

See every deal you've submitted in one table:

- Which fund it went to
- Current status (new, reviewing, meeting scheduled)
- Your match score with that fund
- When you submitted

No more wondering "did they get my email?"

### 4. Share Your Progress Dashboard

Once investors show interest, give them access to your metrics:

- Monthly recurring revenue (MRR)
- Customer count and growth
- Burn rate and runway
- Team size

Charts update automatically to show trends.

### 5. Send Regular Updates

Keep investors in the loop:

- Write monthly or quarterly updates
- Send to all investors at once
- See who opened and read your updates
- Build trust through transparency

---

## How It Works (The Flow)

### For Investors

```
1. Startup submits deal
        ↓
2. AI calculates match score (0-100%)
        ↓
3. Deal appears in your pipeline
        ↓
4. You review and decide
        ↓
5. Move through stages: reviewing → meeting → due diligence
        ↓
6. Invest → becomes portfolio company
```

### For Startups

```
1. Browse investor profiles
        ↓
2. Fill out deal submission form
        ↓
3. Submit to multiple funds
        ↓
4. Track status of each submission
        ↓
5. Update your metrics dashboard
        ↓
6. Send periodic updates to interested investors
```

---

## What's in the Alpha Release

### ✅ Core Features (Working Now)

**For Everyone:**
- Login and authentication
- User profiles
- Role-based access (founder, partner, analyst, admin)

**For Investors:**
- Dashboard with pipeline overview
- Deal pipeline table with sorting and filtering
- Deal detail pages with all information
- Internal comments and tags
- Status change workflow (11 stages)
- Analytics charts (deal flow, alignment scores)
- Bulk actions (archive, export)

**For Startups:**
- Investor discovery page
- Multi-step deal submission form
- My Deals page (track all submissions)
- Startup metrics dashboard
- Revenue and customer growth charts
- Send updates dialog
- Investor visibility controls

**AI Features:**
- Automatic match scoring (thesis alignment)
- Score breakdown by category
- Weighted scoring based on investor preferences

### 🎨 Current State: Clickable Wireframe

The UI is fully built and working. You can click through every
screen, see real data, and test the complete user journey.

Think of this as a "working prototype" that looks and feels like the
real product. It just doesn't connect to a live database yet.

### ⏳ What's Not Included (Coming Later)

**Not in alpha:**
- Live data (using demo data for now)
- Document upload to cloud storage
- Email notifications
- Real-time collaboration
- Payment processing
- API integrations
- Mobile app

**These features work in the UI but aren't connected:**
- Document upload (shows upload interface, stores locally)
- Notifications bell (shows demo notifications)
- Search (works on demo data)

---

## Technical Notes (Optional Reading)

### What We Built With

- **Frontend**: Next.js 14 (React framework)
- **Styling**: Tailwind CSS (modern, fast styling)
- **UI Components**: shadcn/ui (pre-built, accessible components)
- **Charts**: Recharts (beautiful, responsive graphs)
- **Theme**: Dark/light mode support

### Architecture Decisions

**Why "clickable wireframe" first?**

We built the complete user interface before connecting to a backend
database. This lets us:

1. Test the user experience quickly
2. Get feedback on the flow and design
3. Make changes without database complexity
4. Show stakeholders exactly what we're building

**What's next technically?**

After alpha approval, we'll:

1. Connect to Supabase (backend database)
2. Add authentication (Google OAuth, email/password)
3. Implement file storage for documents
4. Add email notifications
5. Deploy to production

---

## User Journeys (By Role)

### Journey 1: New Investor Joins Platform

```
1. Receives invitation email
2. Creates account and profile
3. Sees welcome dashboard
4. Configures investment thesis (industries, stages, check size)
5. Reviews 3 new deals that came in today
6. Adds internal comment on one deal
7. Moves one deal to "Schedule Meeting"
```

**Time**: 15 minutes
**Outcome**: Ready to use platform daily

### Journey 2: Startup Submits First Deal

```
1. Creates account
2. Browses investor profiles
3. Finds 3 funds that match company stage
4. Fills out deal form (saves as draft halfway)
5. Uploads pitch deck (PDF)
6. Reviews and submits to all 3 funds
7. Sees match scores: 85%, 72%, 91%
```

**Time**: 30 minutes
**Outcome**: Deal in front of 3 VCs, can track status

### Journey 3: Portfolio Company Sends Update

```
1. Logs into dashboard
2. Updates key metrics (MRR: $250K, customers: 450)
3. Clicks "Send Update"
4. Writes update: "Hit $250K MRR! Hiring 3 engineers"
5. Sends to all 8 investors
6. Sees 6 out of 8 have viewed it
```

**Time**: 10 minutes
**Outcome**: Investors stay informed, relationship maintained

---

## Success Metrics (How We'll Measure Alpha)

### For Alpha Launch

We'll consider the alpha successful if:

1. **Usability**: 5 test users can complete core tasks without help
2. **Performance**: Every page loads in under 2 seconds
3. **Completeness**: All screens in the flow are clickable and work
4. **Polish**: No obvious bugs, consistent design throughout
5. **Feedback**: Stakeholders approve moving to beta phase

### Questions We Want Answered

From alpha testing, we want to learn:

1. Is the match scoring system useful? (Do investors trust it?)
2. Is the deal submission form too long or too short?
3. Do startups understand their dashboard metrics?
4. What features do users want that we didn't build?
5. Which workflows feel clunky or confusing?

---

## Timeline to Beta (After Alpha)

**Phase 1: Backend Connection (2 weeks)**
- Connect to Supabase database
- User authentication
- Data persistence

**Phase 2: Document Storage (1 week)**
- Upload pitch decks to cloud
- Preview PDFs in browser
- Download functionality

**Phase 3: Notifications (1 week)**
- Email notifications for status changes
- In-app notification center
- Daily digest emails

**Phase 4: Polish & Testing (1 week)**
- Bug fixes
- Performance optimization
- User testing with real customers

**Beta Launch**: ~5 weeks after alpha approval

---

## What Stakeholders Should Test

### As an Investor

1. Log in and explore the dashboard
2. Click through 3-4 deals in the pipeline
3. Try filtering deals by status and stage
4. Add a comment on a deal
5. Change a deal's status
6. Look at the analytics charts

**Questions to consider:**
- Does the match score make sense?
- Is there too much or too little information?
- What's missing that you need to make a decision?

### As a Startup Founder

1. Log in and browse investor profiles
2. Start filling out a deal submission form
3. Look at the metrics dashboard
4. Try the "Send Update" feature
5. Check the "My Deals" tracking table

**Questions to consider:**
- Is the form too complicated?
- Are the metrics we track useful?
- Would you actually use the updates feature?
- Does the platform save you time?

---

## Support & Feedback

### During Alpha Testing

**How to give feedback:**
- Open issues on GitHub (technical problems)
- Email team with suggestions (non-technical feedback)
- Weekly check-in calls with stakeholders

**What we need from you:**
- Click through every screen at least once
- Try to "break" things (edge cases)
- Note anything confusing or unclear
- Tell us what you like (so we keep it!)

---

## Glossary (Terms You'll See)

**Deal**: A startup's submission to a VC fund

**Pipeline**: All deals an investor is currently reviewing

**Match Score**: 0-100% rating of how well a startup fits an
investor's thesis

**Status**: Where a deal is in the review process (new, reviewing,
meeting scheduled, due diligence, etc.)

**Thesis**: An investor's stated focus (industries, stages,
geographies)

**Alignment**: How well a startup matches an investor's thesis

**MRR**: Monthly Recurring Revenue (how much revenue comes in each
month)

**Runway**: How many months until a startup runs out of money

**Burn Rate**: How much money a startup spends per month

---

## Questions?

This document covers what we're building for alpha. If you have
questions about:

- **Features**: "Can it do X?"
- **Timeline**: "When will Y be ready?"
- **Design**: "Why did you choose Z?"
- **Technical**: "How does the AI scoring work?"

Please reach out to the development team. We're here to make sure
everyone understands what we're building and why.

---

**Next Steps:**

1. Review this document
2. Test the clickable wireframe (UI)
3. Provide feedback by [date]
4. Approve alpha for beta development

**Access the wireframe:** [URL will be provided]

**Last updated:** January 2025
