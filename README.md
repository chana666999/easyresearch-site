# Easy Research (พี่ฝนทำวิจัย)

Static bilingual site for Easy Research, owned by Chana Kums. English is the default language at `/`. Thai is at `/th`.

The site is a free help resource for research and statistics problems, plus paid data analysis when needed. This repository is the v1 landing page, a problem→solution article index, the articles, and the PDPA privacy policy.

**Launch commit applied.** Indexing is allowed, draft labels are removed, the newsletter stays hidden, and the English contact destination is Fiverr.

## Hosting

Host on **Vercel** from this GitHub repo (project `easyresearch-site`, Hobby, framework preset **Other**). There is no build step. Vercel serves the HTML, CSS, and JS at the repo root.

`vercel.json` turns on clean URLs, so `/articles/small-sample-size` maps to `articles/small-sample-size.html`.

Local preview:

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/` (English) and `http://127.0.0.1:4173/th/` (Thai).

## Pages

| Path | Purpose |
| --- | --- |
| `/` | English landing page |
| `/th/` | Thai landing page |
| `/articles/` | English problem→solution index |
| `/th/articles/` | Thai problem→solution index |
| `/articles/_template.html` | English article template (copy this; do not link it in the nav) |
| `/th/articles/_template.html` | Thai article template |
| `/privacy` | English Privacy Policy and PDPA notice |
| `/th/privacy` | Thai Privacy Policy and PDPA notice |
| `/terms` | English Terms of Service |
| `/th/terms` | Thai Terms of Service |

Article pages follow one structure: problem statement, why it happens, step-by-step fix, when to get help, and a contact CTA.

## Articles

These English articles and their Thai counterparts are the published problem-fix guides. The launch commit removes the Draft / ฉบับร่าง labels and leaves the article text unchanged.

1. `articles/choosing-the-right-statistical-test.html` — choosing a statistical test
2. `articles/p-value-effect-size.html` — interpreting a p-value and effect size
3. `articles/small-sample-size.html` — dealing with a small sample size
4. `articles/cronbachs-alpha-too-low.html` — Cronbach's alpha is too low
5. `articles/mediation-analysis-apa.html` — reporting mediation analysis in APA style
6. `articles/likert-scale-statistical-test.html` — which statistical test for Likert scale data
7. `articles/nonsignificant-results.html` — how to write up non-significant results
8. `articles/ioc-content-validity.html` — how to calculate IOC and check content validity

Thai copies live under `th/articles/` with the same file names.

To add an article:

1. Copy `articles/_template.html` to `articles/your-slug.html`.
2. Copy `th/articles/_template.html` to `th/articles/your-slug.html`.
3. Replace `SLUG` and the placeholder copy. Keep the article structure: problem, why it happens, step-by-step fix, further reading, and when to get help. Use only sources you have opened and checked. If the article cites those sources in the body, the heading can be References / เอกสารอ้างอิง instead.
4. Keep the TH/EN switch on both pages, and point each language to the same article in the other language. Do not send the switch to the other home page or article index.
5. Keep reciprocal hreflang alternates on both pages: `en`, `th`, and `x-default` pointing to the English URL. Keep the canonical URL in the same style as the other articles.
6. Add both URLs to `sitemap.xml`, each with `xhtml:link` alternates for `en`, `th`, and `x-default`.
7. Add a card on `articles/index.html`, `th/articles/index.html`, and the landing pages if the article should be featured.
8. Keep the footer Privacy and Terms links. English articles use `/privacy` and `/terms`. Thai articles use `/th/privacy` and `/th/terms`.

## Terms of Service pages

The current Terms text lives in `terms.html` and `th/terms.html`, between `TERMS_BODY_START` and `TERMS_BODY_END`. When the legal team sends a revised draft, replace only that article body. Keep the header, language switch, hreflang tags, and footer. Do not publish the internal section titled `ตัดออกก่อนเผยแพร่`. Privacy links in the Terms text should stay as `/privacy` and `/th/privacy`.

