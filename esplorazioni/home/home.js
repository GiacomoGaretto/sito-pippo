const entries=$$('.entry button'), photos=$$('.photo'), words=$$('.ride-title span'), routes=$$('.destinations button')
let selected=0,route=0
const translated=$$('[data-en]').map(el=>[el,el.textContent])
const dock=$('#dock'), compact=matchMedia('(max-width:760px)'), reduce=matchMedia('(prefers-reduced-motion:reduce)')
const mapButton=$('#map-toggle'), workspace=$('#workspace')
workspace.hidden=true
mapButton.onclick=()=>{
 workspace.hidden=!workspace.hidden
 mapButton.setAttribute('aria-expanded',String(!workspace.hidden))
 if(!workspace.hidden)mapButton.scrollIntoView({block:'start'})
}
function fit(){
 const width=$('article').offsetWidth
 const name=$('.name')
 name.style.transform='none'
 name.style.transform='scaleX('+width*(compact.matches ? .897 : .942)/name.offsetWidth+')'
 const first=words[0],second=words[1]
 const factor=1+(width*.937-second.offsetLeft-second.offsetWidth)/(first.offsetWidth+second.offsetWidth)
 words.forEach((word,index)=>{
   word.style.transform='scaleX('+(compact.matches?width*(index ? .79 : .897)/word.offsetWidth:factor)+')'
 })
 second.style.translate=compact.matches?'none':(first.offsetWidth*(factor-1))+'px 0'
}
function selectRoute(i){
 route=i
 routes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===route)))
 $('#bike').classList.toggle('up',!!route)
 $('#ask').textContent=texts[en?'en':'it'].ask[route]
}
function translate(){
 const lang=en?'en':'it', c=copy[lang], t=texts[lang]
 translated.forEach(([el,it])=>el.textContent=tr(it,el.dataset.en))
 document.documentElement.lang=lang
 document.title='Filippo Bongioanni · '+t.job
 $('#links').setAttribute('aria-label',tr('Navigazione','Navigation'))
 $('#lang').lang=tr('en','it')
 $('#lang').textContent=tr('EN','IT')
 $('#lang').setAttribute('aria-label',tr('English','Italiano'))
 $('#heading').textContent=c.title
 $('#visit span').textContent=$('#visitTitle').textContent=c.visit
 $('#dismiss').setAttribute('aria-label',c.close)
 $$('.details p').forEach((el,i)=>el.textContent=c.body[i])
 entries.forEach((b,i)=>{
   b.querySelector('span').textContent=c.names[i]
   $('#desc'+i).textContent=c.detail[i]
 })
 words.forEach((word,i)=>word.textContent=t.title[i])
 routes.forEach((b,i)=>b.textContent=t.labels[i])
 $('.destinations').setAttribute('aria-label',t.destination)
 selectRoute(route)
 renderContact()
 $('#quick').innerHTML=icon('message')+'WhatsApp · +39 327 324 0160'
 $('label[for=note]').textContent=tr('Cosa vorresti tornare a fare?','What would you like to get back to?')
 fit()
}
function menu(open){
 dock.classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',String(open))
 if(open)dock.classList.remove('small')
}
$('#menu').onclick=()=>menu(!dock.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dock.classList.contains('open')){menu(false);$('#menu').focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
dock.addEventListener('focusout',e=>{if(!dock.contains(e.relatedTarget))menu(false)})
routes.forEach((b,i)=>b.onclick=()=>selectRoute(i))
entries.forEach((b,i)=>b.onclick=()=>showService(i))
for(const b of $$('.open-visit,#visit'))b.onclick=()=>{menu(false);$('#firstVisit').showModal()}
$('#dismiss').onclick=()=>$('#firstVisit').close()
$('#lang').onclick=()=>{en=!en;translate()}
document.addEventListener('keydown',e=>{
 if(e.key==='Tab'&&!compact.matches)dock.classList.remove('small')
})
let prev=0
const hero=$('.hero'), scene=$('.scene'), portrait=$('.photo-frame')
function scrollFrame(){
 const y=Math.max(0,scrollY)
 dock.classList.toggle('away',y>35)
 if(y<90||y<prev-8)dock.classList.remove('small')
 else if(y>prev+8&&!dock.classList.contains('open'))dock.classList.add('small')
 if(Math.abs(y-prev)>8)prev=y
 if(reduce.matches){portrait.style.translate=scene.style.scale='none';return}
 const h=hero.offsetHeight
 portrait.style.translate='0 '+Math.min(h,y)*.15+'px'
 const titleBottom=$('.ride-title').getBoundingClientRect().bottom
 const progress=Math.min(1,Math.max(0,(innerHeight-titleBottom)/(innerHeight*.54)))
 scene.style.scale=String(.79+.21*progress)
}
translate()
document.fonts.ready.then(fit)
new ResizeObserver(fit).observe($('article'))
window.addEventListener('scroll',scrollFrame,{passive:true})
window.addEventListener('resize',()=>{menu(false);fit();scrollFrame()})
reduce.addEventListener('change',scrollFrame)
scrollFrame()
