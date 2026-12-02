# waithowmuch-frontend

The whole of **WaitHowMuch** on `waithowmuch.com`: a site of business case
studies (URLs and code still say "ideas"), mostly ecommerce and mostly Amazon sellers, each with its
revenue, profit, margin and sources. **One origin**: no `app.*` host, no
separate landing page.

Vite · React 18 · TypeScript · React Router · Tailwind. **No shared package** —
this repo has no dependency on `@ballisticbrands/frontend-shared` and installs
entirely from the public npm registry.

## Config

| | |
|---|---|
| Domain | `waithowmuch.com` (apex, GitHub Pages) |
| API | `https://api.waithowmuch.com` — `src/lib/config.ts` |
| GA4 | `G-0K360RYPPB` (property `553461549`) |
| Clarity | `yfrezqqmrh` |
| Google sign-in | shared OAuth Web client; `https://waithowmuch.com` is on its Authorized JS origins |
| Turnstile | site key in `deploy.yml` (`VITE_TURNSTILE_SITE_KEY`); the secret is on the backend box, shared with SellerConnect |
| Meta pixel | `1079875758342522` — dataset "WaitHowMuch website" in the Dragon Suite portfolio. **Organic only: there is no ad spend and no CAPI.** It is installed so the audience and the event history exist if that changes, which is not something you can backfill |
| Meta Ads | **none, by decision** |

## Two case-study pages: the brand page is current

- **Current: the brand page**, `src/pages/Business2.tsx`, at `/business/<slug>/`, for every slug in
  `src/data/new-brand-page.ts` (TALES, Spite House, Virora, White Mountain). Its tabs come from
  `src/businesses/brand-tabs.mjs`; `npm run tabs -- <slug>` prints which show and why.
- **Previous: the long-form case study**, `src/pages/Business.tsx`, at `/business2/<slug>/` for those brands (noindex),
  and at `/business/<slug>/` for a brand not yet moved. Don't build new work for it.
- New profiles are added to `new-brand-page.ts` when built. The build recipe is in
  `waithowmuch-research/skills/build-ecom-biz-page/SKILL.md`.

## What's here

- `src/lib/api.ts` — the one way this app talks to the backend
- `src/lib/session.ts` — token store, `useSession` over `useSyncExternalStore`
- `src/lib/attribution.ts` — first- and last-touch capture, localStorage
- `src/data/collections.mjs` — the "Data" listings (`/data/…`) and their URLs
- `src/businesses/` — the hand-written case-study prose; figures come from the API
- `src/components/PerformanceChart.tsx` — hand-rolled SVG charts (a chart
  library would cost more than the whole performance budget)
- `scripts/postbuild-spa-routes.mjs` — the prerender
- `BRAND.md` — logo, colour, type and shape: the brand guide

## Analytics: three loaders, one facade, and a deliberate delay

`src/lib/track.ts` is the only place that talks to GA4 or the Meta pixel.
Nothing else calls `gtag` or `fbq` directly, because **the loaders are
deferred** — `main.tsx` holds all three (GA4, Clarity, Meta) until the page is
idle or the visitor interacts, which is worth about 22 points of PSI mobile.

That delay has one consequence worth knowing before you add an event: for the
first moment of a session `window.gtag` and `window.fbq` do not exist. Events
fired from a mount effect — `view_business` on a profile, `sign_up` on the auth
callback — reliably lose that race. `track.ts` therefore **buffers** events and
replays them when the loaders arrive. Call it and forget it; do not "optimise"
the buffer away, and do not move the loaders into `index.html`.

Events currently fired:

| event (GA4) | Meta | when |
|---|---|---|
| `page_view` | `PageView` | hard load, and every client-side route change |
| `view_business` | `ViewContent` | a business profile resolves, once per slug |
| `sign_up` | `CompleteRegistration` | a NEW account only — `isNew` from the API. Params: `method`, `signup_source`, `signup_utm_source`, `signup_utm_campaign`, `signup_utm_content` |
| `login` | — | a returning sign-in |

🚨 `sign_up` is gated on the API's `isNew` flag, not on "we received a
session". Every returning sign-in produces a session too, and counting those is
the standard way this number ends up inflated. The server is the only party
that knows.

### Signup source

Where a signup started — the `/signup` page or the `/login` page — is recorded in two places, from one value (`lib/signup-intent.ts`):

- **The `User` row** — `signupSource`, written
  once on account creation alongside the first-touch UTMs. This is the durable
  record: it survives ad blockers and consent.
- **GA4** — the same value as the `sign_up` param `signup_source`, registered
  as an event-scoped custom dimension (2026-09-16, via the Admin API); `sign_up`
  is a key event. A new event param needs the same registration before GA4
  reports on it.

