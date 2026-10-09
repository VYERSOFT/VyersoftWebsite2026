# Vyersoft.com migration plan

The site moved from Squarespace to Vercel on October 9, 2026. DNS still lives on the Google Domains nameservers, managed in Squarespace Domains. Only the apex A records and the `www` CNAME changed.

## 1. Rebuild and review

- [x] Preserve the useful public routes: `/`, `/eyd`, `/gor`, `/contact`.
- [x] Replace the empty Labo route with a focused `/news` section and redirect the old URL.
- [x] Preserve both legal routes: `/eyd/privacy` and `/gor/privacy`.
- [x] Copy company-owned art into this repository so production does not depend on Squarespace's CDN.
- [x] Review copy, store links, art, and mobile layout on the Vercel URL.
- [x] Remove Labo, the generic blog content treadmill, and the public newsletter signup.

## 2. Export Squarespace-owned data

Do this before canceling anything:

- [ ] Export and privately archive the newsletter subscriber list and its consent/source fields before canceling Squarespace. Do not re-add a signup form.
- [ ] Archive existing blog posts, then keep only launches, substantial game updates, and major studio news. Redirect any valuable old slugs.
- [ ] Record where the current contact form delivers messages.
- [ ] Record analytics IDs and any conversion pixels worth keeping.
- [x] Export or screenshot the complete DNS zone, especially MX, SPF, DKIM, DMARC, verification, and subdomain records.
- [ ] Download a final archive of all original images and videos.

The replacement intentionally uses direct email and Discord. The newsletter will not be recreated; keep the export only as a business record unless a future campaign is explicitly approved.

## 3. Prepare Vercel without moving traffic

- [x] Deploy and approve the production `vercel.app` URL.
- [x] Add both `vyersoft.com` and `www.vyersoft.com` to the Vercel project.
- [x] Make `www.vyersoft.com` canonical and redirect the apex domain to it.
- [x] Use `vercel domains inspect` to get the exact A/CNAME/TXT values for this project.
- [x] Do not change nameservers. Keep the current DNS host and preserve every non-web record.
- [x] If possible, lower TTL on only the apex A and `www` CNAME records the day before cutover.

Reference: https://vercel.com/docs/domains/set-up-custom-domain

## 4. Cut over

- [x] Change only the apex website A record and the `www` CNAME to the values Vercel provides.
- [x] Confirm Vercel issues SSL for both hostnames.
- [x] Test every route, external store button, email link, privacy page, `robots.txt`, sitemap, and the 404 page.
- [ ] Confirm `info@vyersoft.com` can still send and receive mail.
- [ ] Confirm Google Search Console and analytics still receive data.

## 5. Observe, then cancel

- [ ] Keep Squarespace active for at least 7 days after cutover (until October 16, 2026) as a rollback path.
- [ ] Watch Vercel errors, Search Console crawl errors, and email delivery.
- [ ] Add redirects for any old blog URLs that show up as 404s.
- [ ] Cancel only the Squarespace website subscription after the rollback window.
- [ ] Do not cancel or transfer the domain registration just to move the website. Hosting, DNS, registration, and email are separate systems.

## Rollback

Restore the previous web records in Squarespace Domains → DNS → Custom records. Because mail and nameservers are not changed, rollback is limited to these records.

| Record | Before cutover (Squarespace) | After cutover (Vercel) |
| --- | --- | --- |
| A `@` | `198.185.159.144`, `198.185.159.145`, `198.49.23.144`, `198.49.23.145` | `216.150.1.1`, `216.150.16.1` |
| CNAME `www` | `ext-cust.squarespace.com` | `8e66f3ad8e560fd3.vercel-dns-016.com` |

Records left untouched: the Google Workspace MX preset (`aspmx.l.google.com` and alternates), SPF (`v=spf1 include:_spf.google.com ~all`), `_dmarc` and `google._domainkey` TXT records, and the `_domainconnect` CNAME.
