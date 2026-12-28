# Site checks (automatic checks for a site or app)

First built for cardopoli/tools on 28 Dec 2026; the full description, with how to read the results, is in that repo at `docs/site-checks.md`. This page is the recipe for giving another site the same.

## What it is

One GitHub Actions workflow, "Site checks", that runs on every push to `main`, every Monday at 06:00 UTC (cron written with the day name, `0 6 * * MON`; numeric weekdays differ between systems) and by hand. It only reports; a failure reaches Enrico as GitHub's normal email. Three jobs:

1. **Code tests**: every test file on its own.
2. **Every page in a browser**: each published page at 1280 x 800 and 390 x 844, in every interface the site has, served from the repository under its real public path. Fails on own-site 404s, uncaught script errors, links to files that do not exist, and serious or critical axe-core findings. Outside libraries come from pinned local copies, everything else outside is blocked; service workers are off. Screenshots and a report are kept as an artifact.
3. **Live site serves main**: the published files compared byte for byte with the repository, waiting up to 15 minutes for the host to publish.

Findings Enrico decides to keep are listed one by one (page and finding, with his reason and date) in `docs/site-checks-exceptions.json`; never a blanket switch-off, and the run lists exceptions that are no longer needed.

## Adding it to a site

1. Copy from cardopoli/tools: `.github/workflows/site-checks.yml`, `tests/site-audit.cjs`, `tests/live_check.py`, `docs/site-checks.md`, an empty `docs/site-checks-exceptions.json`.
2. Set, at the top of `site-audit.cjs`: the public origin and path prefix, the interface storage key and its values, and any CDN libraries to serve locally. For a Hugo site, build first (`hugo --minify`) and serve `public/` instead of the repository; list pages with the built HTML files rather than `git ls-files`.
3. In `live_check.py`, set `--base` to the live address and the files to skip (anything with a build timestamp).
4. Run it locally, fix what it finds or agree exceptions with Enrico, then push; the first run on GitHub is the proof for the live part.

## Lessons from the first run

- Read the page check's screenshots as well as its counts: on Tools a contrast finding turned out to be a whole button drawn wrong by a shared style (Lingo, 28 Dec).
- A browser test that presses keys should press them on the element (`locator.press`) rather than on the page: page-level key presses sometimes did not open file pickers in headless Chrome.
- Pages that only forward elsewhere are noted, not audited (otherwise the check audits a browser error page).