Values:

| `signupSource` | where |
|---|---|
| `signup_page` | `/signup` (one form; since 2026-11-18 with the two checkboxes below) |
| `signup_page_case_studies` / `signup_page_api` | the two columns of the `/signup` that was live for a few hours on 2026-11-18; still accepted for tabs left open on it |
| `login_page` | `/login` |
| `profile_gate` | the unlock prompt on a business profile (API only) |
| `report_page` | the `/report/` popup (free report request). The store asked for and the plan picked (Free / $99 team verdict) are NOT here: they are a `ReportRequest` row in the API (`GET /v1/admin/report-requests`) and GA4 `report_request` (`plan`, `method`) |

The backend allowlists these (`src/routes/auth.ts`); a new value goes there
first, or the signup is rejected with a 400. The `/signup` copy lives in
`src/data/signup-page.mjs`, shared with the prerender.

### Signup choices (the two checkboxes)

`/signup` has two checkboxes, both ticked by default: "Get early access to
WaitHowMuch API to use with our FREE skills" ("FREE skills" links to the repo
through `api.waithowmuch.com/go/repo?from=signup`, counted as a ReadmeHit with
readme `signup`) and "Get notified on new WaitHowMuch case studies - FREE".
With neither ticked the button and Google are disabled.

- **The `User` row** — `wantsApiAccess` / `wantsCaseStudies`, booleans written
  once on account creation from the attribution blob (magic link and Google).
  NULL = never saw the checkboxes. `wantsCaseStudies` is the case-study mailing
  consent: the backend's `caseStudyRecipientsWhere`
  (`src/lib/signup-choices.ts`) is the one recipient rule.
- **GA4** — `sign_up` carries `signup_wants_api` and
  `signup_wants_case_studies` (`yes`/`no`, from the API's copy of the row, so a
  link opened in another browser still has them) and `signup_choices_changed`
  (`yes` if the visitor toggled a box at all; this browser only). All three are
  event-scoped custom dimensions, registered 2026-11-18.

### Signup campaign (UTMs)

`lib/attribution.ts` keeps two records in localStorage: **first touch** (the
first page ever landed on: UTMs, click ids, referrer, landing page) and **last
touch** (the UTMs of the most recent hard load that had any). Both go to the
API with the signup and land on the `User` row: `utmSource`… and
`lastUtmSource`…, written once, on account creation. Last touch exists because
first touch alone credits a returning visitor to whatever brought them the
first time.

The API returns the campaign with `isNew` (`touch`: last touch, else first,
read from the User row), and `sign_up` carries it as `signup_utm_source`,
`signup_utm_campaign` and `signup_utm_content` (event-scoped custom dimensions,
registered 2026-11-18). It comes from the server because a magic link is often
opened in another browser, and the email click starts a new GA4 session whose
own source is the mail client.

The skills repo README sends `/signup/?utm_source=github&utm_medium=readme&utm_campaign=whm-skills&utm_content=whm-key`
(through `api.waithowmuch.com/go/whm-key`). The page does not change with the
UTMs: everyone sees the same form.

Verify it for real, in a browser, against the built site:

```bash
npm run build
npx serve dist -l 4178          # NOT `serve -s` — see below
npm run verify:tracking
```

⚠️ **`serve -s` will lie to you.** The `-s` flag rewrites every route to
`index.html`, so the prerendered files this repo works so hard to produce are
never served and every route looks like an identical contentless shell. Serve
`dist` plainly; the prerender writes real directories.

## 🚨 The prerender is not optional

A client-rendered SPA that ships an identical contentless shell on every URL
gets indexed as duplicates, and on a sibling product held Google Ads Quality
Score at 1–3/10 for four days of paid traffic. **Speed tests do not catch it** —
Lighthouse runs JavaScript and sees a fine page.

`postbuild-spa-routes.mjs` writes real static HTML per route, built from the
**live API** and `src/businesses/`, and **fails the build** if `/about/`,
`/how-we-research/`, `/business-attributes/`, `/data/more-ideas/` or any
business page falls under 120 crawler-visible words. Business sections and the
other `/data/` listings only warn; `/`, auth and legal pages are exempt. Raise that threshold; never lower it to
make a build pass.

Because the copy comes from the API, published content only reaches the static
HTML on a build — hence the nightly `schedule:` in the deploy workflow.

## Verify a deploy

```bash
curl -s https://waithowmuch.com/ | wc -c            # differs per route
curl -s https://waithowmuch.com/business/<slug>/ | grep -ci "<slug>"   # > 0
```

## Known placeholders

- **The home page (`/`) is a placeholder.** Its static HTML is two lines and a
  link, which is why it is exempt from the word-count guard.
