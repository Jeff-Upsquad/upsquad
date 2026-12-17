# Agent Instructions & Project Memory

You are working on the UpSquad codebase within the **WAT framework** (Workflows, Agents, Tools).

## 1. Workflows (SOPs in `workflows/`)
Always consult and follow the relevant SOP in `workflows/`:
- [`workflows/deploy.md`](workflows/deploy.md) — VPS architecture, deployment process (`bash tools/deploy.sh`), and environment gotchas.
- [`workflows/landing-pages.md`](workflows/landing-pages.md) — Canonical slug-to-URL mappings, video embed behavior (`HeroMedia`), and admin preview routing.
- [`workflows/test-handoff.md`](workflows/test-handoff.md) — Standard test handoff format.
- [`workflows/cu.md`](workflows/cu.md) — Cleanup after CMPD (remove merged worktrees, delete branches, stop the local dev server, prune VPS images).

## 2. Local-First Build — Deploy ONLY on `cmpd`
**Hard gate.** The default end state of every task is a *local* build with a *localhost* link. Production is never touched on your own initiative.

- **Default (every task):** make the change, build/run it locally, and hand off a `http://localhost:...` link.
  - Marketing site (Next.js dev): `npm run dev --prefix client` → `http://localhost:3000`
  - Admin + API (Express): `npm run dev --prefix server` → `http://localhost:3100` (`/admin/login`)
  - Or both at once from the repo root: `npm run dev`
  - Verify the production build too: `npm run build --prefix client`
- **Never do these unless the user explicitly types `cmpd`:** run `bash tools/deploy.sh`, push to `origin/main` for the purpose of deploying, SSH to the VPS (`72.61.245.97`), restart/rebuild Docker containers, or change `/opt/upsquad`.
- **`cmpd` = the deploy command.** When the user says `cmpd` (and only then): commit + push, run `bash tools/deploy.sh`, then deliver the production test handoff from `workflows/test-handoff.md`.
- If a change would only be verifiable in production, say so and ask for `cmpd` instead of deploying.
- Handoffs for local builds still follow the test-handoff template, with the localhost URL in the `📍 Where:` line.

## 3. Automatic Test Handoff Rule
Whenever a deploy completes (`tools/deploy.sh`) or a localhost/preview URL is provided, **automatically** format your handoff using the `workflows/test-handoff.md` template without waiting to be asked:

```
✅ Deployed — here's what to test:

📍 Where: https://upsquadconnect.com/<route>

What changed:
- <user-visible behavior>

How to test:
1. <step>
2. <what they should see>
```

## 4. Landing Page & Media Conventions
- **Canonical Slugs**:
  - Customer Creative: `get-started` $\rightarrow$ `/customers/designers-and-video-editors/`
  - Customer Accountant: `accountant-subscription` $\rightarrow$ `/customers/accountant-subscription/`
  - Customer General: `customer-general` / `customers` $\rightarrow$ `/customers/`
  - Talent Creative: `partner-program` $\rightarrow$ `/partner-program/designer-and-video-editor/`
  - Talent Accountant: `partnerprogram-accountant` / `partner-program-accountant` $\rightarrow$ `/partner-program/accountant/`
  - Talent Sales: `partner-program-sales` / `sales` $\rightarrow$ `/partner-program/sales/`
  - Talent General: `partner-program-general` / `general` $\rightarrow$ `/partner-program/general/`
  - Agency: `partner-program-agency` / `agency` $\rightarrow$ `/partner-program/agency/`
- **Dynamic Fetching**: Never hardcode video URLs (like `mov_bbb.mp4`). Always fetch from `/api/v1/landing-pages/:slug` and coordinate with `useLanguageGate`.
- **Squad Clips (`clips.squadhub.in`)**: When no static poster exists, `HeroMedia` mounts the embed in preview mode (`autoplay=false`, `pointer-events-none`) with the play button overlay on top, ensuring video thumbnails are visible. The Squad Clips player cannot be remote-started (ignores autoplay params, no player API), so on single-video pages (`needsGate={false}`) the embed mounts fully interactive with no overlay — one click on the player's own play button starts playback.
- **Admin Redirects**: All slugs must be registered in `LP_REDIRECTS` (`server/index.js`) so the admin "Preview" link always opens the canonical public URL.

## 5. Notion Filing Preference
- For future Notion saves, if a matching project page exists under **Second Brain → Business**, save under that project page. Search and confirm its location first.
- UpSquad notes belong under **Second Brain → Business → upsquad** (page ID: `36a0ebd6-ba04-4199-ae18-736021816563`).
