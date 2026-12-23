// Mengen für sechs, bei Varianten pro Portion. Einheiten immer identisch halten.
const recipes=[
[
['600 ml Cranberrysaft|600 ml Sekt (auch alkoholfrei)|6 Zweige Rosmarin|120 g Cranberrys|12 Stück Eiswürfel','Saft und Sekt kalt stellen. Cranberrys, Eis und je einen Zweig auf sechs große Gläser verteilen. Saft eingießen und direkt vor dem Servieren mit Sekt auffüllen.'],
['600 ml Birnennektar|600 ml Sprudelwasser|1 Stück Zitronen|6 Zweige Thymian|12 Stück Eiswürfel','Thymian leicht andrücken. Nektar mit dem Saft der Zitrone verrühren. Auf sechs Gläser mit Eis und Thymian verteilen und mit Sprudel aufgießen.'],
['1200 ml Apfelsaft|2 Stück Zimtstangen|3 Stück Sternanis|1 Stück Orangen','Orange in Scheiben schneiden. Mit Saft und Gewürzen erhitzen, zugedeckt 15 Minuten ziehen lassen. Abseihen und warm in Tassen servieren.'],
['600 ml Orangensaft|600 ml Tonic Water|1 Stück Orangen|6 Zweige Rosmarin|12 Stück Eiswürfel','Orange in Scheiben schneiden. Eis, Rosmarin und Orange auf Gläser verteilen. Saft und Tonic zu gleichen Teilen aufgießen. Für die alkoholische Variante Tonic durch Prosecco ersetzen.']
],[
['350 g Maronen (gegart)|1 Stück Äpfel|100 g Zwiebeln|25 g Butter|700 ml Gemüsebrühe|100 g Crème fraîche|3 Zweige Thymian|90 g Weißbrot','Zwiebel und entkernten Apfel würfeln. In der Hälfte der Butter 5 Minuten anschwitzen. Maronen, Thymianblättchen und Brühe zugeben, 15 Minuten köcheln. Pürieren und abschmecken.|Brot würfeln und in übriger Butter goldbraun rösten. Suppe mit Crème fraîche und Croûtons anrichten.'],
['375 g Burrata|150 g Feldsalat|3 Stück Birnen|20 g Butter|30 g Honig|80 g Granatapfelkerne|60 g Walnüsse|30 ml Balsamico|45 ml Olivenöl','Salat waschen und trocknen. Nüsse trocken rösten. Birnen entkernen, in Spalten schneiden und mit Butter und der Hälfte des Honigs 4 Minuten braten.|Restlichen Honig, Essig und Öl verquirlen. Salat darin wenden, Burrata teilen und mit Birnen, Nüssen und Kernen anrichten.'],
['300 g Ziegenkäserolle|6 Stück Feigen|150 g Feldsalat|60 g Walnüsse|30 g Honig|30 ml Himbeeressig|45 ml Olivenöl','Käse in sechs Taler schneiden, mit halbem Honig beträufeln und bei 200 °C 6–8 Minuten backen. Feigen vierteln und Nüsse hacken.|Öl, Essig und restlichen Honig verrühren. Gewaschenen Salat marinieren, Feigen, Nüsse und warme Taler daraufsetzen.'],
['500 g Rote Bete (gegart)|180 g Ziegenfrischkäse|50 g Crème fraîche|40 g Pistazien|2 Stück Orangen|60 g Rucola|30 ml Olivenöl|20 ml Balsamico','Bete hauchdünn aufschneiden und auf Tellern auslegen. Orangen filetieren, Saft auffangen und mit Öl und Essig mischen.|Käse mit Crème fraîche verrühren und in Tupfen verteilen. Orangen, Rucola und gehackte Pistazien dazugeben, Dressing darüberträufeln.']
],[
['1500 g Kartoffeln|400 ml Sahne|200 ml Milch|2 Stück Knoblauchzehen|600 g Möhren|30 g Honig|5 Zweige Thymian|600 g grüne Bohnen|50 g Mandelblättchen|60 g Butter|300 g Schalotten|300 ml Rotwein|300 ml Gemüsebrühe|10 g Speisestärke','Kartoffeln schälen, fein hobeln, mit Sahne, Milch, Knoblauch, Muskat und Salz schichten. Bei 180 °C 60–70 Minuten weich backen.|Schalotten halbieren, in einem Drittel der Butter anbraten. Wein und Brühe 20 Minuten einkochen. Stärke kalt anrühren, einrühren und aufkochen.|Möhren längs teilen, mit etwas Wasser, Thymian und einem Drittel der Butter 12 Minuten dünsten, mit Honig glasieren. Bohnen 15 Minuten sprudelnd kochen, abgießen, mit restlicher Butter und gerösteten Mandeln schwenken.',
['180 g Rinderfilet|5 ml Rapsöl','Filetsteaks salzen, in heißem Öl je Seite 2 Minuten anbraten. Bei 160 °C bis 63 °C Kerntemperatur nachziehen lassen und mindestens 3 Minuten ruhen lassen.'],
['200 g Kräuterseitlinge|5 ml Rapsöl|15 g Butter|1 Stück Knoblauchzehen|2 Zweige Thymian','Pilze putzen, längs halbieren und die Schnittflächen flach rautenförmig einschneiden. Knoblauch fein hacken.|Öl in einer separaten Pfanne erhitzen. Pilze mit der Schnittfläche nach unten 3–4 Minuten goldbraun braten. Wenden und weitere 3–4 Minuten braten. Bei mehreren Portionen in Chargen arbeiten.|Hitze reduzieren. Butter, Knoblauch und Thymian zugeben. Die Pilze 1–2 Minuten mit der schäumenden Butter übergießen, salzen, pfeffern und mit den gemeinsamen Beilagen servieren.']],
['420 g Risottoreis|40 g Steinpilze (getrocknet)|1500 ml Gemüsebrühe|100 g Schalotten|100 g Butter|90 g Hartkäse (mikrobielles Lab)|450 g Kirschtomaten|600 g Brokkolini|30 ml Olivenöl|1 Stück Zitronen|12 Blätter Salbei','Pilze nach Packung einweichen, abgießen und hacken. Schalotten würfeln, mit Pilzen und Reis in einem Drittel der Butter anschwitzen. Heiße Brühe kellenweise zugeben und 20–25 Minuten unter Rühren garen. Geriebenen Käse unterziehen.|Tomaten mit halbem Öl bei 190 °C 15 Minuten rösten. Brokkolini im restlichen Öl mit einem Schuss Wasser 8 Minuten garen. Restliche Butter mit Salbei aufschäumen und mit Zitronensaft abschmecken.',
['170 g Schweinefilet|35 g Parmaschinken|5 ml Rapsöl','Filet in dicke Medaillons schneiden, mit Schinken umwickeln und in Öl rundum anbraten. Bei 190 °C bis 63 °C Kerntemperatur garen und mindestens 3 Minuten ruhen lassen.'],
['160 g Lachsfilet|15 g Hartkäse (mikrobielles Lab)|10 g Semmelbrösel|5 g Petersilie|10 g Butter','Käse reiben und mit Bröseln, gehackter Petersilie und Butter verkneten. Auf den Fisch drücken. Bei 190 °C etwa 15–20 Minuten bis 63 °C Kerntemperatur backen.']],
['420 g Weißbrot|300 ml Milch|3 Stück Eier|200 g Zwiebeln|30 g Petersilie|100 g Butter|900 g Rotkohl|2 Stück Äpfel|200 ml Apfelsaft|30 ml Apfelessig|600 g Möhren|60 g Röstzwiebeln','Rotkohl hobeln, Äpfel und Zwiebeln würfeln. Halbe Zwiebelmenge und Äpfel in einem Drittel der Butter anschwitzen. Kohl, Saft und Essig zugeben und zugedeckt 50 Minuten weich schmoren.|Restliche Zwiebeln in einem Drittel der Butter dünsten. Mit gewürfeltem Brot und warmer Milch mischen, 15 Minuten quellen lassen. Eier, gehackte Petersilie, Salz und Muskat einarbeiten. Zwei Rollen in saubere dünne Küchentücher wickeln, Enden zubinden und 30 Minuten in siedendem Wasser garen. In Scheiben schneiden.|Möhren in Stifte schneiden und mit restlicher Butter und etwas Wasser 12 Minuten zugedeckt dünsten. Mit Röstzwiebeln anrichten.',
['250 g Rinderbäckchen (pariert)|50 g Zwiebeln|40 g Möhren|10 g Tomatenmark|100 ml Rotwein|150 ml Rinderfond|5 ml Rapsöl','Etwa 4 Stunden vor dem Essen beginnen. Fleisch würzen und in Öl kräftig anbraten, herausnehmen. Gewürfeltes Gemüse und Tomatenmark anrösten. Mit Wein ablöschen und halbieren lassen. Fond und Fleisch zugeben, zugedeckt bei 150 °C 3–4 Stunden weich schmoren. Bei Bedarf Wasser ergänzen. Fleisch herausnehmen, Sauce pürieren und abschmecken.'],
['150 g Champignons|100 g Kräuterseitlinge|60 g Schalotten|10 g Tomatenmark|80 ml Rotwein|100 ml Gemüsebrühe|5 g Speisestärke|10 ml Olivenöl','Pilze grob schneiden und portionsweise in Öl kräftig braten. Schalotten halbieren, mit Tomatenmark mitrösten. Mit Wein und Brühe ablöschen und 20 Minuten köcheln. Stärke mit kaltem Wasser anrühren und zum Binden kurz mitkochen.']],
['800 g Kartoffeln|600 g Knollensellerie|200 ml Milch|80 g Butter|600 g Rosenkohl|30 ml Ahornsirup|30 ml Olivenöl|500 g Möhren|20 g Honig','Kartoffeln und Sellerie schälen, würfeln und in Salzwasser 20 Minuten weich kochen. Abgießen, mit warmer Milch und halber Butter stampfen, mit Muskat würzen.|Rosenkohl halbieren, mit Öl bei 200 °C 25 Minuten rösten, in den letzten 5 Minuten Ahornsirup zugeben. Möhren mit restlicher Butter und etwas Wasser 12 Minuten dünsten, mit Honig glasieren.',
['200 g Entenbrust|60 ml Portwein|80 ml Orangensaft|10 g Butter','Haut rautenförmig einschneiden, mit der Hautseite in eine kalte Pfanne legen. Bei mittlerer Hitze 8–10 Minuten Fett auslassen, wenden und 2 Minuten braten. Bei 200 °C bis 74 °C Kerntemperatur fertig garen. Ruhen lassen. Fett abgießen, Bratensatz mit Portwein und Saft lösen, auf die Hälfte reduzieren und Butter einrühren.'],
['170 g Zanderfilet|20 g Butter|40 ml Orangensaft|5 ml Rapsöl','Fisch trocken tupfen, salzen, in Öl auf der Hautseite 4 Minuten braten, wenden und bis 63 °C Kerntemperatur fertig garen. Fisch herausnehmen. Saft kurz einkochen, kalte Butter einrühren.']]
],[
['4 Stück Äpfel|25 g Butter|50 g Zucker|2 TL Zimt|150 g Spekulatius|250 g Mascarpone|200 g Quark|100 ml Apfelsaft','Äpfel schälen, entkernen und würfeln. Mit Butter, halbem Zucker und Zimt 8 Minuten braten. Mit halbem Saft ablöschen und abkühlen lassen.|Mascarpone, Quark, übrigen Zucker und Saft glatt rühren. Kekse zerbröseln, mit Äpfeln und Creme in sechs Gläser schichten. 2 Stunden kalt stellen.'],
['500 ml Sahne|100 ml Milch|50 g Zucker|5 g Agar-Agar (rein)|100 g Spekulatius|350 g Sauerkirschen (abgetropft)|200 ml Glühwein|10 g Speisestärke','Agar-Agar nach Packung für 600 ml dosieren, mit Milch, Sahne und Zucker verrühren und nach Packung sprudelnd kochen. Halbe Keksmenge fein gemahlen einrühren. In sechs Gläser füllen und 4 Stunden kühlen.|Stärke mit etwas kaltem Glühwein anrühren. Übrigen Wein mit Kirschen erhitzen, Stärke einrühren und aufkochen. Lauwarm mit Keksbröseln servieren.'],
['180 g Zartbitterschokolade|120 g Butter|3 Stück Eier|70 g Zucker|60 g Mehl|60 ml Sahne|450 ml Zimteis|300 g Sauerkirschen (abgetropft)|60 g Spekulatius','Für den Kern 60 g Schokolade in heißer Sahne schmelzen. Auf sechs kleine Silikonformen verteilen und 2 Stunden einfrieren.|Sechs Förmchen fetten. Übrige Schokolade und Butter schmelzen, abkühlen lassen. Eier und Zucker aufschlagen, Schokolade und Mehl unterheben. Kerne mittig in den Teig setzen und bedecken. Bei 180 °C 18–22 Minuten backen, bis der Teig durchgebacken ist. Mit erwärmten Kirschen, Eis und Keksbröseln servieren.'],
['180 g weiße Schokolade|350 ml Sahne|150 g Quark|2 TL Lebkuchengewürz|3 Stück Orangen|60 g Haselnüsse|30 g Zucker','Schokolade in 100 ml heißer Sahne schmelzen und lauwarm abkühlen lassen. Mit Quark und Gewürz verrühren. Übrige Sahne steif schlagen, unterheben. In sechs Gläser füllen und 3 Stunden kalt stellen.|Zucker in einer Pfanne schmelzen, gehackte Nüsse einrühren und auf Backpapier abkühlen lassen. Orangen filetieren und mit dem Krokant verteilen.'],
['18 Stück Vanillekipferl|300 g Himbeeren (frisch)|250 g Mascarpone|200 ml Sahne|20 g Puderzucker|1 Päckchen Vanillezucker','Sechs schöne Kipferl für die Deko beiseitelegen. Die übrigen zwölf grob zerbröseln und auf sechs Gläser à 250 ml verteilen.|Himbeeren vorsichtig waschen und abtropfen lassen. Mit der Gabel grob zerdrücken und je 50 g auf die Brösel geben.|Mascarpone mit Puderzucker und Vanillezucker kurz glatt rühren. Die kalte Sahne steif schlagen, unterheben und die Creme auf die Himbeeren geben.|Abgedeckt 1–2 Stunden kalt stellen. Erst beim Servieren ein ganzes Vanillekipferl auf jedes Glas setzen, damit es knusprig bleibt.']
]]

