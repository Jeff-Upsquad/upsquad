# Landing Pages & Video Management

## Overview
Manage hero content (titles, descriptions, and per-language explainer video/audio links) for both customer subscriptions and talent partner programs on UpSquad.

---

## Architecture & Data Flow

1. **Admin Panel** (`/admin/landing-pages`):
   - Admin manages hero copy and per-language media in SQLite table `landing_pages` and `landing_page_languages`.
   - Media URLs accept direct MP4 links, YouTube, Vimeo, Loom, or Squad Clips (`clips.squadhub.in/share/<id>` or `/embed/<id>`).
2. **Public API** (`/api/v1/landing-pages/:slug`):
   - Returns JSON containing slug, title, description, default language code, and language array with resolved URLs.
3. **Client Frontend** (`client/src/pages/`):
   - Uses `fetch('/api/v1/landing-pages/<slug>')` on mount.
   - Uses `useLanguageGate({ slug, languages, defaultLanguageCode })` to manage language preference in localStorage and play gating.
   - Renders `<HeroMedia videoUrl={selected?.videoUrl} autoPlay={pendingPlay} onRequestGate={requestPlay} />`.
   - Renders `<LanguageGate>` modal whenever more than one language exists.

---

## Canonical Slug & Route Mapping

Always keep this mapping in sync across `client/src/pages/`, `server/index.js` (`LP_REDIRECTS`), and `server/lib/db.js` (`seed()`):

| Admin Slug | Audience | Page Component | Public URL |
|---|---|---|---|
| `get-started` | Customers | `LandingPage.jsx` | `/customers/designers-and-video-editors/` |
| `accountant-subscription` | Customers | `AccountantSubscription.jsx` | `/customers/accountant-subscription-overview/` |
| `accountant-subscription-explainer` | Customers (Accountant explainer) | `AccountantSubscriptionExplainer.jsx` | `/customers/accountant-subscription-explainer/` |
| `designer-editor-subscription-explainer` | Customers (Creative explainer) | `DesignerEditorSubscriptionExplainer.jsx` | `/customers/designer-editor-subscription-explainer/` |
| `creative-services-explainer` | Customers (Subscribe, Assign, Hire) | `CreativeServicesExplainer.jsx` | `/customers/creative-services-explainer/` |
| `business-collaboration-program` | Customers (Free collaboration offer) | `BusinessCollaboration.jsx` | `/customers/business-collaboration-program/` |
| `customer-general` / `customers` | Customers (All Services) | `CustomerLandingPage.jsx` | `/customers/` |
| `partner-program` | Talent (Creatives) | `PartnerProgram.jsx` | `/partner-program/designer-and-video-editor/` |
| `partner-program` (shared) | Talent (Program explainer) | `PartnerProgramExplainer.jsx` | `/partner-program/explainer/` |
| `partnerprogram-accountant` / `partner-program-accountant` | Talent (Accountants) | `AccountantPartnerProgram.jsx` | `/partner-program/accountant/` |
| `partner-program-sales` / `sales` | Talent (Sales) | `SalesPartnerProgram.jsx` | `/partner-program/sales/` |
| `partner-program-social-media-creators` / `social-media-creators` | Talent (Social Media Creators) | `SocialMediaCreatorProgram.jsx` | `/partner-program/social-media-creators/` |
| `partner-program-general` / `general` | Talent (General) | `GeneralPartnerProgram.jsx` | `/partner-program/general/` |
| `partner-program-agency` / `agency` | Agencies | `AgencyPartnerProgram.jsx` | `/partner-program/agency/` |

---

## Gotchas & Rules

1. **Never hardcode placeholder videos in page components**:
   - Components must never hardcode sample video URLs (e.g. `mov_bbb.mp4`). Always fetch from `/api/v1/landing-pages/:slug` and render via `selected?.videoUrl`.
   - For new landing pages, provide fallback slug resolution if naming differences are possible (e.g. `partnerprogram-accountant` vs `partner-program-accountant`).
