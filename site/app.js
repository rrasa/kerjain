const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],jobs=DB.jobs,B='#1946ed'
const icons={bag:'M3 7h18v14H3zM8 7V4a1 1 0 011-1h6a1 1 0 011 1v3M3 12q9 4 18 0M12 13v3',pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',save:'M6 3h12v18l-6-4-6 4z',upload:'M4 15v5h16v-5M12 15V3M7 8l5-5 5 5',download:'M4 15v5h16v-5M12 3v12M7 10l5 5 5-5',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',refresh:'M4 10a8 8 0 1 1 1 7M4 4v6h6',calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.1',building:'M3 21h18M5 21V3h10v18m0-12h5v12M8 7h.5m3 0h.5M8 11h.5m3 0h.5M8 15h.5m3 0h.5',cash:'M3 6h18v13H3zM15 12.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 12h.1m12 0h.1',map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',list:'M8 6h13M8 12h13M8 18h13M3 6h.4M3 12h.4M3 18h.4',arrow:'M3 12h17m-6-6 6 6-6 6',out:'M5 19 19 5M6 5h13v13',target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v5m0 10v5M2 12h5m10 0h5',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6'}
const icon=k=>'<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg></i>'
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const uniq=a=>[...new Set(a)].sort(),roles=uniq(jobs.map(j=>j[4])),places=uniq(jobs.map(j=>j[3])),levels=['Entry','Mid','Senior','Tidak disebut'],skills=uniq(jobs.flatMap(j=>j[7]))
const fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2}),money=n=>'Rp'+fmt(n),med=a=>{a.sort((x,y)=>x-y);return a.length?(a[Math.floor(a.length/2)]+a[Math.ceil(a.length/2)-1])/2:0}
const opts=(arr,label)=>(label?'<option value="">'+label+'</option>':'')+arr.map(x=>'<option>'+esc(x)+'</option>').join('')
const chips=a=>a.map(x=>'<span class="chip">'+esc(x)+'</span>').join('')
$('#role').innerHTML=opts(roles,'Semua bidang')
$('#place').innerHTML=opts(places,'Semua provinsi')
$('#level').innerHTML=opts(levels,'Semua level')
$('#tool').innerHTML=opts(skills,'Semua skill')
let selected=[],page=0,bookmarks=[],stars=[]
try{bookmarks=JSON.parse(localStorage.getItem('kerjain-saved')||'[]').filter(i=>jobs[i])}catch{}
function art(){
 let str=''
 for(let i=0;i<66;i++){
 const u=i/65,x=38+407*u,y=102+32*Math.sin(u*6.15-.32),ry=48+24*Math.cos(6*u+1.2),a=45*Math.sin(5.1*u+1.6)
 str+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(22+25*Math.sin(Math.PI*u))+'" ry="'+ry+'" transform="rotate('+a+' '+x+' '+y+')"/>'
 }
 $('.art').innerHTML='<svg viewBox="-15 -10 535 213" fill="none" stroke="#1b45ed" stroke-width="1.55">'+str+'</svg>'
}art()
const rating=rows=>skills.map(s=>[s,rows.filter(j=>j[7].includes(s)).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
function badge(s){
 const art={Excel:'<path fill="#198754" d="M7 2h13v18H7z"/><path stroke="white" stroke-opacity=".5" d="M7 7h13M7 12h13M7 16h13M14 2v18"/><path fill="#086437" d="M1 6h12v12H1z"/><path stroke="white" stroke-width="1.9" d="m4.5 9 5 6m0-6-5 6"/>',SQL:'<path fill="#337bd2" d="M3 5a8 3 0 0 1 16 0v12a8 3 0 0 1-16 0Z"/><path stroke="white" fill="none" d="M3 5a8 3 0 0 0 16 0M3 10a8 3 0 0 0 16 0M3 15a8 3 0 0 0 16 0"/>','Power BI':'<rect x="13" y="1" width="6" height="20" fill="#e9ac09" rx="1"/><rect x="8" y="6" width="6" height="15" fill="#f8ca15" rx="1"/><rect x="3" y="11" width="6" height="10" fill="#ffe061" rx="1"/>',Tableau:[0,1,2,3,4,5,6,7,8].map(i=>'<path stroke="'+['#337bb4','#e36d32','#2b6092'][i%3]+'" stroke-width="1.7" d="M'+(i%3*7+1)+' '+(4+7*Math.floor(i/3))+'h6m-3-3v6"/>').join(''),Python:'<path fill="#3676aa" d="M6 6V3q0-2 5-2t5 3v5q0 2-3 2H8q-3 0-3 5H3Q0 16 1 10q0-3 3-3h7V6Z"/><path fill="#ffd141" d="M16 16v3q0 2-5 2t-5-3v-4q0-2 3-2h5q3 0 3-6h2q3 0 2 6 0 3-3 3h-7v1Z"/><circle cx="9" cy="4" r="1" fill="white"/><circle cx="13" cy="18" r="1" fill="white"/>'}
 return '<span class="badge" '+(art[s]?'style="background:#f6f7f8"':'')+'>'+(art[s]?'<svg viewBox="0 0 22 22">'+art[s]+'</svg>':esc(s.slice(0,2)))+'</span>'
}
function ranking(a,limit){
 return a.slice(0,limit).map(([s,n])=>'<button class="rank" data-tool="'+esc(s)+'">'+badge(s)+'<span>'+esc(s)+'</span><span class="track"><em style="width:'+100*n/a[0][1]+'%"></em></span><b>'+n+'</b></button>').join('')||'<p>Tidak ada skill spesifik pada pilihan ini.</p>'
}
function measures(a){return [a.length,uniq(a.map(j=>j[1])).length,uniq(a.map(j=>j[3]).filter(x=>x!=='Tanpa provinsi')).length,med(a.map(j=>j[6]).filter(Boolean))]}
function render(){
 const subset=jobs.filter(j=>(!$('#role').value||j[4]===$('#role').value)&&(!$('#level').value||j[5]===$('#level').value))
 selected=subset.filter(j=>!$('#place').value||j[3]===$('#place').value)
 const labels=['Total lowongan','Perusahaan','Provinsi','Median gaji'],kinds=['bag','building','pin','cash'],a=measures(selected)
 const vals=roles.map(r=>measures(selected.filter(j=>j[4]===r)))
 $('#stats').innerHTML=a.map((n,i)=>{
 const max=Math.max(1,...vals.map(v=>v[i]))
 const bars=vals.map((v,j)=>{const h=Math.max(2,33*v[i]/max);return '<rect x="'+j*10+'" width="7" y="'+(37-h)+'" height="'+h+'" fill="'+(v[i]===max?B:'#b4c8ff')+'" rx="1"><title>'+roles[j]+' · '+fmt(v[i])+'</title></rect>'}).join('')
 return '<div class="stat"><div class="statTitle">'+icon(kinds[i])+labels[i]+'</div><div class="value">'+(i===3?(n?money(n/1e6)+' <small>jt</small>':'—'):n)+'</div><svg class="mini" aria-label="Per bidang pekerjaan" viewBox="0 0 70 40">'+bars+'</svg></div>'
 }).join('')
 stars=rating(selected);$('#ranks').innerHTML=ranking(stars,6)
 $('#rankCaption').textContent=selected.filter(j=>j[7].length).length+' dari '+selected.length+' lowongan menyebut skill spesifik'
 $('#extent').textContent=selected.filter(j=>j[3]!=='Tanpa provinsi').length+' terpetakan'
 drawMap(subset);page=0;listing()
}
const coords={'Jakarta Raya':[106.83,-6.18],Banten:[106.04,-6.57],'Jawa Barat':[107.9,-6.95],'Jawa Tengah':[110.15,-7.08],'Jawa Timur':[112.62,-7.4],'DI Yogyakarta':[110.42,-7.95],Bali:[115.21,-8.43],'Sumatera Utara':[98.68,3.36],Riau:[101.45,.48],Jambi:[103.3,-1.57],'Sumatera Selatan':[104.39,-3.15],'Bangka Belitung':[106.11,-2.2],'Kalimantan Barat':[109.6,.15],'Kalimantan Selatan':[115.25,-3.12],'Kalimantan Timur':[116.91,.13],'Sulawesi Selatan':[119.87,-4.7],'Sulawesi Tengah':[120.15,-1.25],'Sulawesi Tenggara':[122.05,-4.15]}
let box=[-12,-8,984,390],points=[],focus=''
const svg=$('#atlas')
function view(){
 svg.setAttribute('viewBox',box.join(' '))
 const target=points.find(o=>o.name===focus),tip=$('#mapTip')
 if(!target||!svg.getScreenCTM()){tip.innerHTML='';return}
 const pt=new DOMPoint(target.x,target.y).matrixTransform(svg.getScreenCTM()),rect=svg.getBoundingClientRect()
 tip.innerHTML='<strong>'+focus+'</strong> · '+target.n
 tip.style.left=Math.min(rect.width-tip.offsetWidth/2-3,Math.max(tip.offsetWidth/2+3,pt.x-rect.left))+'px'
 tip.style.top=pt.y-rect.top-5+'px'
 tip.hidden=pt.x<rect.left||pt.x>rect.right||pt.y<rect.top||pt.y>rect.bottom
}
function drawMap(rows){
 points=Object.entries(coords).map(([name,[x,y]])=>({name,x:(x-94)*20,y:(6.5-y)*20,n:rows.filter(r=>r[3]===name).length})).filter(o=>o.n).sort((a,b)=>b.n-a.n)
 focus=$('#place').value||points[0]?.name||''
 $('#areas').innerHTML=points.map(o=>'<button data-place="'+o.name+'">'+o.name+'<b>'+o.n+'</b></button>').join('')||'<p>Lokasi tidak tersedia.</p>'
 svg.innerHTML=islands.map(([key,d])=>{
 const name=({'Yogyakarta':'DI Yogyakarta','Bangka-Belitung':'Bangka Belitung'})[key]||key,o=points.find(p=>p.name===name)
 const color=!o?'#e0e7f5':focus===name?B:o.n>=30?'#507df9':o.n>=5?'#82a8ff':'#b8d1ff'
 return '<path d="'+d+'" fill="'+color+'" '+(o?'class="hot" data-place="'+name+'"':'')+'/>'
 }).join('')+points.map(o=>{
 const r=Math.min(13,4.6+Math.sqrt(o.n)*.56)
 return `<g data-place="${o.name}" transform="translate(${o.x} ${o.y})"><circle r="${2.1*r}" fill="#1b49fc" opacity=".16"/><circle r="${r}" stroke="white" stroke-width="2.4" fill="#1642ff"/></g>`
 }).join('')
 svg.querySelectorAll('[data-place]').forEach(e=>e.onpointerenter=()=>{focus=e.dataset.place;view()})
 view()
}
function zoom(f){
 let w=Math.max(246,Math.min(984,box[2]*f)),h=w*390/984
 const point=points.find(o=>o.name===focus)
 box=w===984?[-12,-8,984,390]:[Math.max(-12,Math.min(972-w,(point?.x||480)-w/2)),Math.max(-8,Math.min(382-h,(point?.y||180)-h/2)),w,h]
 view()
}
let drag,moved=false
svg.onpointerdown=e=>{drag=[e.clientX,e.clientY,...box];moved=false}
svg.onpointermove=e=>{if(!drag||box[2]===984)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 if(Math.abs(dx)+Math.abs(dy)<5)return
 moved=true;svg.setPointerCapture(e.pointerId)
 const s=svg.getScreenCTM().a
 box[0]=Math.max(-12,Math.min(972-box[2],drag[2]-dx/s));box[1]=Math.max(-8,Math.min(382-box[3],drag[3]-dy/s));view()}
svg.onpointercancel=svg.onpointerup=()=>drag=null
$$('.zoom button').forEach((el,i)=>el.onclick=()=>zoom([.6,1.6,5][i]))
$$('.seg button').forEach((el,i)=>el.onclick=()=>{$('#geo').hidden=!!i;$('#areas').hidden=!i;$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===el));view()})
window.addEventListener('resize',view)
const dialog=$('dialog')
function modal(title,body){$('#content').innerHTML='<h2>'+esc(title)+'</h2>'+body;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
dialog.onclose=()=>{$('#content').replaceChildren()}
function filterRows(){
 const search=$('#q').value.toLowerCase().trim(),skill=$('#tool').value
 let a=selected.filter(j=>(!skill||j[7].includes(skill))&&j.slice(0,4).join(' ').toLowerCase().includes(search))
 if($('#sort').value==='salary')a.sort((a,b)=>b[6]-a[6])
 if($('#sort').value==='az')a.sort((a,b)=>a[0].localeCompare(b[0]))
 return a
}
function mark(i){return '<button class="mark" data-mark="'+i+'" aria-pressed="'+bookmarks.includes(i)+'" aria-label="Simpan lowongan">'+icon('save')+'</button>'}
function syncSaved(){
 const s=$('#saved sup');s.hidden=!bookmarks.length;s.textContent=bookmarks.length
 $$('.mark').forEach(el=>el.setAttribute('aria-pressed',bookmarks.includes(+el.dataset.mark)))
}
function summary(i){
 const j=jobs[i]
 return '<button class="savedRow" data-job="'+i+'"><span>'+esc(j[0])+'<small>'+esc(j[1])+' · '+esc(j[3])+'</small></span>'+icon('arrow')+'</button>'
}
function listing(){
 const a=filterRows(),n=Math.ceil(a.length/6)
 $('#count').textContent=a.length+' lowongan · '+a.filter(j=>j[6]).length+' mencantumkan gaji · Arsip 2025, status rekrutmen saat ini tidak diketahui.'
 $('#jobs').innerHTML=a.slice(page*6,page*6+6).map(j=>{
 const i=jobs.indexOf(j)
 return `<article class="job"><div><button class="link" data-job="${i}">${esc(j[0])}</button><p>${esc(j[1])} · ${esc(j[2]||j[3])}</p></div><div class="tags">${chips(j[7].slice(0,3))}${j[7].length>3?' +'+(j[7].length-3):''}</div><div>${j[6]?'<b>'+money(j[6])+'</b>':'<small>Gaji tidak tercantum</small>'}<p>${esc(j[5])}</p></div>${mark(i)}</article>`
 }).join('')||'<div class="empty">Tidak ada lowongan yang cocok. <button class="text clear">Reset filter</button></div>'
 $('#pages').innerHTML=n>1?'<button aria-label="Sebelumnya" '+(page?'':'disabled')+'>←</button> '+(page+1)+' / '+n+' <button aria-label="Berikutnya" '+(page===n-1?'disabled':'')+'>→</button>':''
 $$('#pages button').forEach((b,i)=>b.onclick=()=>{page+=i?1:-1;listing();$('#lowongan').scrollIntoView()})
 $('#export').disabled=!a.length
}
function detail(i){
 const j=jobs[i]
 modal(j[0],`<div class="row"><p>${esc(j[1])} · ${esc([j[2],j[3]].filter(Boolean).join(', '))}</p>${mark(i)}</div><div class="tags">${chips([j[4],j[5]])}</div>
 <h3>Gaji dalam arsip</h3>${j[6]?money(j[6]):'Tidak tercantum'}
 <h3>Pengalaman</h3>${j[8]===null?'Tidak disebutkan':j[8]===0?'Terbuka untuk lulusan baru':j[8]+' tahun'}
 <h3>Skill yang tercantum</h3><div class="tags">${chips(j[7])||'Tidak disebutkan'}</div>
 <p class="note">Arsip JobStreet Indonesia, Agustus–September 2025. Lowongan mungkin sudah ditutup.</p>
 <button id="match" class="blue">Cek kecocokan CV</button><button id="estimate" class="blue">Simulasikan gaji</button>`)
 $('#match').onclick=()=>cv(i)
 $('#estimate').onclick=()=>{dialog.close();setSalary(j[4],j[5],j[3]);location.hash='gaji';$('#gaji').scrollIntoView()}
}
function clear(){for(const id of ['role','level','place','q','tool'])$('#'+id).value=''
 $('#sort').selectedIndex=0;box=[-12,-8,984,390];render()}
$('#reset').onclick=clear
for(const el of $$('.filters select'))el.onchange=()=>{zoom(5);render()}
for(const el of $$('.search input,.search select'))el.oninput=()=>{page=0;listing()}
$('#saved').onclick=()=>modal('Lowongan tersimpan',bookmarks.map(summary).join('')||'<p>Klik ikon penanda pada lowongan untuk menyimpannya di browser ini.</p>')
$('#allSkills').onclick=()=>modal('Peringkat skill','<p>Jumlah iklan yang menyebut setiap skill. Satu iklan dapat memuat beberapa skill.</p><div class="modalrank">'+ranking(stars,stars.length)+'</div>')
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-place],[data-job],[data-mark],[data-tool],.clear');if(!a)return
 const d=a.dataset
 if(a.classList.contains('clear'))return clear()
 if(d.place){
 if(moved&&svg.contains(a)){moved=false;return}
 $('#place').value=$('#place').value===d.place?'':d.place;render()
 }else if(d.job!==undefined)detail(+d.job)
 else if(d.mark!==undefined){
 const id=+d.mark;bookmarks=bookmarks.includes(id)?bookmarks.filter(i=>i!==id):[id,...bookmarks]
 try{localStorage.setItem('kerjain-saved',JSON.stringify(bookmarks))}catch{}
 syncSaved()
 }else if(d.tool){dialog.close();$('#tool').value=d.tool;$('#q').value='';page=0;listing();$('#lowongan').scrollIntoView()}
})
$('#export').onclick=()=>{
 const rows=filterRows().map(r=>r.map(x=>Array.isArray(x)?x.join(', '):x??''))
 rows.unshift(['Posisi','Perusahaan','Kota','Provinsi','Bidang','Level','Gaji IDR','Skill','Tahun pengalaman'])
 const csv=rows.map(r=>r.map(s=>'"'+String(s).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));a.download='Kerjain-JobStreet-2025.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('#inputs').innerHTML=[['Bidang',roles],['Pengalaman',levels],['Provinsi',places]].map(([s,a])=>'<div><small>'+s+'</small><label><select aria-label="'+s+' simulasi">'+opts(a)+'</select></label></div>').join('')
function calc(){
 const [r,l,p]=$$('#inputs select').map(e=>e.value),n=DB.pred[[r,l,p].join('|')]
 const peers=jobs.filter(j=>j[4]===r&&j[5]===l&&j[3]===p&&j[6]).map(j=>j[6])
 $('#result').innerHTML='<small>ESTIMASI MODEL · RUPIAH PER BULAN</small><strong>Rp'+fmt(Math.round(n*10)/10)+' juta</strong><p>'+ (peers.length?peers.length+' lowongan bergaji dengan profil ini. Median '+money(med(peers))+'.':'Tidak ada pembanding bergaji dengan kombinasi ini. Model memperkirakan dari profil lain.')+'</p><hr><p>Hanya 77 iklan memuat gaji. Rata-rata galat absolut CatBoost Rp'+fmt(DB.mae)+' juta, dibanding Rp'+fmt(DB.baseline)+' juta dengan median. Gunakan sebagai gambaran kasar.</p><small>Validasi 5 lipatan berdasarkan perusahaan · arsip 2025</small>'
}
function setSalary(r,l,p){$$('#inputs select').forEach((x,i)=>x.value=[r,l,p][i]);calc()}
$$('#inputs select').forEach(x=>x.onchange=calc);setSalary('Data Analyst','Entry','Jakarta Raya')
function net(key){
 const a=jobs.filter(j=>j[7].includes(key)),pairs=rating(a).filter(x=>x[0]!==key).slice(0,8)
 const nodes=[[key,a.length],...pairs].map(([s,n],i)=>({s,n,x:i?210+145*Math.sin(2*Math.PI*(i-1)/pairs.length):210,y:i?153-119*Math.cos(2*Math.PI*(i-1)/pairs.length):153}))
 $('#graph').innerHTML=nodes.slice(1).map(v=>`<line x1="210" y1="153" x2="${v.x}" y2="${v.y}" stroke="#b4c7ff" stroke-width="${1+v.n/pairs[0][1]*5}"/>`).join('')+nodes.map(({s,x,y},i)=>`<g tabindex="0" role="button" data-key="${esc(s)}" transform="translate(${x} ${y})"><rect x="-57" width="114" y="-19" height="38" rx="19" fill="${i?'white':B}" stroke="#b4c7ff"/><text fill="${i?'#151822':'white'}" font-size="${s.length>12?11:14}" text-anchor="middle" font-weight="650" y="5">${esc(s)}</text></g>`).join('')
 $('#pair').innerHTML='<b>'+esc(key)+' · '+a.length+' lowongan</b>'+ranking(pairs,4)
 $$('#graph g').forEach(g=>{g.onclick=()=>net(g.dataset.key);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();net(g.dataset.key)}}})
}
net('SQL')

