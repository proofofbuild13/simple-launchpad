# Admin platform performance tabs

## Goal
Give admins a clearer view of platform performance without changing existing business rules or adding data infrastructure.

## What will change
- Add tabs to the existing admin control panel: Overview, Growth, Marketplace, Revenue, and Operations.
- Keep current KPIs, activity, alerts, and settings in Overview.
- Add data-backed charts and summary metrics for user/project/submission/contract growth, marketplace activity and submission outcomes, GMV and fee collection, and contract/dispute/account operations.
- Use existing Supabase tables and the current chart and tab components; include loading, empty, and error-friendly states.

## Technical details
- Frontend-only change in the current admin dashboard; no schema or policy changes.
- Use existing admin authorization and existing semantic styles.
- Derive analytics from persisted records; do not invent platform metrics.
