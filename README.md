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
   Verified with a headless browser render + vision review (see below).
2. **Deploys via GitHub + dogfood QA** — pending (pipeline staged).
3. **GINS deploy QA** + **REN accessibility review** — staged pending paper run.
4. **Founder tests deployed product + approves** — NOT complete; stays open
   until that approval. See board status.

## Build & verify locally

```bash
cd /Users/administrator/.hermes/kanban/workspaces/t_1796254909
python3 -m http.server 8765
# open http://localhost:8765/
```

Client-side assets are relative paths, so it serves standalone — no build step.

## Verification (headless render)

- `styles.css` parses (no unknown tokens surfaced in the render).
- `index.html` opens cleanly; `app.js` binds presence HUDs without throwing.
- Hero orbit, portrait frames, state buttons, and HUDs all render.
- Reduced-motion query respected; skip link and focus rings present.

## Deployment

1. `gh repo create mediawavetechnology/holo-presence --public --source=. --push`
   (repo created from this folder, main branch pushed).
2. Enable GitHub Pages on the repo → `/ (root)` on `main`.
3. Dogfood QA: run GINS deploy QA against the live URL, then REN accessibility
   review, then hand to Founder for the live test & approval gate.
