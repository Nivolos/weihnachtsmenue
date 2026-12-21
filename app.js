
(()=>{
const root=document.getElementById('fest6'), labels=['Aperitif','Vorspeise','Hauptgang','Dessert']
const menu=[
[['Cranberry-Rosmarin-Spritz','Cranberrysaft, Rosmarin und eisgekühlter Sekt, auch alkoholfrei'],['Birnen-Fizz','Birnennektar, Thymian, Zitrone und Soda'],['Heißer Apfelpunsch','Naturtrüber Apfelsaft, Zimt und Sternanis'],['Orangen-Spritz','Orange, Rosmarin und Prosecco oder Tonic']],
[['Maronensuppe','Apfel, Thymian, Crème fraîche und knusprige Croûtons'],['Burrata auf Feldsalat','Karamellisierte Birne, Granatapfel, Walnüsse und Honig-Balsamico'],['Warmer Ziegenkäse','Feigen, Feldsalat, Walnüsse und Himbeerdressing'],['Rote-Bete-Carpaccio','Ziegenkäsecreme, Pistazien, Orange und Rucola']],
[['Rosa Rinderfilet','Kartoffelgratin, Honigmöhren, Mandelbohnen und Rotweinschalotten','Vegetarisch · Portobello-Wellington mit Spinat und Walnüssen'],['Schweinefilet im Parmamantel','Steinpilzrisotto, Ofentomaten, Brokkolini und Salbeibutter','Mit Fisch · Lachs in Kräuterkruste'],['Geschmorte Rinderbäckchen','Serviettenknödel, Apfelrotkohl, Butterkarotten und Röstzwiebeln','Vegetarisch · Pilz-Bourguignon mit Schalotten'],['Entenbrust in Portweinsauce','Kartoffel-Sellerie-Püree, Ahorn-Rosenkohl und glasierte Möhren','Mit Fisch · Zander mit Orangenbutter']],
[['Bratapfel-Tiramisu','Karamellisierte Äpfel, Spekulatius, Mascarpone und Zimt'],['Spekulatius-Panna-Cotta','Mit Agar-Agar und heißen Glühweinkirschen'],['Warmer Schokokuchen','Flüssiger Kern, Zimteis, Kirschen und Spekulatius-Crunch'],['Lebkuchen-Mousse','Weiße Schokolade, Orangenfilets und karamellisierte Haselnüsse']]]
const el=id=>document.getElementById(id), modal=document.querySelector('dialog')
modal.querySelector('button').onclick=()=>modal.close()
const valid=x=>typeof x==='string'&&/^[0-3]{4}$/.test(x)
function read(k){try{return localStorage.getItem('fest6.'+k)||''}catch{return ''}}
function write(k,v){try{localStorage.setItem('fest6.'+k,v)}catch{el('note').textContent='Speichern ist in diesem Browser gesperrt.'}}
let choice=[location.hash.slice(1),read('last'),'0120'].find(valid).split('').map(Number)
let favorites=new Set(read('fav').split(',').filter(valid))
let suppress=0
const draws=labels.map((label,i)=>{
const s=document.createElement('section')
s.innerHTML='<button class="photo"></button><div aria-live="polite"><small></small><h3></h3><p></p><aside></aside></div><nav></nav>'
root.append(s)
const [photo,info,nav]=s.children
function draw(dir){
const j=choice[i],[title,desc,alt]=menu[i][j]
photo.setAttribute('aria-label',title+' vergrößern')
photo.onclick=()=>{if(Date.now()<suppress)return;modal.querySelector('div').style.backgroundPosition=photo.style.backgroundPosition;modal.querySelector('h3').textContent=title;modal.showModal()}
photo.style.backgroundPosition=(.65+j*32.9)+'% '+(.65+i*32.9)+'%'
;[label+'　'+(j+1)+' / 4',title,desc,alt||''].forEach((v,k)=>info.children[k].textContent=v)
info.lastChild.hidden=!alt
if(dir&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const el of [photo,info])el.animate([{opacity:.3,transform:'translateX('+dir*30+'px)'},{opacity:1,transform:'none'}],210)
}
function move(d){
choice[i]=(choice[i]+d+4)%4
draw(d)
update()
}
for(const d of [-1,1]){
const b=document.createElement('button')
b.className='btn';b.type='button';b.textContent=d<0?'←':'→'
b.setAttribute('aria-label',label+(d<0?' zurück':' weiter'))
b.onclick=()=>move(d);nav.append(b)
}
let start
s.onpointerdown=e=>{if(!nav.contains(e.target)){start=e;e.target.setPointerCapture(e.pointerId)}}
s.onpointercancel=()=>start=null
s.onpointerup=e=>{if(!start)return;const x=e.clientX-start.clientX;if(Math.abs(x)>Math.max(28,Math.abs(e.clientY-start.clientY))){suppress=Date.now()+400;move(x<0?1:-1)};start=null}
return draw
})


function choose(code){choice=code.split('').map(Number);draws.forEach(f=>f(1));update()}
el('random').onclick=()=>choose(choice.map(n=>(n+1+Math.floor(Math.random()*3))%4).join(''))
el('heart').onclick=()=>{
 const key=choice.join('')
 if(favorites.has(key)) favorites.delete(key);else favorites.add(key)
 write('fav',[...favorites].join(','))
 update()
}
function update(){
 const key=choice.join('')
 write('last',key)
 history.replaceState(null,'','#'+key)
 const liked=favorites.has(key)
 el('heart').textContent=liked?'♥ Gespeichert':'♡ Merken'
 el('heart').setAttribute('aria-pressed',String(liked))
 const list=el('fav')
 list.replaceChildren()
 if(favorites.size)list.textContent='Meine Favoriten '
 for(const code of favorites){
 const b=document.createElement('button')
 b.textContent=Array.from(code,(n,i)=>menu[i][n][0].split(' ')[0]).join(' · ')
 b.style.height='auto';b.style.minHeight='44px'
 b.onclick=()=>choose(code);list.append(b)
 }
 const text=['🎄 Mein Weihnachtsmenü',...choice.map((j,i)=>labels[i]+' – '+menu[i][j].join(' · '))].join(String.fromCharCode(10))
 const url=location.href
 el('wa').href='https://wa.me/?text='+encodeURIComponent(text+' '+url)
 el('share').onclick=async()=>{try{if(navigator.share)await navigator.share({text,url});else{await navigator.clipboard.writeText(url);el('note').textContent='Menülink kopiert.'}}catch(e){if(e.name!=='AbortError')el('note').textContent=url}}
}
draws.forEach(f=>f())
update()
})()
