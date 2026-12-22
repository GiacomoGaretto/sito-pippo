// Run with node docs/studio-04.cjs. The HTML output is a portable review copy.
const fs = require('node:fs')
const path = require('node:path')
const read = file => fs.readFileSync(path.resolve(__dirname, file), 'utf8')
const uri = (file, mime) => 'data:' + mime + ';base64,' + fs.readFileSync(path.resolve(__dirname, file)).toString('base64')
const bike = read('direzione-visiva.html')
const between = (start,end) => {
  const i = bike.indexOf(start), j = bike.indexOf(end, i + start.length)
  if(i<0 || j<0) throw new Error('Missing reference in studio 02: ' + start)
  return bike.slice(i + start.length, j)
}
const photo = uri('../esplorazioni/assets/servizi-contact-sheet.png','image/png')
const portrait = uri('../esplorazioni/gesti/filippo.webp','image/webp')
const css = between('<style>','</style>')
  .replace('../esplorazioni/gesti/fonts/OpeningHoursSans-Regular.woff2',uri('../esplorazioni/gesti/fonts/OpeningHoursSans-Regular.woff2','font/woff2'))
  .replace('url(../esplorazioni/assets/sans-bold.otf)','local("Helvetica Neue Bold"),local("Arial Bold")')
const bikeJS = between('<script>','</script>')
  .replace("get('#note').textContent=t.note","updateStudio()")
  .replace("function fit(){","function fit(){\n if (get('#bike').hidden) return")