2. **Squad Clips (`clips.squadhub.in`) Embeds**:
   - Squad Clips share URLs are iframe players, not direct MP4s.
   - `HeroMedia` normalizes both `/share/<id>` and `/embed/<id>` to `/embed/<id>`.
   - Because Squad Clips does not have a static unauthenticated poster CDN URL, `HeroMedia` mounts the iframe in preview mode (`autoplay=false`, `pointer-events-none`) so the player's native thumbnail renders rather than an empty black box.
   - The Squad Clips player ignores `autoplay` query params and exposes no player API, so the wrapper can never remote-start it — a click only starts the video when it lands on the player's own play button.
   - Single-video pages (`needsGate={false}`): `HeroMedia` mounts the embed fully interactive with no overlay, so one click on the player's own play button starts playback.
   - Multi-language pages (`needsGate={true}`): the custom Play button and `onRequestGate` overlay sit on top with `pointer-events-auto`, so clicking Play checks the language gate first; after a language is picked the embed mounts interactive (paused — Squad Clips cannot autoplay) and the visitor starts it with the player's own button.
3. **Admin "Preview" Links**:
   - In `server/index.js`, `LP_REDIRECTS` intercepts `/lp/:slug` and 301-redirects to the canonical public URL. Any new landing page slug must be registered in `LP_REDIRECTS` so the admin "Preview" link never falls through to the homepage.
4. **Deploying Changes**:
   - **Never run `npm run build --prefix client` while the `:3000` dev server is running.** It invalidates the dev server's chunk manifest: pages return 200 but every `_next/...` asset 404s and the page renders blank. Stop the dev server first, build, then start it again with a clean `.next`.
   - The marketing frontend is a Next.js static export compiled inside Docker during `npm run build --prefix client`.
   - Any client-side component or routing changes require CMPD:
     1. Commit to `main`
     2. Push to `origin/main`
     3. Run `bash tools/deploy.sh`
     4. Provide a Test Handoff summary per `workflows/test-handoff.md`.

## Accountant Subscription Explainer Page

- Canonical page: `/customers/accountant-subscription-explainer/`; API/admin slug: `accountant-subscription-explainer`. Presents the accountant-subscription explainer script section by section; the main `/customers/accountant-subscription-overview/` page has moved to the overview URL. The former public path redirects permanently to this explainer.
- The hero is `LedgerHero.jsx` (styles: `components/accountant/ledger-hero.css`, imported by the route page, scoped `.lh-`). It pairs the admin hero copy with a tilted "A month, handled" statement card: the work included in a month (books, GST, payroll, reports), hours logged, the monthly cost, and the real `HeroMedia` explainer player inside the card (the language gate still opens from its own play button). A rotating stamp sits on the card corner. Keep the hero functional contract intact — `heroTitle`/`heroDescription` come from the admin, the video goes through `useLanguageGate` + `HeroMedia`, and the primary CTA points at `#buy-subscription`. The card's example figures are illustrative; it is labelled "Example".
- Right below the hero, `AccountantPlusSuite.jsx` states what the subscription actually is in one card: a human accountant on the left, the accounting suite on the right (SquadBooks + add-on apps), joined by a "+", under an "Included in your subscription" header. The card's footer carries the "already using your own software?" line, which links to `#your-software` — the `SoftwareAndAi.jsx` block that explains working in a customer's own software in detail. The footer is the summary and that block is the detail; update both if the offer changes.
- Hero copy and per-language videos are edited under this slug in the admin. Until videos are uploaded under this slug, the page reuses the `accountant-subscription` slug's per-language videos client-side, so the hero player works on day one.

### Accountant explainer payment flow

