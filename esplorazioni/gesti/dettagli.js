// Schematic locators for the second level of the map. Coordinates correspond to the labels in mappa.js.
function detailFigure(entry, forCard=false){
 const {id,bits,side}=entry;
 const left=side===0;
 const shape=d=>'<path d="'+d+'" fill="#f5f5f2" stroke="#191919" stroke-width="3" stroke-linejoin="round"/>';
 const line=d=>'<path d="'+d+'" fill="none" stroke="#191919" stroke-width="2.5"/>';
 const shade=d=>'<path d="'+d+'" fill="url(#stipples)"/>';
 const label=(x,s)=>'<text x="'+x+'" y="204" font-family="Arial" font-size="16" text-anchor="middle">'+s+'</text>';
 const pair=()=>label(124,tr('Davanti','Front'))+label(315,tr('Dietro','Back'));
 const twins=(d,flip=false)=>shape(d)+'<g transform="'+(flip?'translate(439 0) scale(-1 1)':'translate(191 0)')+'">'+shape(d)+'</g>';
 let art,dots;
 switch(id){
  case 'knee':
   art=twins('M74 13Q84 90 81 110Q71 155 87 179H161Q178 149 166 110L175 13')+
    shade('M75 13 83 105 85 177 109 177 92 39Z M273 105 291 175 277 178Z')+
    line('M277 91Q315 112 354 94M282 118Q319 98 347 118')+
    shape('M103 91Q124 78 145 91Q145 129 124 129Q103 128 103 91Z')+pair();
   dots=[[124,105],[315,105],[left?83:165,105],[left?165:83,105],[124,58],[124,152]];break;
  case 'neck':
   art=shape('M101 200Q100 154 164 141L183 118 182 55Q189-12 250 5L262 45 280 72 268 78 266 104 239 108 248 142Q329 156 339 200')+
    '<path fill="#191919" d="M183 102Q141-13 254-5L265 29 226 39 212 62 202 55Z"/>'+
    shade('M128 162 215 145 181 200H103Z')+line('M251 49h10M184 126L216 164 241 140');dots=[[180,97],[220,119],[209,168]];break;
  case 'shoulder':
   art=twins('M52 15V37Q63 52 132 56Q184 56 184 102V166H144L126 109V168H55',true)+
    line('M61 78 127 89 166 77M365 77 310 123 280 92')+shade('M53 41 83 55 56 171Z M262 115H289L291 161H256Z')+pair();
   dots=[[134,89],[162,58],[295,87],[182,110]];break;
  case 'arm':
   art=shape('M81 22Q180 2 207 94L334 133 311 179 162 150Q141 139 81 77')+
    shade('M98 84 179 135 321 150 312 180 157 149Z')+line('M219 98 184 110 202 126M98 21 81 77');
   dots=[[141,65],[185,126],[268,141]];break;
  case 'hand':
   art=twins('M93 177 92 145 61 96Q57 81 70 84L92 103 80 46Q80 25 96 37L108 78 105 26Q107 9 120 19L128 75 136 30Q144 15 152 33L146 87 164 61Q180 59 176 78L157 142 154 177',true)+
    line('M99 100Q135 98 139 141M99 145H151M285 103 301 135M312 90V126M340 94 322 139')+
    label(124,tr('Palmo','Palm'))+label(315,tr('Dorso','Back of hand'));
   dots=[[122,162],[119,116],[316,110],[132,51]];break;
  case 'back':case 'trunk':
   art=shape('M193 8 192 24 118 52 146 107 151 198H287L292 107 320 52 246 24 245 8')+
   shade('M121 54 151 118 153 197H174L160 65Z M288 107 307 57 284 92 272 198H286Z')+
   (id==='back'?line('M220 29V190M150 72 193 111M290 72 247 111'):line('M168 50 219 67 276 50M161 92 201 104 221 95 243 104 281 92'));
   dots=id==='back'?[[220,65],[220,117],[220,167]]:[[219,65],[278,106],[219,157]];break;
  case 'hip':
   art=twins('M69 14Q77 45 60 79L64 169H112L124 114 136 169H184L188 79Q171 45 179 14')+
    line('M61 74 124 114 188 74M254 111Q290 127 315 102Q337 127 376 111M315 101V78')+shade('M70 18 174 18 167 39 83 39ZM261 18H366L362 39H269Z')+pair();
   dots=[[65,88],[142,105],[282,94],[315,54]];break;
  case 'thigh':
   art=twins('M73 19H173L158 173H91Z')+pair()+shade('M73 21H172L170 49H77Z M264 21H364L361 49H268Z');
   dots=[[124,98],[315,98],[left?81:165,95],[left?165:81,95]];break;
  case 'leg':
   art=twins('M76 13H172Q178 57 156 114L152 175H95L90 116Q65 67 76 13')+
    line('M129 43 114 166M311 35Q299 113 285 103M315 35Q323 93 349 83')+pair();
   dots=[[123,101],[314,73],[left?166:81,70]];break;
  case 'foot':
   art=shape('M117 12H202L206 72Q248 110 330 137Q375 142 359 176L249 179Q205 149 172 177H104Q90 165 105 125Z')+
    shade('M100 150 164 150 171 176H105ZM290 136 349 155 352 176H288Z')+line('M219 105 249 115 289 146');
   dots=[[160,87],[120,158],[253,168],[254,112],[334,155]];break;
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="440" height="213" viewBox="0 0 440 213" aria-hidden="true"><defs><pattern id="stipples" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.25" fill="#191919"/></pattern></defs>'+art+
 dots.map(([x,y],i)=>{
  const selected=bits.includes(i);
  if(forCard&&!selected)return '';
  return '<g data-dot="'+i+'"><circle cx="'+x+'" cy="'+y+'" r="17" fill="'+(selected&&!forCard?ink:orange)+'" stroke="#191919" stroke-width="2"/><text x="'+x+'" y="'+(y+6)+'" fill="'+(selected&&!forCard?paper:ink)+'" font-size="17" font-weight="bold" font-family="Arial" text-anchor="middle">'+(i+1)+'</text></g>';
 }).join('')+'</svg>';
}