const synonyms={'Excel':['ms excel','microsoft excel','xlsx'],'Power BI':['powerbi'],'Google Data Studio':['looker studio'],'Google Cloud':['gcp'],'GCP':['google cloud'],'Go':['golang'],'R':['rstudio','r programming'],'Git':['github','gitlab'],'Scikit-learn':['sklearn','scikit learn'],'PostgreSQL':['postgres'],'SQL':['mysql','postgresql','sqlite','sqlserver','t-sql'],'Google Analytics':['ga4'],'AWS':['amazon web services'],'API':['restful','restapi']}
function detect(text){
 const words=' '+text.normalize('NFKC').toLowerCase().replace(/[^a-z0-9-]+/g,' ')+' '
 return skills.filter(tool=>([...(['Go','R'].includes(tool)?[]:[tool.toLowerCase()]),...(synonyms[tool]||[])].some(w=>words.includes(' '+w+' ')))||(tool==='R'&&/\bR\b/.test(text)))
}
async function readCV(file){
 if(file.size>5*1024*1024)throw Error('Ukuran file melebihi 5 MB.')
 if(/\.txt$/i.test(file.name))return file.text()
 if(!/\.pdf$/i.test(file.name))throw Error('Gunakan file PDF teks atau TXT.')
 if(!globalThis.pdfjsLib)throw Error('Pembaca PDF gagal dimuat. Tempel teks CV di bawah.')
 const task=pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useWorkerFetch:false,disableFontFace:true,stopAtErrors:true})
 try{
 const pdf=await task.promise
 if(pdf.numPages>15)throw Error('Pilih CV maksimal 15 halaman.')
 let s=''
 for(let i=1;i<=pdf.numPages;i++){
 const page=await pdf.getPage(i)
 s+=' '+(await page.getTextContent()).items.map(x=>x.str).join(' ')
 }
 if(!s.trim())throw Error('PDF ini tidak memuat teks. Tempel teks CV atau pilih skill secara manual.')
 return s
 }finally{await task.destroy()}
}
const tips={
 Excel:'Bersihkan data lowongan dengan Power Query, lalu hitung median gaji per provinsi.',
 SQL:'Buat tabel posisi dan perusahaan. Gunakan JOIN dan GROUP BY untuk menghitung kebutuhan skill.',
 Python:'Baca CSV KERJAIN dengan pandas dan ukur proporsi lowongan bergaji per bidang.',
 'Power BI':'Impor CSV, buat relasi tabel, lalu susun laporan dengan filter lokasi dan level.',
 Tableau:'Rancang peta sebaran lowongan dan tambahkan filter bidang pada dashboard.',
 R:'Kelompokkan data dengan dplyr dan visualisasikan distribusi gaji dengan ggplot2.',
 Looker:'Buat model data dan dimensi lokasi untuk laporan lowongan.',
 Oracle:'Buat skema lowongan, uji indeks, lalu periksa rencana eksekusi kueri.',
 API:'Buat endpoint JSON untuk pencarian posisi dengan filter dan paginasi.',
 'Google Analytics':'Susun laporan akuisisi dari akun demo GA4 serta jelaskan perbedaan pengguna dan sesi.'
}
function cv(id){
 const j=jobs[id]
 modal('Analisis CV', '<p>File diproses di perangkat ini dan tidak disimpan. Cocokkan skill dengan '+(j?esc(j[0])+' di '+esc(j[1]):'kebutuhan bidang incaranmu')+'.</p>'+
 (j?'':'<label for="cvrole">Bidang tujuan</label><select id="cvrole">'+opts(roles)+'</select>')+
 '<label class="upload">'+icon('upload')+' Pilih CV · PDF teks atau TXT, maks. 5 MB<input id="file" type="file" accept=".pdf,.txt"></label><p role="status" id="status"></p><textarea id="paste" maxlength="80000" placeholder="Atau tempel teks CV di sini…" aria-label="Teks CV"></textarea><div id="found" class="tags"></div><details><summary>Koreksi atau pilih skill secara manual</summary><div class="tags" id="manual"></div></details><button id="run" class="blue">Lihat hasil & jalur belajar '+icon('arrow')+'</button><div id="out" aria-live="polite"></div>')
 if(!j)$('#cvrole').value=$('#role').value||'Data Analyst'
 let have=[],version=0
 function update(){
 $('#out').innerHTML=''
 $('#found').innerHTML=chips(have)||'<small>Belum ada skill terpilih.</small>'
 $('#manual').innerHTML=skills.map(s=>'<button class="chip" aria-pressed="'+have.includes(s)+'">'+esc(s)+'</button>').join('')
 $$('#manual button').forEach((b,i)=>b.onclick=()=>{const s=skills[i];have=have.includes(s)?have.filter(v=>v!==s):[...have,s];update();$$('#manual button')[i].focus({preventScroll:true})})
 }
 update()
 if(!j)$('#cvrole').onchange=()=>$('#out').innerHTML=''
 const fileEl=$('#file'),status=$('#status'),input=$('#paste')
 fileEl.onchange=async()=>{
 const f=fileEl.files[0];if(!f)return
 const v=++version;status.textContent='Membaca file…';input.value='';have=[];update()
 try{
 const text=await readCV(f)
 if(v!==version||!fileEl.isConnected)return
 have=detect(text);status.textContent='Selesai. Periksa skill yang terdeteksi di bawah.';update()
 }catch(e){status.textContent=e.message.length<90?e.message:'PDF tidak terbaca. Coba tempel teks CV.'}
 }
 input.oninput=()=>{version++;fileEl.value='';status.textContent='';have=detect(input.value);update()}
 $('#run').onclick=()=>{
 const role=j?j[4]:$('#cvrole').value,group=jobs.filter(r=>r[4]===role&&r[7].length)
 const demand=rating(group),list=j?.[7].length?demand.filter(([s])=>j[7].includes(s)):demand.slice(0,8)
 const hits=list.filter(([s])=>have.includes(s)),missing=list.filter(([s])=>!have.includes(s))
 const total=list.reduce((a,x)=>a+x[1],0)
 const score=total?Math.round(hits.reduce((a,x)=>a+x[1],0)/total*100):0
 const top=group.map(r=>({r,match:r[7].filter(s=>have.includes(s)).length})).filter(x=>x.match).sort((a,b)=>b.match/b.r[7].length-a.match/a.r[7].length||b.match-a.match).slice(0,3)
 $('#out').innerHTML='<div class="note"><strong>'+score+'% cakupan skill</strong><br>'+hits.length+' dari '+list.length+' skill cocok. Bobot mengikuti jumlah iklan '+esc(role)+' yang menyebut tiap skill. Skor ini tidak mengukur peluang diterima.</div>'+
 (j&&!j[7].length?'<p>Iklan ini tidak menyebut skill. Pembanding memakai bidang posisi.</p>':'')+
 '<h3>Sudah cocok</h3><div class="tags">'+(chips(hits.map(x=>x[0]))||'Belum ada kecocokan.')+'</div><h3>Belum terdeteksi</h3><div class="tags">'+(chips(missing.map(x=>x[0]))||'Seluruh skill prioritas sudah terdeteksi.')+'</div><h3>Jalur belajar · '+esc(role)+'</h3><ol>'+
 (missing.slice(0,3).map(([s,n],i)=>'<li><b>Minggu '+(i+1)+' · '+esc(s)+'</b><br>'+esc(tips[s]||'Pelajari dasar '+s+', buat contoh penerapan untuk '+role+', lalu dokumentasikan hasilnya di GitHub.')+'<br><small>'+n+' dari '+group.length+' iklan dengan skill spesifik.</small></li>').join('')||'<li>Gabungkan '+esc(hits.slice(0,3).map(x=>x[0]).join(', '))+' dalam studi kasus '+esc(role)+' dan tulis temuanmu.</li>')+'</ol>'+
 (top.length?'<h3>Arsip dengan skill serupa</h3>'+top.map(x=>summary(jobs.indexOf(x.r))).join(''):'')
 $('#out').scrollIntoView({block:'start'})
 }
}
$('#cv').onclick=$('.analyze').onclick=()=>cv()
$$('.source').forEach(b=>b.onclick=()=>modal('Sumber data & metode',`<p><a href="https://www.kaggle.com/datasets/raflirizkya/indonesian-data-and-analytics-jobs-in-jobstreet" target="_blank" rel="noopener">Indonesian Data & Analytics Jobs in JobStreet</a> oleh raflirizkya · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<h3>Ruang lingkup</h3><p>555 iklan pada 25 Agustus–24 September 2025. Perusahaan dihitung dari nama unik. Sebelas iklan tidak memiliki provinsi. Titik peta menunjukkan wilayah secara kasar. Peta memakai <a href="https://github.com/superpikar/indonesia-geojson" target="_blank" rel="noopener">batas provinsi lama</a> yang disederhanakan. Wilayah abu-abu tidak memiliki sampel dalam filter ini.</p>
<h3>Ringkasan dan gaji</h3><p>Grafik mini menunjukkan nilai tiap bidang secara alfabetis. Kolom gaji hanya terisi di 77 iklan. Median mengabaikan nilai kosong. CatBoost menggunakan bidang, level, provinsi dan jumlah skill. Simulasi menggunakan median jumlah skill per bidang. Hasil uji berasal dari lima kelompok perusahaan terpisah.</p>
<h3>Skill dan CV</h3><p>Judul dikelompokkan dengan aturan kata kunci. Sebanyak 343 iklan mencantumkan tools. Peringkat menghitung iklan yang menyebut setiap skill. Grafik koneksi memperlihatkan delapan pasangan teratas. CV dicocokkan melalui kata kunci dan alias terhadap maksimal delapan skill teratas per bidang atau skill spesifik satu iklan. Periksa manual karena konteks kalimat bisa terlewat.</p>`))
function current(){
 let active='ringkasan'
 for(const a of $$('nav a'))if($(a.hash).getBoundingClientRect().top<=145)active=a.hash.slice(1)
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)active='skill'
 for(const a of $$('nav a'))a.classList.toggle('on',a.hash==='#'+active)
}
addEventListener('scroll',current,{passive:true})
current();render();syncSaved()
