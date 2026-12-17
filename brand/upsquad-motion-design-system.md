# UpSquad — Motion Graphics Design System

> Brief for an AI video editor. Follow these rules for every title, caption, lower third, transition and end card. When unsure, choose the **simpler, more monochrome** option.

---

## 1. Brand in one line

**Monochrome, editorial, confident, with one bright yellow spark.**
Black and white do almost all the work. Pale yellow `#FFFF99` is the only color, used sparingly as a highlight, never as wallpaper.

**Feel:** clean, premium, slightly playful. Think a printed magazine that moves, not a tech-startup gradient ad.

**Never:** rainbow gradients, purple/blue "AI glow", neon, lens flares, 3D chrome text, glitch effects, stock "corporate" swooshes, emoji rain.

---

## 2. Color

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0A0A0A` | Primary text on light, dark backgrounds, logo signboard |
| `black` | `#000000` | Deepest backgrounds, letterbox bars |
| `paper` | `#FFFFFF` | Primary light background, text on dark |
| `page` | `#FAFAFA` | Default full-frame light background |
| `stone` | `#F5F5F2` | Secondary panels / cards on light (warm off-white) |
| `graphite` | `#525252` | Secondary text on light |
| `ash` | `#A3A3A3` | Muted text, timestamps, dividers on light |
| `card-dark` | `#141414` | Panels / cards on dark |
| `panel-dark` | `#1A1A1A` | Secondary panels on dark |
| `text-dark` | `#EDEDED` | Primary text on dark (softer than pure white for long reads) |
| `text-dark-2` | `#A1A1A1` | Secondary text on dark |
| **`accent`** | **`#FFFF99`** | **The only color.** Highlights, underline swipes, dots, key word fills, CTA buttons |

### Color rules
- **Ratio:** ~70% neutral background, ~25% ink/white type, **≤5% accent** per frame.
- **Text on accent is always `#0A0A0A` black.** Never white on yellow (unreadable).
- Accent on light backgrounds works as a **filled shape behind black text** (highlighter style), not as yellow text on white (too faint).
- Accent on dark backgrounds can be used as **text, dot, or line** — it pops.
- Accent glow (dark scenes only): `0 0 8px rgba(255,255,153,0.75)` — small, never a big bloom.
- One accent moment per shot. If two things are yellow, remove one.

---

## 3. Typography

| Role | Font | Weight | Tracking | Line height | Case |
|---|---|---|---|---|---|
| **Display / hero title** | Plus Jakarta Sans | 800 ExtraBold | −3% | 1.0 | Sentence case |
| **Headline** | Plus Jakarta Sans | 800 | −2.5% | 1.05 | Sentence case |
| **Subhead** | Plus Jakarta Sans | 700 Bold | −2% | 1.15 | Sentence case |
| **Body / captions** | Inter | 400–500 | 0 | 1.5 | Sentence case |
| **Labels / kickers / data** | Sometype Mono | 500 | **+14% to +18%** | 1.5 | **UPPERCASE** |

All three are free on Google Fonts.
Fallbacks if unavailable: Plus Jakarta Sans → Inter → Helvetica Neue; Sometype Mono → JetBrains Mono → Menlo.

### Type sizes for video (1080p reference; scale proportionally for 4K / vertical)

| Role | 16:9 (1920×1080) | 9:16 (1080×1920) |
|---|---|---|
| Hero title | 120–160 px | 110–140 px |
| Headline | 80–96 px | 80–96 px |
| Subhead | 48–56 px | 52–60 px |
| Caption / subtitle | 40–48 px | 52–64 px |
| Mono label / kicker | 22–26 px | 28–32 px |

### Typography rules
- Headlines are **tight and heavy**. Negative tracking is part of the look; don't open it up.
- Max **6–8 words** per title card. Break long lines manually, keep a strong left edge.
- **Left-aligned by default.** Center only for single-word or end-card moments.
- A mono UPPERCASE kicker above a headline is the signature pairing:
  ```
  FOR GROWING TEAMS            ← Sometype Mono, 24px, +18%, #525252
  Hire your squad in days.     ← Plus Jakarta Sans 800, 96px, −3%, #0A0A0A
  ```
- Emphasize one key word by putting an **accent highlighter bar** behind it (see §6), never by changing font or color of the text itself.
- No italics, no outlines/strokes on text, no drop shadows on text.

---

## 4. Layout & composition

