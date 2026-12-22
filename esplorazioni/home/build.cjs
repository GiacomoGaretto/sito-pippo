// Run from the repository with node esplorazioni/home/build.cjs
// Produce a single offline file for design reviews using the existing studies.
const fs=require('node:fs'),path=require('node:path')
const read=file=>fs.readFileSync(path.resolve(__dirname,file),'utf8').replaceAll('\r','')
const gesti=file=>read('../gesti/'+file)
const board=read('../../docs/Filippo-anteprima.html')
const between=(s,start,end)=>{
 const a=s.indexOf(start), b=s.indexOf(end,a+start.length)
 if(a<0||b<0) throw new Error('Review template changed: '+start+' / '+end)
 return s.slice(a+start.length,b)
}
const script=between(board,'<script>','</script>')
const sheet=between(board,'<style>','</style>')
const portrait=between(board,'<img alt="Filippo Bongioanni" src="','"')
const symbol=between(board,'<image href="','"')
const logo=between(board,'<header>\n<img src="','"')
const visit=between(board,'<dialog aria-labelledby="visitTitle">','</dialog>').replace('id="close"','id="dismiss"')
const bike=between(board,'<section id="bike" hidden>','</section>').replace('<h1>','<h2 class="ride-title">').replace('</h1>','</h2>').replace('class="switch"','class="destinations"')
 .replace('aria-label="Destinazione">','aria-label="Destinazione"><p data-en="I ride whenever I can. Where would you go?">Io pedalo appena posso. Tu dove andresti?</p>')
const studio=between(board,'<section id="studio" aria-labelledby="heading">','</section>').replace('<h1 id','<h2 id').replace('</h1>','</h2>').replaceAll('<h2><button','<h3><button').replaceAll('</button></h2>','</button></h3>')
const form='<div id="workspace">'+between(gesti('index.html'),'<div id="workspace">','\n      </div>\n    </section>')
const modal='<dialog id="panel"'+between(gesti('index.html'),'<dialog id="panel"','</dialog>')+'</dialog>'
// Scope the shared view selectors without touching embedded image and font bytes.
const base=sheet.split(/(data:[^)'"]+)/).map((part,i)=>i%2 ? part : part
 .replaceAll('.switch','.destinations').replaceAll('h1','.ride-title')
 .replaceAll('#studio .ride-title','#studio #heading').replaceAll('#close','#dismiss')
 .replaceAll('dialog','#firstVisit').replaceAll('header','.archivedHeader')).join('')
const mapStyle=gesti('contatto.css').replaceAll('dialog','#panel')
const copy='const copy='+between(script,'const copy=','const all=')+'\nconst texts='+between(script,'const texts = ','const get=')
const show='function showService('+between(script,'function showService(', 'pages.forEach(').replaceAll('get(', '$(')
const maps=['icone.js','mappa.js','dettagli.js','contatto.js'].map(gesti).join('\n')
const template=read('page.html')
const data={portrait,symbol,logo,visit,bike,studio,form,modal,base,mapStyle,copy,show,maps,css:read('home.css'),js:read('home.js'),
 license:between(board,'<!--','-->')}
const html=template.replace(/\[\[(\w+)\]\]/g,(_,key)=>{
 if(!data[key])throw new Error(key)
 return data[key]
})
fs.writeFileSync(path.resolve(__dirname,'index.html'),html)
