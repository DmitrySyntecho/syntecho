# CTM FormReactor Integration — Design

Date: 2026-06-15
Status: Approved (decisions taken with user)

## Goal
Send every site lead form into CallTrackingMetrics (CTM) FormReactor with full
visitor attribution (visitor_sid), so CTM populates Visitor Detail and fires the
GA4 Activity Log.

## Decisions (from user)
1. **Server-forward** submission (switched from client-direct). The browser reads
   `visitor_sid` and sends the form + a `ctm` object to our own API routes; the
   server forwards to CTM FormReactor with the **secret key**, which never
   reaches the client. Attribution still resolves because CTM binds the lead to
   the visitor session by `visitor_sid` (Visitor Detail/IP/geo come from the
   session record, not the form POST). Dynamic number swap is unaffected — it is
   the client tracker's job.
2. **Scaffold with env placeholders** — no real creds yet; integration no-ops
   gracefully until env is filled in Netlify.
3. **All 4 form entry points** wired.
4. **US default** — `country_code = "1"`, phone stripped to digits (server-side).

## Env vars
- `NEXT_PUBLIC_GTM_ID` — public; Google Tag Manager container. The CTM tracker
  (and GA4/Ads) is configured as a TAG INSIDE GTM, not in code.
- `CTM_FORM_REACTOR_ID` — server-only (no NEXT_PUBLIC). FormReactor id.
- `CTM_API_KEY` — server-only. FormReactor key, never sent to the browser.

## Tracking loaded via GTM
All client-side tracking goes through one GTM container (user's choice). The CTM
tracker `t.js` is a GTM tag set to fire on **Consent Initialization / All Pages**
so `window.__ctm.config.sid` / cookie `__ctmid` exist before any form submit.
`getCtmVisitorSid()` reads that sid regardless of how the tracker was loaded.

## Components

### lib/ctm-client.ts (browser)
- `getCtmVisitorSid()` — `window.__ctm.config.sid` → fallback cookie `__ctmid`.
- `CtmSubmission` type (incl. `visitor_sid`), `withVisitorSid(submission)` helper.
- No env, no network call — forms just build a `CtmSubmission` (with visitor_sid)
  and include it as `ctm` in their existing POST body.

### lib/ctm-server.ts (server-only — `import 'server-only'`)
- `sendToCtm(submission)` — builds FormData, appends `visitor_sid`, POSTs to
  `https://api.calltrackingmetrics.com/api/v1/formreactor/{id}?key={key}` using
  `process.env.CTM_FORM_REACTOR_ID` / `CTM_API_KEY` (secret).
  - Field names exactly: `caller_name`, `phone_number` (digits only, server-side),
    `country_code` (default "1"), `email`, `message`, `custom_fields[<k>]`,
    `visitor_sid`. Never sets Content-Type manually.
  - **Best-effort:** internal try/catch, never throws — must not break the API
    response. No-ops when env not configured.
- Called from the 3 API routes AFTER their validation/anti-spam passes, so CTM
  only ever receives legit leads.

### app/layout.tsx — GTM container
`next/script` (afterInteractive) loads the GTM container + `<noscript>` iframe in
the body, rendered only when `NEXT_PUBLIC_GTM_ID` is set. CTM/GA4/Ads tags are
configured inside GTM — no per-tool script in this codebase.

### Form wiring (client builds `ctm`, includes it in the existing API POST)
| Form | File → route | Maps to CTM |
|---|---|---|
| Quote modal | quote-form-modal.tsx → /api/contact | name, phone, email, summary message; custom: project_type, industry, budget, timeline |
| Contact form | contact-form.tsx → /api/contact | name, phone, email, message; custom: company. Server skips honeypot/spam before forwarding. |
| Multi-step (qualify) | forms/form-wrapper.tsx → /api/forms/submit | name, email, phone?; message = answer summary; custom: all answers + lead_score, lead_category |
| Estimator | estimator/software-project-estimator.tsx → /api/estimator/submit | email, phone; message = estimate summary; custom: project_type, company_size, features, timeline, budget, integrations, complexity_score, estimated_range |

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