- **Safe margins:** 8% of frame width on all sides (≈150 px at 1920 wide). Vertical video: 8% sides, 12% top, 18% bottom (platform UI).
- **Grid:** 12 columns on 16:9, 6 columns on 9:16. Text blocks span max 7 of 12 columns.
- **Spacing unit:** 8 px. Use multiples: 16, 24, 32, 48, 64, 96.
- **Generous whitespace.** If a frame feels full, it is too full.
- Prefer **asymmetric** layouts: text block lower-left, footage/visual upper-right.

---

## 5. Shapes, surfaces & depth

| Element | Spec |
|---|---|
| Corner radius — cards/panels | 24 px (large), 16 px (medium) |
| Corner radius — buttons/pills/tags | Fully rounded (pill) |
| Corner radius — small chips | 12 px |
| Borders | 2 px solid, `#0A0A0A` on light or `#FFFFFF` on dark |
| Card shadow (soft) | `0 10px 30px -12px rgba(0,0,0,0.22)` |
| Card shadow (lifted) | `0 18px 44px -18px rgba(0,0,0,0.28)` |
| Dots / bullets | Solid circles, accent `#FFFF99` |

- Shadows are **soft and downward only**, black at low opacity. No colored shadows, no hard offsets.
- Panels are flat fills (`stone` on light, `card-dark` on dark). No gradients, no glassmorphism blur.
- The **accent dot** (small yellow circle) is a brand motif: use it as a bullet, a cursor, a full stop after a word, or a loading indicator.

---

## 6. Signature graphic elements

1. **Highlighter swipe** — a `#FFFF99` rectangle that wipes in left→right behind one key word. Height ≈ 45% of the text cap height, sitting on the lower half of the word. Black text stays on top.
2. **Accent dot** — 0.12× the text height, sits after the logo or a headline like a period. Can pulse gently.
3. **Mono kicker** — UPPERCASE Sometype Mono label above titles, often prefixed with the accent dot: `● HIRING`.
4. **Pill tag** — rounded pill, 2 px ink border, transparent or `stone` fill, mono uppercase label inside.
5. **Hanging logo signboard** — see §8.

---

## 7. Motion language

**Personality:** smooth, deliberate, editorial. Things *settle* into place. One playful moment (a small bounce or swing) per sequence, max.

### Easing

| Name | Curve | Use |
|---|---|---|
| `natural` (default) | `cubic-bezier(0.5, 0, 0.5, 1)` | Fades, rises, slides, wipes — 90% of moves |
| `settle` (playful overshoot) | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Pills popping in, accent dot, logo drop |
| `linear` | linear | Only for continuous loops (ticker, slow drift) |

### Durations (at 30 fps; double the frame counts for 60 fps)

| Name | Time | Frames @30 | Use |
|---|---|---|---|
| `micro` | 250 ms | 8 f | Dot pop, tag appear, small UI |
| `short` | 300–400 ms | 9–12 f | Highlighter swipe, slide-in panels |
| `long` | 500–600 ms | 15–18 f | Title rise, scene fades |
| `hold` | ≥ 1.5 s | ≥ 45 f | Minimum on-screen time for any readable text |

### Standard moves

| Move | Spec |
|---|---|
| **Fade-up (default title in)** | opacity 0→1 + translateY 24 px→0, 600 ms, `natural` |
| **Fade-in** | opacity 0→1, 500 ms, `natural` |
| **Slide-in left/right** | opacity 0→1 + translateX ±40 px→0, 500 ms, `natural` |
| **Word stagger** | Headline words fade-up one by one, 60–80 ms offset |
| **Line stagger** | Multi-line text: 120 ms offset per line |
| **Highlighter swipe** | scaleX 0→1 from left, 350 ms, `natural`, starts after word lands |
| **Pop** | scale 0.85→1 + opacity, 250 ms, `settle` |
| **Float (idle)** | translateY 0 → −8 px → 0, 3 s loop, ease-in-out |
| **Out** | Reverse of in, but 30% faster; or simple fade 300 ms |

### Motion rules
- Movement distances are **small** (24–40 px). Nothing flies across the screen.
- No spins, flips, zoom-blur, whip pans, or elastic wobble on text.
- Stagger instead of animating everything at once.
- Exit before the next enters, or crossfade; never stack two animated title blocks.
- Respect beats: land key words on music downbeats where possible.

