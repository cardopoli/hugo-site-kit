# Conventions - the rules that repeat

Anything that happens more than once gets one rule, written here, before it's built.

## Where files live (Dropbox)
- **Website back-end files** (page notes, contact-sheet picks, anything the sites write for Enrico or the assistants): `/03_PROJECTS/ZZ_Websites/<site folder>/Back end/`. Site folders: `Cardopoli.com`, `enricopolicardo.com`, `thiswastomorrow.co.uk`. Never in photo folders or client folders - those get shared with clients.
- **Client material** (briefs, deliverables, enquiries from the forms): `/04_CLIENTS/<CLIENT>/...` as set up in docs/client-projects.md; enquiries without a client in `/04_CLIENTS/LEADS/_inbox/`. Client pages only ever show project folders and their deliverables.
- **Photo originals:** `/00_Images/...` - only trimmed copies go online.

- **Website photos (Dropbox as a source):** each site's photo library is a small folder `/03_PROJECTS/ZZ_Websites/<site folder>/Photos`, shared view-only; its link is the build secret `PHOTOS_URL` - in Cloudflare it must go under Settings > Build > Variables and secrets (not Runtime variables). To rebuild by hand: Deployments > latest build > Retry, or push any commit. Never point `PHOTOS_URL` at `00_Photos` (134 GB) or at a whole site folder (its Back end must stay private). Photos already inside the repo keep working.

## Notes for assistants
- Enrico leaves directions with **Note** on any page; they're in each site's `Back end/site-notes.json`, keyed `site/page/`.
- "Do the notes": read them, confirm the plan with Enrico, do the work, clear each note, log it in the site's SITE-KIT-LOG.md.

## Words
- Use the names in docs/glossary.md (also the Terms page in each back end).
- Plain British English, as Enrico would say it to someone in person: European manners and social norms, no American corporate or SaaS jargon (portal, deliverables, onboarding, touch base, submitted/not completed). Say "Their page", "Finished files", "Answered 23 Dec 2026", "Not answered yet". Words in Enrico's voice (client messages, bios) stay his: assistants don't write them. (23 Dec 2026)

## Privacy and forms (8 Dec 2026)
- Every site has a **Privacy** page (`content/privacy.md`, template in the kit) linked from the footer or About, and a line under every form's send button: "How your details are used: Privacy".
- Update it whenever the site starts collecting something new (a form, a newsletter, analytics). No analytics or tracking without updating it first; anything that isn't needed for a feature also needs a consent banner.
- Fonts are self-hosted (`static/fonts/`), never loaded from Google.
- Send buttons: solid, the page's own ink on its colour, at least 44px tall - never a colour that could match the page.

## Changes and logging (8 Dec 2026)
- Every change Enrico approves is one commit to `main` with a plain message ("What: why"). The Git history is the automatic, incremental log; Cloudflare deploys from it.
- `SITE-KIT-LOG.md` (in each repo) holds the why: decisions, lessons, things the next person must know. Newest entries at the bottom, dated.

## One kit, many parts (standing principle)
- **What:** the kit is a shelf of finished parts. Every site is the shared base (editor, Posts, Overview, the managing tools, fonts and palette) plus only the parts its job needs (clients, books, PDF reader and so on). enricopolicardo.com has no clients or books; cardopoli.com has clients; Desire Lines has books. A site never carries a part it doesn't use.
- **Why:** one fix helps every site; each site stays as simple as its job; whoever works on any site (Enrico, Claude, ChatGPT) finds the same structure and the same words.
- **Any site can lead.** A part is usually born on the site that needs it first. When one site does something better than the kit's version, that becomes the candidate for every site where it fits.
- **Take the pattern, not the specifics.** What moves into the kit is the way of working (for example "one page per item, one Save"), not one site's fields, names or look.
- **Replace, don't pile up.** A better part replaces the weaker one, so there is one way to do each thing. It moves after real use on its own site (about a week) and with Enrico's yes; the old way stays available until the new one works on each site.
- **Current examples (these will change):** Desire Lines' Books editor (one page per book, one clear Save) is the model to test for making content on every site. cardopoli.com's editor has the right idea, Tumblr-style kinds of post (photo, text, video and so on), without a good way to use it yet. Together they point to: choose a kind of post, fill in one page, press Save.

## Kit or local (8 Dec 2026)
- **Kit:** anything a new site would benefit from - shared code and fixes, process and rules, lessons about the tools (Hugo, Cloudflare, Sveltia, accessibility, AI working habits).
- **Local:** a site's own content and look, client facts, one-off layouts.
- **Unsure:** keep it local and add a line to "Candidates" below. When a second site needs it, move it into the kit ("rule of two"). Moving something into the kit needs Enrico's yes.

### Candidates (local now, kit when a second site wants them)
- cardopoli: dithered 1-bit pager icons; logo returns to your spot in the grid (sessionStorage trail); films as one framed still with a quiet play button; draggable project panel.

## Standalone tools maintenance (8 Dec 2026)
- cardopoli/tools follows the shared approval, incremental catch-up, main-only commit, verification and logging rules, with its own START-HERE.md, SITE-KIT-LOG.md, docs/tools/ and docs/handovers/.
- Every approved change in every participating repository includes a dated local log entry in the same commit; update relevant documentation and handovers for changed behaviour, decisions or blockers. Record actual verification, not assumed success.
- Shared conventions and reusable lessons belong in this kit with Enrico's approval. Local changes do not require unrelated website commits. Static tools have their own test and deployment procedure; do not impose Hugo builds or Dropbox connections.

## UX and UI - standing requirements (15 Dec 2026)
- Every link says where you land, always in the same words (23 Dec 2026, from cardopoli.com's Clients page): **Client view ↗** = their page as they see it; **... form ↗** = what they fill in; **... in Dropbox ↗** = the folder; **View answers** = read only, on the page. One destination, one name.
- Every page has a way back: a location breadcrumb (each level a link, the current page last and not a link). No dead ends, including pages opened in a new tab.
- A record page is built around its steps (23 Dec 2026, replaces the At a glance / Share layout tried the same evening, which still felt chaotic): each thing shows its steps as a row (e.g. Brief › In progress › Finished files, ticks for done, the current one filled) and **one Next button** for what to do now. Every link sits once, next to the step it belongs to; quieter links go underneath. The other person's page shows the same steps in the same words, with their turn in bold.
- Access is managed on the page, never by editing files: add or remove an address; removing sets an end date (never deletes) and every change first keeps a dated copy of the previous file.
- Design for the user's intent, not the implementation. Buttons name the specific action and outcome; technical workflow names are secondary explanations. Distinguish requests from completed changes and publication.
- Reuse established visual tokens, typography, spacing, controls and interaction patterns. Avoid introducing a new design system for an isolated feature.
- Minimise typing and repeated decisions: searchable real records, sensible safe defaults, preserved selections and clear contextual choices. Use progressive disclosure for advanced controls.
- Loading, paging, empty results, errors, retries and confirmations are part of the design. Preserve context and prevent duplicate submissions. Never report success before confirmation.
- Keep keyboard access, focus, labels, contrast, target sizes and responsive desktop/mobile layouts in scope. Respect reduced motion. Check WCAG guidance and established usability heuristics where relevant.
- Test actual user journeys, including failure and recovery paths, at desktop and mobile sizes. A successful build is not a usability test. Record actual results and outstanding checks before wider rollout.
