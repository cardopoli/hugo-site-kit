# How the websites work

Enrico's plain guide: which languages and tools are used, and what does what on every site. Checked against the code
and the live Cloudflare account on 30 December 2026. Details for assistants stay in `docs/sites/` and `docs/backend.md`.

**This is the master copy. Keep it current:** any approved change that adds, removes or moves a function, tool, service,
language or host updates the matching line here in the same piece of work, and the date above. Plain words, no
secrets, no open faults (this repo is public). Other copies are made from this one, never the other way round.

## The whole thing in one minute

Your four main sites are the same machine with different content. Text files sit in GitHub, Hugo turns them into finished pages, and a host serves those pages.

```mermaid
flowchart TD
  you["You, in the back end<br/>words, pictures, settings"] --> gh
  ai["An assistant, in the code<br/>after your yes"] --> gh
  gh["GitHub: the master copy<br/>each save is a commit"] -->|a commit on main starts the build| hugo
  hugo["Hugo: the build<br/>content + templates = finished pages"] -->|finished files are published| host
  host["Cloudflare or GitHub Pages: the host<br/>on Cloudflare, a Worker can also answer live"] -->|HTML, CSS and JavaScript arrive| browser["The visitor's browser"]
  dbx["Dropbox"] -->|photo originals| hugo
  dbx -->|client folders, galleries, notes, large PDFs| host
```

Almost everything on your sites is one of two kinds, and knowing which tells you where to look:

- **Fixed at build time.** Made once by Hugo, the same for everybody until the next commit: posts, texts, menus, resized photos.
- **Live.** Worked out at the moment someone visits, by a Worker (on the server) or by JavaScript (in their browser): client pages, forms, sign-in, filters, the map.

If a change does not show, a fixed thing probably has not been rebuilt. If something shows but does not respond, look at the live part.

## The languages

Three languages make the page a visitor sees: HTML, CSS and JavaScript. The rest prepare those three, store information or do chores.

| Language | What it does | Think of it as | Files | Example of yours |
| --- | --- | --- | --- | --- |
| Markdown | Your text, with light marks for headings, links and pictures | The typescript | `.md` | Every post and page in `content/` |
| YAML | Labelled settings: title, cover, tags | The form clipped to the typescript | `.yml`, and the top of each `.md` | `data/order.yml`, the homepage order |
| HTML | What is on the page: a heading, a photo, a link | The structure | `.html` | Every page Hugo writes |
| Hugo templates | HTML with gaps in double curly brackets, filled at build time | The mould | `.html` in `layouts/` | `layouts/work/single.html`, the cardopoli post page |
| CSS | How it looks: type, colour, spacing, phone layout | The art direction | `.css` | `cardopoli.css` |
| JavaScript | What happens: click, filter, drag, save | The behaviour | `.js`, `.mjs` | Filters and photo viewers in the browser; Workers on Cloudflare |
| JSON | Lists and settings written for programs | An index card | `.json` | `backend.json`: which tools a back end shows |
| TOML | One main settings file for each Hugo site | The site's passport | `hugo.toml` | Name, address, menu, web address patterns |
| Python | Chores run out of sight | The studio assistant | `.py` | Fetching photos for a build; the daily Opportunities check |
| SQL | Questions put to a database | The filing clerk | `.sql` | The Opportunities subscriber list |
| Shell | Commands run in order | The checklist | `.sh` | `photos.sh`, run just before a cardopoli build |

Two specialists appear only in the tools: Processing (`.pde`), for your sketches in Processing Studio, and ExtendScript (`.jsx`), for the InDesign scripts.

### One post, four languages

Dalston Drinks on cardopoli.com starts as a file with labelled settings on top (YAML). Your text, when a post has any, goes underneath (Markdown):

```yaml
title: DALSTON DRINKS
cover: dalston-aligned.gif
columns: slide
client: Dalston's
tags:
  - still life
  - ecom
home: true
```

- **Hugo** reads it and pours it into the post template. `columns: slide` picks the slideshow, `home: true` puts it on the homepage.
- **HTML** is the result: the title, the pictures, the links, in order.
- **CSS** sets the type, the spacing and how it folds on a phone.
- **JavaScript** moves the slideshow when you press the arrow.

When you edit in Sveltia you are filling in this file through a form. Nothing more mysterious than that.

## The tools and services

Languages are what things are written in. These are the programs and services that run them.

### Making the site

