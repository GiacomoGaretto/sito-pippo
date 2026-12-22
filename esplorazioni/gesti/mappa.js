// Labels, detail choices and their position in the illustration.
const zones=[
 ['neck','Collo','Neck','Nuca|Lato del collo|Base del collo','Nape|Side of neck|Base of neck',0,62,228,86,230,88],
 ['shoulder','Spalla','Shoulder','Davanti|Sopra|Dietro|Lato esterno','Front|Top|Back|Outside',1,122,230,127,275,127],
 ['trunk','Tronco','Torso','Petto|Costato|Addome','Chest|Ribs|Abdomen',1,192,246,180,246,175],
 ['back','Schiena','Back','Parte alta|Parte centrale|Parte bassa','Upper back|Mid back|Lower back',0,143,202,166,226,194],
 ['arm','Braccio','Arm','Parte alta|Gomito|Avambraccio','Upper arm|Elbow|Forearm',0,212,201,211,162,210],
 ['hand','Mano','Hand','Polso|Palmo|Dorso|Dita','Wrist|Palm|Back of hand|Fingers',0,280,174,282,144,283],
 ['hip','Bacino','Pelvis','Anca|Inguine|Gluteo|Sacro','Hip|Groin|Buttock|Sacrum',1,261,231,256,256,260],
 ['thigh','Coscia','Thigh','Davanti|Dietro|Interno|Esterno','Front|Back|Inside|Outside',0,346,230,318,208,316],
 ['knee','Ginocchio','Knee','Davanti|Dietro|Interno|Esterno|Sopra|Sotto','Front|Back|Inside|Outside|Above|Below',1,363,249,367,254,369],
 ['leg','Gamba','Lower leg','Tibia|Polpaccio|Lato esterno','Shin|Calf|Outside',0,424,227,419,203,424],
 ['foot','Piede','Foot','Caviglia|Tallone|Pianta|Dorso|Dita','Ankle|Heel|Sole|Top of foot|Toes',1,488,236,493,263,495]
];
const parts=(z)=>tr(z[3],z[4]).split('|');
const zoneTitle=z=>tr(z[1],z[2]);
const ink='#191919',orange='#ff8500',paper='#f5f5f2';
function figure(view,areas,interactive=true){
 const profile=view===0, rear=view===2;
 const drawn=zones.filter(z=>profile||z[0]!== (rear?'trunk':'back'));
 const active=id=>areas.some(s=>s.id===id);
 const path=(id,d,c=paper,other='')=>'<path data-hit="'+id+'" d="'+d+'" fill="'+(active(id)?orange:c)+'" stroke="'+ink+'" stroke-width="2.4" stroke-linejoin="round" '+other+'/>';
 const shade=d=>'<path d="'+d+'" fill="url(#grain)" pointer-events="none"/>';
 const head=profile?
  path('neck','M210 59L210 93 198 108 245 126 237 95 241 74Z')+
  path('neck','M210 75Q183 32 220 21Q254 15 258 48L265 62 258 64 256 78Q253 88 232 78')+
  '<path fill="#191919" d="M209 81Q187 60 196 33L204 30Q210 8 241 18Q263 16 265 31L250 40 228 42 225 56Q214 45 212 58L218 68ZM245 50l11-2-2 4ZM243 73l14-4-2 4Z"/>' :
  path('neck','M212 65V91L200 103 230 128 260 103 248 91V65Z')+
  path('neck','M204 49Q204 15 230 16Q262 17 255 62L249 76 235 85H224L209 74Z')+
  '<path d="M204 63Q192 38 204 29L201 23 213 23Q223 10 238 17L248 13 249 20Q267 31 255 61L248 49 245 38 218 41 210 48Z" fill="#191919"/>'+
  (rear?'<path d="M205 38H255L249 76 214 78Z" fill="#191919"/>':'<path d="m210 52 12 1m16 0 12-1M227 71h8" stroke="#191919" stroke-width="2"/>');
 let body;
 if(profile){
  body='<path fill="#191919" d="M231 255 259 277 226 369 191 462 191 481 217 497 219 505H164L166 475 185 405 206 351 209 281Z"/>'+
   path('foot','M216 470L240 473 248 489 278 501Q282 504 279 512H214L212 499Z')+
   path('leg','M221 375L254 379 242 435 240 481H215L212 421Q209 404 221 375Z')+
   path('knee','M216 349L250 345Q268 361 255 385H218Z')+
   path('thigh','M197 272L251 273 252 348 217 354Z')+
   path('hip','M203 225H252L265 293 206 306Q187 278 203 225Z',ink)+
   path('back','M211 100Q184 133 196 186L194 232H230L235 120Z','#c6c5bd')+
   path('trunk','M211 100L222 110 241 93 266 142 253 192 256 230 214 233 220 147Z')+
   path('hand','M171 260L189 271 183 289 178 284 169 302 159 293Z')+
   path('arm','M222 125Q245 112 239 148L213 213 187 276 165 266 190 198Q210 156 222 125Z')+
   shade('M216 154 204 205 171 266 191 198ZM208 304 220 354 233 343 231 301ZM218 382 229 403 216 474 211 410Z')+
   '<path data-hit="shoulder" d="M205 163 233 175 244 133Q241 104 220 121Z" fill="'+(active('shoulder')?orange:ink)+'"/><path d="M215 495l32-7m-35 20h68" stroke="#191919" stroke-width="4"/>';
 }else{
  const side=path('hand','M140 262L159 268 155 288 144 302 134 294Z')+
   path('arm','M179 117L196 142 177 208 159 276 138 268 151 199 157 150Z')+
   path('foot','M191 475L215 480 217 505 213 512H172V502L189 489Z')+
   path('leg','M184 380H217L220 418 214 483 190 482 181 414Z')+
   path('knee','M182 351L219 350 217 386 183 386Z')+
   path('thigh','M178 275H228L219 352 182 354Z')+
   shade('M178 151 146 268 159 270 177 206 191 146ZM216 308 203 352 218 350 227 298ZM214 386 198 423 211 480 219 420Z')+
   path('shoulder','M159 144 167 119 195 104 189 158 151 151Z',ink)+'<path fill="#191919" d="M173 504H216V511H172Z"/>';
  const limb=(patientSide)=>side.replace(/data-hit="(\w+)" d="([^"]+)" fill="([^"]+)"/g,(_,id,d,fill)=>{
    const picked=areas.some(a=>a.id===id&&(a.side===patientSide||a.side>=2));
    const color=picked?orange:(id==='shoulder'?ink:paper);
    return 'data-hit="'+id+'" data-side="'+patientSide+'" d="'+d+'" fill="'+color+'"';
  });
  body=limb(rear?0:1)+'<g transform="translate(460 0) scale(-1 1)">'+limb(rear?1:0)+'</g>'+
   path('hip','M185 222H275L285 299 240 306 230 287 220 306 175 299Z',ink)+
   path(rear?'back':'trunk','M174 115 207 97Q230 122 253 97L286 115 270 190 276 238H184L190 190Z')+
   (rear?'<path d="M230 119V223M191 139 211 178M269 139 249 178" stroke="#191919" fill="none" stroke-width="2"/>':
    '<path d="M187 144 217 184 192 218Z" fill="url(#grain)"/><path d="M245 129h21l-2 6h-21Zm-3 9h15l-2 6h-15Z" fill="#191919"/>');
 }
 const labels=drawn.map(z=>{
  const [id,,,,,right,y]=z,x=right?450:10,ex=right?351:109,px=z[profile?7:9],py=z[profile?8:10],pick=active(id);
  const title=zoneTitle(z);
  return '<g '+(interactive?'data-hit="'+id+'" role="button" aria-label="'+title+'" aria-pressed="'+pick+'" tabindex="0"':'')+'>'+
   '<path d="M'+ex+' '+y+'H'+(right?329:131)+'L'+px+' '+py+'" fill="none" stroke="'+ink+'" stroke-width="1.5"/>'+
   '<circle cx="'+px+'" cy="'+py+'" r="7" stroke="'+ink+'" stroke-width="2.5" fill="'+(pick?ink:orange)+'"/>'+
   '<rect x="'+(right?337:1)+'" y="'+(y-25)+'" width="122" height="50" rx="8" fill="'+(pick?orange:'transparent')+'"/>'+
   '<text x="'+x+'" y="'+(y+6)+'" text-anchor="'+(right?'end':'start')+'" font-family="Arial,sans-serif" font-weight="bold" font-size="17">'+(pick?'✓ ':'')+title+'</text></g>';
 }).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="460" height="540" viewBox="0 0 460 540" fill="'+ink+'"><defs><pattern id="grain" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="'+ink+'"/></pattern></defs>'+
 '<circle cx="229" cy="267" r="176" fill="none" stroke="#d4d1c7"/><path d="M121 514H327" stroke="'+ink+'" stroke-width="3"/><g class="athlete">'+head+body+'</g>'+labels+'</svg>';
}
