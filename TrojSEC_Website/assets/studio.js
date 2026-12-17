'use strict';
const menu = document.querySelector('#menu');
const nav = document.querySelector('#primary');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  toggleMenu(open);
  if (open) nav.querySelector('a').focus();
});
document.addEventListener('click',e => {
  if(!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('focusin',e => {
  if(!e.target.closest('header')) toggleMenu(false);
});
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:800px)').addEventListener('change',()=>toggleMenu(false));

// Keep a service in the desktop preview. Smaller screens use native disclosure rows.
const catalog=document.querySelector('.catalog');
if(catalog) {
  const entries=Array.from(catalog.querySelectorAll('details'));
  const desktop=matchMedia('(min-width:701px)');
  desktop.addEventListener('change',()=>{
    if(desktop.matches && !entries.some(item=>item.open)) entries[0].open=true;
  });
  entries.forEach(entry=>{
    const summary=entry.querySelector('summary');
    summary.addEventListener('click',e=>{
      if(desktop.matches && entry.open) e.preventDefault();
      else if(!entry.open) {
        entries.forEach(item=>{ if(item!==entry) item.open=false; });
        if(!desktop.matches) requestAnimationFrame(()=> {
          if(summary.getBoundingClientRect().top<0) summary.scrollIntoView({block:'start'});
        });
      }
    });
  });
}
const tabs=Array.from(document.querySelectorAll('[data-view]'));
tabs.forEach(tab=>{
  tab.addEventListener('click',()=>{
    tabs.forEach(item=>{
      const on=item===tab;
      item.setAttribute('aria-pressed',String(on));
      document.getElementById(item.getAttribute('aria-controls')).hidden=!on;
    });
  });
});
const art=document.querySelector('.visual');
if (art && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  const image=art.querySelector('.artifact');
  art.addEventListener('pointermove',e=>{
    const rect=image.getBoundingClientRect();
    image.style.setProperty('--x',(e.clientX-rect.left)+'px');
    image.style.setProperty('--y',(e.clientY-rect.top)+'px');
  });
}
