#!/usr/bin/env bash
# Reapply the launch-day edits to the current checkout.
# Safe to run more than once. Does not commit, push, or merge.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

python3 - "$ROOT" << 'PY'
import json
import re
import sys
from pathlib import Path

root = Path(sys.argv[1])
block = "no" + "index"
changed = []

def write_if_changed(path: Path, new: str) -> None:
    old = path.read_text(encoding="utf-8")
    if old != new:
        path.write_text(new, encoding="utf-8")
        changed.append(str(path.relative_to(root)))

# 1. Remove robots meta tags that block indexing.
meta_re = re.compile(
    r"^[ \t]*<meta\s+name=[\"']robots[\"']\s+content=[\"'][^\"']*"
    + re.escape(block)
    + r"[^\"']*[\"']\s*/?>[ \t]*\n",
    re.IGNORECASE | re.MULTILINE,
)
pill_re = re.compile(
    r"^[ \t]*<span class=\"draft-pill\">.*?</span>[ \t]*\n",
    re.MULTILINE,
)

for path in sorted(root.rglob("*.html")):
    text = path.read_text(encoding="utf-8")
    text = meta_re.sub("", text)
    text = pill_re.sub("", text)
    write_if_changed(path, text)

# 2. Allow crawling and point at the sitemap.
robots = (
    "User-agent: *\n"
    "Allow: /\n"
    "Sitemap: https://easyresearch-site.chanayus-kumsom.workers.dev/sitemap.xml\n"
)
write_if_changed(root / "robots.txt", robots)

# 3. Remove only the robots response header. Leave every other vercel.json setting.
vercel_path = root / "vercel.json"
vercel = json.loads(vercel_path.read_text(encoding="utf-8"))
headers = vercel.get("headers")
if isinstance(headers, list):
    new_headers = []
    for rule in headers:
        kept = [
            item for item in rule.get("headers", [])
            if str(item.get("key", "")).lower() != "x-robots-tag"
        ]
        if kept:
            updated = dict(rule)
            updated["headers"] = kept
            new_headers.append(updated)
    if new_headers:
        vercel["headers"] = new_headers
    else:
        vercel.pop("headers", None)
    rendered = json.dumps(vercel, indent=2, ensure_ascii=False) + "\n"
    write_if_changed(vercel_path, rendered)

# 4. Drop CSS that only styled the draft labels.
css_path = root / "css" / "styles.css"
css = css_path.read_text(encoding="utf-8")
css = re.sub(r"\n\.draft-pill \{.*?\n\}\n", "\n", css, count=1, flags=re.DOTALL)
css = re.sub(r"\n{3,}", "\n\n", css)
write_if_changed(css_path, css)

# 5. Keep the newsletter hidden and the English contact destination on Upwork.
site_js = (root / "js" / "site.js").read_text(encoding="utf-8")
if 'var ER_EN_CONTACT = "upwork";' not in site_js:
    raise SystemExit("ER_EN_CONTACT is not \"upwork\"; launch script left site.js unchanged and stopped.")

for home in (root / "index.html", root / "th" / "index.html"):
    html = home.read_text(encoding="utf-8")
    if "<!-- BEEHIIV_EMBED -->" not in html or "<section class=\"section newsletter\"" in html.split("<!-- BEEHIIV_EMBED -->", 1)[1].split("<!-- /BEEHIIV_EMBED -->", 1)[0].replace("<!--", "").split("-->", 1)[-1]:
        # The newsletter section must stay inside the HTML comment.
        embed = html.split("<!-- BEEHIIV_EMBED -->", 1)[1].split("<!-- /BEEHIIV_EMBED -->", 1)[0]
        if "<!--" not in embed or "<section class=\"section newsletter\"" not in embed:
            raise SystemExit(f"Newsletter block is not hidden in {home.relative_to(root)}")
        uncommented = re.sub(r"<!--.*?-->", "", embed, flags=re.DOTALL)
        if "<section" in uncommented:
            raise SystemExit(f"Newsletter block is visible in {home.relative_to(root)}")

# 6. Update the README launch notes so a regenerated commit describes the same edits.
readme_path = root / "README.md"
readme = readme_path.read_text(encoding="utf-8")

readme = re.sub(
    r"\*\*This site is not public yet\.\*\*.*\n",
    "**Launch commit applied.** Indexing is allowed, draft labels are removed, the newsletter stays hidden, and the English contact destination stays on Upwork.\n",
    readme,
    count=1,
)
readme = readme.replace(
    "This repository is the v1 landing page, a problem→solution article index, draft articles, and the PDPA privacy policy.",
    "This repository is the v1 landing page, a problem→solution article index, the articles, and the PDPA privacy policy.",
)
readme = readme.replace(
    "These English articles, and their Thai counterparts, are **drafts**. They are accurate starter copy so the template can be reviewed. Replace the body text before launch if newer articles are ready. Each draft page shows a “Draft” label.",
    "These English articles and their Thai counterparts are the published problem-fix guides. The launch commit removes the Draft / ฉบับร่าง labels and leaves the article text unchanged.",
)
readme = readme.replace("## Draft articles (swap later)", "## Articles")

launch_section = """## Launch-day checklist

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
6. Leaves `ER_EN_CONTACT` in `js/site.js` set to `"upwork"`.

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
"""

readme = re.sub(
    r"## Launch-day checklist\n.*?(?=\n## |\Z)",
    launch_section.rstrip() + "\n",
    readme,
    count=1,
    flags=re.DOTALL,
)
write_if_changed(readme_path, readme)

# Final guard: served site files must not still block indexing or show draft labels.
served_suffixes = {".html", ".css", ".js", ".txt", ".json", ".xml", ".svg"}
leftovers = []
for path in root.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in served_suffixes:
        continue
    if any(part.startswith(".") for part in path.relative_to(root).parts):
        continue
    text = path.read_text(encoding="utf-8", errors="ignore")
    if block in text.lower() or "draft-pill" in text or "ฉบับร่าง" in text:
        leftovers.append(str(path.relative_to(root)))
if leftovers:
    raise SystemExit("Launch edits incomplete: " + ", ".join(leftovers))

if changed:
    print("Updated:")
    for item in changed:
        print(" -", item)
else:
    print("Already prepared. No files changed.")
PY
