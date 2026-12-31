# Click counts for sales buttons

Sales buttons do not send a custom click event. Each Fiverr, LINE, or Etsy button opens a short redirect page. Vercel Web Analytics records that page view, then the page sends the visitor to the real destination.

## How to read the counts

1. Enable Web Analytics once in the Vercel project dashboard. This is available on the free Hobby plan. Open the project, go to **Analytics**, and click **Enable**.
2. After the next production deploy, open **Analytics** and then **Pages**.
3. Filter or look for these paths:
   - English: `/go/fiverr`, `/go/line`, `/go/etsy`, `/go/etsy-worksheet`
   - Thai: `/th/go/fiverr`, `/th/go/line`, `/th/go/etsy`, `/th/go/etsy-worksheet`
4. The page-view count for each path is the click count for that button and language.

`/go/etsy` and `/th/go/etsy` still point at the PrintByChanayus shop and are unused on the site. The literature-review pages link to the worksheet listing through `/go/etsy-worksheet` and `/th/go/etsy-worksheet`.

Custom events (`track()` / `va('event')`) are not used. Those events need a Pro plan.

## Cloudflare move

The same `/go/` pages will work with Cloudflare Web Analytics after the planned move. Cloudflare Web Analytics also counts page views, so the redirect paths remain the click counts. No cookie banner or third-party tracker is required for this design.

## What this does not do

- No cookies
- No `localStorage` identifiers
- No personal data collected by the site itself
- No Google Analytics or other third-party trackers

The privacy pages describe this visit counting in version 3.4. Speed Insights is not enabled. The `/go/` pages carry no query strings.
