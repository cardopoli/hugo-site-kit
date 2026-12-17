// Progressive mobile disclosure for existing authenticated/owner navigation.
// The caller supplies the links and permissions. This script only changes presentation.
(function(root){
  if(root.SiteKitMenu)return;
  const query='nav#cp-owner,nav#cp-float';
  const narrow='(max-width: 960px)';
  let stylesheet;
  function ensureStyle(){
    if(!stylesheet)stylesheet=new Promise(resolve=>{
      const link=document.createElement('link');
      link.rel='stylesheet';link.href='/css/backend-menu.css';link.id='cp-menu-css';
      link.addEventListener('load',()=>resolve(true),{once:true});
      link.addEventListener('error',()=>resolve(false),{once:true});
      document.head.append(link);
    });
    return stylesheet;
  }
  async function install(nav){
    // If CSS is unavailable, preserve the existing full navigation.
    if(!nav||nav.hasAttribute('data-cp-menu')||!await ensureStyle()||!nav.isConnected||nav.hasAttribute('data-cp-menu'))return;
    const media=root.matchMedia(narrow);
    const panel=document.createElement('div');panel.className='cp-nav-panel';panel.id=nav.id+'-panel';
    panel.append(...nav.childNodes);
    const toggle=document.createElement('button');toggle.type='button';toggle.className='cp-nav-toggle';
    toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-expanded','false');
    const icon=document.createElement('span');icon.className='cp-nav-icon';icon.setAttribute('aria-hidden','true');
    toggle.append(icon,document.createTextNode('Back end'));
    nav.append(toggle,panel);nav.dataset.cpMenu='true';
    const open=()=>media.matches&&toggle.getAttribute('aria-expanded')==='true';
    function close(restore=false){
      toggle.setAttribute('aria-expanded','false');
      if(restore&&media.matches)toggle.focus();
    }
    toggle.addEventListener('click',()=>{
      if(open())close(true);else if(media.matches)toggle.setAttribute('aria-expanded','true');
    });
    nav.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&open()){e.preventDefault();e.stopPropagation();close(true)}
    });
    panel.addEventListener('click',e=>{
      if(open()&&e.target.closest?.('a'))close(true);
    });
    document.addEventListener('pointerdown',e=>{if(open()&&!nav.contains(e.target))close()});
    document.addEventListener('focusin',e=>{if(open()&&!nav.contains(e.target))close()});
    const onResize=()=>close(media.matches&&panel.contains(document.activeElement));
    if(media.addEventListener)media.addEventListener('change',onResize);else media.addListener(onResize);
  }
  root.SiteKitMenu={install};
  const start=()=>document.querySelectorAll(query).forEach(install);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})(window);
