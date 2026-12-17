// Shared controller: configured pages may choose Clean or the site's House tokens.
// Native CMS remains native; only its navigation is themed.
(function(root){
 const key='site-kit:backend-theme';
 function get(){try{return localStorage.getItem(key)==='house'?'house':'clean'}catch{return 'clean'}}
 function apply(mode,nav){
  mode=mode==='house'?'house':'clean';
  document.documentElement.dataset.backendTheme=mode;
  try{localStorage.setItem(key,mode)}catch{}
  nav.querySelectorAll('[data-backend-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.backendMode===mode)));
 }
 function install(nav,config){
  if(!config?.house_css||nav.querySelector('.cp-theme-switch'))return;
  for(const [id,href] of [['cp-house-style',config.house_css],['cp-theme-style','/css/backend-theme.css']]){
   if(!document.getElementById(id)){
    const link=document.createElement('link');link.rel='stylesheet';link.id=id;link.href=href;document.head.append(link);
   }
  }
  const box=document.createElement('span');box.className='cp-theme-switch';box.setAttribute('aria-label','Back-end style');
  for(const [mode,label] of [['clean','Clean'],['house','House']]){
   const b=document.createElement('button');b.type='button';b.dataset.backendMode=mode;b.textContent=label;b.addEventListener('click',()=>apply(mode,nav));box.append(b);
  }
  (nav.querySelector('.cp-nav-panel')||nav).append(box);apply(get(),nav);
  window.addEventListener('storage',e=>{if(e.key===key)apply(get(),nav)});
 }
 root.SiteKitTheme={install};
})(globalThis);
