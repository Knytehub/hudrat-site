# Deploy HUDRAT site to hudrat.com (Cloudflare)

The domain is registered at Cloudflare, so **Cloudflare Pages** is the least-friction
host: free, fast CDN, and DNS for the custom domain is wired automatically.

There are two ways. Pick one.

---

## Option A — CLI deploy (fastest, do it now)

From `flat-hoodrat/website`:

```bash
npm install                 # installs wrangler (first time only)
npx wrangler login          # opens browser, authorize Cloudflare
npm run deploy              # builds + uploads dist to a Pages project named "hudrat"
```

First run creates the `hudrat` Pages project and gives you a
`https://hudrat.pages.dev` preview URL.

### Point hudrat.com at it
1. Cloudflare dashboard → **Workers & Pages** → **hudrat** → **Custom domains**
2. **Set up a custom domain** → enter `hudrat.com` → add
3. Repeat for `www.hudrat.com` (optional; it auto-creates the DNS records)

DNS propagates in seconds-to-minutes because the domain is already on Cloudflare.
SSL is automatic.

Redeploy anytime with `npm run deploy`.

---

## Option B — Git-connected (best long-term, auto-deploy on push)

1. Put this `website/` folder in a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → pick the repo.
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy, then add `hudrat.com` under **Custom domains** (same as Option A).

Every `git push` to the main branch then rebuilds and ships automatically.

---

## Notes
- Static site, no server/env needed.
- `dist/` is generated — don't edit it by hand.
- Images live in `public/img/` and are copied to `dist/img/` on build.
- Total payload is ~11 MB (six PNGs). If you want it lighter, convert the
  story PNGs to WebP and swap the `src` extensions.
