// Request state lives only in this page. The WhatsApp link never includes health details.
const number='393273240160';
const panel=$('#panel'), slot=$('#contents'), drawing=$('#body-drawing');
let areas=[], reason=0, view=0, fileUrl;
const sides=()=>en?['Left','Right','Both sides','Not sure']:['Sinistra','Destra','Entrambi i lati','Non so'];
const reasons=()=>en?['Information','Appointment']:['Informazioni','Appuntamento'];
const intro=()=>en?['Hi Filippo, I’d like to ask about a first visit in English.','Hi Filippo, I’d like to book a first visit in English. When are you available?']:['Ciao Filippo, vorrei qualche informazione sulla prima visita.','Ciao Filippo, vorrei fissare una prima visita. Quando avresti posto?'];
const findZone=id=>zones.find(z=>z[0]===id);
const areaName=entry=>[zoneTitle(findZone(entry.id)),entry.side<3?sides()[entry.side]:''].filter(Boolean).join(' · ');
const lineFor=entry=>[areaName(entry),...entry.bits.map(i=>parts(findZone(entry.id))[i])].join(' · ');
function btn(text,fn,glyph){
 const b=document.createElement('button');b.type='button';
 if(glyph)b.innerHTML=icon(glyph);
 b.append(text);b.onclick=fn;return b;
}
function buttons(el,labels,pressed,change){
 el.replaceChildren();
 labels.forEach((s,i)=>{
  const b=btn(s,()=>{change(i);update()});el.append(b);
 });
 function update(){[...el.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(pressed(i))))}
 update();
}
function renderContact(){
 $('#quick').href='https://wa.me/'+number;
 $('#quick').innerHTML=icon('message')+tr('Apri direttamente WhatsApp','Go straight to WhatsApp');
 $('#contact-intro').textContent=tr('Per informazioni o per una visita puoi scrivermi su WhatsApp. Se vuoi, tocca una zona sulla figura e indica il punto preciso.','You can ask a question or arrange a visit on WhatsApp in English. If you like, tap an area on the figure and add more detail.');
 $('#views').ariaLabel=tr('Vista della figura','Body view');
 buttons($('#views'),en?['Side','Front','Back']:['Profilo','Fronte','Retro'],i=>view===i,i=>{view=i;renderMap()});
 $('#reasons').ariaLabel=tr('Motivo del contatto','Reason for contact');
 buttons($('#reasons'),reasons(),i=>reason===i,i=>{reason=i;setHint()});
 $('#list').innerHTML=icon('list')+tr('Tutte le zone','All areas');
 $('#list').onclick=showList;
 $('#preview').innerHTML=tr('Rivedi il messaggio','Review message')+icon('next');
 $('#preview').onclick=preview;
 $('#close').ariaLabel=tr('Chiudi','Close');
 $('label[for=note]').textContent=tr('Cosa vorresti raccontarmi?','What would you like to tell me?');
 $('#hint').textContent=tr('Facoltativo · Fino a 500 caratteri.','Optional · Up to 500 characters.');
 $('#privacy').textContent=tr('La mappa è facoltativa. Il riepilogo resta su questo dispositivo finché non scegli di condividerlo.','The map is optional. Your summary stays on this device until you choose to share it.');
 setHint();renderMap();
}
function setHint(){
 $('#note').placeholder=reason?tr('Per esempio, quali giorni preferisci?','For example, which days suit you?'):tr('Puoi chiedere durata, costi o descrivere un gesto che ti manca.','Ask about fees, visit length or an activity you miss.');
}
function renderMap(){
 drawing.innerHTML=figure(view,areas);
 drawing.querySelector('svg').setAttribute('aria-label',tr('Scegli una zona del corpo','Select a body area'));
 $('#count').textContent=areas.length?tr('Selezioni','Selections')+' · '+areas.length:tr('Mappa facoltativa','Optional map');
 const list=$('#selected');list.replaceChildren();
 areas.forEach((entry,index)=>{
  const row=document.createElement('div'), label=lineFor(entry);
  const edit=btn(label,()=>editArea(entry.id,index),'edit');
  edit.ariaLabel=tr('Modifica ','Edit ')+label;
  const remove=btn('',()=>{areas.splice(index,1);renderMap();($('#selected button')||$('#list')).focus({preventScroll:true})},'close');
  remove.ariaLabel=tr('Rimuovi ','Remove ')+label;row.append(edit,remove);list.append(row);
 });
}
function hit(e){
 const target=e.target.closest('[data-hit]');
 if(target)editArea(target.dataset.hit,-1,Number(target.dataset.side??3));
}
drawing.onclick=hit;
drawing.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();hit(e)}};
function openPanel(title,type){
 if(fileUrl){URL.revokeObjectURL(fileUrl);fileUrl=null}
 $('#panel-title').textContent=title;
 slot.replaceChildren();panel.className=type;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;$('#close').focus({preventScroll:true});
}
$('#close').onclick=()=>panel.close();
panel.onclose=()=>{
 if(panel.open)return;
 if(fileUrl){URL.revokeObjectURL(fileUrl);fileUrl=null}
 slot.replaceChildren();
};
function showList(){
 openPanel(tr('Zone del corpo','Body areas'),'all-areas');
 zones.forEach(z=>slot.append(btn(zoneTitle(z),()=>editArea(z[0]),areas.some(a=>a.id===z[0])?'check':'plus')));
}
function editArea(id,index=-1,initialSide=3){
 const z=findZone(id), old=areas[index];
 let side=old?.side??initialSide, bits=[...(old?.bits||[])];
 openPanel(zoneTitle(z),'detail');
 slot.innerHTML='<div class="detail-art"></div><h3>'+tr('Su quale lato?','Which side?')+'</h3><div class="switch" id="side"></div><h3>'+tr('In quale punto?','Where exactly?')+'</h3><small>'+tr('Puoi selezionare più punti o lasciare la zona generica.','Choose one or more points, or keep the whole area.')+'</small><div class="points"></div>';
 const art=$('.detail-art');
 function paint(){art.innerHTML=detailFigure({id,side,bits})}
 function togglePoint(i){bits=bits.includes(i)?bits.filter(x=>x!==i):bits.concat(i);paint()}
 buttons($('#side'),sides(),i=>i===side,i=>{side=i;paint()});
 buttons($('.points'),parts(z).map((s,i)=>(i+1)+' · '+s),i=>bits.includes(i),togglePoint);
 art.onclick=e=>{const dot=e.target.closest('[data-dot]');if(dot)$('.points').children[dot.dataset.dot].click()};
 paint();
 const save=btn(old?tr('Aggiorna zona','Update area'):tr('Aggiungi zona','Add area'),()=>{
  const entry={id,side,bits};
  const dupe=areas.find(a=>a!==old&&a.id===id&&a.side===side);
  if(dupe){dupe.bits=[...new Set(dupe.bits.concat(bits))];if(old)areas.splice(index,1)}
  else if(old)areas[index]=entry;else areas.push(entry);
  panel.close();renderMap();
  const focus=drawing.querySelector('g[data-hit="'+id+'"]')||$('#list');focus.focus({preventScroll:true});
 },'check');
 save.className='black';slot.append(save);
}
async function card(message){
 const zooms=areas.filter(a=>a.bits.length);
 const visuals=[figure(0,areas,false),...zooms.map(entry=>detailFigure(entry,true))];
 const [picture,...details]=await Promise.all(visuals.map(async svg=>{
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();return image;
 }));
 const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
 const font='22px Arial';
 ctx.font=font;
 const lines=[];
 for(const text of message.replace(/\n{3,}/g,'\n\n').split('\n')){
  let line='';
  for(const word of text.split(' ')){
   if(ctx.measureText(line+' '+word).width>590&&line){lines.push(line);line=''}
   if(line)line+=' ';
   for(const c of word){if(ctx.measureText(line+c).width>590){lines.push(line);line=''}line+=c}
  }
  lines.push(line);
 }
 const top=areas.length?628:100;
 const base=top+31*lines.length+22;
 const height=base+Math.ceil(details.length/2)*216+18,scale=height>4800?1:2;
 canvas.width=680*scale;canvas.height=height*scale;
 ctx.scale(scale,scale);ctx.fillStyle=paper;ctx.fillRect(0,0,680,height);
 ctx.fillStyle=orange;ctx.fillRect(42,32,14,30);ctx.fillStyle=ink;ctx.font='bold 28px Arial';ctx.fillText('Filippo Bongioanni   /   '+reasons()[reason],70,56);
 if(areas.length)ctx.drawImage(picture,110,66,460,540);
 ctx.font=font;lines.forEach((s,i)=>ctx.fillText(s,42,top+31*i));
 details.forEach((img,i)=>{
  const x=details.length===1?194:42+(i%2)*304,y=base+Math.floor(i/2)*216;
  ctx.fillStyle='#e8e7df';ctx.fillRect(x,y,292,200);
  ctx.drawImage(img,x+6,y+50,280,136);
  ctx.fillStyle=ink;ctx.font='bold 18px Arial';ctx.fillText(areaName(zooms[i]),x+16,y+32,265);
 });
 return canvas;
}
async function preview(){
 openPanel(tr('Il tuo messaggio','Your message'),'review');
 const note=$('#note').value.trim(),base=intro()[reason];
 const message=[base,...areas.map(lineFor),note].filter(Boolean).join('\n');
 const text=document.createElement('p');text.className='copy';text.textContent=message;
 const copy=btn(tr('Copia il testo','Copy text'),async()=>{
  try{await navigator.clipboard.writeText(message);copy.textContent=tr('Copiato','Copied')}
  catch{const range=document.createRange();range.selectNodeContents(text);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent=tr('Testo selezionato, usa Copia','Text selected, choose Copy')}
 },'message');
 const actions=document.createElement('div');actions.className='file-actions';actions.append(copy);
 const link=document.createElement('a');link.className='black';link.href='https://wa.me/'+number+'?text='+encodeURIComponent(base);
 link.target='_blank';link.rel='noopener noreferrer';
 link.textContent=tr('Apri WhatsApp','Open WhatsApp');link.innerHTML+=icon('next');
 const help=document.createElement('small');
 help.textContent=tr('La chat con Filippo si apre con il solo saluto e la richiesta. Per includere i dettagli, allega la scheda salvata o sostituisci il testo con quello copiato. Scegli tu quando inviare.','The chat with Filippo opens with the basic request only. To include details, attach your saved image or replace the draft with the copied text. You decide when to send it.');
 const edit=btn(tr('Torna a modificare','Back to editing'),()=>panel.close(),'edit');
 slot.append(text,actions,help,link,edit);
 if(!areas.length&&!note){help.textContent=tr('Si aprirà la chat con Filippo. Conferma l’invio in WhatsApp.','The chat with Filippo will open. Confirm sending in WhatsApp.');return}
 try{
  const numbered=areas.map(a=>[areaName(a),...a.bits.map(i=>(i+1)+' '+parts(findZone(a.id))[i])].join(' · '));
  const sheet=await card([base,...numbered,note].filter(Boolean).join('\n'));
  const blob=await new Promise(resolve=>sheet.toBlob(resolve));
  if(!text.isConnected||!blob)return;
  fileUrl=URL.createObjectURL(blob);
  sheet.setAttribute('aria-hidden','true');
  slot.prepend(sheet);
  const save=document.createElement('a');
  save.href=fileUrl;save.download='filippo.png';
  save.innerHTML=icon('download')+tr('Salva scheda','Save image'); actions.prepend(save);
  const file=new File([blob],save.download,{type:'image/png'});
  if(navigator.canShare?.({files:[file]})){
   actions.append(btn(tr('Condividi scheda','Share image'),async()=>{
    try{await navigator.share({files:[file]})}
    catch(e){if(e.name!=='AbortError')help.textContent=tr('Salva la scheda e allegala nella chat.','Save the image and attach it in the chat.')}
   },'share'));
  }
 }catch{help.textContent=tr('Immagine non disponibile. Copia il testo e incollalo nella chat con Filippo.','Image unavailable. Copy the text into your chat with Filippo.')}
}
renderContact();

