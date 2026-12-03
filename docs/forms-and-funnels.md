# Forms and funnels

From cardopoli.com (Dec 2026). Code: `cardopoli/cardopoli.com` › `static/brief/`, `layouts/go/`, `content/go/`,
`static/admin/config.yml` (collections `forms` and `funnels`).

## Forms
- One page for every form: `/brief/?f=<form>&c=<code>` (no `f` = the form called `brief`). Plain HTML and JS, no build.
- Each form is `static/brief/forms/<name>.json`: title, intro, thank-you, Page/Text colour, optional Dropbox file
  request link, optional Next step link, sections and questions. Edited in Sveltia › Forms; duplicate one to start.
- Kinds of question: short text, email, date, long text, pick one, pick several (most, Other box), colours (picker),
  rate love/fine/no (font samples or pictures), links with a why, upload (file request link).
  Questions with nothing to show (no pictures yet, no upload link) are left out by themselves.
- Answers are kept in the visitor's browser as they go. On Send: a `<form>-<code>-<date>.md` file with the main
  answers as properties at the top (Obsidian-friendly). Planned: the Dropbox inbox (docs/client-projects.md).
- **Steering choice:** a form can name a `selector` (a pick-several question, e.g. `needs`). Sections with `when`
  (a list of its options) show only when one of those is picked; hidden sections are left out of the answers.
  `?pick=photos,video` ticks options in advance. Example: cardopoli.com `forms/start.json`.
- Wording is the site owner's to write; placeholders in [brackets] until then.

## Funnels
- Campaign pages at `/go/<name>/` (`content/go/<name>/index.md`, Sveltia › Funnels), modular:
  1. the page (offer text, photos, palette colour, one button);
  2. optional form (`form: <name>`), opened with the campaign name as its code;
  3. optional booking link (`booking_url`): after the form's Send, or straight from the button when there's no form.
- Kept out of search engines and the sitemap (`cascade` in `content/go/_index.md`); the `/go/` list isn't built.
- `client:` = the Dropbox client folder the answers go to (default: the campaign name), e.g. `leads`.
- `picks: true` shows the form's steering options as buttons, each opening the form with that option ticked
  (example: cardopoli.com `/go/start/`).
- Live examples on cardopoli.com: `hello` (quick first contact) and `start` (service picker); duplicate one to start.
- Tip: reload /admin/ (Cmd+Shift+R) before editing; an editor tab left open from before can save old content back.
- Planned: follow-up emails through Brevo after Send (needs a worker; the key stays in Cloudflare settings).

## Adding them to another kit site
Copy `static/brief/`, `layouts/go/`, `content/go/` and the two collections from `static/admin/config.yml`;
add the colour block from docs/page-colours.md if the forms should take palette colours.
