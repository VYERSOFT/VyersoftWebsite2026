# Vyersoft Website 2026

Official VYERSOFT studio website. A fast static site built with the same intentionally simple stack as the Curse Free Studios site: HTML, CSS, and a small amount of vanilla JavaScript.

## Pages

- `/` — Studio HQ and game overview
- `/eyd` — Exercise Your Demons!
- `/gor` — God of Riffs: Battle for the Metalverse
- `/news` — Major releases, meaningful game updates, and studio news
- `/contact` — Contact and community links
- `/eyd/privacy` — Exercise Your Demons! privacy policy
- `/gor/privacy` — God of Riffs privacy policy

## Local preview

Any static server works. For example:

```powershell
npx serve .
```

## Deployment

Vercel deploys production from the `main` branch. The custom domain stays on Squarespace until the replacement is reviewed and the DNS cutover checklist in `MIGRATION.md` is complete.

## News policy

News is intentionally static and infrequent. Add entries only for game launches, substantial version updates, and major studio announcements. There is no CMS or newsletter dependency.