The six “What we help with” cards on the landing pages are placeholders and are safe to edit.

## Free 3-point check

The homepage section is both a self-check list and a free service. Readers can use the three points on their own work, or send the work in for a free check of those same points:

1. Research question and method fit
2. Right statistical test for the data and design
3. Results reported correctly, including effect size and confidence interval

English CTA: email `chanayus.kumsom@gmail.com` with the subject `Free 3-point check`. Thai CTA: send the work on LINE `@620wcmax`. Paid English hire buttons stay on Fiverr.

## Contact buttons

- English primary CTA: **Order on Fiverr** → `https://www.fiverr.com/chanakumsom/analyze-healthcare-quality-improvement-and-organizational-survey-data`
- Thai primary CTA: **ติดต่อทาง LINE** → `https://line.me/R/ti/p/@620wcmax`

Both open in a new tab with `rel="noopener"`. LINE is shown mainly on the Thai pages.

### English contact destination

Switch the English-side destination in one line in `js/site.js`:

```js
var ER_EN_CONTACT = "fiverr";
```

- `"fiverr"` sends every English contact CTA to the Fiverr gig above and uses the label **Order on Fiverr**.
- `"upwork"` restores `https://www.upwork.com/freelancers/~0128673c5bd2d91654` and the previous Upwork labels.
- `"email"` sends those links to `mailto:chanayus.kumsom@gmail.com?subject=Free%203-point%20check` and changes the labels to **Email me**.

Thai LINE buttons are not affected. The English HTML is written for Fiverr so the site still works with JavaScript off.

## beehiiv newsletter embed

The signup form is **not** wired to the beehiiv API, and the newsletter block is commented out until the form is ready. The `<!-- BEEHIIV_EMBED -->` marker is still in `index.html` and `th/index.html`.

When the form is ready:

1. In beehiiv, open **Subscribe Forms** and copy the embed code (iframe or script).
2. Uncomment the newsletter `<section>` between `<!-- BEEHIIV_EMBED -->` and `<!-- /BEEHIIV_EMBED -->` in `index.html` and `th/index.html`.
3. Replace the placeholder inside that section with the embed snippet.
4. Restore the commented Newsletter / จดหมายข่าว menu links.
5. Do not add a beehiiv API key or any other secret.

Search the repo for `BEEHIIV_EMBED` to find both blocks.

Search the repo for `BEEHIIV_EMBED` to find both blocks.

## Launch-day checklist

This launch commit does exactly this:

1. Removes the robots meta tag that blocked indexing from every HTML page and template. The Google Search Console tag in `index.html` stays.
2. Replaces `robots.txt` with:

```
User-agent: *
Allow: /
Sitemap: https://easyresearch-site.chanayus-kumsom.workers.dev/sitemap.xml
```

3. Removes the robots response header from `vercel.json` and leaves every other `vercel.json` setting unchanged.
4. Removes the Draft / ฉบับร่าง labels from article pages, the article indexes, the homepage article cards, and the article templates, and removes the CSS used only by those labels.
5. Leaves the newsletter block commented out unless the real beehiiv form is ready.
6. Left `ER_EN_CONTACT` in `js/site.js` set to `"upwork"` at launch. The current value is `"fiverr"`.

The articles routine keeps pushing to `cursor/easyresearch-landing-8b65`. On launch day, regenerate this commit from the latest landing branch:

```bash
git fetch origin cursor/easyresearch-landing-8b65 cursor/easyresearch-launch
git checkout -B cursor/easyresearch-launch origin/cursor/easyresearch-landing-8b65
git checkout origin/cursor/easyresearch-launch -- scripts/prepare-launch.sh
bash scripts/prepare-launch.sh
git add -A
git commit -m "Launch: allow indexing and remove draft labels"
```

`scripts/prepare-launch.sh` is idempotent. Running it again on an already prepared tree makes no further edits.

## What this repo does not include

No analytics, no backend, no environment variables, and no secrets. Later pages (full article library, services and pricing) can be added as more static HTML files next to the current pages.
