(()=>{
 const q=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 const light=q('.light'),close=()=>light.close()
 let back=null
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-zoom]')
   if(!b)return
   const im=b.querySelector('img')
   if(!light.showModal){window.open(im.src,'_blank','noopener');return}
   q('#light-title').textContent=im.alt
   q('.light img').alt=im.alt
   q('.light img').src=im.currentSrc||im.src
   back=b;light.showModal();document.documentElement.classList.add('zoomed')
 })
 light.addEventListener('click',e=>{if(e.target===light||e.target.closest('button'))close()})
 light.addEventListener('close',()=>{document.documentElement.classList.remove('zoomed');back?.focus({preventScroll:true})})
 document.addEventListener('portfolio:launch',()=>{for(const el of all('video'))el.pause()})
 window.addEventListener('pagehide',()=>{for(const el of all('video'))el.pause()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const el of all('video'))el.pause()})
 if('IntersectionObserver' in window){
   const io=new IntersectionObserver(rows=>{for(const e of rows)if(!e.isIntersecting&&!document.fullscreenElement)e.target.pause()})
   for(const v of all('video'))io.observe(v)
 }
 window.bookView={q,all,press:(selector,value)=>{for(const b of all(selector))b.setAttribute('aria-pressed',String(b.value===String(value)))}}
})()
