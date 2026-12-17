// Back-end pages mark this browser as the owner's, so public pages show the owner pill (layouts/partials/owner-pill.html)
try{localStorage.setItem('cp-owner','1')}catch(e){}
/* Hugo Site Kit: navigation grouped by activity. Worker-managed sites supply their authenticated navigation.
   Optional in backend.json: "extra": [{"key","href","label","group"}] adds a site's own back-end pages to a group
   (Content, Business or Website). A page with <body data-own-style> keeps its own look: the bar is added, the tool colours are not. */
(function(){
  const defaults={tools:['posts','overview','tools']};
  const groups=[['Content',[['posts','/admin/manage/','Posts']]],['Business',[['clients','/studio/links','Clients']]],['Website',[['admin','/admin/','Admin'],['design','/admin/design/','Design'],['tools','/tools/studio.html','Tools']]]];
  const enabled=(c,t,x)=>x?true:t==='sheet'?c.contact_sheet:t==='clients'?c.clients:t==='admin'?true:(c.tools||defaults.tools).includes(t);
  let extra=[];
  const here=p=>{for(const x of extra)if(x.href&&p.startsWith(x.href))return x.key;return base(p);};
  const base=p=>/^\/studio\/sheet\/?$/.test(p)?'posts':/^\/studio\//.test(p)?'clients':/^\/admin\/manage(?:\/|$)/.test(p)?'posts':/^\/admin\/design(?:\/|$)/.test(p)?'design':/^\/admin(?:\/|$)/.test(p)?'admin':/^\/manage(?:\/|$)/.test(p)?'overview':/^\/tools\//.test(p)?'tools':'';
  const a=(href,label,on,pill)=>'<a href="'+href+'"'+(on?' class="here" aria-current="page"':'')+(pill||href.startsWith('https://')?' target="_blank" rel="noopener"':'')+'>'+label+'</a>';
  function run(c){
    extra=(c.extra||[]).filter(x=>x&&x.key&&x.href&&x.label);
    const gs=groups.map(([g,items])=>[g,items.concat(extra.filter(x=>(x.group||'Website')===g).map(x=>[x.key,x.href,x.label,1]))]);
    const now=here(location.pathname),b=document.body,pill=now==='admin',id=pill?'cp-float':'cp-owner';
    const sheetLink=document.getElementById('contact-sheet-link');
    if(sheetLink && c.contact_sheet && (c.bar!=='worker'||b.dataset.owner==='true'))sheetLink.hidden=false;
    if(c.bar==='worker'||document.getElementById(id))return;
    if(now&&!b.dataset.tool&&!pill&&!b.hasAttribute('data-own-style'))b.dataset.tool=now;
    const n=document.createElement('nav');n.id=id;n.setAttribute('aria-label','Back end');
    n.innerHTML=a('/manage/','Overview',now==='overview',pill)+gs.map(([name,items])=>{
      const links=items.filter(t=>enabled(c,t[0],t[3])&&(!pill||t[0]!=='admin')).map(t=>a(t[1],t[2],t[0]===now,pill)).join('');
      return links?'<span class="cp-navgroup"><span class="cp-navlabel">'+name+'</span>'+links+'</span>':'';
    }).join('')+'<span class="sp"></span>'+a('/manage/terms/','Terms',false,pill)+a('/manage/#workflow','Help',false,pill)+a('/','Website',false,pill);
    pill?b.appendChild(n):b.prepend(n);
    if(window.SiteKitMenu)window.SiteKitMenu.install(n);else{
      const menu=document.createElement('script');menu.src='/js/backend-menu.js';menu.onload=()=>window.SiteKitMenu?.install(n);document.head.append(menu);
    }
    if(c.house_css){const script=document.createElement('script');script.src='/js/backend-theme.js';script.onload=()=>window.SiteKitTheme?.install(n,c);document.head.append(script);}
  }
  const go=()=>fetch('/backend.json',{cache:'no-cache'}).then(r=>r.ok?r.json():defaults).catch(()=>defaults).then(run);
  document.body?go():document.addEventListener('DOMContentLoaded',go);
})();
