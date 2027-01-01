# Site Kit update log

## 1 January 2027 - Admin test: stand-in sign-in in the page; Posts waits for the sign-in

enricopolicardo.com's browser check failed once on the new menu: Posts in the test sometimes said "Sign in to the editor first", because the test's stand-in sign-in came from a script that can miss a frame opening very early. The stand-in is now written into the served test page. Posts waits up to 5 seconds for Sveltia's sign-in (also helps just after signing in). Lesson: in a browser test, put stand-ins in the served page, not only in an init script, when frames open at once.

## 1 January 2027 - One menu: New post, tools as tabs, no flash

With Enrico's yes (handover from the Desire Lines chat, 1 Jan 14:20, on 1e4ec02).
- Posts: a **New post** button next to the title, straight to the editor's empty form (`/admin/#/collections/<collection>/new`), one per section; hidden with `books: true`. Phones had no way to make a post; now they do.
- The editor's + now says **New**. The Work date defaults to today, so a new post saves with just a title.
- Tools reached from Overview (`later: true`) open inside the admin and join the menu, like tabs; chosen over a "More" button, which would add a layer.
- The old bar no longer flashes when a tool opens; words in the menu on tablets and under the icons on phones; a question in words before unsaved work is replaced.
- 800 px: the menu was cut ("Fi" for "Files") because the right-hand group took half the bar; it now takes only the room it needs.
- Owner pill on public pages: Note and Admin only, and none inside another page (it showed in Design's preview).
- Tests: admin-shell at 1360, 1000, 800 and 390 px, including a pretend post saved in the test repository (nothing left the browser) and a check that no menu word is cut with every tool open; backend-menu passed. Not yet tried signed in on a real site.
- Seen, not fixed: after saving, Sveltia returns to its own list, not to Posts. Overview is dark while the other tools are light. On a phone the Posts table scrolls sideways.

## 1 January 2027 - Standing principle: one kit, many parts

With Enrico's yes. START-HERE rule 11 and a new section in docs/conventions.md: every site is the shared base plus only the parts it needs; any site can lead; take the pattern, not the specifics; a better part replaces the weaker one after real use. Written as a standing rule with its reasons, not as history. Examples named: Desire Lines' Books editor as the model to test for content making; cardopoli.com's Tumblr-style kinds of post as the idea to keep. No code changed.

## 11 December 2026 - Desire Lines Editions joins the kit

With Enrico's yes. desirelineseditions.co.uk now follows the same rules and has the same back end as the other sites:
- 10 Dec, on its `main`: CLAUDE.md and AGENTS.md (a81793f), languageCode to locale (8709f9b), Hugo 0.171.2 (c8d089d), Sveltia 5.7.0 (78f2b5c). The old draft-branch routine is retired; a draft branch had failed to build on Cloudflare while `main` built fine.
- 11 Dec: the shared back end copied unchanged (25aee51): black bar, Sveltia pill, owner pill, Posts for the catalogue, Terms, Overview and Tools at the kit versions.
- Here: docs/sites/desire-lines-editions.md, a row in START-HERE, the README list, the register in docs/releases.md and kit-release.json.
Pending: Enrico signing in to Sveltia 5.7.0 on that site, then Posts and the Overview's build status signed in.

## 10 December 2026 - Hugo 0.171.2

Kit moved to Hugo 0.171.2 and locale (f49b388), then Sveltia 5.7.0 (4bd8eb1) once Enrico confirmed it on cardopoli; all three sites now match. Upgrade breaks found across the sites, worth knowing for any kit site: Hugo 0.171 trusts image file extensions (a JPEG named .png stops the build); 0.162+ blocks .html content files unless security.allowContent allows them; 0.171 removed site.Data (use hugo.Data); languageCode is deprecated (use locale). Sveltia 5 needs Chrome 140+, Firefox or Safari 18.2+. Method used: build every page on both versions, compare text and accessibility attributes, fix so both versions build, then switch.

## 9 December 2026 - Shared admin workflow

Synced the Posts manager and improved responsive Overview and Posts styling. Posts tools follow site settings for tags, clients, browsing and order. Preserved each site's Overview links, theme and content configuration. Checked shared JavaScript syntax. Deployed browser verification pending.

## 14 December 2026 - Tools: PDF tab and pdf_compress.py

- Asked by Enrico (installs PDF handler, "mostly compression"; tool page, kit script, and each Studio where it makes sense).
- Studio (`static/tools/studio.html`): new Files › PDF tab; kit `studio.json` lists it. `scripts/pdf_compress.py` does the same on the Mac. Rules and test results in docs/pdf.md. archive-pdf-tools and Ghostscript tested and not used (reasons there).
- Tests: headless Chrome 1300 and 390 wide, 5 PDFs, outputs pass `qpdf --check`, two-tone pages pixel-identical; Python script same files, same checks. Not checked: Safari, very large PDFs (memory).

## 15 December 2026 - Standing UX and UI requirements

Enrico requires established UX/UI good practice for every website and tool change. Added hard rule in START-HERE and reusable conventions covering user intention, consistency, low friction, accessible controls, explicit feedback, recovery and actual journey verification. Documentation only; no unverified project-builder code promoted or other sites changed.


## 16 December 2026 - Optional Clean / House back-end style

Desire Lines requested consistent neutral Clean and site-specific House styling. Added opt-in backend theme controller and stylesheet, plus optional site-specific navigation links; default sites and Worker-managed navigation remain unchanged. Documented the tokens and adoption procedure in docs/backend.md. JS syntax checked in the connected workspace; browser binaries unavailable for local visual verification. This registers an optional kit feature, not a rollout to other sites. Revert this commit to undo the kit change.


## 17 December 2026 - Compact mobile back-end navigation

Approved after Enrico's iPhone screenshot showed the full desktop menu wrapping into an oversized Sveltia pill. Introduced a reusable responsive disclosure component (960px and below), preserving desktop navigation, grouped links and their destinations, Clean / House, private/Worker-supplied bar boundaries, 44px touch targets, safe areas, scrollable panels and Escape/outside/resize dismissal. No changes to site content, authentication, data or the native CMS. Added browser and scoped accessibility checks in GitHub Actions; local JavaScript syntax passed but this executor's Chromium binary is unavailable. Rollout to the Desire Lines site follows successful kit tests; other site copies must preserve their own navigation and permissions.

Browser test runner follow-up: the initial GitHub run stopped at browser installation (ubuntu-latest now reports 26.04; the older Playwright release did not support it). Pin the runner to Ubuntu 24.04 and use the current Playwright release. No site rollout until the browser check passes.

The first supported browser run successfully opened the 390px menu, checked its bounds, targets, dismissal and House switching, then stopped because axe requires an explicit Playwright browser context. Changed the test fixture to use one. Browser acceptance remains the rollout gate.

Scoped axe found insufficient contrast on two mobile group labels in the House palette because of their opacity. Labels now use the full inherited ink colour. The test captures all remaining interaction checks before asserting contrast; use the runner's existing Chrome if available to avoid redundant browser downloads.

## 23 December 2026 - wording and navigation rules (from cardopoli.com's Clients page)

docs/conventions.md: Words gains the plain British English rule (no American corporate jargon; Enrico's own words stay his). UX and UI gains three rules proven on cardopoli.com's Clients page (b207d50): link words that say where you land (Client view / ... form / ... in Dropbox / View answers), a breadcrumb on every page (no dead ends), and the record-page order At a glance › sections › one Share section with a sticky jump bar. Apply when the other sites' back ends next change.

## 23 December 2026 - record pages built around steps (cardopoli.com Clients, bc86613 / 9e91486)

docs/conventions.md: the record-page rule now says steps row plus one Next button, each link once beside its step, the same steps and words on the other person's page; access managed on the page with dated history, never by editing files. Replaces the At a glance / Share layout written earlier the same evening.

## 24 December 2026 - one rules file: AGENTS.md

Enrico approved: AGENTS.md is the only rules file for assistants; CLAUDE.md is now the one line `@AGENTS.md`, which makes Claude Code read AGENTS.md (it reads CLAUDE.md, not AGENTS.md, when both exist; the import works on every version). Edit AGENTS.md only. Undo: revert this commit.

## 27 December 2026 - Music parked ideas

Recorded Enrico's four deferred features in docs/options.md: crossfade and gapless playback, audio-reactive visuals, offline downloads and the sleep timer. No code or site deployment change. Previous options and log archived in cardopoli/archive f45dcc026b525788a56a7da505d15dabc694a634 with matching source blob hashes.

Table formatting follow-up: restored the continuous Parked ideas table. Previous table archived at cardopoli/archive b21ccd9fc0856bfb76b1841d12852e75c1ca118f.

## 28 December 2026 - Windmill parked idea

Recorded automatic white underprint on dark paper as a parked idea in docs/options.md, as agreed in the Windmill ink-film handover. No shared code or site behaviour changed; implementation requires Enrico's later approval.

## 30 December 2026 - Plain guide to how the sites work

Enrico asked for a guide to every function on every site, by tool and language, always kept up to date. New `docs/how-it-works.md` is the master copy; START-HERE gains one line under "How to finish" (a change to a function updates the guide in the same piece of work) and a row in the table, README a link. Written from the code of eleven repositories and a read-only look at the Cloudflare account; nothing behind a sign-in was tested. Documentation only: no site, code or deployment change. Undo: revert this commit.

## 30 December 2026 - Hosting and versions corrected in the older pages

Approved by Enrico. This Was Tomorrow is hosted on GitHub Pages, not Cloudflare (its workflow publishes there, it has no wrangler file, and its domain is not on the Cloudflare account); cardopoli.com is no longer described as waiting to leave Tumblr. Statements of the current version now say Sveltia 5.7.0 and Hugo 0.171.2, checked against each site's `main`. Dated entries that describe what was true under 0.249.0 are left as history. Text only: backend, options, ai-notes, tips, shared, START-HERE and two site pages. Not changed, for a separate yes: the example workflow `docs/hugo.yml` (Hugo 0.160.1), a comment in `static/admin/index.html`, and `kit-release.json`. Undo: revert this commit.

## 1 January 2027 - One-menu admin template

The template follows the shared Sveltia 5.7.0 menu. Posts and Overview open inside the editor; the previous editor and its old navigation remain at /admin/classic/ using the same /admin/config.yml. The shared shell runs its Terminal / Clean button, theme storage, theme changes, timer and observer only when window.cpModeSwitch is true. The template leaves that option off. Added Terms to Overview beside the existing Tools link, as the old navigation is hidden inside the frames.

The old navigation browser test now exercises the template's classic address, with the worker fixture and existing assertions retained. Added a browser test of the built pages with Sveltia's test repository and stand-ins for repository reads, and wired it into the Responsive back-end menu workflow.

Local verification: Hugo 0.171.2 build passed with external photos disabled. The responsive navigation browser test passed. The new test passed at 1360, 1000, 800 and 390 pixels in headless Chromium 158: default Posts, both menu items, unsent title kept, links routed through the menu or opened in a new tab, native collection deep link, classic and direct navigation, no overlapping menu or frame, phone Menu and Back, and no uncaught script errors. Screenshots inspected at 1360 and 390 pixels. The existing narrow Posts table is horizontally scrollable; not changed. The kit has no live website. Real account sign-in, write operations and hosted CI were not tested locally. No settings or content changes. Undo: revert this commit; the original admin address and navigation return. The broader documentation update follows the website rollout.
