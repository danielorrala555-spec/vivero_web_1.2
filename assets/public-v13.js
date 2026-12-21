(() => {
 const header=document.querySelector('body > .header');
 const update=()=>{if(header.offsetHeight)document.documentElement.style.setProperty('--public-header-height',`${header.offsetHeight+12}px`);};
 update(); if('ResizeObserver' in window)new ResizeObserver(update).observe(header);else window.addEventListener('resize',update);
 const img=document.getElementById('imagen-portada-publica');
 img.addEventListener('error',()=>{img.hidden=true;document.getElementById('inicio').classList.remove('has-cover-image');});
 img.addEventListener('load',()=>{if(img.getAttribute('src')){img.hidden=false;document.getElementById('inicio').classList.add('has-cover-image');}});
 const links=[...header.querySelectorAll('nav a[href^="#"]')];
 const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 let ticking=false;function active(){ticking=false;let current=null;for(const s of sections.slice().sort((a,b)=>a.offsetTop-b.offsetTop)){if(s.getBoundingClientRect().top<=header.offsetHeight+80)current=s.id;}for(const a of links){const yes=a.hash==='#'+current;a.classList.toggle('is-current',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}
 window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(active);}},{passive:true});active();
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('reveal-visible');observer.unobserve(e.target);}},{threshold:.08});
 function observe(el){if(el.classList.contains('reveal-ready'))return;el.classList.add('reveal-ready');observer.observe(el);}
 document.querySelectorAll('main .vivero-historia-heading,main .vivero-carousel,main .about-layout,main .about-heading,main .plant-card').forEach(observe);
 const grid=document.getElementById('plantas-grid');new MutationObserver(()=>grid.querySelectorAll('.plant-card').forEach(observe)).observe(grid,{childList:true});
})();
