# EncoreCyber — Website Redesign (Demo)

A modern, high-impact redesign concept for **EncoreCyber**, a boutique cybersecurity value-added reseller in Frisco, TX. Built as a portfolio / demo piece by [Thomas Harden](https://thomasharden.com/portfolio).

**Zero dependencies, zero build step.** Just static `HTML`, `CSS`, and vanilla `JS`. Fonts load from Google Fonts. Deploys anywhere that serves static files.

## What's inside

| File | Purpose |
|------|---------|
| `index.html` | Single-page site: hero, services, approach, stats, partners, results, contact, footer |
| `styles.css` | Premium dark theme, responsive layout, all animations |
| `script.js` | Particle-network hero, scroll reveals, count-ups, typing terminal, magnetic buttons, cursor glow |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Highlights

- **Animated particle-network hero** on `<canvas>` that reacts to the cursor
- **Scroll-reveal** motion via `IntersectionObserver`
- **Animated stat counters** and a **live-typing "SOC terminal"**
- **Magnetic buttons**, spotlight cards, and a trailing cursor glow
- Fully **responsive** with a mobile menu
- Respects `prefers-reduced-motion` for accessibility
- Fast: no framework, no bundler

## Run locally

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Push these files to the repo root (branch `main`).
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`. Save.
4. Live in ~1 minute at `https://<user>.github.io/<repo>/` (or your custom domain).

## Notes

- The contact form is front-end only. Wire the `submit` handler in `script.js` to Formspree, a serverless function, or your CRM to make it live.
- Partner names and metrics are illustrative placeholders for this demo build.