| Tool | What it does for you |
| --- | --- |
| Git | Remembers every version of every file. A commit is one saved change with a note |
| GitHub | Keeps the Git copies online, one repo per site. `main` is the version that goes live |
| Hugo | Builds the site: content + templates = finished pages |
| Sveltia | The editor at `/admin/`. A form on top of the files; saving makes a commit |
| GitHub Actions | A temporary computer that runs jobs: builds, checks, the daily Opportunities search |
| Node.js and npm | Run JavaScript outside a browser: tests, and installing Hugo on Cloudflare |
| hugo-site-kit | Your own starting point: the shared back end, templates, rules and lessons |

### Serving and storing

| Service | What it does for you |
| --- | --- |
| Cloudflare Workers | Hosts cardopoli.com, enricopolicardo.com and Desire Lines, and runs the small programs behind them |
| Workers Builds | Cloudflare's own builder: a push to `main` builds and publishes cardopoli.com and Desire Lines |
| GitHub Pages | Free hosting for plain files: This Was Tomorrow, Tools, Opportunities, the TBHVRST DJ page, rethinkable.org |
| Cloudflare DNS | The address book: says which server answers for a domain. Holds three of your domains |
| Cloudflare email | Forwards info@cardopoli.com to your inbox, and sends codes, alerts and the Monday email |
| Turnstile | Cloudflare's “are you human” check on forms and sign-in |
| R2 | Cloudflare file storage: Desire Lines PDFs, reader accounts and orders |
| D1 | A small database: Opportunities subscribers |
| Durable Objects | A small, strict memory: sign-in codes and sessions |
| Dropbox | Your originals, client folders, page notes and tasks |

### Your own small servers

Seven Workers run in your Cloudflare account. Three serve a website each; the other four do jobs for them.

| Worker | Job |
| --- | --- |
| `cardopoli` | Serves cardopoli.com, client pages, forms, Contact Sheet |
| `enricopolicardo` | Serves enricopolicardo.com and streams one PDF too large to host with the site |
| `desire-lines-editions` | Serves Desire Lines, guards the PDFs, handles readers and reservations |
| `website-services` | Shared by the sites: page notes, Tasker, Media Library, email codes, sending mail |
| `sveltia-cms-auth` | Lets Sveltia sign you in with GitHub |
| `dropbox-proxy` | Lists shared Dropbox folders so galleries and audio players can show them |
| `opportunities` | Sign-up and the Monday email |

### Outside services

| Service | Where | What it does |
| --- | --- | --- |
| Formspree | This Was Tomorrow | Receives the RSVP, release form and usage licence |
| Leaflet and OpenStreetMap | This Was Tomorrow | The map: Leaflet is the code, OpenStreetMap the drawing |
| Mollie | Desire Lines | Payments, test mode only |
| Tumblr | thebehaviourist.net | Still hosts the whole site |

## Site by site

The four main sites share Hugo 0.171.2, Sveltia 5.7.0 and the same back end. They differ in who builds them, where they live and what runs live.

| Site | Built by | Lives on | What runs live |
| --- | --- | --- | --- |
| cardopoli.com | Cloudflare | Cloudflare | Client pages, forms, email sign-in |
| enricopolicardo.com | GitHub Actions | Cloudflare | One PDF; the rest is fixed pages |
| thiswastomorrow.co.uk | GitHub Actions | GitHub Pages | Map, Dropbox audio and galleries, in the browser |
| desirelineseditions.co.uk | Cloudflare | Cloudflare | PDF reader, reader accounts, reservations |

### cardopoli.com: portfolio and client management

| Function | How it works |
| --- | --- |
| Homepage grid and filters | Hugo writes every tile; JavaScript shows and hides them by tag, without reloading |
| Post page | Hugo gathers the photos into a gallery; JavaScript runs the slideshow, the viewer and the draggable info panel |
| Logo takes you back to your spot | JavaScript remembers where you were, in that browser tab only |
| Index (`/links/`) and Terminal mode | A Hugo page; the Terminal look is CSS, and the choice is remembered in the visitor's browser |
| Campaign pages (`/go/...`) | Hugo pages you edit under Funnels, each able to lead to a form |
| Forms (`/brief/`) | The questions are JSON files, JavaScript draws them, the Worker files the answers in Dropbox and emails you |
| Client pages (`/studio/...`) | Not made by Hugo. The Worker reads `/04_CLIENTS` in Dropbox and writes the page on the spot |
| Client sign-in | An emailed code. The addresses allowed in sit in `access.json` in each client's folder |
| Proposals | Text files in the project's `proposals/` folder; the client sees only the ones you tick |
| Old Tumblr addresses | Aliases in the posts and a small script on the 404 page send people to the right post |