- Hero and closing “Choose your subscription plan” links scroll to `#buy-subscription`.
- The form collects only contact person name, business name, email, and phone, horizontally on desktop. The plan selector offers Starter (₹5,000/month, for businesses with revenue below ₹10 lakh per annum) and Basic (₹10,000/month, for revenue above ₹10 lakh per annum) — the plan tiers are set by annual revenue, not by hours of work. Plan metadata lives in `client/src/data/accountantPlans.js`. Its buy button opens a Cashfree hosted payment link for the selected plan’s first month.
- `POST /api/v1/accountant-subscription-checkout` creates the contact request and payment record, then creates/reuses a Cashfree link. Prices are resolved server-side from the selected plan; client amounts are ignored. Retries with the same checkout ID reuse the same payment and reject a changed plan. Existing ₹5,000 checkouts remain valid.
- Cashfree uses the UpSquad merchant credentials shared with SquadBooks (`CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_ENV=live`, server-only). No credentials belong in the browser or repository.
- Return URL: `/api/v1/accountant-subscription-payments/:id/return`. The browser returns to this explainer and checks `/api/v1/accountant-subscription-payments/:id`. Only a server-verified Cashfree `PAID` link for the matching ID, INR currency and full saved checkout amount marks the record paid. Browser query parameters are never payment proof.
- Signed webhook endpoint: `/api/webhooks/cashfree-accountant`. The link includes this notify URL, and valid events trigger server-side reconciliation. A customer who closes checkout can later continue the same payment from the return page.
- The existing `/offer/accountant/` page retains its Razorpay payment flow.
- Admin submissions: sign in at `/admin/login`, then open **Subscriptions** (`/admin/subscription-requests`). Existing and future accountant contact requests appear automatically, including checkouts that were not completed. Search covers contact person, business, email and phone; payment filters and 50-row pagination are available. The filtered summary shows submission count, paid count and payments received.
- Each request has a detail page with all four contact fields, payment status, amount, Cashfree link reference and paid date (IST). **Check Cashfree payment status** reconciles the saved payment against Cashfree without creating a payment or charging the customer. This action requires the admin session and a session-bound CSRF token; there is no manual “mark paid” action.
- Admin view checks: `node --test tests/admin-accountant-submissions.test.mjs` uses isolated fixture data to cover authentication, private-page caching, escaped contact text, search/filter/pagination, payment refresh and gateway failures.
- Payment checks: `node --test tests/accountant-payments.test.mjs` uses an isolated database and a mocked gateway. Live checks may create a temporary link with test contact details and cancel it; do not complete a real payment on the user's behalf.

## Designer & Video Editor Subscription Explainer Page

- Canonical page: `/customers/designer-editor-subscription-explainer/`; API/admin slug: `designer-editor-subscription-explainer`. Presents the fixed-plans subscription explainer script section by section; it is separate from the availability-plans page at `/customers/designers-and-video-editors/`.
- Hero copy and per-language videos are edited under this slug in the admin. There is deliberately no video fallback: until a video is uploaded under this slug, the hero shows the SquadHub process summary card instead of a player. Plan names and prices come from the explainer script (`client/src/data/designerEditorExplainer.js`), not from the availability plans in `data/pricing.js`.
- The page's single CTA is WhatsApp to the business line, prefilled message tagged `(Fixed Plans)`.

## Creative Services Explainer Page

- Canonical page: `/customers/creative-services-explainer/`; API/admin slug: `creative-services-explainer`. Covers Subscribe, Assign, Hire, hourly plans (1, 2, 4, 6, or 8 hours/day), output-based subscriptions, and SquadHub/Squad Manager support.
- Hero copy and per-language videos remain admin-managed under this slug. There is no fallback to another page's videos. Until a video is added, the hero shows an explainer-video coming-soon placeholder. Video settings belong only to this page and are not inherited from the original creative page. On localhost, the selected video opens in a new tab because Squad Clips blocks localhost embeds; production uses the embedded player and existing language gate.
- The information-only enquiry form posts to `POST /api/v1/creative-enquiries`. It validates contact details, role, service, daily hours when relevant, and requirements. No payment gateway is invoked.
- Enquiries are saved in `subscription_requests` with a `creative-` plan prefix and are visible in the authenticated **Creative enquiries** inbox at `/admin/creative-enquiries`. The accountant inbox is separate.

## Business Collaboration Program Page

- Canonical page: `/customers/business-collaboration-program/`; API/admin slug: `business-collaboration-program` (aliases `business-collaboration`, `collaboration`). Offer page: the accountant subscription, SquadBooks, Squad Payroll, and SquadBooks Inventory free for 1–3 months in exchange for one Instagram Reel published as a collaboration post with UpSquad.
- Hero title, description, and per-language videos are admin-managed under this slug. The hero's receipt graphic is fixed; a video section below the hero uses `HeroMedia` and `useLanguageGate`. Until a video is configured, it shows a coming-soon placeholder. Only languages with a video URL appear in the picker. Copy for the rest of the page lives in `client/src/data/collaboration.js`.
- All CTAs point to WhatsApp `919995266385`. The closing form composes a prefilled WhatsApp message client-side — nothing is submitted to the server.
- Because the offer is time-bound, update or retire the page (and this row) when the program closes.
- The hero shows a prominent callout under the two CTAs (copy: `revenueCallout` in `collaboration.js`): businesses with revenue below ₹5 lakh a year can continue using the accounting apps — free — even after the collaboration ends.

