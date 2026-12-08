# Connecting mydigibouquet.com (FS-03)

**Owner:** Senior Full-Stack Developer · **Domain:** registered at GoDaddy, owned by the project owner (confirmed 2026-12-08), renews by 2027-10-31.

> **Heads-up:** the domain already serves a page today (set up through GoDaddy). Changing DNS replaces it. Back up anything on it you want to keep first.

## What the owner does (accounts only the owner can create)
1. Create a **GitHub** organisation or account for the code, and add the team.
2. Create a **Vercel** account and import the GitHub repository.
3. Create **Neon** (database), **Cloudflare** (R2 storage, Turnstile), **Resend** (email) and **Upstash** (rate limits, schedules) accounts. Free tiers are enough until launch.
4. Turn on **auto-renew** and **two-factor sign-in** at GoDaddy, so the domain can't lapse or be taken over.

## DNS records (added at GoDaddy, or at Cloudflare if DNS moves there)
In Vercel: **Project → Settings → Domains → add `mydigibouquet.com` and `www.mydigibouquet.com`**. Vercel then shows the exact records to add. **Use the values Vercel shows**, because they can differ per project. They are typically:

| Type | Name | Value | Purpose |
|---|---|---|---|
| A | `@` | the IP Vercel shows | Site on the apex domain (canonical) |
| CNAME | `www` | the `*.vercel-dns…` host Vercel shows | `www` redirects to the apex with a 308 (ADR-009) |
| TXT / MX / CNAME | as Resend shows | — | Lets email be sent from `hello@mydigibouquet.com` (SPF, DKIM) |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:…` | Email reputation; tighten to `quarantine` after launch |
| TXT | `@` | as Google Search Console shows | Ownership check for Search Console and AdSense |

- Remove any old GoDaddy "forwarding" or parked-page records that conflict with the A and CNAME records above.
- DNS changes usually apply within minutes, and occasionally take up to 48 hours.

## Before launch
- Keep pre-launch builds `noindex` (already set in `src/app/layout.tsx`) until SEO-02 ships.
- Add `public/ads.txt` once AdSense approves the site (FS-14).
- Check HTTPS on both apex and `www`, and that `www` redirects to the apex.