### enricopolicardo.com: artist website

| Function | How it works |
| --- | --- |
| Project pages | Hugo groups posts by the `projects:` field. The folder is only for tidiness |
| Tag pages (`/tagged/...`) | Same idea, from `tags:` |
| Photo strip and full-screen viewer | JavaScript (`strip.js`, `viewer.js`); without it the strip still scrolls |
| Photos | 397 originals live in Dropbox. Python fetches and checks them during the build, then Hugo makes the web sizes |
| Menu | One file, `site/data/nav.yml`, edited in Sveltia |
| Drifting favicon | `favicon.js` slowly changes its colour |
| Branded Trash PDF | Streamed from Dropbox by the Worker, because it is too large to publish with the site |

### thiswastomorrow.co.uk: project site

| Function | How it works |
| --- | --- |
| Sites, Audio, Installs | Hugo pages. Audio files sit in `content/exhibition/` but publish at `/audio/` |
| Audio players and galleries | JavaScript asks `dropbox-proxy` for the folder's files, then plays or shows them |
| Map | Leaflet draws OpenStreetMap; Hugo adds the places |
| Conversations | Transcripts kept as HTML files; JavaScript opens them in a side panel so the audio keeps playing |
| Quotes | One JSON file, edited in Sveltia |
| Publications | pdf.js, a PDF reader written in JavaScript |
| RSVP, release form, usage licence | Sent to Formspree, not to your own server |

### desirelineseditions.co.uk: publishing imprint

| Function | How it works |
| --- | --- |
| Catalogue | One Markdown file per publication |
| Reader (`/catalogue/.../read/`) | pdf.js. The Worker hands out only as much of the book as you allow |
| Print PDF and Show PDF | Two files per book: Print for Il tavolo and orders, Show for reading online |
| Secret links | The Worker checks the link, then opens the amount set for it |
| Gleaning | JavaScript builds the reader's selection; the Worker saves it to their account |
| Reader accounts and reservations | An emailed code to sign in; records in R2. A reservation takes no money |
| Il tavolo | Cuts and imposes PDFs in your own browser with pdf-lib, a JavaScript library |
| Mollie checkout | Test mode only: nobody can be charged |

### The smaller ones

