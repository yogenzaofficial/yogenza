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

## Recorded-course videos (same system as hariomonlineyogaclasses.com)

Private S3 bucket → CloudFront → short-lived **signed URL** per play, issued by the Worker (`POST /api/video`) after the
access check. The signer in `src/worker.js` gives byte-for-byte the same URLs as AWS's `@aws-sdk/cloudfront-signer`
that the old site uses (checked with throwaway keys).

1. **Copy the course list** (read only, from the old site's database):
   `node C:/hariom-online-app/scripts/export-catalog.mjs C:/hariom-online-lms/hariom_online_lms_app-main/.env.local`
   It writes `src/catalog.json` (Worker: lesson ids + S3 keys) and `public/app/catalog.json` (app: no S3 keys). Commit both.
2. **Cloudflare secrets** (Workers → yogenza → Settings → Variables and Secrets, type *Secret*), copied from the old
   site's Vercel environment variables: `CLOUDFRONT_DOMAIN`, `CLOUDFRONT_KEY_PAIR_ID`, `CLOUDFRONT_PRIVATE_KEY`,
   optional `VIDEO_URL_TTL` (seconds, default 3600). The AWS access keys are NOT needed for playback.
3. Check `https://yogenza.com/api/status`: `lessons: true` and `courses: <number>`.

While Yogenza is tested every real lesson (previews too) needs the `VIDEO_CODE` secret, entered in the app under "Video code". No `VIDEO_CODE` set = no video plays.