## SquadBooks Landing Page

- Canonical page: `/squadbooks/`; the page component is `client/src/components/squadsuite/AccountingSuiteLanding.jsx` and all of its styles are scoped under `.sb-` in `client/src/app/squadbooks/accounting-suite.css`. It is a standalone App Router route (`client/src/app/squadbooks/`), not an admin landing page: no database slug and no hero video.
- Right below the hero (before the pinned `CoreScene`), the `#accountant` section is the subscription cross-sell on a product page: a human-accountant card next to a suite card (SquadBooks as the core, add-on apps as chips), followed by an "Already on your own accounting software?" strip with a WhatsApp CTA. Copy lives in `HUMAN_POINTS` / `SUITE_ADDONS` in the component; styles are `.sb-human*` and `.sb-byo`. The nav link "The accountant" points here.
- The add-on chips must stay consistent with `APPS` in the same file — add or remove an app there and in `SUITE_ADDONS` together.


## Partner Program Explainer Page

- Canonical page: `/partner-program/explainer/`; the deck is a static slide component (`client/src/components/partner-program-explainer/`), not a `client/src/pages/` landing page.
- The hero's introduction video reads the shared `partner-program` landing page through `fetchLandingPage('partner-program')`, so it is managed in the existing admin under that slug (per-language Video URL or upload) and stays in sync with `/partner-program/designer-and-video-editor/`.
- `HeroVideo.jsx` renders below the hero copy and entry buttons. Play opens the explainer-styled language picker whenever more than one language has a video; only languages with a URL are listed. The picker is portaled into `.ppe-root` (so the Geist font and `ppe-` styles apply above the fixed bar), traps focus, locks body scroll, and closes on Escape or backdrop click. Selecting a language remembers it in localStorage and swaps the player to that cut.
- The video section is hidden in Present mode (`.ppe-stage .ppe-video`) so the opening slide stays a one-screen beat. Until a video is available, the hero shows a coming-soon placeholder.
- One list drives both layouts: `client/src/data/partnerProgramExplainer.js` (`SLIDES`). One entry = one page section = one deck slide. `kind` picks the layout (`hero`, `how`, `modes`, `hourly`, `output`, `assignment`, `squads`, `payments`, `jobs`, `part-time`, `join`) inside `client/src/components/partner-program-explainer/PartnerProgramExplainer.jsx`.
- Slide order mirrors the old `/partner-program/general/` page: hero → how it works (what you get / what UpSquad handles) → two work modes → hourly plans → output-based work → assignments → six squads and roles → payments → jobs → part-time → join. The `how` slide's "Your own virtual office hours" button opens `VirtualHoursModal.jsx` (scoped `.ppe-modal` / `.ppe-vh` styles); the popup traps focus, locks background scroll, and stops key events so the deck's arrow/Escape shortcuts do not fire while it is open.
- The `squads` slide reads the six squads from `client/src/data/squads.js` and their open/waitlist state from `PARTNER_SQUAD_MODE`; update that map when a squad opens or closes. Open squads link to their partner page via `SQUAD_PARTNER_PAGES`, marketing falls back to the general signup URL.
- The top-right toggle switches between the scrolling **Page** view and the full-screen **Present** stage. Keyboard: `P` toggles, `←`/`→`/`Space` move, `Home`/`End` jump, `Esc` exits. `#present` in the URL opens straight into the deck, and exiting restores the reader to the section the deck was showing.
- Slides are built in steps: elements tagged `<Build at={n}>` stay hidden until the presenter clicks (or presses `→`/`Space`), then fade/blur in with a small stagger. Clicks on buttons, links and the plan pickers do not advance the deck. Each slide's `builds` count in `SLIDES` must match its highest `at={n}`; `builds: 0` means a one-beat slide. Clicking back (`←`) unwinds the current slide first, then returns to the previous slide fully built.
- Payout figures in `HOURLY_PLANS` are indicative, mirror the plans on `/partner-program/general/`, and are labelled as indicative in the page copy — update both places if pricing changes.
- Payout timing lives on the `payments` slide (client → UpSquad → partner, work this month / cleared next month). Keep it consistent with the hourly, assignment and Get started copy if the payout cycle changes.
- Jobs placement fees (₹3,000 for salaries below ₹20,000, ₹5,000 above; payable after the first salary in one go or as ₹1,000 EMIs) live in the `jobs` slide data — update them with any fee change.
- Styles are scoped under `.ppe-` in `partner-explainer.css` and use the Geist typeface from this route's `next/font/local`, matching the `/squadbooks/` visual language.
- The page is deliberately not linked from site navigation. Share the URL directly when presenting to candidates.

