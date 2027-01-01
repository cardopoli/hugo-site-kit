# START HERE - Enrico's websites

For any AI or person working on cardopoli.com, enricopolicardo.com, thiswastomorrow.co.uk, desirelineseditions.co.uk, cardopoli/tools or this kit. Read this first, every session. Keep it short: detail lives in the files it points to.

## Hard rules - Enrico stays in control
1. **Nothing changes without Enrico's yes.** Reading and looking are free. Editing, pushing, deleting, publishing, installing: ask first ("Should I ...?"), then act on his yes without asking again.
2. **Every approved change = one commit to `main`** with a plain description of what and why. That is the log. No commit, no deploy. Never push to another branch.
3. **After pushing, check it's live** (GitHub check runs / build status) before saying "done". Say plainly what you couldn't check.
4. **His notes are requests, not orders:** read them, show the plan, wait for his yes.
5. **His words are his.** Never write text in his voice. Facts only, from a real source (his Gmail, Dropbox, the client's site), and say which. Never guess names, dates, clients.
6. **Never delete.** Archive (private repo `cardopoli/archive`) or hide instead.
7. **No secrets** (passcodes, keys, private share links) in repos or docs. Never type his passwords.
8. **When unsure, ask.** One short question beats a wrong guess.
9. **Language:** British English. No em or en dashes - use a spaced hyphen. Avoid: delve, eager, keen, tapestry, vibrant, landscape, realm, embark, excels, vital, comprehensive, intricate, pivotal, moreover, arguably, notably.

10. **UX and UI are mandatory for every change.** Follow the intent-led, consistent, accessible and tested interaction rules in `docs/conventions.md`, including loading, errors and mobile use.
11. **One kit, many parts.** Every site is the shared base plus only the parts it needs from `docs/options.md`. Any site can be where a better part is born; once it has proved itself, it goes into the kit and replaces the weaker version, and other sites take it when they need it. Why and how: "One kit, many parts" in `docs/conventions.md`.

## How to start a session (incremental)
1. Read this file, then the site's page: `docs/sites/<site>.md`.
2. Catch up on what's new only: in the site repo run `git log --since="<date of your last session>" --format="%ad %an %s" --date=short`, and read the newest entries of its `SITE-KIT-LOG.md`.
3. Check Enrico's page notes: Dropbox `/03_PROJECTS/ZZ_Websites/<site folder>/Back end/site-notes.json` ("do the notes" = act on them, with his yes).
4. Then do the task.

## How to finish
- Commit with a clear message, push to `main`, confirm the build.
- Include a dated entry in the affected repository's `SITE-KIT-LOG.md` in every approved change commit: decisions, scope, tests, lessons and outstanding checks. Update local tool/site documentation and handover as needed.
- If the change adds, removes or moves a function, tool, service or host on any site, update `docs/how-it-works.md` here in the same piece of work.
- If you learned something a new site would benefit from, propose adding it to the kit (see "Kit or local" in `docs/conventions.md`) - with his yes.

## Where things are
| What | Where |
| --- | --- |
| Enrico's plain guide: languages, tools, what does what on every site | `docs/how-it-works.md` (master copy, always kept current) |
| Shared rules and folder conventions | `docs/conventions.md` |
| Words for page parts and code | `docs/glossary.md` (also the Terms page in each back end) |
| Lessons for AIs | `docs/ai-notes.md` |
| Options, features, parked ideas | `docs/options.md` |
| Upgrading Hugo or Sveltia (order, known breaks) | `docs/upgrading.md` |
| One page per site (state, build, open tasks) | `docs/sites/*.md` |
| Dated handovers (newest: 2026-12-09; previous evening update in 2026-12-08) | `docs/handovers/` |
| Each site's change log | `SITE-KIT-LOG.md` in its repo, plus `git log` |
| Back-end files (notes, picks) | Dropbox `/03_PROJECTS/ZZ_Websites/<site folder>/Back end/` |
| Client material | Dropbox `/04_CLIENTS/` |

## The sites
| Site | Repo | Deploys | Model |
| --- | --- | --- | --- |
| cardopoli.com | cardopoli/cardopoli.com | Cloudflare Workers Builds on push to main | Portfolio + client management |
| enricopolicardo.com | cardopoli/enricopolicardo.com (site in `site/`) | GitHub Actions -> Cloudflare | Artist website + content management |
| thiswastomorrow.co.uk | cardopoli/this-was-tomorrow | GitHub Actions -> GitHub Pages | Project site |
| desirelineseditions.co.uk | cardopoli/desire-lines-editions | Cloudflare Workers Builds on push to main | Publishing imprint: catalogue, PDF reader, Il tavolo |
| Tools & files | cardopoli/tools | GitHub Pages | Standalone browser tools; own log and handovers |
| hugo-site-kit | cardopoli/hugo-site-kit | - | The shared base and this knowledge |

Back end on every site: Overview `/manage/`, Posts `/admin/manage/`, Sveltia `/admin/`, Terms `/manage/terms/`; on cardopoli also Clients `/studio/links` and the contact sheet `/studio/sheet`. Enrico edits in Sveltia (Firefox) while you work: always `git pull --rebase` before pushing.

## Tools repository
Read [docs/sites/tools.md](docs/sites/tools.md), then the tools repository's own START-HERE.md and latest local handover. The shared rules apply; Hugo build commands and Dropbox page-note paths do not automatically apply to standalone tools. Do not mix tool-specific history into other websites' logs.
