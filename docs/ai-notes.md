# Notes for AI sessions (Claude) working on these sites

Read this, docs/shared.md and the site's page in docs/sites/ before changing anything. For media/hosting changes also read docs/cloudflare-media-migration.md.

## Enrico's rules

- Ask a yes/no before writing or changing anything; reading and looking things up is fine without asking.
- British English. Never em dashes: use hyphens. No art-speak.
- Push him to write his own raw text (project intros, bio) and refine it; don't generate copy from scratch.
- Check facts (DNS records, addresses, funder wording) against the real source before using them.
- Never commit secrets or private share links; never read or publish Tumblr `conversations/`.
- Never delete work: superseded things go to `cardopoli/archive`.
- Photos live in Dropbox, including the 397 verified originals on enricopolicardo.com. Never delete a photo to silence a warning. Retain the permanent restoration manifest; use the recovery branch if an original is missing. New uploads may still be local.
- He edits in Firefox.
- **Keep the kit current.** Anything built on a site that could be reused goes into docs/options.md (status, where
  the code lives) and a docs page the same session; general pieces move into the kit itself. Follow the procedure
  at the bottom of docs/options.md.

- **The ecosystem comes first.** Before any change, check it against what is already built (the three sites, their
  back ends, the shared Posts/Overview/Tools pages, the kit) and warn Enrico up front, before building, if it alters
  the structure, touches other pages or sites, or could break something. Say what it costs (work, build time,
  addresses, follow-on fixes). A change that shifts the balance a lot gets weighed against that cost first.
  Example: renaming post folders forces every photo to be resized again on the next build (about 30 minutes) -
  say so before, not after.
  Enrico's rule of thumb: change is always fine; a lot of change is fine when the gain is noticeable; a lot of
  change and risk for little gain is not worth it. Also weigh: can it be undone easily (then it's cheap to try),
  and does it leave one more thing someone has to remember.
- Check every design or UX idea of Enrico's against UX and UI principles before building it, and say so when a
  principle points elsewhere (e.g. hover-only panels fail on touch screens: add a tap target too). Build the better
  version; he asked for this explicitly (5 Dec 2026).
- His portfolios are a curated selection aimed at now and the future, not an archive: hide rather than delete,
  no import dates, homepage = a selection.

## How the session environment behaves (learned the hard way)

- **The workspace can't reach `*.github.io`, `*.workers.dev` or Dropbox file links** through its proxy. So:
  - test builds that need Dropbox or the proxy by pushing and reading the GitHub Actions log
    (`gh run view <id> --log | grep -E "MISSING|photo link failed|WARN"`);
  - check a live page with Claude in Chrome (a quick `document.querySelectorAll('.plate').length`), not WebFetch:
    WebFetch caches pages for about 15 minutes and missed fresh changes.
- `hugo` is installed locally; build the kit or a site locally for anything that doesn't need the network.
- **Dropbox connector:** it can list, search, copy and make share links, but it can't upload a file you made
  (an image, say). Send the file to Enrico and ask him to drop it into the folder.
- A shared folder link's `get_shared_link_metadata` gives its real path: use that to list the folder.
- `rm -rf` on content can be refused: move things aside instead.
- `gh` calls that use GraphQL (`gh workflow run`, `gh pr create`) are refused here. Use REST: e.g.
  `gh api -X POST repos/OWNER/REPO/actions/workflows/site.yml/dispatches -f ref=main`. `gh cache list` is refused too.
- Read build timings with `gh run view <id> --json jobs`; a step stuck in "Build" for minutes is image resizing.
- `gh pr create` may be blocked: use `gh api repos/OWNER/REPO/pulls -X POST`. The session can't delete branches:
  ask Enrico to do it on GitHub.
- Pushing: Sveltia and bots commit to `main` too. `git pull --rebase origin main` first, then
  `git -c push.negotiate=true push origin HEAD:main`.
- Fetching files from Dropbox into a repo when the shell can't: a GitHub Actions job in the private
  `cardopoli/archive` repo can download and commit them to a scratch branch.
- Hugo templates: a map key with a dot (Dropbox's `.tag`) can't be used with `where`; use `index . ".tag"`.
  `resources.GetRemote` can POST (`method`, `headers`, `body`) and takes a `key` to cache by something stable
  (a Dropbox `content_hash`) when the address changes every build.

## Where to look first when something breaks

| Symptom | Look at |
| --- | --- |
| Photo missing | build log "Check local media first" line; Post manager › Check; file name spelling; spaces need `![](<...>)` |
| Build takes 10+ minutes | check original cache, media revision key, remote fetches and Hugo resource cache; do not assume all processed images were newly resized |
| Post not on its project page | `projects:` empty; the folder doesn't set it |
| Editor says "browser not supported" | Sveltia 5 needs Chrome 140+, Firefox or Safari 18.2+; update the browser or use Firefox |
| Folder shows nothing | `dropbox_proxy` in `hugo.toml`; the folder must be shared and in Enrico's Dropbox |
| Editor won't sign in | `ALLOWED_DOMAINS` on the sign-in worker (docs/shared.md) |
| Editor "New" greyed out | `create: true` on that collection |
| CSS or links broken online only | `baseURL`, `relativeURLs` off, `relURL` in templates |
| Menu all underlined in Safari | `text-decoration` shorthand: docs/tips.md |
| Editor buttons missing | they only show in Rich text mode; `admin/components.js` loaded after Sveltia; console errors in /admin/ |
| Pages deploy fails but Cloudflare succeeds | check artifact upload and Cloudflare logs separately; see migration guide |
| Old address 404s | the site's 404 page script and `aliases` |


## Nested photography collections

See [Nested collections](nested-collections.md) for the explicit folder-move policy, manifest migration and Mitteleuropa regression. The existing flat kit catalogue is not converted to nested mode by default.


## Optional photography editorial UX

See [Editorial UX](editorial-ux.md) for cover and preview settings, legacy compatibility, and purpose-specific editing recipes. Do not apply the photography schema to the default flat catalogue.

## Facts, names and links on portfolio posts (6 Dec 2026)

- Check every name against the person's or brand's own page before it goes public. Found this way: McWilliams was McWilliam (Bags),
  Eliot Dodd was Elliot Dodd, Hendry Hudson was Henry Hudson. Fix titles, client, tags and alt text; keep the page address.
- Client = who commissioned and paid. Agencies and retailers come first: McWilliam came through 3b1, Saint Laurent through Farfetch,
  Fiorious through Defected, Pure Reason Revolution through Sony Music. The brand goes in Credits.
- Artists are usually direct commissions. Own projects (The Behaviourist, This Was Tomorrow) are Personal.
- Facts lines are plain, sourced and short; Enrico rewrites any of them in his voice. Credits stay internal.
- Pronouns in alt text: follow the person's own published wording (Ebe Oke: they), or leave pronouns out.

## Layout lessons (6 Dec 2026)

- Before redesigning a page "like the other site", open the other site and look (build it locally and screenshot) - two
  drafts were wasted guessing what "like enricopolicardo.com" meant.
- A reveal-on-hover plus a click toggle makes the button look dead (the click opens what hover already showed). Pick one
  behaviour per state: hover = peek, click = pin.
- An overlay must never cover its own trigger; give a pinned overlay its own Close once the trigger scrolls away.
- position: relative inherits any old `top:` offset - reset `top: auto` when changing a fixed/sticky element back.

## UX/UI checks before calling a page done (6 Dec 2026)

- Run axe (WCAG 2 A/AA) on home, a post, Info, Links, in Playwright; target: no violations.
- Grey text on the paper needs 4.5:1: --cp-dim #6b6b6b (not #8a8a8a); faded filters at opacity .64 (not .4).
- Tap areas at least 24px on phones: invisible ::after padding on small links, so the look stays the same.
- Every page needs one h1 (visually hidden where the design has none).
- A full-screen opener image must not be cropped to nothing on wide screens: object-fit: contain, and leave the filters in view.

- Cardopoli project controls: keep INFO and its panel on the left, upper All work aligned right, bottom All work centred. Do not move the panel to match the return link.

- Cardopoli project INFO interaction (6 Dec): explicit click/tap, no hover/pin persistence; panel below metadata, close on INFO/Close/Escape. Client dashboard document previews are owner-only, rendered as escaped text; distinguish missing submissions from Dropbox read errors. Do not expose raw Dropbox paths or documents to public routes. Deployment, Playwright and axe checks outstanding.

### 6 Dec 2026 - grouped back end and workflow help
Overview is the entry point. Content = Contact sheet (optional), Posts; Business = Clients (optional); Website = Admin, Design where enabled, Tools and existing advanced Code access via Overview. Help opens the expandable workflow guide at /manage/#workflow. Posts tabs: All posts, Tags, Display order, Organise, Content checks. Client terms: Enquiries, Client profile, Client portal. Contact sheet is not a client route. Browser Back/Forward replace redundant global buttons. The shared configuration uses `clients` and `contact_sheet` booleans and the existing `tools` list. Worker-managed Cardopoli supplies the authenticated bar and CMS pill; other sites use the shared browser script. Public-page owner shortcuts include Overview, Contact sheet, Posts, Clients and Help. Existing URLs, permissions, data and functionality are retained; navigation visibility does not constitute access control. The guide explains archive selections (manual post processing), client folders, submitted profiles/briefs, deliverables, owner/client/public access and deployment. Shared kit updated, other live sites not automatically migrated. Source changes committed; live deployment, Hugo build, accessibility and desktop/mobile authenticated visual checks remain outstanding. No new field-level tooltips added in this pass.

**6 Dec 2026 - navigation refinement:** Contact sheet is a contextual action in Posts, not a top-level section. The `contact_sheet` option enables the Posts header link (owner-only on Cardopoli). Overview describes it within Posts; the workflow guide retains a direct link. On `/studio/sheet`, Posts is active and a breadcrumb returns to Posts. Global bar and public/CMS shortcuts no longer list Contact sheet separately. Existing route, selection logic and Dropbox storage are unchanged. This supersedes the earlier top-level Contact sheet arrangement. Live deployment and visual verification pending.

### 6 Dec 2026 - client dashboard UX refinement
The individual client dashboard now prioritises client identity and New project, followed by Client profile, Projects, and Client access & communication. Profiles/briefs distinguish Complete from View; submitted history remains available. Project rows distinguish project number, Dropbox project folder (working and deliverables), and Preview deliverables (client-facing page). All link and prepared-message actions are collapsed into Share profile questionnaire, Share project with client, or Share client access; expanded sections show the destination URL, purpose and specific copy labels. Prepared messages retain existing client passcodes; raw links do not include them. Client passcode lives in the access section, and Prepare email retains the editable mail workflow. Client folder and local help are secondary footer actions. No changes to client-facing routes, Dropbox folders, documents, authentication or message templates. Worker and embedded browser JS syntax checks passed; deployment and authenticated desktop/mobile and accessibility testing remain pending.

### 6 Dec 2026 - Sveltia deep links and work classification
Sveltia v0.249.0 resolves entry routes by collection-relative subPath without the file extension, not by the generated slug. For `content/work/example/index.md`, use `/admin/#/collections/work/entries/example/index`. File collection routes still use the configured file name. Encode path segments individually and preserve slashes. Cardopoli public Edit shortcuts, Posts manager and Overview have been corrected. Other site copies require a compatibility check against their pinned CMS version before synchronisation. Cardopoli's multi-select discipline field now covers Photography, Motion / video, Creative / art direction, Graphic design, Brand strategy, Marketing strategy, Digital marketing, Website design, Website management and Consultation. Existing discipline values and public filters are retained; do not infer historical service credits. Client project kinds keep existing codes and words; Brand strategy adds BS. Brief and start questionnaires include a dedicated Brand strategy section. No content migration or public filter expansion.

Tools repository: application installation must follow Positive Film and 1-bit Reduction: inline near the title/introduction, small plain controls, native install event only, accurate local/network notes, no footer/floating install button. Existing icons unchanged. Shared install script and stylesheet updated in tools commit ee277c4. Live deployment and visual testing remain outstanding.

## Shared release discipline
Read docs/releases.md and kit-release.json before modifying shared infrastructure. Update the central register and the affected site's SITE-KIT-LOG.md and kit-version.json in each release. Never claim a version is deployed or tested just because it was committed. Preserve local settings and explicitly record incompatible modules.

### Site-originated contributions - Cardopoli, 6 December 2026
Cardopoli commit 1a5468c introduces a separate management favicon at /favicon-backend.svg. Static admin, Posts, Overview and Tools pages link it; the owner worker injects it only for authenticated Clients and Contact sheet routes. Public and client-facing favicons remain independent. Reusable lesson: a distinct backend favicon is an optional convention, not a mandatory shared design. Each site supplies its own artwork. Do not propagate this specific icon or overwrite local template customisations. Record site-originated improvements as core candidates, optional modules or site-specific knowledge; the Kit receives reusable contributions as well as distributing reviewed releases. Source committed; deployment and visual verification pending.

## Lessons, 7 Dec 2026
- See-through + blur panels turn grey over dark photos. Use solid paper for labels on photography.
- An unlabelled arrow on a photo reads as "next picture". Keep mobile and desktop interactions the same where possible; two stages beat three.
- Hover states stick after a tap on phones: wrap hover-only styling in `@media (hover:hover)`.
- Push to main, then confirm the Cloudflare check run on GitHub (`gh api repos/<owner>/<repo>/commits/<sha>/check-runs`) before saying it's live.

## Lessons, 7 Dec 2026 (late)
- Show, don't describe: Enrico judges by looking. Send one annotated screenshot of the real page, explained in plain words ("the bottom of the McWilliam post"), not a collage.
- Build previews locally and only push after he says yes; offer an off switch for anything experimental.
- Check class names before styling a new component (`grep` the templates): reusing `.cp-next` would have broken the slideshow.
- Restoring focus after closing a viewer is correct for accessibility, but draws a ring for mouse users in some browsers: track keyboard vs pointer (`html.kbd`) instead of fighting `:focus-visible`.
- Anything hidden by JavaScript on load must start hidden in CSS (`html.js`), or it flashes.