## Social Media Creator Page

- Canonical page: `/partner-program/social-media-creators/`; API/admin slug: `partner-program-social-media-creators`.
- Edit the hero title, description, and per-language videos in the existing landing page admin. The page is seeded on server startup without overwriting existing edits.
- Only languages with a video URL appear in the player language picker. Until videos are configured, the page shows a non-interactive introduction placeholder.
- Signup uses the dedicated SquadHire creator form at `https://squadhire.upsquadconnect.com/signup/social-media-creators`, through the `social-media-creators` partner CTA mapping.
- Brand Promotion Video and Creative Brand Promotion Video are available now. Channel Sponsor and Content Creator are marked coming soon.

## SquadHire demo (talent walkthrough)

- Canonical page: `/partner-program/squadhire-demo/`. A self-contained, dummy-data click-through for talent meetings: the sign-up flow (Jobs / Partner Program / Both), then the talent module (basic profile, job profiles, opportunities, and job offers with accept / decline / negotiate).
- No backend, no Supabase and no real account: everything lives in `client/src/data/squadHireDemo.js`, and the "Restart demo" control resets the state. The demo also resumes after a page refresh: its full state (stage, screen, profile, offers, negotiations) is kept in `sessionStorage` for that tab, restored behind a `ready` gate, and cleared by Restart. The sign-up mirrors the live SquadHire flow: the 2-step intent/squads picker (`/signup/talent`, search + accordion squads + primary category) then the 6-chapter application (mobile verification → personal details → location → practice → portfolio → account setup) with the real `CreativeLeadForm` fields (Name/Age/Gender, Country/State/District, professional summary + years, portfolio link, account setup), ending inside the demo module.
- Access mirrors the real product: **Both** unlocks Jobs and partner work, **Partner Program only** starts `pending` (partner modules stay locked until "Simulate approval"), **Jobs only** hides the partner modules.
- The offer lifecycle matches the real product: sent → negotiating → one final counteroffer → accepted / declined, with the activity thread on the offer page. The business reply after a counteroffer is simulated on a short timer.
- Visuals mirror the real talent module in `~/Profiles/frontend/src` (60px white navbar, 240px sidebar with all 12 modules in the real order, `#F5F5F6` canvas, onboarding stage strip, hero cards with the black-bordered eyebrow pill and yellow highlight, `btn-iridescent` page CTAs, black primary buttons, ring badges, 12-section rail on the Basic Profile). Opportunities follow `TalentOpportunities` (All / Subscriptions / Assignments / Bidding / Responded / Closed tabs, brand-tile cards, price footers); the Job Openings screen carries the real 10-tab funnel (New → Placed) with the Job preferences card, tinted job cards (Apply / Decline / View details) and a job detail page with stages, plus the Offer tab showing the offers; an opportunity card opens the opportunity detail page, rebuilt against the real `TalentOpportunityDetail` + `SubscriptionCardContent` (`hideIdentity`, `polishedSections`): brand-hashed tinted header with the Type / Plan facts strip, Work commitment / Deliverables / Payment cards, then the bordered Working days + About the client + Location & language (tick/cross chips) + Additional requirements block, and the Your offer rail (sticky on desktop, fixed action bar on phones) with Decline / Bid-or-Counter-offer / Accept, the bid opening an amount modal; the offer page follows `OfferLetterView` (header with Effective / Join by / Offer valid till, Compensation table, letter sections + signatory, response bar, thread). If the real UI changes, check those components before restyling the demo.
