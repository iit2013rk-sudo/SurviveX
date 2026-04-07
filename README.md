# Last Choice (SurviveX)

Mobile-first cinematic website + web app architecture for replayable survival simulations.

## Included
- Public marketing routes (home, scenarios, pricing, leaderboard, how-it-works, legal, contact, blog)
- Logged-in layer routes (dashboard, play, result, history, profile, premium)
- Admin panel with **Reset All Rankings** button and audit log
- Dynamic replayable scenario engine with weighted variation + hesitation penalties
- Structured scenario seed data (10 scenarios, multi-category)
- API routes for starting runs and applying step decisions
- Prisma schema covering users, runs, decisions, leaderboards, reports, shares, pricing, legal, analytics, settings, assets, variation pools
- Global editable brand settings entry point

## Run
```bash
npm install
npm run dev
```