### Transitions between scenes
1. **Hard cut** (preferred, editorial).
2. **Crossfade** 400 ms.
3. **Ink wipe** — solid `#0A0A0A` panel wipes left→right across frame, 500 ms, `natural`; next scene revealed behind it.
4. **Accent wipe** (max once per video) — same as ink wipe in `#FFFF99`, used for the reveal before the CTA.

---

## 8. Logo

- **Wordmark:** "UpSquad" in Plus Jakarta Sans 800, tight tracking, white on an ink `#0A0A0A` rounded signboard (radius ≈ 0.6× text height, 2 px white border, soft shadow), followed by a small **accent dot** with a faint yellow glow.
- **Signature animation (hanging sign):**
  1. *Drop:* signboard drops in from above on two thin threads converging to a point off-frame, ~600 ms, `settle` overshoot.
  2. *Sway:* gentle pendulum swing ±2–3°, pivot at the thread anchor, 3–4 s loop, eases out to rest.
  3. Accent dot pulses once (scale 1→1.3→1, 250 ms) as the sign settles.
- Threads: 1.4 px, `rgba(10,10,10,0.42)` on light, `rgba(255,255,255,0.4)` on dark.
- Clear space: at least the signboard's height on all sides.
- **Don't:** recolor the wordmark, put it on yellow, stretch it, add effects, or rotate beyond the sway.

---

## 9. Components (motion-graphic templates)

### Title card
- Background: `page` `#FAFAFA` (light) or `black` (dark).
- Mono kicker (with accent dot) → headline (fade-up word stagger) → highlighter swipe on key word.
- Hold ≥ 2 s. Exit: fade 300 ms.

### Lower third
- Position: bottom-left inside safe margin.
- Pill or rounded-16 panel: `paper` fill + soft shadow on footage, or `card-dark` on dark footage.
- Line 1: name — Plus Jakarta Sans 700, 40 px, ink.
- Line 2: role — Sometype Mono 500, 22 px, UPPERCASE, +14%, graphite.
- Accent dot left of the name.
- In: slide-in left 40 px, 500 ms. Out: fade 300 ms. Hold 4 s.

### Captions / subtitles
- Inter 600, 44 px (16:9) / 56 px (9:16), white.
- Background: `#0A0A0A` at 80% opacity, rounded 12 px, 16×8 px padding, OR no box with a subtle text shadow `0 2px 8px rgba(0,0,0,0.5)` on busy footage only.
- Current spoken word may get an accent `#FFFF99` text color (dark box only) — word-by-word karaoke style is OK for short-form.
- Max 2 lines, max ~32 characters per line.

### Stat / number callout
- Number: Plus Jakarta Sans 800, very large (200+ px), ink, counts up over 800 ms `natural`.
- Label: mono uppercase below.
- Accent highlighter swipe behind the number, or accent dot after it.

### Quote / testimonial
- `stone` panel, radius 24, soft shadow. Quote in Plus Jakarta Sans 700, 56 px. Attribution in mono uppercase. Lines stagger in.

### CTA / end card
- Dark background `#0A0A0A`.
- Headline in `#EDEDED`, one key word or the button in accent.
- **Button:** pill, `#FFFF99` fill, `#0A0A0A` text (Inter 600), pops in with `settle`.
- URL in mono: `UPSQUADCONNECT.COM`.
- Hanging logo drops in last, sways, holds 2–3 s.

---

## 10. Themes

| | Light (default) | Dark (for end cards, night, dramatic beats) |
|---|---|---|
| Background | `#FAFAFA` | `#0B0B0B` |
| Panel | `#FFFFFF` / `#F5F5F2` | `#141414` / `#1A1A1A` |
| Primary text | `#0A0A0A` | `#EDEDED` |
| Secondary text | `#525252` | `#A1A1A1` |
| Muted | `#A3A3A3` | `#737373` |
| Accent | `#FFFF99` as fill behind black text | `#FFFF99` as text, dot, line or fill |

Default to **light**. Switch to dark for the CTA/end card and for contrast moments.

---

## 11. Footage & imagery

- Grade footage toward **neutral / slightly desaturated**, clean whites, rich blacks. Brand color comes from the graphics, not the grade.
- Black & white footage is on-brand for b-roll.
- Avoid heavy color casts (teal-orange, purple). Never tint footage yellow.
- Product / UI screenshots: place in rounded-24 frames with soft shadow, on `stone` or `page`.

---

