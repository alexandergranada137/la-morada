(()=>{
  const key='morada-color-mode',root=document.documentElement,system=matchMedia('(prefers-color-scheme: dark)');
  let saved=null;try{saved=localStorage.getItem(key);}catch{}
  let mode=saved==='dark'||saved==='light'?saved:system.matches?'dark':'light';
  const icons={light:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>',dark:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/></svg>'};
  function apply(value,persist=false){
    mode=value==='dark'?'dark':'light';root.dataset.colorMode=mode;
    if(persist){saved=mode;try{localStorage.setItem(key,mode);}catch{}}
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',mode==='dark'?'#000000':'#ffffff');
    document.querySelectorAll('[data-color-mode-toggle]').forEach(button=>{button.innerHTML=icons[mode];button.setAttribute('aria-label',mode==='dark'?'Cambiar a tema claro':'Cambiar a tema oscuro');button.setAttribute('title',mode==='dark'?'Cambiar a tema claro':'Cambiar a tema oscuro');button.setAttribute('aria-pressed',String(mode==='dark'));});
    for(const image of document.querySelectorAll('.brand-official img')){
      const src=mode==='dark'?'/assets/brand/logo-dark.webp':'/assets/brand/logo-color.png';
      if(image.getAttribute('src')!==src)image.setAttribute('src',src);
    }
  }
  apply(mode);
  function picker(){
    const button=document.createElement('button');button.type='button';button.className='appearance-switch';button.dataset.colorModeToggle='';
    button.addEventListener('click',()=>apply(mode==='dark'?'light':'dark',true));return button;
  }
  function ready(){
    (document.querySelector('.site-header')||document.querySelector('.admin-nav-bar'))?.append(picker());
    (document.querySelector('.site-footer')||document.querySelector('.legal-footer-links'))?.append(picker());
    try{sessionStorage.removeItem('morada-christmas-motion');}catch{}
    apply(mode);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
  system.addEventListener('change',event=>{if(saved!=='dark'&&saved!=='light')apply(event.matches?'dark':'light');});
  window.addEventListener('storage',event=>{if(event.key===key){saved=event.newValue;apply(saved==='dark'||saved==='light'?saved:system.matches?'dark':'light');}});
})();
