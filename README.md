# Yogenza

**Authentic Yoga for New Generation.** Online yoga courses and live classes by the teachers of Hariom Yoga Vidya School, Rishikesh.

Owned by the brand account (Google yogenza.official@gmail.com, GitHub `yogenzaofficial`, Cloudflare account "Yogenza").

## Branches

| Branch | What | Where |
|---|---|---|
| `main` | Live site. Today: the coming-soon page (`public/index.html`, `public/logo.webp`) | https://yogenza.com |
| `main` → `public/app/` | The app prototype (sample data, plum, to be restyled), installable to the home screen, noindex | https://yogenza.com/app/ |

Hosting: a Cloudflare **Worker with static assets** (`wrangler.jsonc` serves `public/`), built by Workers Builds on every push (`npx wrangler deploy`). No build step.

`brand/` (logo master, mockup, colour directions) is kept on the PC only until the repo is private.
