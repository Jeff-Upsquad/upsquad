# Test Handoff — "Here's what to test"

## Objective
Whenever something becomes testable, hand it off with a short, plain-language summary of **what changed** and **how to test it**. No file paths. Describe what the user can see. The user should never have to dig through the diff or guess what to click.

## When to Run
Automatically, without being asked, after:

1. **CMPD** (commit → merge → push → deploy)
2. **A localhost link** is given — any `http://localhost:<port>` URL handed to the user
3. **A deploy** finishes (`tools/deploy.sh`)

## Surfaces
- Site: https://upsquadconnect.com
- Admin: https://upsquadconnect.com/admin/login
- Local site: http://localhost:3000 (Next) — from the repo root, `npm run dev`. If port 3000 is taken by another project, start the client explicitly with `npx next dev -p 3001` from `client/`.
- Local API: http://localhost:3100 (Express)
- Key pages: `/pricing`, `/pricing-classic`, home (`/`), partner programs under `/partner-program/...`

## Output Format

Lead with where to go, then what to check.

```
✅ Deployed — here's what to test:

📍 Where: https://upsquadconnect.com/<route>

What changed:
- <user-visible behavior, one plain sentence each>

How to test:
1. <concrete step the user takes>
2. <what they should see if it worked>

Heads up (only if relevant):
- <hard refresh needed, only affects X page, etc.>
```

For localhost, use `🔗 Running locally — here's what to test:` and the exact URL.

## Notes
- Cover everything that shipped in the deploy range, not only this session's commits.
- If a hard refresh is needed, say so.
- **Port conflicts are common on this machine.** Other projects often hold port 3000. Check `lsof -i :3000 -sTCP:LISTEN` before assuming the UpSquad server is up, and pick a free port rather than killing other projects' servers.
- Map technical changes to user-visible behavior. "Extracted squads data into shared module" → "Products listed on the pricing page now come from the same source as the home page squad cards."
- This is a reporting step, not a gate — it runs after the work is done and successful.
- If something shipped but couldn't be runtime-verified, say so plainly.
