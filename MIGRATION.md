# Vyersoft.com migration plan

The current site is hosted by Squarespace. DNS currently uses Google Domains nameservers, and `www.vyersoft.com` points to `ext-cust.squarespace.com`.

## 1. Rebuild and review

- [x] Preserve the useful public routes: `/`, `/eyd`, `/gor`, `/contact`.
- [x] Replace the empty Labo route with a focused `/news` section and redirect the old URL.
- [x] Preserve both legal routes: `/eyd/privacy` and `/gor/privacy`.
- [x] Copy company-owned art into this repository so production does not depend on Squarespace's CDN.
- [ ] Review copy, store links, art, and mobile layout on the Vercel URL.
- [x] Remove Labo, the generic blog content treadmill, and the public newsletter signup.

## 2. Export Squarespace-owned data

Do this before canceling anything:

- [ ] Export and privately archive the newsletter subscriber list and its consent/source fields before canceling Squarespace. Do not re-add a signup form.
- [ ] Archive existing blog posts, then keep only launches, substantial game updates, and major studio news. Redirect any valuable old slugs.
- [ ] Record where the current contact form delivers messages.
- [ ] Record analytics IDs and any conversion pixels worth keeping.
- [ ] Export or screenshot the complete DNS zone, especially MX, SPF, DKIM, DMARC, verification, and subdomain records.
- [ ] Download a final archive of all original images and videos.

The replacement intentionally uses direct email and Discord. The newsletter will not be recreated; keep the export only as a business record unless a future campaign is explicitly approved.

## 3. Prepare Vercel without moving traffic

- [ ] Deploy and approve the production `vercel.app` URL.
- [ ] Add both `vyersoft.com` and `www.vyersoft.com` to the Vercel project.
- [ ] Make `www.vyersoft.com` canonical and redirect the apex domain to it.
- [ ] Use `vercel domains inspect` to get the exact A/CNAME/TXT values for this project.
- [ ] Do not change nameservers. Keep the current DNS host and preserve every non-web record.
- [ ] If possible, lower TTL on only the apex A and `www` CNAME records the day before cutover.

Reference: https://vercel.com/docs/domains/set-up-custom-domain

## 4. Cut over

- [ ] Change only the apex website A record and the `www` CNAME to the values Vercel provides.
- [ ] Confirm Vercel issues SSL for both hostnames.
- [ ] Test every route, external store button, email link, privacy page, `robots.txt`, sitemap, and the 404 page.
- [ ] Confirm `info@vyersoft.com` can still send and receive mail.
- [ ] Confirm Google Search Console and analytics still receive data.

## 5. Observe, then cancel

- [ ] Keep Squarespace active for at least 7 days after cutover as a rollback path.
- [ ] Watch Vercel errors, Search Console crawl errors, and email delivery.
- [ ] Add redirects for any old blog URLs that show up as 404s.
- [ ] Cancel only the Squarespace website subscription after the rollback window.
- [ ] Do not cancel or transfer the domain registration just to move the website. Hosting, DNS, registration, and email are separate systems.

## Rollback

Restore the previous apex A records and `www` CNAME from the DNS snapshot. Because mail and nameservers are not changed, rollback is limited to the web records.
