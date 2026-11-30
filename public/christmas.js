(()=>{
  const hosts=[...document.querySelectorAll('.home-page .hero,.phone-home-intro')];if(!hosts.length)return;
  const motion=matchMedia('(prefers-reduced-motion:reduce)');let paused=false;
  try{paused=sessionStorage.getItem('morada-christmas-motion')==='paused';}catch{}
  const buttons=[];
  function sync(){
    document.documentElement.classList.toggle('christmas-motion-paused',paused||document.hidden||motion.matches);
    for(const button of buttons){button.textContent=paused?'Activar efectos navideños':'Pausar efectos navideños';button.setAttribute('aria-pressed',String(!paused));}
  }
  for(const host of hosts){
    const layer=document.createElement('div');layer.className='christmas-art';layer.setAttribute('aria-hidden','true');
    const sprig=document.createElement('img');sprig.className='christmas-sprig';sprig.src='/assets/brand/christmas-ornaments.webp';sprig.alt='';sprig.width=880;sprig.height=587;layer.append(sprig);
    const count=host.matches('.phone-home-intro')?8:12;
    for(let i=0;i<count;i++){const light=document.createElement('i');light.className='christmas-light';light.style.left=(i%2?90+(i%3)*2:4+(i%4)*3)+'%';light.style.top=(12+(i*17)%77)+'%';light.style.setProperty('--light-delay',(-i*.6)+'s');layer.append(light);}
    host.append(layer);
    const copy=host.querySelector('.hero-copy,.phone-home-copy');
    if(copy){const button=document.createElement('button');button.className='christmas-effect-toggle';button.type='button';button.onclick=()=>{paused=!paused;try{sessionStorage.setItem('morada-christmas-motion',paused?'paused':'active');}catch{}sync();};copy.append(button);buttons.push(button);}
  }
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);sync();
})();