const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Filippo Bongioanni · In studio / In bici</title>
<!-- ${read('../esplorazioni/gesti/fonts/opening-hours-sans-LICENSE.txt').replaceAll('--','–')} -->
<style>
${css}
[hidden]{display:none!important}
:root{--accent:#ff8500;--border:#bebeb8}
body{background:var(--paper)}
header{padding:1.55cqw 0 1.65cqw;gap:2.6cqw}
header nav{display:flex;align-items:center;margin-left:auto;gap:2.6cqw}
header nav button{position:relative;display:flex;align-items:center;gap:.45em}
header nav button:before{content:'';width:.75em;height:.39em;background:currentColor;border-radius:.06em;transform:skew(-22deg);opacity:0}
header nav button[aria-pressed=true]:before{background:var(--orange);opacity:1}
.languages{margin-left:2.5cqw}
.languages button{min-width:40px}
#studio{margin-inline:var(--margin);display:grid;grid-template-columns:43% 1fr;column-gap:5%;grid-template-rows:auto 1fr auto;padding-bottom:2.35cqw}
#studio h1{grid-area:1/2;font-size:9.55cqw;letter-spacing:-.069em;line-height:1.04;margin:-1.45cqw 0 auto -.52cqw;padding-bottom:1.9cqw}
html:lang(en) #studio h1{font-size:7.85cqw;margin-top:-.95cqw;letter-spacing:-.061em}
figure{margin:0;position:relative;overflow:hidden;background:#d9d9d4;isolation:isolate;grid-area:1/1/4/2;min-height:44.5cqw}
.photo{position:absolute;inset:0;opacity:0;transition:opacity .42s ease;overflow:hidden}
.photo.on{opacity:1}
.square{position:absolute;top:50%;left:50%;width:max(100%,100cqh);aspect-ratio:1;transform:translate(-50%,-50%) scale(1.055);transition:transform .75s var(--ease);background-image:url('${photo}');background-size:201% 201%;background-position:var(--pos)}
figure{container-type:size}
.on .square{transform:translate(-50%,-50%)}
.square svg{width:100%;height:100%;fill:none;stroke:var(--orange);stroke-linecap:round;stroke-linejoin:round;stroke-width:6}
.square .trace{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .83s var(--ease)}
.on .trace{stroke-dashoffset:0}
.square .marker{fill:var(--orange);stroke:none}
figcaption{position:absolute;bottom:1.6cqw;left:1.7cqw;display:flex;align-items:center;gap:.5em;line-height:1;color:#fff;font-size:clamp(16px,1.45vw,26px);font-variant-numeric:tabular-nums}
figure:after{content:'';position:absolute;inset:75% 0 0;background:linear-gradient(transparent,rgba(0,0,0,.54));z-index:0}
figcaption{z-index:1;bottom:5%;left:6%}
figcaption i{width:2.8em;height:1.5px;background:currentColor}
#choices{grid-area:2/2;align-self:start;border-block-end:1px solid var(--border)}
h2,p{margin:0}
h2{font-weight:400;font-size:inherit}
.entry{border-top:1px solid var(--border)}
.entry button{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;font-size:clamp(25px,3.55cqw,65px);letter-spacing:-.055em;line-height:1.06;min-height:6.25cqw;padding:.42em 0;gap:.25em}
.entry button svg{width:.81em;height:.81em;stroke:currentColor;stroke-width:1.55;flex:none;transition:transform .36s var(--ease)}
.entry button[aria-expanded=true] svg{transform:rotate(90deg)}
.entry button[aria-expanded=true] .vertical{stroke:var(--orange);stroke-width:3.4}
.entry button[aria-expanded=true] .horizontal{opacity:0}
.entry p{font-size:clamp(17px,1.6cqw,28px);line-height:1.25;letter-spacing:-.025em;max-width:37ch;padding:.08em 0 1.3em;text-wrap:pretty}
#visit{display:flex;align-items:center;gap:.78em;grid-area:3/2;justify-self:start;margin-top:1.9cqw;font-size:clamp(18px,1.58cqw,27px);letter-spacing:-.03em}
#visit svg{width:2.18em;height:2.18em;background:var(--orange);border-radius:50%;stroke:var(--ink);fill:none;transition:transform .3s var(--ease)}
#visit:hover svg{transform:rotate(45deg)}
#visit:hover{color:inherit}
footer{padding:16px 3.3%;font-size:clamp(13px,1.12cqw,19px);color:#54544f;letter-spacing:-.01em;border-top:1px solid var(--border)}
dialog{background:var(--ink);color:var(--paper);width:min(920px,92vw);max-height:92dvh;border:0;padding:0}
dialog::backdrop{background:#131313ad}
.spread{display:grid;grid-template-columns:40% 1fr}
.spread img{width:100%;height:100%;object-fit:cover;filter:grayscale(1);object-position:50% 20%;min-height:0}
.details{padding:68px 9% 9%}
.details h2{font:900 clamp(44px,5vw,73px)/.98 Prova,Arial,sans-serif;letter-spacing:-.065em;max-width:9ch}
.details p{font-size:clamp(18px,1.8vw,22px);line-height:1.27;letter-spacing:-.023em;margin-top:1.2em}
.details .translation{color:#ff9929;font-size:18px}
#close{position:absolute;right:12px;top:12px;width:44px;background:var(--ink);color:white;border-radius:50%;display:grid;place-items:center}
#close svg{width:27px;stroke:currentColor;stroke-width:1.5}
@media(min-width:761px) and (max-width:1000px){
 #studio h1{margin-top:-.9cqw}
 .entry button{min-height:56px}
 #studio{grid-template-columns:42% 1fr;column-gap:4%}
}
@media(max-width:760px){
 header{padding:4.7cqw 0 0;align-items:center;display:grid;grid-template-columns:1fr auto;row-gap:1cqw}
 header img{grid-area:1/1}
 header .languages{grid-area:1/2}
 header nav{grid-area:2/2}
 header #job{grid-area:2/1}
 header #job{order:3;margin:0 auto 0 0;font-size:15px;width:auto}
 header nav{order:4;gap:4cqw;font-size:16px}
 .languages{margin-left:auto}
 #studio{display:flex;flex-direction:column;gap:0;padding:2cqw 0 6cqw}
 #studio h1,html:lang(en) #studio h1{font-size:17.2cqw;line-height:1.12;margin:0 0 3cqw -1cqw;padding:0}
 html:lang(en) #studio h1{font-size:14.3cqw}
 figure{height:57cqw;min-height:0;margin-bottom:3.6cqw}
 .square{top:var(--y)}
 figcaption{bottom:8%;left:5%}
 .entry button{font-size:clamp(24px,6.8cqw,38px);padding:.53em 0;min-height:56px}
 .entry p{font-size:clamp(17px,4.6cqw,21px);padding-right:1em;padding-bottom:1.08em}
 #visit{margin-top:5cqw}
 footer{padding:14px 5%;font-size:14px;gap:4px}
 .spread{display:block}
 .spread img{height:min(32dvh,60vw);object-position:50% 17%;display:block}
 .details{padding:26px 7% 32px}
 .details h2{max-width:none;font-size:clamp(35px,8cqw,54px)}
}
@media(max-width:360px){header #job{font-size:13px}header nav{font-size:15px;gap:2cqw}}
@media(prefers-reduced-motion:no-preference){
 .entry p:not([hidden]),#studio:not([hidden]),#bike:not([hidden]),dialog[open]{animation:arrive .36s var(--ease)}
 @keyframes arrive{from{opacity:.1;transform:translateY(6px)}}
}
</style>
</head>
<body>
<main>
<article>
<header>
<img src="${uri('../svgs/esteso positivo.svg','image/svg+xml')}" alt="Filippo Bongioanni">
<span id="job">Fisioterapista</span>
<nav aria-label="Anteprima">
<button type="button" aria-controls="bike" aria-pressed="false">Attività</button>
<button type="button" aria-controls="studio" aria-pressed="true">Servizi</button>
</nav>
<div class="languages" role="group" aria-label="Lingua / Language">
<button type="button" lang="it" aria-label="Italiano" aria-pressed="true">IT</button>
<button type="button" lang="en" aria-label="English" aria-pressed="false">EN</button>
</div>
</header>
<section id="studio" aria-labelledby="heading">
<h1 id="heading">In studio.</h1>
<figure aria-hidden="true">
<div class="photo on" style="--pos:100% 0;--y:77%">
 <div class="square">
 <svg viewBox="0 0 627 627">
 <path class="trace" pathLength="1" d="M296 88Q353 114 421 169L576 182"/>
 <path class="trace" pathLength="1" d="M177 240Q346 376 476 216M444 217l32-1 1 32"/>
 <circle class="marker" cx="296" cy="88" r="13"/><circle class="marker" cx="421" cy="169" r="11"/>
 </svg></div>
</div>
<div class="photo" style="--pos:0 0;--y:47%">
 <div class="square">
 <svg viewBox="0 0 627 627">
 <path class="trace" pathLength="1" d="M355 62 302 290 319 435"/>
 <path class="trace" pathLength="1" d="M117 334C155 476 341 546 488 404M447 394l41 10-10 42"/>
 <circle class="marker" cx="302" cy="290" r="13"/><circle class="marker" cx="355" cy="62" r="10"/>
 </svg></div>
</div>
<div class="photo" style="--pos:0 100%;--y:68%">
 <div class="square">
 <svg viewBox="0 0 627 627">
 <path class="trace" pathLength="1" d="M5 87 130 185 346 407"/>
 <path class="trace" pathLength="1" d="M67 298A126 126 0 0 0 235 270M197 267l38 3-3 38"/>
 <circle class="marker" cx="130" cy="185" r="14"/><circle class="marker" cx="346" cy="407" r="11"/>
 </svg></div>
</div>
<figcaption><span id="counter">01</span><i></i>03</figcaption>
</figure>
<div id="choices">
${[0,1,2].map(n=>`<div class="entry">
<h2><button type="button" aria-controls="desc${n}" aria-expanded="${n===0}">
<span></span><svg aria-hidden="true" viewBox="0 0 24 24"><path class="horizontal" d="M2 12h20"/><path class="vertical" d="M12 2v20"/></svg>
</button></h2>
<p id="desc${n}" ${n?'hidden':''}></p>
</div>`).join('\n')}
</div>
<button type="button" id="visit" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 44 44" stroke-width="1.7"><path d="M14 30 30 14M14 14h16v16"/></svg><span></span></button>
</section>
<section id="bike" hidden>
<h1>${between('<h1>','</article>').replace('../svgs/pitto%20positivo.svg',uri('../svgs/pitto positivo.svg','image/svg+xml')).replace('../esplorazioni/gesti/filippo.webp',portrait)}
</section>
</article>
</main>
<footer><span id="note"></span><span id="status"></span></footer>
<dialog aria-labelledby="visitTitle">
<div class="spread">
<img alt="Filippo Bongioanni" src="${portrait}">
<div class="details">
<h2 id="visitTitle"></h2>
<p></p><p></p><p class="translation"></p>
</div>
</div>
<button id="close" type="button" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4 20 20M4 20 20 4"/></svg></button>
</dialog>
<script>
const copy={
 it:{
   nav:['Attività','Servizi'],navLabel:'Anteprima',title:'In studio.',
   names:['Dolore e movimento','Ritorno allo sport','Dopo un intervento'],
   detail:[
    'Ti fa male la spalla quando infili la giacca? Guardiamo insieme quel gesto. Ti spiego cosa vedo e cosa possiamo provare.',
    'Hai ripreso a correre da solo. Cosa cambia quando il ritmo lo dà la squadra? Partiamo da qui per preparare il rientro in allenamento.',
    'Dopo un intervento al ginocchio, il tuo obiettivo potrebbe essere scendere le scale di casa. Concordiamo come seguire i progressi, un piano alla volta.'
   ],
   visit:'La prima visita',close:'Chiudi',
   body:['Prima di farti muovere, ti faccio qualche domanda. Cosa è cambiato nella tua giornata? Che cosa ti preoccupa?',
   'Guardiamo insieme come ti muovi. Ti spiego perché ti propongo una prova, un esercizio o un trattamento manuale. Poi decidiamo cosa puoi provare tra una visita e l’altra.',
   'Possiamo parlare in italiano o in inglese.'],
   note:['Una bici, due mete · Esempi di dialogo','In studio · Foto di esempio'],
   status:'Anteprima privata · Testi e prestazioni da confermare'
 },
 en:{
   nav:['Activities','Services'],navLabel:'Preview',title:'At the clinic.',
   names:['Pain and movement','Back to sport','After surgery'],
   detail:[
    'Does your shoulder hurt when you put on a jacket? Let’s look at that movement together. I’ll explain what I see and what we could try.',
    'You’re running on your own again. What changes when the team sets the pace? Let’s use that to plan your return to training.',
    'After knee surgery, you might want to walk down the stairs at home again. We’ll agree on how to track your progress, one flight at a time.'
   ],
   visit:'Your first visit',close:'Close',
   body:['Before we look at how you move, I’ll ask you a few questions. What’s changed in your daily routine? What are you worried about?',
   'We’ll look at how you move together. I’ll explain why I’m suggesting a particular test, exercise or hands-on treatment. Then we’ll decide what you can try between visits.',
   'We can speak English or Italian throughout your visit.'],
   note:['One bike, two destinations · Sample dialogue','At the clinic · Sample photos'],
   status:'Private preview · Copy and services to be confirmed'
 }
}
const all=s=>[...document.querySelectorAll(s)]
const entries=all('.entry button'), photos=all('.photo'), pages=all('nav button')
let page=1,selected=0
function updateStudio(){
 const c=copy[lang]
 document.title='Filippo Bongioanni · '+c.nav[page]
 get('nav').setAttribute('aria-label',c.navLabel)
 pages.forEach((b,i)=>{
   b.textContent=c.nav[i]
   b.setAttribute('aria-pressed',String(page===i))
   document.getElementById(b.getAttribute('aria-controls')).hidden=page!==i
 })
 get('#heading').textContent=c.title
 get('#visit span').textContent=get('#visitTitle').textContent=c.visit
 get('#close').setAttribute('aria-label',c.close)
 all('.details p').forEach((el,i)=>el.textContent=c.body[i])
 entries.forEach((b,i)=>{
   b.querySelector('span').textContent=c.names[i]
   get('#desc'+i).textContent=c.detail[i]
 })
 get('#note').textContent=c.note[page]
 get('#status').textContent=c.status
}
function showService(index){
 selected=selected===index?-1:index
 entries.forEach((b,i)=>{
   b.setAttribute('aria-expanded',String(selected===i))
   get('#desc'+i).hidden=selected!==i
   photos[i].classList.toggle('on',index===i)
 })
 get('#counter').textContent='0'+(index+1)
}
pages.forEach((b,i)=>b.addEventListener('click',()=>{page=i;render()}))
entries.forEach((b,i)=>b.addEventListener('click',()=>showService(i)))
document.querySelector('#visit').addEventListener('click',()=>get('dialog').showModal())
document.querySelector('#close').addEventListener('click',()=>get('dialog').close())
${bikeJS}
</script>
</body>
</html>`
fs.writeFileSync(path.resolve(__dirname,'Filippo-anteprima.html'),html)
