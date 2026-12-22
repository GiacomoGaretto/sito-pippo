const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let en = new URLSearchParams(location.search).get('lang')==='en';
const tr = (it,eng) => en ? eng : it;
const header=$('.float-nav'),toggle=$('.mobile-menu'),menu=$('#menu');
const translations = [
  ['.skip-link','Skip to content'],
  ['#menu a:nth-child(1) span','My approach'],['#menu a:nth-child(2) span','First visit'],['#menu a:nth-child(3) span','About me'],
  ['.cta','Get in touch'],['#titolo','What would you<br>like to <span>get back to?</span>'],
  ['.cover p','I’m <strong>Filippo Bongioanni</strong>, a physiotherapist.<br>We can speak English throughout your visit, from our first conversation to the plan you take home.'],
  ['.forward','<span aria-hidden="true">'+icon('down')+'</span> Here’s an example'],
  ['#esempio','What does your knee have to do with coffee?'],
  ['.stories .pair p','If you tell me your knee hurts, I’ll ask what you’ve stopped doing because of it. It might be your Thursday tennis match. Or a small ritual you miss every morning.'],
  ['article:first-child h3','Walking to the café'],['article:first-child > p','Your favourite café is downstairs. But you live on the third floor, and lately you’ve been having coffee in your kitchen.'],
  ['article:first-child summary','The stairs at home<span aria-hidden="true"></span>'],
  ['article:first-child details p','I’d ask whether going down is harder than coming back up. We’d look at how you take a step. Next time we meet, I’ll want to know how you got on with your own stairs.'],
  ['article:last-child h3','Playing doubles'],['article:last-child > p','You can rally from the baseline. But when you need to change direction to reach a drop shot, you hesitate.'],
  ['article:last-child summary','Changing direction<span aria-hidden="true"></span>'],
  ['article:last-child details p','Where do you hesitate? As you push off, slow down or move back to the baseline? That detail helps us choose which movement to look at together.'],
  ['#prima','Your first <br>visit'],['#prima+p','You don’t need a clear goal before you come in. We can work that out together.'],
  ['.english-note','Living or studying in Turin? You can ask questions, discuss your goals and go through each step of the visit in English.'],
  ['li:nth-child(1) h3','Tell me what’s going on'],['li:nth-child(1) p','When did it start? What have you already tried? I’d also like to know what helps on the better days.'],
  ['li:nth-child(2) h3','We look at how you move'],['li:nth-child(2) p','What you tell me guides the assessment. I’ll explain what I suggest we try, why, and what I’m looking for.'],
  ['li:nth-child(3) h3','We decide what to try'],['li:nth-child(3) p','I’ll share what I’ve noticed. We’ll talk through your options, choose a starting point and decide how to tell if things are changing.'],
  ['.bio p:first-child','I’m a physiotherapist. Outside the clinic, you’ll often find me on my bike. I also play tennis, volleyball and beach volleyball. In winter I ski, both uphill and down.'],
  ['.bio p+p','I care about what stays with you after our last session. I want you to feel confident about what you can do on your own, what to look out for and when to come back.'],
  ['#sports','Outside the clinic'],['#contatto','Get in touch'],['footer p','Local preview · Both stories are fictional examples.'],['#guide','Visual system (Italian) ↗']
];
const language=$('#language');
const itText=translations.map(([selector])=>$(selector).innerHTML);
function renderLanguage(){
  document.documentElement.lang=tr('it','en');
  document.title='Filippo Bongioanni · '+tr('Fisioterapista','English-speaking physiotherapist');
  translations.forEach(([selector,html],i)=>$(selector).innerHTML=tr(itText[i],html));
  $('.brand-logo').ariaLabel='Filippo Bongioanni, '+tr('torna all’inizio','back to top');
  $('footer a').ariaLabel=tr('Torna all’inizio','Back to top');
  menu.ariaLabel=tr('Principale','Main');
  language.textContent=tr('EN','IT');language.lang=tr('en','it');language.ariaLabel=tr('Read in English','Leggi in italiano');
  $('article:first-child img').alt=tr('Una tazzina di caffè ai piedi di una scala','A cup of coffee at the foot of a staircase');
  $('article:last-child img').alt=tr('Una pallina da tennis vicino alla riga del campo','A ball bouncing on a tennis court');
}
renderLanguage();
language.onclick=()=>{
  en=!en;
  showMenu(false);
  renderLanguage();renderContact();renderSports();
  const url=new URL(location.href);
  if(en)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
  // Some browsers restrict changing query parameters on file URLs.
  try{history.replaceState(null,'',url)}catch{}
  language.blur();
};
if(new URLSearchParams(location.search).get('font')==='sinistre') document.body.classList.add('alternate');
function showMenu(open) {
  menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));
  toggle.ariaLabel=open?tr('Chiudi il menu','Close menu'):tr('Apri il menu','Open menu');
}
function collapse(small) {
  if(small&&(menu.classList.contains('open')||header.querySelector(':focus-visible'))) return;
  header.classList.toggle('collapsed',small);
  toggle.inert=language.inert=menu.inert=small;
}
function resizeNav(){
  const w=innerWidth;
  header.style.setProperty('--nav-expanded-width',Math.min(w<=700?440:820,w-(w<=700?32:48))+'px');
  showMenu(false);collapse(false);
}
resizeNav(); header.getBoundingClientRect();header.classList.add('nav-ready');
toggle.onclick=()=>showMenu(!menu.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){showMenu(false);toggle.focus()}});
document.addEventListener('click',e=>{if(!toggle.contains(e.target))showMenu(false)});
header.addEventListener('focusin',()=>collapse(false));
let last=scrollY, width=innerWidth;
addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;resizeNav()}});
addEventListener('scroll',()=>{
 const y=Math.max(0,scrollY);
 if(y<65||Math.abs(y-last)>18){collapse(y>120&&y>last);last=y}
},{passive:true});
const choices=$('.disciplines');
let current=0;
function renderSports(){
choices.replaceChildren();
disciplines.forEach(([key,file,it,eng,caption,captionEn],index)=>{
 const b=document.createElement('button');
 b.type='button'; b.innerHTML=icon(key)+tr(it,eng);
 b.setAttribute('aria-pressed',String(index===current));
 b.onclick=()=>{
  if(choices.querySelector('[aria-pressed=true]')===b)return;
  current=index;
  for(const other of choices.children)other.setAttribute('aria-pressed',String(other===b));
  $('#scene').src=file+'.svg';
  $('#caption').textContent=tr(caption,captionEn);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#scene').animate([{opacity:.3,transform:'translateX(-2%)'},{opacity:1,transform:'none'}],{duration:280});
 };
 if(index===current)$('#caption').textContent=tr(caption,captionEn);
 choices.append(b);
});
}
renderSports();
