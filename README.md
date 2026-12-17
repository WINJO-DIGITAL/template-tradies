# Trades & Builders Website Template (WINJO Digital)

A fast, static, mobile-first website template for UK builders and trades. No build step, no frameworks.

**Live preview:** https://template-tradies.vercel.app

> The demo brand **Oakridge Builders & Trades** and everything on the page (phone numbers, reviews, projects, badges) is **example data**. Phone numbers are Ofcom drama numbers.

## Files

| File | What it does |
| --- | --- |
| `site-config.js` | **The only file you edit for a new client.** Business details, colours, services, projects, reviews, areas, FAQs, trust badges and feature switches. |
| `index.html` | Page structure and fallback content. Also holds the `HomeAndConstructionBusiness` structured data. |
| `styles.css` | All styling, using CSS variables set from `site-config.js`. |
| `app.js` | Renders the config into the page and runs the estimator, filters and FAQ. |
| `vercel.json` | Security headers and clean URLs. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search and AI-search basics. |
| `favicon.svg` | Simple house icon. |

## 5-minute customisation guide

1. **Copy the template.** On GitHub click **Use this template**, or clone the repo.
2. **Open `site-config.js`** and change:
   - `business`: name, shortName, tagline, region, locality, postcode, phone, phoneDial (`+44…`), whatsapp, whatsappIntl (`44…` without the leading 0), email, hours, siteUrl.
   - `colours`: charcoal, concrete, amber, amberDark. Keep strong contrast between text and background.
   - `hero`: eyebrow, headline, accent line, sub text and button labels.
   - `trustBadges`, `services` (6 works best for the 3×2 grid), `process` (4 steps).
   - `projects` and `projectCategories`. `visual` can be `extension`, `loft`, `kitchen`, `bath`, `wardrobe` or `stairs`; `tone` can be `brick`, `slate`, `oak` or `tile`.
   - `reviews`: real reviews only, plus the client's real Google or Checkatrade link in `sourceUrl`.
   - `areas.towns`, `faqs`.
   - `estimator` options if the trade is different (e.g. roofing, plumbing).
3. **Feature switches** in `features`: set `estimator`, `services`, `process`, `projects`, `reviews`, `areas`, `faq`, `stickyMobileBar` or `whatsapp` to `false` to hide them.
4. **Template notice:** set `templateNotice.show` to `false` for a real client, and remove the template note in the footer of `index.html`.
5. **SEO:** update the `<title>`, meta description, canonical URL and `og:` tags in `index.html`, and the URLs in `robots.txt`, `sitemap.xml` and `llms.txt` to the client's domain. The structured data updates itself from `site-config.js`.
6. **Quote form:** the estimator builds a summary and a WhatsApp message in the browser. It does not send anything to a server. To receive enquiries by email, connect it to a form service before launch.
7. **Check and deploy:** open `index.html` locally (or run `python3 -m http.server`), test on a phone, then deploy to Vercel.

## Features

- Hero with configurable trust badges and a "Start Your Project Estimate" call to action
- 4-step project estimate: project type, property and scope, timescale, then contact details last, with an instant summary and "Send Summary via WhatsApp"
- 3×2 services grid, 4-step "How we work", filterable project showcase (inline SVG visuals, so no broken images)
- Example reviews with a configurable source link, areas covered, FAQ accordion
- Sticky mobile bar (Call / WhatsApp / Get Quote) with bottom padding so it never covers content
- `HomeAndConstructionBusiness` and `FAQPage` structured data, kept in sync with the config