;(()=>{
const root=document.getElementById('fest6'), labels=['Aperitif','Vorspeise','Hauptgang','Dessert']
const menu=[
[['Cranberry-Rosmarin-Spritz','Cranberrysaft, Rosmarin und eisgekühlter Sekt, auch alkoholfrei'],['Birnen-Fizz','Birnennektar, Thymian, Zitrone und Soda'],['Heißer Apfelpunsch','Naturtrüber Apfelsaft, Zimt und Sternanis'],['Orangen-Spritz','Orange, Rosmarin und Prosecco oder Tonic']],
[['Maronensuppe','Apfel, Thymian, Crème fraîche und knusprige Croûtons'],['Burrata auf Feldsalat','Karamellisierte Birne, Granatapfel, Walnüsse und Honig-Balsamico'],['Warmer Ziegenkäse','Feigen, Feldsalat, Walnüsse und Himbeerdressing'],['Rote-Bete-Carpaccio','Ziegenkäsecreme, Pistazien, Orange und Rucola']],
[['Rosa Rinderfilet','Kartoffelgratin, Honigmöhren, Mandelbohnen und Rotweinschalotten','Vegetarisch · Gebratene Kräuterseitlinge mit Knoblauch und Thymianbutter'],['Schweinefilet im Parmamantel','Steinpilzrisotto, Ofentomaten, Brokkolini und Salbeibutter','Mit Fisch · Lachs in Kräuterkruste'],['Geschmorte Rinderbäckchen','Serviettenknödel, Apfelrotkohl, Butterkarotten und Röstzwiebeln','Vegetarisch · Pilz-Bourguignon mit Schalotten'],['Entenbrust in Portweinsauce','Kartoffel-Sellerie-Püree, Ahorn-Rosenkohl und glasierte Möhren','Mit Fisch · Zander mit Orangenbutter']],
[['Bratapfel-Tiramisu','Karamellisierte Äpfel, Spekulatius, Mascarpone und Zimt'],['Spekulatius-Panna-Cotta','Mit Agar-Agar und heißen Glühweinkirschen'],['Warmer Schokokuchen','Flüssiger Kern, Zimteis, Kirschen und Spekulatius-Crunch'],['Lebkuchen-Mousse','Weiße Schokolade, Orangenfilets und karamellisierte Haselnüsse'],['Vanillekipferl im Glas','Kipferlbrösel, zerdrückte Himbeeren, Mascarponecreme und ein ganzes Vanillekipferl']]]
const el=id=>document.getElementById(id), modal=document.querySelector('dialog')
modal.querySelector('button').onclick=()=>modal.close()
const valid=x=>typeof x==='string'&&/^[0-9]{4}$/.test(x)&&menu.every((course,i)=>Number(x[i])<course.length)
function read(k){try{return localStorage.getItem('fest6.'+k)||''}catch{return ''}}
function write(k,v){try{localStorage.setItem('fest6.'+k,v)}catch{el('note').textContent='Speichern ist in diesem Browser gesperrt.'}}
let choice=[location.hash.slice(1),read('last'),'0120'].find(valid).split('').map(Number)
let favorites=new Set(read('fav').split(',').filter(valid))
let suppress=0,preview=false
const toggle=btn('Alternative ansehen',()=>{preview=!preview;draws[2](1)})
toggle.id='switch'
const draws=labels.map((label,i)=>{
const s=document.createElement('section')
s.innerHTML='<button class="photo"></button><div aria-live="polite"><small></small><h3></h3><p></p><aside></aside></div><nav></nav>'
root.append(s);if(i===2)root.append(toggle)
const [photo,info,nav]=s.children
function draw(dir){
const j=choice[i],[title,desc,alt]=menu[i][j]
const other=i===2&&preview
const name=other?alt.split(' · ')[1]:title
if(i===2)toggle.textContent=other?'Fleischgericht ansehen':'Alternative ansehen'
photo.style.backgroundImage=picture(i,j,other)
photo.setAttribute('aria-label',name+' vergrößern')
photo.onclick=()=>{if(Date.now()<suppress)return;const zoom=modal.querySelector('div');zoom.style.backgroundImage=photo.style.backgroundImage;modal.querySelector('h3').textContent=name;modal.querySelector('p').textContent=desc+(i===2?' · '+(other?title:alt):'');modal.showModal()}
;[label+'　'+(j+1)+' / '+menu[i].length,name,desc,alt||''].forEach((v,k)=>info.children[k].textContent=v)
info.lastChild.hidden=!alt
if(dir&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const el of [photo,info])el.animate([{opacity:.3,transform:'translateX('+dir*30+'px)'},{opacity:1,transform:'none'}],210)
}
function move(d){
choice[i]=(choice[i]+d+menu[i].length)%menu[i].length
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
el('random').onclick=()=>choose(choice.map((n,i)=>{
 const size=menu[i].length
 return (n+1+Math.floor(Math.random()*(size-1)))%size
}).join(''))
el('heart').onclick=()=>{
 const key=choice.join('')
 if(favorites.has(key)) favorites.delete(key);else favorites.add(key)
 write('fav',[...favorites].join(','))
 update()
}
function update(){paint()
 const key=choice.join('')
 write('last',key)
 write('part',part.value);history.replaceState(null,'','#'+state());render()
 const liked=favorites.has(key)
 el('heart').textContent=liked?'♥ Aus Favoriten entfernen':'♡ Als Favorit merken'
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

 const text=['🎄 Mein Weihnachtsmenü',part.selectedOptions[0].textContent,...choice.map((j,i)=>labels[i]+' – '+menu[i][j].join(' · '))].join(String.fromCharCode(10))
 const url=location.href
 el('wa').href='https://wa.me/?text='+encodeURIComponent(text+' '+url)
 el('share').onclick=async()=>{try{if(navigator.share)await navigator.share({text,url});else{await navigator.clipboard.writeText(url);el('note').textContent='Menülink kopiert.'}}catch(e){if(e.name!=='AbortError')el('note').textContent=url}}
}
const part=el('part')
for(let n=0;n<=6;n++)part.add(new Option((6-n)+' × Fleisch · '+n+' × Alternative',n))
const codeOK=x=>typeof x==='string'&&valid(x.slice(0,4))&&/^-[0-6]$/.test(x.slice(4))
function state(){return choice.join('')+'-'+part.value}
function restorePlan(x){
 if(!codeOK(x))return
 part.value=x.slice(-1);preview=part.value==='6';choose(x.slice(0,4))
}
function load(k){
 try{return JSON.parse(read(k))||{}}catch{return {}}
}
const plans=load('plans')
const mark=load('checks')
function btn(label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b
}
function showPlans(){
 const box=el('saved');box.replaceChildren()
 for(const [key,name] of Object.entries(plans)){
 if(!codeOK(key))continue
 const row=document.createElement('div')
 row.append(btn(name+' · '+key[5]+' alt.',()=>restorePlan(key)),btn('Entfernen',()=>{if(confirm('„'+name+'“ entfernen?')){delete plans[key];write('plans',JSON.stringify(plans));showPlans()}}))
 box.append(row)
 }
}
part.onchange=()=>{preview=part.value==='6';draws[2](1);update()}
el('store').onclick=()=>{
 const key=state(),name=prompt('Name für diese Auswahl',plans[key]||'Weihnachten '+(Object.keys(plans).length+1))
 if(!name?.trim())return
 plans[key]=name.trim().slice(0,60);write('plans',JSON.stringify(plans));showPlans()
}
function items(str,count){
 return str.split('|').map(line=>{
 const [num,unit,...words]=line.split(' ')
 return [words.join(' '),unit,Number(num)*count]
 })
}
const fmt=([name,u,n])=>n+' '+(u==='Stück'?'':u+' ')+(n===1?({Knoblauchzehen:'Knoblauchzehe',Äpfel:'Apfel',Orangen:'Orange',Zitronen:'Zitrone'}[name]||name):name)
function group(name){
 if(/filet|Rinderbäck|Entenbrust|schinken/i.test(name))return 'Fleisch & Fisch'
 if(/Sahne|Milch|Butter|Quark|Eier|Käse|Burrata|Crème|Mascarpone|Zimteis|Blätterteig/i.test(name))return 'Kühlregal & Eier'
 if(/saft|wein|Sekt|Nektar|Wasser|Tonic/i.test(name))return 'Getränke'
 if(/Äpfel|Bete|Nüsse|Feldsalat|Birnen|Petersilie|Rucola|Zitronen|Orangen|Thymian|Salbei|Rosmarin|Zwiebeln|Möhren|Schalotten|Kohl|Sellerie|Bohnen|Knoblauch|Kirschtomaten|Brokkolini|Kartoffeln|Champignons|Spinat|Kräuterseitlinge|Granatapfel|Himbeeren|Cranberrys|Feigen/i.test(name)&&!name.includes('Röst'))return 'Obst, Gemüse & Kräuter'
 return 'Vorrat & Sonstiges'
}
function add(parent,tag,value){
 const x=document.createElement(tag);x.textContent=value;parent.append(x);return x
}
function render(){
 const box=el('cook'),list=el('list'),k=state(),a=Number(part.value)
 el('part').setAttribute('aria-label','Aufteilung für '+menu[2][choice[2]][0]);el('altName').textContent=menu[2][choice[2]][2];const opened=Array.from(box.children,e=>e.open)
 box.replaceChildren();list.replaceChildren()
 const all=new Map()
 choice.forEach((j,i)=>{
 const r=recipes[i][j],title=menu[i][j][0],alt=menu[i][j][2]
 const d=add(box,'details','');d.open=opened[i]||false
 add(d,'summary',i===2&&a===6?alt:title)
 if(i===1&&j===1)add(d,'p','Für vegetarische Gäste Burrata mit mikrobiellem Lab wählen.')
 if(i===2&&j===0&&a)add(d,'p','Für die gemeinsamen Schalotten veganen Rotwein verwenden.')
 function block([ingredients,steps],heading,multiplier=1){
 add(d,'h4',heading)
 const arr=items(ingredients,multiplier)
 add(d,'p',arr.map(fmt).join(' · '))
 const ol=add(d,'ol','')
 steps.split('|').forEach(t=>add(ol,'li',t))
 for(const item of arr){
 const id=item[0]+'|'+item[1]
 if(all.has(id))all.get(id)[2]+=item[2];else all.set(id,item)
 }
 }
 if(i===2){
 if(a<6)block(r[2],(6-a)+' × '+title,6-a)
 if(a)block(r[3],a+' × '+alt,a)
 block(r,'Beilagen für alle sechs')
 }else block(r,'Für sechs')
 })
 const lines=['Einkauf für sechs','Menü '+state(),'Salz, Pfeffer, Muskat und Wasser prüfen.']
 const groups=new Map()
 for(const item of all.values()){
 const cat=group(item[0])
 if(!groups.has(cat))groups.set(cat,[])
 groups.get(cat).push(item)
 }
 const checked=new Set(mark[k]||[])
 for(const [cat,entries] of groups){
 add(list,'h4',cat);lines.push('',cat)
 for(const item of entries.sort((x,y)=>x[0].localeCompare(y[0],'de'))){
 const line=fmt(item),row=add(list,'label',''),c=add(row,'input','')
 lines.push(line);c.type='checkbox';c.checked=checked.has(line)
 add(row,'span',line)
 c.onchange=()=>{
 if(c.checked)checked.add(line);else checked.delete(line)
 mark[k]=[...checked];write('checks',JSON.stringify(mark));progress()
 }
 }
 }
 function progress(){el('progress').textContent=list.querySelectorAll('input:checked').length+' von '+all.size+' erledigt'}
 progress()
 el('copy').onclick=async()=>{
 const text=lines.join(String.fromCharCode(10))
 try{await navigator.clipboard.writeText(text);el('copy').textContent='Liste kopiert'}catch{const t=add(list,'textarea',text);t.select()}
 }
 el('copy').textContent='Liste kopieren'
}
const scene=el('room'),sections=[...root.querySelectorAll('section')]
// Die Tischdeko gilt für alle Gänge und bleibt unabhängig vom Menücode.
// Packungspreise in Cent. Farbvarianten stehen direkt in der jeweiligen Liste.
const shops={
 Action:['Emil-von-Behring-Straße 14','https://www.action.com/de-de/laden/brunsbuttel-emil-von-behring-strasse-14/'],
 JYSK:['Röntgenstraße 6–8','https://jysk.de/filialen/brunsbuettel/roentgenstrasse']
}
function action(name,price,path){
 return {name,price,shop:'Action',url:'https://www.action.com/de-de/p/'+path+'/'}
}
const products={
 runner:action('Bestickter Läufer · 40 × 140 cm',199,'3006082/bestickter-tischlaufer'),
 red:action('Roter Läufer · 40 cm breit',148,'2536873/weihnachtstischlaufer'),
 cloth:action('Stoffservietten · 4er-Pack',359,'2570849/weihnachtsservietten'),
 greens:action('Tannengirlande · 270 cm, 40 LEDs',399,'3206751/tannenzweig-girlande-mit-led-beleuchtung'),
 candles:action('LED-Kerzen · 3er-Set mit Ladestation',795,'3207226/aufladbare-led-kerzen'),
 balls:action('Weihnachtskugeln · 100er-Set',895,'3201358/set-weihnachtskugeln'),
 bow:action('Weihnachtsband · 6 Rollen',99,'3006866/weihnachtsband'),
 house:action('LED-Keramikhäuschen · 11 cm',99,'3225400/dekoratives-hauschen'),
 trees:action('Mini-Tannen · 9er-Set',399,'3206725/mini-weihnachtbaume'),
 wire:action('Lichterdraht · 1 m, 20 LEDs',63,'2535965/led-lichterdraht'),
 cord:action('Juteschnur · 75 m',117,'2560873/juteseil'),
 tea:action('LED-Teelichter · 4er-Pack',99,'3224644/led-teelichter'),
 aa:action('Philips AA · 10er-Pack',199,'3225981/philips-batterien-aa'),
 glass:{name:'ALLAN · braunes Glas, Ø 10 cm',price:300,shop:'JYSK',url:'https://jysk.de/wohnaccessoires/deko/kerzenstander/teelichthalter-allan-o10xh8cm-braun'},
 beige:{name:'ENGFIOL · 2 Stoffservietten, beige',price:150,shop:'JYSK',url:'https://jysk.de/wohnaccessoires/tischwasche/stoffservietten/stoffserviette-engfiol-40x40-beige-2stk-pck'}
}
const settings={
 rot:{
  name:'Rot & Gold',
  tip:'Lege den roten Läufer längs auf den Tisch. Gruppiere drei Kerzen leicht versetzt und führe das Band in weichen Bögen durch die Girlande. Binde je eine kleine Kugel ans Besteck.',
  extra:'Zwei getrocknete Orangenscheiben und ein paar Zweigspitzen',
  items:[['red'],['cloth',2,'Rot'],['greens'],['candles',1,'Weiß oder Beige'],['balls',1,'Gold oder Rot, kleine Kugeln auswählen'],['bow'],['aa',1,'3 AA für die Girlande']]
 },
 dorf:{
  name:'Winterdorf',
  tip:'Raffe den weißen Läufer zu einer kleinen Schneelandschaft. Stelle die Häuser in einem Bogen auf und führe den Lichterdraht wie einen Weg zwischen den Tannen hindurch.',
  extra:'Etwas weiße Gaze für die Schneefalten und kleine Sterne',
  items:[['runner',1,'Weiß'],['cloth',2,'Weiß'],['house',3,'Weiß'],['trees'],['wire'],['aa',1,'2 AA für den Draht'],['balls',1,'Silber'],['cord']]
 },
 wald:{
  name:'Waldweihnacht',
  tip:'Falte den grünen Läufer zu einem schmalen Streifen. Lege die Girlande in eine lockere Schleife. Setze die höchsten Tannen in die Mitte und vier Lichtgläser in die Lücken.',
  extra:'Sechs Zimtstangen, kleine Zapfen und Zweigspitzen',
  items:[['runner',1,'Grün'],['cloth',2,'Grün'],['trees'],['greens'],['aa',1,'3 AA für die Girlande'],['tea'],['cord'],['glass',4]]
 },
 natur:{
  name:'Natur & Kerzen',
  tip:'Lass das Holz sichtbar. Stelle die Gläser in zwei Gruppen mit zwei und drei Lichtern. Verbinde sie mit Zweigen und Lichterdraht. Binde an jede Serviette eine Orangenscheibe.',
  extra:'Tannengrün, sechs Rosmarinzweige, zehn getrocknete Orangenscheiben, Zimt, Sternanis und Zapfen',
  items:[['wire'],['aa',1,'2 AA für den Draht'],['tea',2,'Für fünf Gläser'],['cord'],['glass',5],['beige',3]]
 }
}
const money=cents=>(cents/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'})
const shopDialog=el('shopDialog')
function link(parent,label,url){
 const a=add(parent,'a',label+'\u00a0↗')
 Object.assign(a,{href:url,target:'_blank',rel:'noopener noreferrer'})
}
function showSetting(id){
 scene.dataset.deco=id
 shopDialog.dataset.deco=id
 for(const button of el('styles').children)button.setAttribute('aria-pressed',String(button.dataset.deco===id))
 const {name,tip,extra,items}=settings[id]
 el('styleName').textContent=name
 el('tip').textContent=tip
 el('extras').textContent=extra+'.'
 el('stores').replaceChildren()
 const rows=[]
 function sum(onlyOpen=false){
  return rows.reduce((total,row)=>total+(onlyOpen&&row.box.checked?0:row.cost),0)
 }
 function updateCost(){
  el('remaining').textContent='Noch offen  '+money(sum(true))
 }
 for(const [shop,[address,url]] of Object.entries(shops)){
  const group=items.filter(([key])=>products[key].shop===shop)
  if(!group.length)continue
  const heading=add(el('stores'),'h4','')
  link(heading,shop+' · '+address,url)
  for(const [key,count=1,variant] of group){
   const item=products[key],cost=count*item.price
   const row=add(el('stores'),'article','')
   const box=add(row,'input','')
   box.type='checkbox'
   box.setAttribute('aria-label',item.name+' vorhanden')
   const storageKey='deko.'+id+'.'+key
   box.checked=read(storageKey)==='1'
   box.onchange=()=>{write(storageKey,box.checked?'1':'0');updateCost()}
   const info=add(row,'span','')
   link(info,item.name,item.url)
   add(info,'small',[variant,count+' × '+money(item.price)].filter(Boolean).join(' · '))
   add(row,'strong',money(cost))
   rows.push({box,cost})
  }
 }
 const total=money(sum())
 el('openShop').textContent='Deko-Einkaufsliste · '+total
 el('fullCost').textContent='Gesamt  '+total
 el('offer').hidden=!items.some(([key])=>key==='greens')
 updateCost()
}
for(const [id,style] of Object.entries(settings)){
 const button=btn(style.name,()=>{showSetting(id);write('deco',id)})
 button.dataset.deco=id
 el('styles').append(button)
}
const selectedStyle=read('deco')
showSetting(Object.hasOwn(settings,selectedStyle)?selectedStyle:'rot')
el('openShop').onclick=()=>{shopDialog.showModal();shopDialog.scrollTop=0}
el('closeShop').onclick=()=>shopDialog.close()

let active=1,course=1
const tabs=labels.map((label,i)=>{
 const b=btn(label,()=>{active=i;course=i||1;paint()})
 el('tabs').append(b);return b
})
function picture(i,j,alt=false,seat){
 const prefix=seat===undefined?'gang':'platz'+seat+'-'
 const file=i===0?'glas'+j:prefix+(alt?4:i)+'-'+j
 return 'url("bilder/'+file+'.webp")'
}
// Koordinaten auf der Tischfläche in Pixeln des 1536 × 1024 großen Raumbilds.
// Pro Platz: Tellermitte, Tellerbreite, perspektivische Tiefe und Glasfuß.
// Glas rechts oberhalb aus Sicht des jeweiligen Gastes, auf freier Holzfläche.
const seats=[
 [518,797,234,.91,635,723],[954,797,234,.91,1098,709],
 [307,649,199,.81,418,711],[1215,649,199,.81,1140,566],
 [625,561,175,.69,523,595],[1010,561,175,.69,913,595]
]
function place(glass,index){
 const b=btn('',()=>{if(Date.now()<suppress)return;active=glass?0:course;paint();if(!glass&&course===2&&(index<Number(part.value))!==preview){preview=!preview;draws[2](1)}sections[active].querySelector('.photo').click()})
 b.className=glass?'glass':'dish'
 // Die Pendelleuchte sitzt über der Mitte des Gestecks.
 // Für den Lichtabfall die perspektivisch verkürzte Tischachse entzerren.
 const [px,py,,depth,gx,gy]=seats[index]
 const dx=(glass?gx:px)-768,dy=(glass?gy:py)-655
 const distance=Math.hypot(dx,dy/(depth*.75))
 const angle=Math.atan2(dy,dx)
 b.style.setProperty('--light',Math.max(.78,.99-distance*.00043))
 b.style.setProperty('--beam',(angle+Math.PI/2)+'rad')
 b.style.setProperty('--shade-x',50+dx*.022+'%')
 b.style.setProperty('--shade-y',50+dy*.044+'%')
 if(glass){
  // Längere Schlagschatten für höhere Gläser und größere Abstände zur Lampe.
  b.style.setProperty('--angle',angle+'rad')
  b.style.setProperty('--reach',Math.hypot(dx,dy)/580)
  b.append(document.createElement('span'))
 }
 scene.append(b)
 return b
}
const plates=seats.map((_,i)=>place(false,i))
const drinks=seats.map((_,i)=>place(true,i))

// Bildgröße und Berührungsfläche getrennt halten, auch bei schmalen Gläsern.
function serve(b,image,x,y,w,h,base,depth,offset){
 Object.assign(b.style,{left:x/15.36+'%',top:y/10.24+'%',
  width:Math.max(w,96)/15.36+'%',height:Math.max(h*.82,90)/10.24+'%'})
 b.style.setProperty('--image',image)
 for(const [key,value] of Object.entries({width:w,height:h,base,depth,offset})){
  b.style.setProperty('--'+key,value/15.36+'cqw')
 }
}
function paint(){
 tabs.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===active));sections[i].hidden=i!==active})
 toggle.hidden=active!==2
 plates.forEach((b,i)=>{
 const j=choice[course],alt=course===2&&i<Number(part.value)
 const [x,y,size,perspective]=seats[i]
 const bowl=course===1&&j===0
 const cup=course===3&&j!==2
 b.classList.toggle('cup',cup)
 b.style.setProperty('--rim',x<768?'83%':'17%')
 const w=size*(cup ? .51:bowl ? .73:course===1 ? .88:course===3 ? .79:1)
 const h=w*(cup ? .97:bowl ? .91*perspective:.56+.47*perspective)
 // Die Unterkante des Porzellans liegt bei 92 % der Bildhöhe.
 const lift=cup ? h*.20:bowl ? h*.16:h*.42-w*.34*perspective
 serve(b,picture(course,j,alt,i),x,y-lift,w,h,w*(cup ? .75:1.04),w*(cup ? .46:bowl ? .80:.68)*perspective,lift+w*(cup ? .08:bowl ? .045:.024))
 b.setAttribute('aria-label',menu[course][j][alt?2:0])
 })
 drinks.forEach((b,i)=>{
  b.hidden=active>1
  const [,,size,,x,y]=seats[i],j=choice[0]
  const w=size*[.62,.55,.57,.62][j]
  // Reflex der Pendelleuchte und der gegenüberliegenden Glaswand.
  const side=Math.sign(768-x)
  const curve=[12,10,16,13][j]
  b.style.setProperty('--glint',50+side*curve+'%')
  b.style.setProperty('--edge',50-side*curve+'%')
  b.style.setProperty('--level-y',[24,36,39,23][j]+'%')
  const foot=[.36,.32,.38,.35][j]
  b.style.setProperty('--tint',['#a8120094','#ffba3959','#b947008c','#ff6900a1'][j])
  b.style.setProperty('--level',[.24,.17,.13,.24][j])
  serve(b,picture(0,j),x,y-w*.40,w,w,w*foot,w*foot*.54,w*.40)
  b.setAttribute('aria-label',menu[0][j][0])
 })
 el('overview').replaceChildren(...choice.map((j,i)=>btn(labels[i]+' · '+(i===2&&part.value==='6'?menu[i][j][2]:menu[i][j][0]),()=>{tabs[i].click();scene.parentElement.scrollIntoView({block:'center'})})))
}
let down
scene.onpointerdown=e=>{down=e; e.target.setPointerCapture(e.pointerId)}
scene.onpointercancel=()=>down=null
scene.onpointerup=e=>{
 if(!down)return
 const dx=e.clientX-down.clientX
 if(Math.abs(dx)>Math.max(28,Math.abs(e.clientY-down.clientY))){
 suppress=Date.now()+400
 const i=down.target.classList.contains('glass')?0:down.target.classList.contains('dish')?course:active
 tabs[i].click();sections[i].querySelectorAll('nav button')[dx<0?1:0].click()
 }
 down=null
}


let incoming=location.hash.slice(1)
part.value=codeOK(incoming)?incoming[5]:/^[0-6]$/.test(read('part'))?read('part'):'1'
if(codeOK(incoming))choice=incoming.slice(0,4).split('').map(Number)
window.addEventListener('hashchange',()=>restorePlan(location.hash.slice(1)))
showPlans()
preview=part.value==='6'
draws.forEach(f=>f())
update()
})()
