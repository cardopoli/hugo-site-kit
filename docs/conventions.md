# Conventions - the rules that repeat

Anything that happens more than once gets one rule, written here, before it's built.

## Where files live (Dropbox)
- **Website back-end files** (page notes, contact-sheet picks, anything the sites write for Enrico or the assistants): `/03_PROJECTS/ZZ_Websites/<site folder>/Back end/`. Site folders: `Cardopoli`, `enricopolicardo.com`, `thiswastomorrow.co.uk`. Never in photo folders or client folders - those get shared with clients.
- **Client material** (briefs, deliverables, enquiries from the forms): `/04_CLIENTS/<CLIENT>/...` as set up in docs/client-projects.md; enquiries without a client in `/04_CLIENTS/LEADS/_inbox/`. Client pages only ever show project folders and their deliverables.
- **Photo originals:** `/00_Images/...` - only trimmed copies go online.

## Notes for assistants
- Enrico leaves directions with **Note** on any page; they're in each site's `Back end/site-notes.json`, keyed `site/page/`.
- "Do the notes": read them, confirm the plan with Enrico, do the work, clear each note, log it in the site's SITE-KIT-LOG.md.

## Words
- Use the names in docs/glossary.md (also the Terms page in each back end).

## Privacy and forms (8 Dec 2026)
- Every site has a **Privacy** page (`content/privacy.md`, template in the kit) linked from the footer or About, and a line under every form's send button: "How your details are used: Privacy".
- Update it whenever the site starts collecting something new (a form, a newsletter, analytics). No analytics or tracking without updating it first; anything that isn't needed for a feature also needs a consent banner.
- Fonts are self-hosted (`static/fonts/`), never loaded from Google.
- Send buttons: solid, the page's own ink on its colour, at least 44px tall - never a colour that could match the page.
