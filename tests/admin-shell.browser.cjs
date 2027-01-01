// Exercise the built pages and the actual pinned Sveltia bundle, without any real account or repository.
// Build first. Install @sveltia/cms@5.7.0 and provide the pinned public fonts and QR script in SVELTIA_FONT_DIR.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '../public');
const cms = process.env.SVELTIA_DIR || path.resolve(__dirname, '../node_modules/@sveltia/cms');
const fonts = process.env.SVELTIA_FONT_DIR;
const origin = 'https://sitekit.test';
const mime = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript', '.css':'text/css', '.json':'application/json', '.yml':'text/yaml', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.png':'image/png' };
const fixtureMarkdown = '---\ntitle: Example work\ndate: 2026-01-01\ntags: [example]\n---\nTest.';
const fontFiles = {
  '/fontsource/fonts/source-sans-3:vf@5.3.2/latin-wght-normal.woff2': 'source-normal.woff2',
  '/fontsource/fonts/source-sans-3:vf@5.3.2/latin-wght-italic.woff2': 'source-italic.woff2',
  '/fontsource/fonts/material-symbols-outlined:vf@5.3.12/latin-wght-normal.woff2': 'material.woff2'
};

async function fixture(browser, width) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 }, colorScheme: 'light' });
  const errors = [], unexpected = [];
  // The Posts and Overview tools read an old-style local account. Stand in for that read only,
  // without putting anything in the CMS's own account storage.
  await context.addInitScript(() => {
    if (!/^\/(admin\/manage|manage)\//.test(location.pathname)) return;
    const get = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key) {
      return key === 'sveltia-cms.user' ? JSON.stringify({ token: 'fixture-only' }) : get.call(this, key);
    };
  });
  await context.route('**/*', async route => {
    const u = new URL(route.request().url()), p = u.pathname;
    const send = (body, contentType) => route.fulfill({ body, contentType, headers: { 'access-control-allow-origin': '*' } });
    const json = v => send(JSON.stringify(v), 'application/json');
    if (u.hostname === 'api.github.com') {
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin':'*', 'access-control-allow-methods':'GET,POST,OPTIONS', 'access-control-allow-headers':'authorization,content-type,accept' } });
      if (p === '/user') return json({ login:'test-user' });
      if (p.includes('/git/ref/')) return json({ object:{ sha:'fixture' } });
      if (p.includes('/git/trees/')) return json({ tree:[{ type:'blob', path:'content/work/example.md' }] });
      if (p === '/graphql') {
        // Only the expected read query is allowed. No mutation can reach GitHub.
        const q = route.request().postDataJSON().query;
        assert.ok(!/\bmutation\b/i.test(q), 'fixture must not write to GitHub');
        return json({ data:{ repository:{ p0:{ text:fixtureMarkdown } } } });
      }
      if (p.includes('/actions/runs')) return json({ workflow_runs:[] });
      if (p.endsWith('/commits')) return json([]);
      unexpected.push(p);
      return route.fulfill({ status:404, body:'Not in fixture' });
    }
    let f;
    if (u.origin === origin) {
      if (p === '/admin/config.yml') {
        const config = await fs.readFile(path.join(root,p),'utf8');
        // Adapt the served copy, never the checked-in config.
        assert.match(config,/backend:\n(?:  .*\n)+/);
        return send(config.replace(/backend:\n(?:  .*\n)+/,'backend:\n  name: test-repo\n').replaceAll('https://example.com',origin),'text/yaml');
      }
      if (p === '/admin/manage/settings.js') {
        const settings = await fs.readFile(path.join(root,p),'utf8');
        return send(settings.replace('your-github-name/your-site','test-owner/test-repo'),'text/javascript');
      }
      if (p === '/admin/manage/missing.json') return json([]);
      f = path.join(root, p.endsWith('/') ? p+'index.html' : p);
    } else if (u.origin === 'https://unpkg.com' && p.startsWith('/@sveltia/cms@5.7.0/dist/')) {
      f = path.join(cms,'dist',p.slice('/@sveltia/cms@5.7.0/dist/'.length));
    } else if (u.origin === 'https://unpkg.com' && p === '/@sveltia/cms/package.json') {
      f = path.join(cms,'package.json');
    } else if (u.origin === 'https://cdn.jsdelivr.net' && p === '/npm/qrcode-generator@2.0.4/dist/qrcode.js') {
      f = path.join(fonts,'qrcode.js');
    } else if (u.origin === 'https://cdn.jsdelivr.net' && fontFiles[p]) {
      f = path.join(fonts,fontFiles[p]);
    } else {
      unexpected.push(u.origin+p);
      return route.fulfill({ status:404, body:'Not in fixture' });
    }
    let body;
    try { body = await fs.readFile(f); }
    catch (e) {
      // The existing Posts page refers to an optional site-specific favicon.
      if (p !== '/favicon-backend.svg') unexpected.push(p);
      return route.fulfill({ status:404, body:'Not in fixture' });
    }
    // The same stand-in sign-in, written into the page itself: an init script can miss a frame that opens very early.
    if (path.extname(f)==='.html' && /^\/(admin\/manage|manage)\//.test(p) && !p.startsWith('/manage/tasker/')) body=Buffer.from(String(body).replace('<head>','<head><script>{const g=Storage.prototype.getItem;Storage.prototype.getItem=function(k){return k==="sveltia-cms.user"?JSON.stringify({token:"fixture-only"}):g.call(this,k)}}</script>'));
    return send(body,mime[path.extname(f)] || 'application/octet-stream');
  });
  context.on('page', p => p.on('pageerror', e => errors.push(e.message)));
  return { context, errors, unexpected };
}

