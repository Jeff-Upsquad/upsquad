"""
tools/scrape_single_site.py

Scrapes a single URL and returns clean text content or raw HTML.

Usage:
    python tools/scrape_single_site.py --url "https://example.com" [--raw] [--out .tmp/output.txt]

Arguments:
    --url   Required. The URL to scrape.
    --raw   Optional. Output raw HTML instead of clean text.
    --out   Optional. Write output to file instead of stdout.

Exit codes:
    0 = success
    1 = error (printed to stderr)
"""

import argparse
import sys
import requests
from bs4 import BeautifulSoup


def scrape(url: str, raw: bool = False) -> str:
    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/120.0.0.0 Safari/537.36"
        )
    }

    response = requests.get(url, headers=headers, timeout=15)
    response.raise_for_status()

    if raw:
        return response.text

    soup = BeautifulSoup(response.text, "html.parser")

    # Remove noise
    for tag in soup(["script", "style", "nav", "footer", "header", "noscript"]):
        tag.decompose()

    text = soup.get_text(separator="\n")
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description="Scrape a single web page")
    parser.add_argument("--url", required=True, help="URL to scrape")
    parser.add_argument("--raw", action="store_true", help="Return raw HTML")
    parser.add_argument("--out", help="Output file path (default: stdout)")
    args = parser.parse_args()

    try:
        content = scrape(args.url, raw=args.raw)
    except requests.HTTPError as e:
        print(f"HTTP error: {e}", file=sys.stderr)
        sys.exit(1)
    except requests.RequestException as e:
        print(f"Request failed: {e}", file=sys.stderr)
        sys.exit(1)

    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Saved to {args.out}")
    else:
        print(content)


if __name__ == "__main__":
    main()
