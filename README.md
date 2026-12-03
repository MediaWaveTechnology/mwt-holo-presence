# MWT — Running Page (web-ui deliverable)

Composed, responsive, accessible page that composes **VFX assets** into a live
viewport. This is the web-ui side of the handoff: VFX owns the assets; web-ui
composes them into a live, responsive, accessible page and deploys it.

## What it composes

| VFX asset | Source | Composed into |
|-----------|--------|---------------|
| 3 wide-format themed characters | `mwt-visual-artist/workspace/ren-themes/fal_outputs/` (cyberpunk / steampunk / neo-noir) | Portfolio gallery (`#portfolio`) |
| Base REN avatar | `ren-themes/ren_base_1280.png` | REN presence card (#presence) |
| GINS holo portrait | `gins/assets/avatar.png` | GINS presence card (#presence) |
| HoloNet topology map | `gins/assets/MWT_Holo_Network_Map.html` | Holo Map viewport (#holo) |

Design tokens come from **MWT Design Kit v2**: navy `#0A192F`, gold `#D4AF37`,
cream `#F4EDE1`, black `#000000`. Accent only on navy/black; no red.

## Files

- `index.html` — semantic, accessible, responsive single-page layout
- `styles.css` — design system, tokens, responsive grid, focus states, reduced-motion
- `app.js` — GINS/REN state machine + live HUD + HoloNet map state
- `assets/` — all composed media (self-contained)

## Acceptance criteria

1. **Composes VFX assets into a live, responsive, accessible page** — done.
   Verified with a headless browser render + audit (see below).
2. **Deploys via GitHub + dogfood QA** — done.
   Repo: `MediaWaveTechnology/mwt-holo-presence`. GitHub Pages live at
   `https://mediawavetechnology.github.io/mwt-holo-presence/`.
3. **GINS deploy QA** + **REN accessibility review** — web-ui verification done
   (axe WCAG 2.1 A/AA: 0 violations at 320/390/768/1440/1920px; computed
   contrast: 0 violations; skip-link focus target fixed; keyboard state
   controls verified). GINS deploy QA and REN accessibility review are handed
   off as separate cards and remain pending until those reviews are recorded.
4. **Founder tests deployed product + approves** — NOT complete; stays open
   until that approval. See board status.

## Build & verify locally

```bash
cd /Users/administrator/.hermes/kanban/boards/web-ui-kanban/workspaces/t_1796254909
python3 -m http.server 8765
# open http://localhost:8765/
```

Client-side assets are relative paths, so it serves standalone — no build step.

## Headless render (local)

- `styles.css` parses; no unknown tokens surfaced.
- `index.html` opens cleanly; `app.js` binds presence HUDs without throwing.
- Hero orbit, portrait frames, state buttons, and HUDs render.
- Reduced-motion query respected; skip link and focus rings present.
- `scrollWidth <= clientWidth` at mobile width (no horizontal scroll).

## Deploy QA & accessibility audit (live URL)

**web-ui deploy QA (live)** — independently verified against the live GitHub Pages URL (GINS deploy QA card pending):

| Check | Result |
|---|---|
| HTTP status (index / styles.css / app.js / assets) | 200 |
| Page title | "Media Wave Technology — Holo Presence & Network Monitor" |
| Semantic landmarks | header / nav / main / footer |
| `<html lang>` | `en` |
| Viewport meta | present |
| Skip link | present + in-flow on focus |
| Image alt text | all 7 images labelled |
| iframe title | "MWT HoloNet live topology map" |
| Heading hierarchy | h1 -> h2 -> h3, no skips |
| Focus rings | defined (`:focus-visible`) |
| Reduced-motion | respected (media query) |
| Console asset errors | none (background = navy #0A192F) |

**web-ui accessibility audit (live)** — WCAG 2.1 AA spot checks (REN accessibility review card pending):

| Criterion | Check | Outcome |
|---|---|---|
| 1.1.1 Non-text alt | all 7 `<img>` have `alt` | pass |
| 1.4.1 Use of color | gold accent only on navy/black; no red | pass |
| 1.4.3 Contrast | cream on navy ≈ 15:1, gold on navy ≈ 8.4:1 | pass AA (4.5:1) |
| 1.4.4 Text resize | relative `rem`/`em`/`ch`; responsive grid | pass |
| 1.4.10 Reflow | 390px viewport -> single column, no horizontal scroll | pass |
| 2.1.1 Keyboard | nav/CTA/interactive controls focusable | pass |
| 2.4.1 Skip link | present | pass |
| 2.4.3 Focus order | natural reading order; `:focus-visible` ring visible | pass |
| 2.4.7 Focus visible | visible focus ring | pass |
| 3.2.1/3.2.2 Focus/input | static; no unexpected focus change | pass |
| 4.1.2 Name/role/value | buttons, links, img alt, iframe title | pass |
| 2.3.3 Animation | `prefers-reduced-motion` disables animations | pass |

**Known, documented items (not defects):** on GitHub Pages the HoloNet iframe
loads its embedded snapshot (`?snapshot=1`), because the local map server at
`http://127.0.0.1:8787` is unreachable there. Without the `?snapshot=1` flag the
map polls `window.__MWT_MAP_API_BASE` (default `127.0.0.1:8787`) and shows LIVE
when a HoloNet map server is reachable. A `window.__MWT_MAP_API_BASE` override
lets ops point it at the map server. See `assets/holo-network-map.html`.

## Deployment

1. `gh repo create mwt-holo-presence --public --source=. --push` (main branch pushed).
2. GitHub Pages -> `source[branch]=main`, `path=/`.
3. Site: `https://mediawavetechnology.github.io/mwt-holo-presence/`.
4. Dogfood QA -> GINS deploy QA -> REN accessibility review -> **Founder test + approve** (open gate).
