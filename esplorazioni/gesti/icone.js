// 24-unit artwork. The stroke inherits the surrounding text colour.
const marks = {
  down:'M12 3v17m-7-7 7 7 7-7',
  next:'M3 12h17m-7-7 7 7-7 7',
  close:'m5 5 14 14M19 5 5 19',
  plus:'M3 12h18M12 3v18',
  check:'m3 12 6 6L21 5',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
  edit:'M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20Zm12-16 4 4',
  download:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
  share:'M8 8H4v13h16V8h-4M12 15V2m-4 4 4-4 4 4',
  message:'M21 12a9 9 0 0 1-13 8l-6 1 2-5A9 9 0 1 1 21 12ZM8 10h8m-8 4h5',
  user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21c0-10 16-10 16 0',
  calendar:'M6 3v4m12-4v4M3 11h18M3 5h18v16H3ZM7 16h3',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  bike:'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 16l5-8h6l-4 8H5m7 0L8 5M6 5h5m8 11L15 4h4',
  tennis:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM7 4c6 7 3 13-2 14m14-12c-5 1-8 7-2 14',
  volley:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 12Q8 7 11 3m1 9q6 0 8 5m-8-5q-3 5-9 3M5 18q6 1 10-5m1-10q-4 4 0 10M6 5q-2 6 3 9',
  beach:'M2 14h20M6 14a6 6 0 0 1 12 0M12 2v2m-8 1 2 2m14-2-2 2M2 19q2-2 5 0t5 0 5 0 5 0',
  ski:'M2 20 15 4q2-2 3 0M7 22 20 6q2-2 3 0M4 5l12 15M2 7l4-4m6 17 4-4',
  tour:'M1 20 9 6l4 6 3-5 7 13ZM6 12l3 2 3-2m1 0-5 8M18 7V2l4 1-4 2',
  coffee:'M3 6h14v6a7 7 0 0 1-14 0ZM17 7h2a3 3 0 0 1 0 6h-2M2 21h17M8 2v1m4-1v1'
};
function icon(key) {
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+marks[key]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML=icon(el.dataset.icon));
const disciplines = [
  ['bike','bici','Bici','Cycling','L’ultima curva prima del colle.','That last bend before the mountain pass.'],
  ['tennis','campo','Tennis','Tennis','Un cambio di direzione per arrivare sulla palla corta.','Changing direction to reach a drop shot.'],
  ['volley','volley','Pallavolo','Volleyball','La rincorsa, lo stacco e la mano sopra la rete.','The approach, the jump and a hand above the net.'],
  ['beach','spiaggia','Beach volley','Beach volleyball','La stessa rincorsa, con i piedi nella sabbia.','The same approach, this time on sand.'],
  ['ski','sci','Sci','Skiing','Due archi sulla neve appena battuta.','Two turns on a freshly groomed run.'],
  ['tour','salita','Sci alpinismo','Ski touring','Le tracce a zig zag di chi sale con le pelli.','Zigzag tracks from the climb up on skins.']
];
