/* Posts (/admin/manage/) for this site. The Posts page itself is the same on every site; only this file differs.
   sections: where posts live. A post is a folder with index.md, or a single .md file. collection = its name in
             static/admin/config.yml (for the Edit links), url = its public address ({slug} = file or folder name).
   groups:   null, or what posts are sorted into: { word: 'filter', words: 'filters', list: ['a', 'b'] }
             or projects read from a folder: { word: 'project', words: 'projects', folder: 'content/projects' }
   move:     true lets "Move folder to project" move a post's folder (enricopolicardo.com)
   tags:     false hides tags
   order:    a data file for "Order on the site" (e.g. 'data/order.yml'), or '' for none;
             orderPages 'all' also orders each group's page, homeLabel names the first page.
   dates:    false hides the Date column and lists posts A-Z (for portfolios where dates mean nothing)
   organise: an Organise tab showing the posts as a tree, for organising only, e.g.
             { levels: [ { field: 'discipline', names: { photography: 'Photography' } },
                         { field: 'projects', only: ['still-life', 'people'], names: { 'still-life': 'Still life' } },
                         { field: 'client' } ] }
   homeSwitch: true adds "Off / On the homepage" (writes home: false); the site's grid has to read it
             (cardopoli.com: off-homepage posts show only when a filter is chosen).
   See hugo-site-kit docs/backend.md. `npm run setup` fills in repo. */
window.POSTS = {
  repo: 'your-github-name/your-site', branch: 'main',
  sections: [{ label: 'Work', path: 'content/work', collection: 'work', url: '/work/{slug}/' }],
  groups: null,
  tags: true,
  order: '',
};