const frame = (page, label) => page.frameLocator('iframe[title="'+label+'"]');
async function selectTool(page, label, width) {
  if (width < 768) {
    await page.getByRole('radio',{ name:'Menu', exact:true }).click();
    await page.getByRole('menuitem',{ name:label, exact:true }).click();
  } else await page.getByRole('radio',{ name:label, exact:true }).click();
  await page.locator('iframe[title="'+label+'"]:not([hidden])').waitFor({ state:'visible' });
}
async function login(page) {
  const button = page.getByRole('button',{ name:'Work with Test Repository' });
  await button.waitFor({ state:'visible' });
  await button.click();
}
async function checkBounds(page, width, label) {
  const iframe = page.locator('iframe[title="'+label+'"]:not([hidden])');
  await iframe.waitFor({ state:'visible' });
  const slot = await page.locator('.cp-slot').boundingBox(), box = await iframe.boundingBox();
  assert.ok(slot && box,'slot and frame visible');
  for (const k of ['x','y','width','height']) assert.ok(Math.abs(slot[k]-box[k])<=2,JSON.stringify({width,label,k,slot,box}));
  assert.ok(box.x>=-1 && box.y>=-1 && box.x+box.width<=width+1 && box.y+box.height<=page.viewportSize().height+1,'frame inside viewport');
  const buttons = width < 768 ? ['Contents','Assets','Menu'] : ['Posts','Overview','Contents','Assets'];
  const rects = [];
  for (const name of buttons) {
    const control=page.getByRole('radio',{name,exact:true});
    const b=await control.boundingBox();
    assert.ok(b && b.x>=-1 && b.x+b.width<=width+1, name+' fits');
    assert.ok(b.y+b.height<=box.y+1 || b.y>=box.y+box.height-1, name+' not covered by tool');
    rects.push(b);
  }
  for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
    const a=rects[i],b=rects[j];
    assert.ok(a.x+a.width<=b.x+1 || b.x+b.width<=a.x+1 || a.y+a.height<=b.y+1 || b.y+b.height<=a.y+1,'menu buttons do not overlap');
  }
  if(width<768){
    const b=await page.getByRole('button',{name:'Back',exact:true}).boundingBox();
    assert.ok(b && b.y+b.height<=box.y+1,'Back visible above tool');
  }
  assert.equal(await page.locator('iframe.cp-frame:not([hidden])').count(),1);
  assert.equal(await page.locator('#cp-owner,#cp-float,.cp-mode').count(),0,'only Sveltia navigation');
  const inner=frame(page,label);
  await inner.locator('#cp-owner').waitFor({ state:'attached' });
  assert.equal(await inner.locator('#cp-owner').isVisible(),false,'old standalone bar is hidden in frame');
}
async function screenshot(page, width, label) {
  if (width !== 1360 && width !== 390) return;
  // Wait for frame fonts and a settled paint, not just DOM presence.
  await frame(page,label).locator('html').evaluate(async () => {
    await document.fonts.ready;
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
  });
  await page.waitForTimeout(500);
  await page.screenshot({path:'test-results/admin-'+label.toLowerCase()+'-'+width+'.png'});
}
const LATER=[['/tools/studio.html','Tools'],['/manage/terms/','Terms']];
async function run(browser,width) {
  const {context,errors,unexpected}=await fixture(browser,width);
  try {
    const page=await context.newPage();
    // Watch every frame at every paint: is the old bar ever on screen?
    await page.addInitScript(()=>{
      if(window.top!==window)return;
      const seen=window.cpSeenBar=[];const look=()=>{for(const f of document.querySelectorAll('iframe.cp-frame:not([hidden])')){try{const b=f.contentDocument.querySelector('#cp-owner,#cp-float');if(b&&b.getBoundingClientRect().height&&getComputedStyle(f).visibility==='visible'&&!seen.includes(f.title))seen.push(f.title)}catch{}}requestAnimationFrame(()=>setTimeout(look,0))};look();
    });
    await page.goto(origin+'/admin/');
    await login(page);
    await frame(page,'Posts').locator('input.ti').waitFor();
    assert.equal(new URL(page.url()).hash,'#/pages/posts');
    await checkBounds(page,width,'Posts');
    await screenshot(page,width,'Posts');

    const before=await page.locator('html').getAttribute('data-theme');
    await page.evaluate(()=>window.dispatchEvent(new StorageEvent('storage',{key:'cp-studio-theme',newValue:'terminal'})));
    assert.equal(await page.locator('html').getAttribute('data-theme'),before);
    assert.equal(await page.locator('html').getAttribute('data-cp-mode'),null);
    const title=frame(page,'Posts').locator('input.ti');
    await title.fill('Unsent example title');
    await selectTool(page,'Overview',width);
    await frame(page,'Overview').locator('a.tool[href="/admin/manage/"]').waitFor();
    await checkBounds(page,width,'Overview');
    await screenshot(page,width,'Overview');
    await selectTool(page,'Posts',width);
    assert.equal(await title.inputValue(),'Unsent example title');
    await selectTool(page,'Overview',width);
    // Actual Overview link opens Posts via the existing frame, retaining unsaved text.
    await frame(page,'Overview').locator('a.tool[href="/admin/manage/"]').click();
    await page.locator('iframe[title="Posts"]:not([hidden])').waitFor();
    assert.equal(await title.inputValue(),'Unsent example title');
    assert.equal(await page.locator('iframe[title="Posts"]').count(),1);
    assert.equal(new URL(page.url()).hash,'#/pages/posts');
    // Tools without a place in the menu open in here from Overview, and then join it.
    for(const [href,label] of LATER){
      await selectTool(page,'Overview',width);
      if(width>=768)assert.equal(await page.getByRole('radio',{name:label,exact:true}).isVisible(),false,label+' waits outside the menu');
      await frame(page,'Overview').locator('a.tool[href="'+href+'"]').click();
      await page.locator('iframe[title="'+label+'"]:not([hidden])').waitFor({state:'visible'});
      assert.equal(new URL(page.url()).hash.startsWith('#/pages/'),true);
      if(width>=768)await page.getByRole('radio',{name:label,exact:true}).waitFor({state:'visible'});
      await screenshot(page,width,label);
    }
    // With every tool open, each menu word is shown whole (800px once showed "Fi" for "Files").
    if(width>=768){
      const cut=await page.evaluate(()=>[...document.querySelectorAll('.sui.select-button-group button[role=radio]')].filter(b=>b.offsetParent).filter(b=>{const r=b.getBoundingClientRect(),g=b.closest('.buttons')?.getBoundingClientRect();return b.scrollWidth>b.clientWidth+1||r.right>innerWidth+1||(g&&(r.right>g.right+1||r.left<g.left-1))}).map(b=>b.getAttribute('aria-label')));
      await page.screenshot({path:'test-results/admin-all-open-'+width+'.png'});
      if(process.env.PROBE)console.log(await page.evaluate(()=>{const t=document.querySelector('[role=toolbar]:has(button[role=radio][aria-label="Contents"])');const kids=t.querySelector('.inner')?[...t.querySelector('.inner').children]:[...t.children];const r=kids[kids.length-1],cs=getComputedStyle(r);return [cs.width,cs.minWidth,cs.flexBasis,cs.justifyContent,...[...r.children].map(c=>c.tagName+'.'+c.className+' '+Math.round(c.getBoundingClientRect().width)+' '+(c.getAttribute('aria-label')||''))].join('\n')}));
      assert.deepEqual(cut,[],'menu words not cut with all tools open');
    }
    // A link that would replace unsaved work asks first, in words.
    await selectTool(page,'Overview',width);
    const jump=()=>frame(page,'Overview').locator('body').evaluate(b=>{const a=document.createElement('a');a.href='/admin/manage/?jump=1';a.textContent='jump';b.append(a);a.click();a.remove()});
    await title.press('Enter').catch(()=>{});
    await frame(page,'Posts').locator('body').evaluate(()=>addEventListener('beforeunload',e=>{if(!window.cpTestSaved)e.preventDefault()}));
    await jump();
    await page.locator('.cp-ask').waitFor();
    await page.screenshot({path:'test-results/admin-ask-'+width+'.png'});
    await page.getByRole('button',{name:'Keep my changes'}).click();
    assert.equal(await title.inputValue(),'Unsent example title');
    await selectTool(page,'Overview',width);await jump();
    await page.getByRole('button',{name:'Open it and lose them'}).click();
    await page.waitForFunction(()=>document.querySelector('iframe[title="Posts"]').contentWindow.location.search==='?jump=1');
    // The old bar was never painted, not even for a moment.
    assert.deepEqual(await page.evaluate(()=>window.cpSeenBar||[]),[],'old bar never shown');
    // Direct CMS deep link remains a native screen, including a reload of that specific address.
    await page.goto(origin+'/admin/#/collections/work');
    await page.reload();
    await page.getByRole('radio',{name:'Contents',exact:true}).waitFor();
    assert.equal(new URL(page.url()).hash,'#/collections/work');
    assert.equal(await page.locator('iframe.cp-frame:not([hidden])').count(),0);
    await page.getByText('Work',{exact:true}).first().waitFor({state:'visible'});

    // The + says New.
    if(width>=768)assert.equal(await page.locator('button[aria-label="Create Entry or Assets"]').evaluate(b=>getComputedStyle(b,'::after').content),'"New"');   // phones have no + in Sveltia: there New post in Posts is the way
    // New post: the button in Posts opens the editor's empty form, and a pretend post saves (test repository: nothing leaves the browser).
    await page.goto(origin+'/admin/');
    await frame(page,'Posts').getByRole('link',{name:'New post',exact:true}).click();
    await page.waitForFunction(()=>location.hash==='#/collections/work/new');
    const newTitle=page.getByRole('textbox',{name:'Title'}).first();
    await newTitle.waitFor({state:'visible'});
    await newTitle.fill('Pretend post from the test');
    await page.screenshot({path:'test-results/admin-new-post-'+width+'.png'});
    await page.getByRole('button',{name:'Save',exact:true}).first().click();
    await page.getByText('Entry saved.').waitFor({state:'visible'});
    await page.getByText('Pretend post from the test').first().waitFor({state:'visible'});
    await page.screenshot({path:'test-results/admin-after-save-'+width+'.png'});

    // Classic keeps Sveltia and its old pill, and direct Posts keeps its own bar.
    const classic=await context.newPage();
    await classic.goto(origin+'/admin/classic/');
    await classic.locator('#cp-float').waitFor({state:'visible'});
    await classic.getByRole('radio',{name:'Contents',exact:true}).waitFor();
    assert.equal(await classic.locator('iframe.cp-frame').count(),0);
    assert.equal(await classic.locator('link[rel="cms-config-url"]').getAttribute('href'),'/admin/config.yml');
    const direct=await context.newPage();
    await direct.goto(origin+'/admin/manage/');
    await direct.locator('#cp-owner').waitFor({state:'visible'});
    await direct.locator('input.ti').waitFor();
    assert.deepEqual(errors,[],'no uncaught script errors');
    assert.deepEqual(unexpected,[],'all requests confined to known fixture routes');
    console.log(width+'px: Posts default, both menu items, frame bounds, old bar hidden, retained text, routed link, Tools and Terms opened inside and joined the menu, question before losing work, old bar never painted, CMS deep link, New post button and + New, pretend post saved, classic and direct Posts passed.');
  } finally {await context.close();}
}
(async()=>{
  assert.ok(fonts,'Set SVELTIA_FONT_DIR to the pinned font fixture directory');
  await fs.mkdir('test-results',{recursive:true});
  const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
  try {for(const width of (process.env.WIDTHS||"1360,1000,800,390").split(",").map(Number))await run(browser,width);}
  finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
