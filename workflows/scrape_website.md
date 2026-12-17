# Workflow: Scrape Website

## Objective
Extract text content or raw HTML from a single web page for further processing.

## Required Inputs
- `url` — The full URL to scrape (e.g., `https://example.com/page`)

## Optional Inputs
- `--raw` — Return raw HTML instead of clean text (use when structure matters)
- `--out` — File path to write output (default: stdout, recommend `.tmp/scraped.txt`)

## Tool
`tools/scrape_single_site.py`

## Steps
1. Confirm the URL is accessible (not behind a login wall or CAPTCHA)
2. Run the tool:
   ```bash
   python tools/scrape_single_site.py --url "<URL>" --out .tmp/scraped.txt
   ```
3. Check `.tmp/scraped.txt` for content quality
4. Pass the output to the next step in your workflow (summarize, extract, transform, etc.)

## Expected Output
- Clean plain text with scripts, styles, nav, and footers removed
- Or raw HTML if `--raw` was passed

## Edge Cases & Known Constraints

| Situation | What to do |
|---|---|
| 403 / 401 response | Page requires auth — cannot scrape without credentials |
| 429 Too Many Requests | Rate limited — wait and retry, or use a proxy |
| JS-rendered content | `requests` doesn't execute JS — switch to a Playwright-based tool |
| Paywall / login wall | Content is gated — scraping will return the login page, not content |
| Timeout | Try again; if persistent, increase `--timeout` in the script |

## Notes
- Output goes to `.tmp/` — it's disposable and not committed to git
- If the page is paginated, run the tool once per page URL
- For bulk scraping (multiple URLs), create `tools/scrape_bulk.py`