## 12. Sound (if the editor handles audio)

- Music: clean, modern, light percussion / minimal electronic or lo-fi. Avoid epic/trailer and generic corporate ukulele.
- SFX: soft, subtle — a light "tick" on pops, a soft "swish" on wipes. No whooshes louder than VO.

---

## 13. Machine-readable tokens

```json
{
  "brand": "UpSquad",
  "colors": {
    "ink": "#0A0A0A",
    "black": "#000000",
    "paper": "#FFFFFF",
    "page": "#FAFAFA",
    "stone": "#F5F5F2",
    "graphite": "#525252",
    "ash": "#A3A3A3",
    "cardDark": "#141414",
    "panelDark": "#1A1A1A",
    "pageDark": "#0B0B0B",
    "textDark": "#EDEDED",
    "textDarkSecondary": "#A1A1A1",
    "textDarkMuted": "#737373",
    "accent": "#FFFF99",
    "onAccent": "#0A0A0A"
  },
  "accentMaxCoveragePercent": 5,
  "fonts": {
    "display": { "family": "Plus Jakarta Sans", "weight": 800, "tracking": "-0.03em", "lineHeight": 1.0 },
    "headline": { "family": "Plus Jakarta Sans", "weight": 800, "tracking": "-0.025em", "lineHeight": 1.05 },
    "subhead": { "family": "Plus Jakarta Sans", "weight": 700, "tracking": "-0.02em", "lineHeight": 1.15 },
    "body": { "family": "Inter", "weight": 400, "tracking": "0", "lineHeight": 1.5 },
    "label": { "family": "Sometype Mono", "weight": 500, "tracking": "0.18em", "transform": "uppercase" }
  },
  "typeScalePx1080p": {
    "hero": [120, 160],
    "headline": [80, 96],
    "subhead": [48, 56],
    "caption16x9": [40, 48],
    "caption9x16": [52, 64],
    "label": [22, 26]
  },
  "spacingUnitPx": 8,
  "safeMarginPercent": { "sides": 8, "verticalTop": 12, "verticalBottom": 18 },
  "radiusPx": { "card": 24, "panel": 16, "chip": 12, "pill": 9999 },
  "borderPx": 2,
  "shadows": {
    "soft": "0 10px 30px -12px rgba(0,0,0,0.22)",
    "lifted": "0 18px 44px -18px rgba(0,0,0,0.28)",
    "accentGlow": "0 0 8px rgba(255,255,153,0.75)"
  },
  "easing": {
    "natural": [0.5, 0, 0.5, 1],
    "settle": [0.175, 0.885, 0.32, 1.275]
  },
  "durationsMs": { "micro": 250, "short": 350, "long": 600, "minTextHold": 1500 },
  "moves": {
    "fadeUp": { "opacity": [0, 1], "translateYPx": [24, 0], "ms": 600, "ease": "natural" },
    "fadeIn": { "opacity": [0, 1], "ms": 500, "ease": "natural" },
    "slideIn": { "opacity": [0, 1], "translateXPx": [40, 0], "ms": 500, "ease": "natural" },
    "pop": { "opacity": [0, 1], "scale": [0.85, 1], "ms": 250, "ease": "settle" },
    "highlighterSwipe": { "scaleX": [0, 1], "origin": "left", "ms": 350, "ease": "natural", "color": "#FFFF99" },
    "float": { "translateYPx": [0, -8, 0], "ms": 3000, "loop": true },
    "wordStaggerMs": 70,
    "lineStaggerMs": 120
  },
  "transitions": ["cut", "crossfade-400ms", "ink-wipe-500ms", "accent-wipe-500ms (max once)"],
  "forbidden": ["gradients", "neon", "lens flares", "glitch", "3D text", "text outlines", "text drop shadows", "colored shadows", "spins/flips", "white text on yellow"]
}
```

---

## 14. Quick checklist before export

- [ ] Only black, white, grays, and one `#FFFF99` accent in frame
- [ ] Black text on every yellow fill
- [ ] Headlines in Plus Jakarta Sans 800 with tight tracking; labels in mono UPPERCASE
- [ ] Every text block holds ≥ 1.5 s
- [ ] Moves are small (≤ 40 px) and use the `natural` curve
- [ ] Inside safe margins (check vertical platform UI zones)
- [ ] End card: dark bg, yellow pill CTA, `UPSQUADCONNECT.COM`, hanging logo
