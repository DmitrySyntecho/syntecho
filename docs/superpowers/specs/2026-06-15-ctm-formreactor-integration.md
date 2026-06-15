# CTM FormReactor Integration — Design

Date: 2026-06-15
Status: Approved (decisions taken with user)

## Goal
Send every site lead form into CallTrackingMetrics (CTM) FormReactor with full
visitor attribution (visitor_sid), so CTM populates Visitor Detail and fires the
GA4 Activity Log.

## Decisions (from user)
1. **Client-direct** submission — the browser POSTs `multipart/form-data` straight
   to the CTM FormReactor endpoint (matches the CTM prompt's example).
   Consequence: `FORM_REACTOR_ID` and `key` live in `NEXT_PUBLIC_*` env and are
   visible in the client bundle. This is inherent to client-direct; documented in
   `.env.sample`. (Server-forward would hide the key but was not chosen.)
2. **Scaffold with env placeholders** — no real creds yet; integration no-ops
   gracefully until env is filled in Netlify.
3. **All 4 form entry points** wired.
4. **US default** — `country_code = "1"`, phone stripped to digits.

## Env vars (all NEXT_PUBLIC because client-direct)
- `NEXT_PUBLIC_CTM_ACCOUNT_ID` — for the tracker script `//{id}.tctm.co/t.js`.
- `NEXT_PUBLIC_CTM_FORM_REACTOR_ID` — FormReactor id.
- `NEXT_PUBLIC_CTM_API_KEY` — FormReactor key.

## Components

### lib/ctm.ts (client helper)
- `getCtmVisitorSid()` — `window.__ctm.config.sid` → fallback cookie `__ctmid`.
- `submitToCtm(data)` — builds FormData per spec, appends `visitor_sid`, POSTs to
  `https://api.calltrackingmetrics.com/api/v1/formreactor/{id}?key={key}`.
  - Field names exactly: `caller_name`, `phone_number` (digits only),
    `country_code` (default "1"), `email`, `message`, `custom_fields[<k>]`,
    `visitor_sid`.
  - Never sets Content-Type manually (FormData sets the boundary).
  - **Best-effort:** internal try/catch, never throws into the caller — a CTM
    failure must not break the user's existing submit flow.
  - No-ops (returns `{skipped:true}`) when env not configured.
- `isCtmConfigured()`, `digitsOnly(phone)` helpers.

### app/layout.tsx — tracker script
`next/script` with `strategy="beforeInteractive"` loading
`https://{NEXT_PUBLIC_CTM_ACCOUNT_ID}.tctm.co/t.js`, rendered only when the
account id is set. Earliest load so fast submits have a session (per spec).

### Form wiring (all client components; CTM fired alongside existing submit)
| Form | File | Maps to CTM |
|---|---|---|
| Quote modal | quote-form-modal.tsx | name, phone, email, summary message; custom: project_type, industry, budget, timeline |
| Contact form | contact-form.tsx | name, phone, email, message; custom: company. Skipped if honeypot filled. |
| Multi-step (qualify) | forms/form-wrapper.tsx | name, email, phone?; message = answer summary; custom: all answers + lead_score, lead_category |
| Estimator | estimator/software-project-estimator.tsx | email, phone; message = estimate summary; custom: project_type, company_size, features, timeline, budget, integrations, complexity_score, estimated_range |

## Out of scope
- Country selector UI (US default kept).
- Server-side CRM persistence (routes still log; CTM is the live destination).
- Removing the existing /api/* posts (kept; CTM is additive).

## Verification (post-deploy, needs real creds + live tracker)
Per the CTM prompt checklist: incognito → cookie `__ctmid` present →
`window.__ctm.config.sid` is a string → submit test form → Network POST to
`formreactor` includes `visitor_sid` matching the cookie → CTM lead shows
Visitor Detail (source/referrer/landing/IP) and GA4 Activity Log.
Locally (no creds) the helper no-ops; build must stay green.