| Site | What it is | How it runs |
| --- | --- | --- |
| [Opportunities](https://cardopoli.github.io/opportunities/) | Grants and open calls, matched to skills | Python checks 28 sources each morning and saves a JSON list (31 more are links to check by hand); JavaScript matches it to your profile by counting keywords, no AI. The Worker sends the Monday email |
| [Tools](https://cardopoli.github.io/tools/) | Your browser tools: Windmill, Shredder, Positive Film, Music and more | Plain HTML, CSS and JavaScript, no Hugo. The image and print tools work in the browser |
| thebehaviourist.net | Photo project | On Tumblr. Your theme is one HTML file, `theme.html`, pasted into Tumblr; Python builds it from the source |
| [TBHVRST DJ page](https://cardopoli.github.io/tbhvrst/dj/) | DJ page | One HTML file on GitHub Pages, plus a separate version for Tumblr |
| rethinkable.org | Front door to the festival | A single HTML file on GitHub Pages; its logo loads from rethinkablefestival.com |

## The back end

Every back-end tool does one of two things: it writes to GitHub, which changes the site after a rebuild, or it writes to Dropbox, which changes only your private working files.

| Tool | Where | What it does | Writes to |
| --- | --- | --- | --- |
| Overview | `/manage/` | Every page and tool, build status, recent changes | Nothing, it only reads |
| Sveltia | `/admin/` | One post or page at a time, all its fields. One menu for every back-end tool: tools opened from Overview join it, like tabs; **+ New** at the top right | GitHub |
| Posts (Books on Desire Lines) | `/admin/manage/` | Many posts at once: titles, tags, hide, order. **New post** button opens an empty post in the editor | GitHub |
| Tools (Utilities) | `/tools/studio.html` | Makes embeds, QR codes, ISBN barcodes, lighter PDFs | Nothing: you copy or download the result |
| Design | `/admin/design/` | Type, spacing and colours. On enricopolicardo.com and This Was Tomorrow | GitHub |
| Terms | `/manage/terms/` | What the words mean | Nothing |
| Note | On any page, when signed in | Leaves a direction for an assistant | Dropbox |
| Tasker | `/manage/tasker/` | Turns notes and picks into tasks you approve | Dropbox |
| Media Library | `/admin/dropbox-media/` | Browse and download from Dropbox | Nothing, it only reads |

Only on cardopoli.com:

| Tool | Where | What it does | Writes to |
| --- | --- | --- | --- |
| Editor | `/admin/editor/` | Builds a post by dragging media | GitHub |
| Contact Sheet | `/studio/sheet` | Pick frames from Dropbox for a post | Dropbox |
| Clients | `/studio/links` | Clients, projects, answers, proposals, finished files | Dropbox |

Only on Desire Lines:

| Tool | Where | What it does | Writes to |
| --- | --- | --- | --- |
| Il tavolo | `/tools/tavolo/` | Cut PDFs into sections, print booklets | Your computer; new books go to GitHub |
| Orders | `/manage/orders/` | Reservations and print batches | R2 |
| Agreements | `/manage/agreements/` | Draft author agreements | Your browser only: copy or download the draft |

### Who can get in

- **Sveltia, Posts, Tasker, notes:** your GitHub account. Sveltia keeps the sign-in in your browser and the others borrow it.
- **Clients and Contact Sheet:** your Studio passcode, remembered for a year in that browser.
- **A client:** a code sent to an address you have allowed.
- **A reader:** a code sent to their own address.

The black bar only shows links. It is not a lock: each Worker checks who you are for itself.

## What happens when

### You publish a post in Sveltia

1. You press Save. Sveltia writes the post's `.md` file and its pictures into GitHub as one commit.
2. The commit on `main` wakes the builder: Cloudflare or GitHub Actions, depending on the site.
3. The builder fetches any photos kept in Dropbox, then Hugo writes the whole site again.
4. The finished files replace the old ones. If the build fails, the old site stays up.

### A client answers a brief on cardopoli.com

1. They open their link. The Worker asks for their email and `website-services` sends a code.
2. The code matches, so the Worker lets them into their own pages only.
3. The form page draws its questions from `brief.json`.
4. On Send, the Worker makes or finds the numbered project folder in `/04_CLIENTS` and saves `brief.md` there.
5. You get an email with the answers' place in Dropbox. Clients shows them on the board.

No commit and no rebuild: this is all live, and none of it touches GitHub.

### You send finished files

1. You put them in the project's `deliverables/` folder in Dropbox.
2. The Worker reads that folder each time the client opens the page, so they appear by themselves.

### Someone reads a book on Desire Lines

1. The reader page asks for `/pdf/<book>.pdf`.
2. The Worker looks up the real file and how much of it is open to everyone.
3. It sends that part. pdf.js draws the pages.

### You leave a note on a page

1. Note sends your text to `website-services` with your GitHub sign-in.
2. The Worker checks it is you, then saves to `site-notes.json` in that site's `Back end` folder in Dropbox.
3. Tasker shows it as a task. Nothing changes on the site until you approve and somebody does it.

### Monday, 07:00 UTC

1. The daily check has already saved the current calls as a JSON file.
2. The `opportunities` Worker reads the subscriber list, matches each profile and sends the emails.

## When something breaks

Start from what you see. The symptom usually names the part.

| What you see | Likely part | Look at |
| --- | --- | --- |
| Saved, but the site has not changed | The build | Build status on Overview, then the GitHub commit |
| One page has the wrong words or picture | The content | That post in Sveltia |
| Every page of a kind looks wrong | Template or CSS | `layouts/` and the site's `.css` |
| It looks right but a button does nothing | JavaScript | The site's `.js` files |
| A gallery or audio player is empty | Dropbox link or `dropbox-proxy` | Is the folder still shared? |
| Client page says temporarily unavailable | The `cardopoli` Worker or Dropbox | Worker logs in Cloudflare |
| No code or alert email arrives | `website-services` or spam | Spam first, then the Worker logs |
| Notes or Tasker refuse you | Your GitHub sign-in | Sign in at `/admin/` again, same browser |
| Sveltia will not sign in on a new address | `sveltia-cms-auth` | The address must be in `ALLOWED_DOMAINS` |
| The whole domain is dead | DNS or host | Cloudflare, or GitHub Pages for This Was Tomorrow |

When you ask for help, the page address, what you did and what you saw are enough. You do not need the code words.
