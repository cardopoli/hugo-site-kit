// Tested against the actual shared assets, without needing a real CMS or credentials.
const {chromium}=require('playwright');
const {AxeBuilder}=require('@axe-core/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.resolve(__dirname,'../static');
const origin='https://sitekit.test';
const config={tools:['posts','overview','tools'],house_css:'/_design.css',extra:[
 {key:'tavolo',href:'/tools/tavolo/',label:'Il tavolo',group:'Content'},
 {key:'orders',href:'/manage/orders/',label:'Orders',group:'Business'},
 {key:'agreements',href:'/manage/agreements/',label:'Author agreements',group:'Business'},
 {key:'tasker',href:'/manage/tasker/',label:'Tasker',group:'Business'}
]};
async function fixture(browser,viewport,{worker=false,failCss=false}={}){
 const context=await browser.newContext({viewport});
 const page=await context.newPage();
 await page.route(origin+'/**',async route=>{
  const url=new URL(route.request().url()),p=url.pathname;
  if(p==='/backend.json')return route.fulfill({json:worker?{bar:'worker'}:config});
  if(p==='/_design.css')return route.fulfill({contentType:'text/css',body:':root{--paper:#2f3a2c;--ink:#f0a04a;--display:Georgia;--ui:system-ui;--serif:Georgia}'});
  if(failCss&&p==='/css/backend-menu.css')return route.fulfill({status:404,body:'not found'});
  if(/^\/(css|js)\/backend[^/]*\.(css|js)$/.test(p)){
   const body=await fs.readFile(path.join(root,p));
   return route.fulfill({body,contentType:p.endsWith('.css')?'text/css':'text/javascript'});
  }
  if(/^\/fonts\//.test(p))return route.fulfill({status:404,body:''});
  const native=worker?'<nav id="cp-owner" aria-label="Owner"><a href="/admin/workspace/">Studio</a><span class="cp-navgroup"><span class="cp-navlabel">Business</span><a href="/studio/links">Clients</a></span><button type="button">Terminal</button></nav><script src="/js/backend-menu.js" defer></script>':'';
  return route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Fixture</title><link rel="stylesheet" href="/css/backend.css"><script defer src="/js/backend.js"></script></head><body>'+native+'<main><h1>Contents</h1><button type="button" id="outside">Edit page</button></main></body></html>'});
 });
 return page;
}
async function bounds(page,locator){
 const b=await locator.boundingBox();assert.ok(b,'visible bounding box');
 const {width,height}=page.viewportSize();
 assert.ok(b.x>=-1&&b.y>=-1&&b.x+b.width<=width+1&&b.y+b.height<=height+1,JSON.stringify({b,width,height}));
 return b;
}
async function checkMobile(page,id){
 const nav=page.locator('#'+id),toggle=nav.locator('.cp-nav-toggle'),panel=nav.locator('.cp-nav-panel');
 await nav.locator('.cp-nav-toggle').waitFor({state:'visible'});
 assert.equal(await toggle.getAttribute('aria-expanded'),'false');
 assert.equal(await toggle.getAttribute('aria-controls'),id+'-panel');
 assert.equal(await panel.isVisible(),false);
 const b=await bounds(page,toggle);assert.ok(b.height>=44&&b.width<170,'compact touch button');
 await toggle.click();
 assert.equal(await toggle.getAttribute('aria-expanded'),'true');assert.equal(await panel.isVisible(),true);
 await bounds(page,panel);
 assert.equal(await panel.evaluate(el=>el.scrollHeight>=el.clientHeight),true);
 const targets=await panel.locator('a,button').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().height));
 assert.ok(targets.every(h=>h>=44),'44px touch targets');
 await page.keyboard.press('Escape');
 assert.equal(await panel.isVisible(),false);
 assert.equal(await toggle.evaluate(el=>document.activeElement===el),true);
 await toggle.click();await page.mouse.click(page.viewportSize().width-2,page.viewportSize().height-2);
 assert.equal(await panel.isVisible(),false);
 return {nav,toggle,panel};
}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
 try{
  const page=await fixture(browser,{width:390,height:844});
  await page.goto(origin+'/admin/classic/');
  const {nav,toggle,panel}=await checkMobile(page,'cp-float');
  await toggle.click();
  await panel.getByRole('link',{name:'Author agreements'}).waitFor({state:'visible'});
  assert.equal(await panel.getByRole('link',{name:'Author agreements'}).getAttribute('target'),'_blank');
  assert.equal(await panel.getByRole('link',{name:'Orders'}).getAttribute('href'),'/manage/orders/');
  await panel.getByRole('button',{name:'House'}).click();
  assert.equal(await page.locator('html').getAttribute('data-backend-theme'),'house');
  assert.equal(await panel.getByRole('button',{name:'House'}).getAttribute('aria-pressed'),'true');
  await bounds(page,panel);
  const a11y=await new AxeBuilder({page}).include('#cp-float').withTags(['wcag2a','wcag2aa']).analyze();
  const violations=a11y.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
  await fs.mkdir('test-results',{recursive:true});await page.screenshot({path:'test-results/mobile-open.png'});
  await toggle.click();await page.screenshot({path:'test-results/mobile-closed.png'});
  await page.setViewportSize({width:320,height:568});await checkMobile(page,'cp-float');
  await page.setViewportSize({width:844,height:390});await checkMobile(page,'cp-float');
  await page.setViewportSize({width:1440,height:900});
  assert.equal(await toggle.isVisible(),false);assert.equal(await panel.isVisible(),true);
  await page.screenshot({path:'test-results/desktop.png'});
  await page.setViewportSize({width:390,height:844});assert.equal(await panel.isVisible(),false);
  await page.reload();await page.locator('html[data-backend-theme=house]').waitFor({state:'attached'});
  await page.goto(origin+'/manage/orders/');const top=await checkMobile(page,'cp-owner');
  await top.toggle.click();
  assert.equal(await top.panel.getByRole('link',{name:'Orders'}).getAttribute('aria-current'),'page');
  await page.close();
  const worker=await fixture(browser,{width:390,height:844},{worker:true});
  await worker.goto(origin+'/admin/');
  const w=await checkMobile(worker,'cp-owner');await w.toggle.click();
  assert.equal(await w.panel.getByRole('link',{name:'Clients'}).getAttribute('href'),'/studio/links');
  assert.equal(await w.panel.getByRole('button',{name:'Terminal'}).count(),1);
  assert.equal(await worker.locator('nav#cp-owner').count(),1);
  await worker.close();
  const fail=await fixture(browser,{width:390,height:844},{failCss:true});
  await fail.goto(origin+'/admin/classic/');
  await fail.locator('#cp-float a').first().waitFor({state:'visible'});
  await fail.waitForLoadState('networkidle');
  assert.equal(await fail.locator('#cp-float').getAttribute('data-cp-menu'),null);
  await fail.close();
  assert.deepEqual(violations,[]);
  console.log('Mobile, landscape, desktop, keyboard, House theme, current link, worker markup and CSS failure passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
