import {nuvem} from './nuvem.js';

{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const nm=s=>{const m=/^([A-G])(#|b)?(-?\d)$/.exec(s);return 12*(+m[3]+1)+NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
const P=s=>s.trim().split(/\s+/).map(t=>t==='.'||t==='-'?t:nm(t));
const C=a=>a.map(P);
const L=bars=>{const a=P(bars.join(' '));while(a.length<64)a.push('.');return a};

const DISCS=[
 {id:'neon',t:'Pista Neon',ct:'PISTA NEON',a:'DJ Fliperama',y:1995,g:'Eurodance',art:'sun',c1:'#ff2fa8',c2:'#00e5ff',tc:'#ffe14d',
  notes:'Gravado numa noite de sábado entre o fliperama e a matinê. Baixo pulando em oitavas e teclado de festa de 15 anos.',
  song:{bpm:136,swing:0,ch:C(['A3 C4 E4','F3 A3 C4','C4 E4 G4','G3 B3 D4']),drop:24,kick:'x...x...x...x...',snare:'....x.......x...',clap:1,hat:'.x.x.x.x.x.x.x.x',ohat:'..x...x...x...x.',bass:'x.o.x.o.x.o.x.o.',bw:'sawtooth',bc:900,pad:'stab',stab:'x..x..x...x..x..',lw:'square',lc:3500,crk:.5,
  lead:L(['A5 . C6 . E6 . C6 . A5 . . . G5 . A5 .','F5 . A5 . C6 . A5 . F5 . . . E5 . F5 .','E5 . G5 . C6 . G5 . E5 . . . D5 . E5 .','D5 . G5 . B5 . D6 . B5 . G5 . D5 - - -'])}},
 {id:'k7',t:'Fita K7 de Domingo',ct:'FITA K7',a:'MC Walkman',y:1993,g:'Boom bap',art:'tape',c1:'#e9b949',c2:'#3b2a1a',tc:'#3b2a1a',
  notes:'Batida arrastada, piano elétrico e aquele chiado de fita gravada do rádio no domingo à tarde.',
  song:{bpm:88,swing:.16,ch:C(['D3 F3 A3 C4 E4','G3 B3 D4 F4 A4','C3 E3 G3 B3 D4','A2 C3 E3 G3 B3']),drop:12,kick:'x......x..x.....',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',bass:'x.....x...x.....',bw:'triangle',bc:500,pad:'rhodes',stab:'x......x........',lw:'sine',lc:4000,vib:1,crk:1.6,
  lead:L(['. . . . A5 - - . C6 . A5 . G5 - - .','. . . . F5 - - . G5 . F5 . D5 - - .','. . . . E5 - - . G5 . E5 . C5 - - .','. . . . E5 - - - - - - - . . . .'])}},
 {id:'disk',t:'Disquete Azul',ct:'DISQUETE AZUL',a:'Trance Discada',y:1998,g:'Trance',art:'disk',c1:'#0a3cff',c2:'#ffffff',tc:'#ffffff',
  notes:'Arpejos que sobem que nem barra de download. Cabe inteirinho num disquete de 1,44 MB (quase).',
  song:{bpm:134,swing:0,ch:C(['E3 G3 B3','C3 E3 G3','G3 B3 D4','D3 F#3 A3']),drop:12,kick:'x...x...x...x...',snare:'....x.......x...',clap:1,hat:'.x.x.x.x.x.x.x.x',ohat:'..x...x...x...x.',bass:'..x...x...x...x.',bw:'sawtooth',bc:700,pad:'saw',arp:1,lw:'sawtooth',lc:2600,crk:.4,
  lead:L(['B5 - - - - - - - G5 - - - - - - -','G5 - - - - - - - E5 - - - - - - -','D6 - - - - - - - B5 - - - - - - -','A5 - - - - - - - F#5 - - - - - - -'])}},
 {id:'pager',t:'Pager 0800',ct:'PAGER 0800',a:'Os Bipe',y:1992,g:'New jack swing',art:'pager',c1:'#6b2bd9',c2:'#b6ff00',tc:'#b6ff00',
  notes:'Swing quebrado, metais de sintetizador e uma mensagem chegando no bip: LIGA PRA MIM.',
  song:{bpm:104,swing:.22,ch:C(['C4 Eb4 G4 Bb4','F3 Ab3 C4 Eb4','Ab3 C4 Eb4 G4','G3 B3 D4 F4']),drop:24,kick:'x..x..x...x..x..',snare:'....x.......x..x',hat:'x.xxx.xxx.xxx.xx',bass:'x..x..x.x.....x.',bw:'square',bc:600,pad:'stab',stab:'x...x..x..x.....',lw:'sawtooth',lc:2200,crk:.6,
  lead:L(['G5 . G5 . Bb5 . G5 . . . F5 . Eb5 . C5 .','. . C5 . Eb5 . F5 . . . Eb5 . C5 . . .','G5 . G5 . Bb5 . C6 . . . Bb5 . G5 . Eb5 .','D5 . F5 . G5 - - - . . . . B4 . D5 .'])}},
 {id:'garagem',t:'Garagem 94',ct:'GARAGEM 94',a:'Big Beat Brasil',y:1994,g:'Big beat',art:'zig',c1:'#ff6a00',c2:'#111111',tc:'#111111',ay:76,
  notes:'Baixo distorcido no talo e bateria de pista de skate. Toque alto e com o portão aberto.',
  song:{bpm:124,swing:0,ch:C(['E3 B3 E4','E3 B3 E4','G3 D4 G4','A3 E4 A4']),drop:12,kick:'x.....x.x.....x.',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',ohat:'......x.......x.',bass:'x.xxx.x.x.xx.x.x',bw:'sawtooth',bc:1400,dist:1,pad:'stab',stab:'x.......x.......',lw:'sawtooth',lc:3000,crk:.7,
  lead:L(['E5 - - . E5 . G5 . . . E5 . D5 . B4 .','E5 - - . E5 . G5 . A5 . G5 . E5 . . .','G5 - - . G5 . B5 . . . A5 . G5 . E5 .','A5 - - . A5 . B5 . D6 - - - B5 - - -'])}},
 {id:'lan',t:'Lan House 3h',ct:'LAN HOUSE 3H',a:'Conexão 56k',y:1999,g:"Drum'n'bass",art:'term',c1:'#062b12',c2:'#3dff6e',tc:'#3dff6e',
  notes:'Linha de baixo grave, sininhos e a luz verde do modem piscando de madrugada.',
  song:{bpm:172,swing:0,ch:C(['F3 Ab3 C4','Db3 F3 Ab3 C4','Bb2 Db3 F3','C3 E3 G3']),drop:12,kick:'x.........x.....',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',bass:'x.......x.x.....',bw:'reese',bc:520,pad:'saw',lw:'triangle',lc:5000,crk:.3,
  lead:L(['C6 . . Ab5 . . F5 . . . . . . . . .','C6 . . Ab5 . . F5 . . . Eb5 . . . . .','Db6 . . Bb5 . . F5 . . . . . . . . .','E5 . . G5 . . C6 - - - - - . . . .'])}},
 {id:'home',t:'Adicionar discos',ct:'SUA COLEÇÃO',a:'você',y:'',g:'Seus arquivos',art:'white',c1:'#f4f1e8',c2:'#ff2fa8',tc:'#222222',
  notes:'Coloque aqui as músicas que você tem no computador.',song:null}
];

function cover(d){
 if(d.img)return `<img src="${esc(d.img)}" alt="">`;
 const id='cg'+d.id;let a='';
 if(d.art==='user'){
  a=`<rect width="100" height="100" fill="${esc(d.c1)}"/><circle cx="50" cy="57" r="28" fill="#0c0c0d"/>${[18,22,26].map(r=>`<circle cx="50" cy="57" r="${r}" fill="none" stroke="#2a2a2f" stroke-width=".7"/>`).join('')}<circle cx="50" cy="57" r="10" fill="#ffe14d"/><circle cx="50" cy="57" r="1.6" fill="#ddd"/>`;
 }else if(d.art==='sun'){
  a=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe14d"/><stop offset="1" stop-color="#ff2fa8"/></linearGradient></defs><rect width="100" height="100" fill="#1b0638"/><circle cx="50" cy="54" r="26" fill="url(#${id})"/>${[0,1,2,3].map(i=>`<rect x="20" y="${57+i*4.4}" width="60" height="${.8+i*.7}" fill="#1b0638"/>`).join('')}<rect y="68" width="100" height="32" fill="#12022a"/>${[...Array(11)].map((_,i)=>`<line x1="50" y1="68" x2="${-75+i*25}" y2="100" stroke="#00e5ff" stroke-width=".6"/>`).join('')}${[71,76,83,93].map(y=>`<line x1="0" x2="100" y1="${y}" y2="${y}" stroke="#00e5ff" stroke-width=".6"/>`).join('')}`;
 }else if(d.art==='tape'){
  a=`<rect width="100" height="100" fill="#e9b949"/><rect y="80" width="100" height="4" fill="#d35400"/><rect y="86" width="100" height="3" fill="#c0392b"/><rect x="14" y="27" width="72" height="47" rx="4" fill="#3b2a1a"/><rect x="20" y="32" width="60" height="15" rx="1" fill="#fff3d6"/><text x="50" y="43" text-anchor="middle" font-family="Comic Sans MS,Chalkboard SE,cursive" font-size="7" fill="#c0392b">lado A :)</text><rect x="28" y="53" width="44" height="14" rx="7" fill="#1a120b"/><circle cx="37" cy="60" r="5" fill="#e9b949"/><circle cx="63" cy="60" r="5" fill="#e9b949"/><circle cx="37" cy="60" r="2" fill="#1a120b"/><circle cx="63" cy="60" r="2" fill="#1a120b"/>`;
 }else if(d.art==='disk'){
  a=`<rect width="100" height="100" fill="#0a3cff"/>${[[12,30],[86,24],[80,82],[16,78],[90,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}<g transform="rotate(-8 50 54)"><rect x="24" y="26" width="52" height="54" rx="3" fill="#111"/><rect x="36" y="26" width="28" height="18" fill="#c9ced6"/><rect x="53" y="29" width="6" height="12" fill="#111"/><rect x="30" y="52" width="40" height="24" fill="#fff"/><line x1="33" x2="67" y1="59" y2="59" stroke="#0a3cff" stroke-width=".8"/><line x1="33" x2="67" y1="65" y2="65" stroke="#0a3cff" stroke-width=".8"/><line x1="33" x2="60" y1="71" y2="71" stroke="#0a3cff" stroke-width=".8"/></g>`;
 }else if(d.art==='pager'){
  a=`<rect width="100" height="100" fill="#6b2bd9"/>${[[10,28,5],[84,22,8],[90,84,6],[86,96,3],[50,84,3],[70,30,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#b6ff00" opacity=".85"/>`).join('')}<rect x="16" y="36" width="68" height="34" rx="9" fill="#1d1d1d"/><rect x="24" y="43" width="44" height="16" rx="2" fill="#b6ff00"/><text x="46" y="55.5" text-anchor="middle" font-family="VT323,monospace" font-size="14" fill="#1d3300">0800</text><circle cx="75" cy="47" r="3" fill="#ff2fa8"/><circle cx="75" cy="56" r="3" fill="#00e5ff"/><rect x="30" y="63" width="30" height="3" rx="1.5" fill="#555"/>`;
 }else if(d.art==='zig'){
  let ch='';for(let i=0;i<10;i++)for(let j=0;j<2;j++)ch+=`<rect x="${i*10}" y="${80+j*10}" width="10" height="10" fill="${(i+j)%2?'#111':'#fff'}"/>`;
  a=`<rect width="100" height="100" fill="#ff6a00"/><circle cx="74" cy="34" r="13" fill="#ffe14d"/><polyline points="0,58 12,44 24,58 36,44 48,58 60,44 72,58 84,44 100,58" fill="none" stroke="#111" stroke-width="6"/><polyline points="0,68 12,54 24,68 36,54 48,68 60,54 72,68 84,54 100,68" fill="none" stroke="#fff" stroke-width="3"/>${ch}`;
 }else if(d.art==='term'){
  a=`<rect width="100" height="100" fill="#000"/>${['C:\\>ATDT 0800','CONECTANDO...','CONNECT 56000','C:\\>_'].map((s,i)=>`<text x="8" y="${36+i*12}" font-family="VT323,monospace" font-size="10" fill="#3dff6e">${s}</text>`).join('')}${[...Array(25)].map((_,i)=>`<rect y="${i*4}" width="100" height="1.4" fill="#3dff6e" opacity=".08"/>`).join('')}`;
 }else{
  a=`<rect width="100" height="100" fill="#f4f1e8"/><circle cx="50" cy="52" r="17" fill="#e2dccb"/><circle cx="50" cy="52" r="3" fill="#bbb"/><text x="50" y="84" text-anchor="middle" font-family="Comic Sans MS,Chalkboard SE,cursive" font-size="9" fill="#ff2fa8" transform="rotate(-4 50 84)">seu mp3 aqui!</text>`;
 }
 return `<svg viewBox="0 0 100 100" aria-hidden="true">${a}<text x="7" y="15" font-family="Bungee,Impact,sans-serif" font-size="8.5" fill="${d.tc}">${esc(d.ct)}</text>${d.id==='home'?'':`<text x="7" y="${d.ay||95}" font-family="Tahoma,Verdana,sans-serif" font-size="6" font-weight="700" fill="${d.tc}">${esc(d.a.toUpperCase().slice(0,26))}</text>`}</svg>`;
}

/* ---------- estante ---------- */
const shelf=$('sleeves');
let CATS=[],FITAS=[],filtro='todos',demos=true,tg=null;
try{demos=localStorage.getItem('v98-demos')!=='0'}catch(e){}
const visivel=d=>{
 if(d.id==='home')return true;
 if(!bate(d))return false;
 if(filtro.startsWith('fita:'))return d.user&&!!FITAS.find(f=>'fita:'+f.id===filtro)?.faixas.includes(d.id);
 if(!d.user)return demos&&filtro==='todos';
 if(filtro==='todos')return true;
 if(filtro==='sem')return !d.rec.cat||!CATS.some(c=>c.id===d.rec.cat);
 return d.rec.cat===filtro;
};
function renderTabs(){
 const mine=DISCS.filter(d=>d.user),cnt=id=>mine.filter(d=>id==='sem'?(!d.rec.cat||!CATS.some(c=>c.id===d.rec.cat)):d.rec.cat===id).length;
 if(filtro!=='todos'&&filtro!=='sem'&&!filtro.startsWith('fita:')&&!CATS.some(c=>c.id===filtro))filtro='todos';
 if(filtro.startsWith('fita:')&&!FITAS.some(f=>'fita:'+f.id===filtro))filtro='todos';
 const tab=(id,nome,n)=>`<button class="btn" data-tab="${esc(id)}" aria-pressed="${filtro===id}">${esc(nome)}${n==null?'':' ('+n+')'}</button>`;
 const cur=CATS.find(c=>c.id===filtro);
 $('tabs').innerHTML=tab('todos','Todos',null)+CATS.map(c=>tab(c.id,c.nome,cnt(c.id))).join('')+(CATS.length&&cnt('sem')?tab('sem','Sem classe',cnt('sem')):'')
  +(store?`<button class="btn" data-act="nova">+ Nova classe</button>`:'')
  +(cur&&store?`<button class="mini" data-act="ren">renomear “${esc(cur.nome)}”</button><button class="mini" data-act="del">apagar classe</button>`:'')
  +`<span class="sp"></span><button class="mini" data-act="demo">${demos?'esconder':'mostrar'} discos de demonstração</button>`;
}
const MOVE=['▲ 2','▼ 1','NOVO','▲ 4','=','▼ 2'];
function renderHits(){
 const mine=DISCS.filter(d=>d.user),list=(mine.length||!demos?mine:DISCS.filter(d=>d.song)).slice(0,6);
 $('hits').innerHTML=list.length?list.map((d,i)=>`<li><button data-hit="${d.id}"><span class="n">${String(i+1).padStart(2,'0')}</span><span><b>${esc(d.t)}</b><br>${esc(d.a)}</span><span class="m">${MOVE[i]}</span></button></li>`).join('')
  :'<li style="padding:12px;font-size:14px">Adicione discos na estante pra montar suas paradas.</li>';
 document.querySelectorAll('[data-hit]').forEach(b=>b.classList.toggle('on',S.cur?.id===b.dataset.hit));
}
function renderShelf(){
 renderTabs();renderFitas();renderHits();
 shelf.innerHTML=ordenados().map(d=>{
  const info=d.user?`<b>${esc(d.t)}</b><span>${esc(d.a)}${d.y?' · '+esc(d.y):''}</span><br><span class="g">${esc(d.g)}</span>`
   :`<b>${d.t}</b><span>${d.id==='home'?'MP3 com capa embutida':d.a+' · '+d.y}</span><br><span class="g">${d.g}</span><br><span class="f">${d.url?'♪ '+esc(d.fname):''}</span>`;
  const btns=d.user?`<button class="btn mp3" data-ed="${d.id}">Editar disco</button>`
   :`<button class="btn mp3" data-mp3="${d.id}">${d.id==='home'?'Escolher arquivos':d.url?'Tirar meu MP3':'Usar meu MP3'}</button>`;
  return `<div class="slv${S.cur===d?' on':''}" id="s-${d.id}"><button class="sl-btn" draggable="true" data-id="${d.id}" aria-label="${esc(d.id==='home'?'Adicionar discos':'Colocar '+d.t+' na vitrola')}"><span class="disc" style="--c1:${esc(d.c1)};--c2:${esc(d.c2)}"></span><span class="cv">${cover(d)}</span></button><div class="sl-info">${info}</div>${btns}</div>`}).join('');
 $('shelfN').textContent=ordenados().length;
 $('bLote').hidden=!store||!DISCS.some(d=>d.user);
}
const byId=id=>DISCS.find(d=>d.id===id);
$('hits').addEventListener('click',e=>{const b=e.target.closest('[data-hit]');if(b)choose(byId(b.dataset.hit),$('s-'+b.dataset.hit)?.querySelector('.sl-btn')||null)});

/* ---------- vitrola: desenho ---------- */
$('dots').innerHTML=[...Array(90)].map((_,i)=>{const a=i/90*Math.PI*2;return `<circle cx="${(148+127*Math.cos(a)).toFixed(1)}" cy="${(150+127*Math.sin(a)).toFixed(1)}" r="1.2" fill="${i%2?'#6d7077':'#e3e6ea'}"/>`}).join('');
{let g='';let i=0;for(let r=44;r<=117;r+=2.4,i++)g+=`<circle cx="148" cy="150" r="${r.toFixed(1)}" stroke="${[70,71,92,93].includes(Math.round(r))?'#030303':i%3?'#19191b':'#2a2a2f'}" stroke-width="${[70,71,92,93].includes(Math.round(r))?1.6:.8}"/>`;$('grv').innerHTML=g}

/* ---------- áudio ---------- */
const AC=window.AudioContext||window.webkitAudioContext;
let ctx,bus,lp,duck,master,ana,noiseBuf,cg,scrG,scrBP,CURVE,freq;
const audio=new Audio();audio.crossOrigin='anonymous';
audio.addEventListener('error',()=>{if(S.playing&&S.mode==='mp3'){hint(audio.src.startsWith('blob:')?'Não consegui tocar esse arquivo.':'Não consegui baixar a música da nuvem. Recarregue a página (o link da música vale por 24 horas).');stop()}});audio.preservesPitch=false;audio.mozPreservesPitch=false;audio.webkitPreservesPitch=false;
const S={cur:null,playing:false,rate:1,ang:0,spd:0,arm:0,armT:0,elapsed:0,pos:{bar:0,step:0},token:0,scr:false,lastMove:0,mode:null,busy:false};

function ensure(){
 if(ctx){return ctx.state==='suspended'?ctx.resume().catch(()=>{}):Promise.resolve()}
 ctx=new AC();
 bus=ctx.createGain();bus.gain.value=.55;
 lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=20000;
 duck=ctx.createGain();master=ctx.createGain();master.gain.value=$('vol').value/100;
 const comp=ctx.createDynamicsCompressor();ana=ctx.createAnalyser();ana.fftSize=1024;ana.smoothingTimeConstant=.75;freq=new Uint8Array(ana.frequencyBinCount);
 bus.connect(lp);buildEq(lp,duck);duck.connect(master);master.connect(comp);comp.connect(ana);ana.connect(ctx.destination);
 const sr=ctx.sampleRate;noiseBuf=ctx.createBuffer(1,sr*2,sr);{const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const cb=ctx.createBuffer(1,sr*3,sr);{const d=cb.getChannelData(0);let p=0;for(let i=0;i<d.length;i++){if(Math.random()<.00035)p=(Math.random()<.5?-1:1)*(.15+Math.random()*.25);d[i]=(Math.random()*2-1)*.012+p;p*=.6}}
 const cs=ctx.createBufferSource();cs.buffer=cb;cs.loop=true;cg=ctx.createGain();cg.gain.value=0;cs.connect(cg);cg.connect(lp);cs.start();
 const ss=ctx.createBufferSource();ss.buffer=noiseBuf;ss.loop=true;scrBP=ctx.createBiquadFilter();scrBP.type='bandpass';scrBP.Q.value=2.5;scrG=ctx.createGain();scrG.gain.value=0;ss.connect(scrBP);scrBP.connect(scrG);scrG.connect(master);ss.start();
 CURVE=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;CURVE[i]=(1+40)*x/(1+40*Math.abs(x))}
 try{tg=ctx.createGain();ctx.createMediaElementSource(audio).connect(tg);tg.connect(lp)}catch(e){}
 return ctx.resume().catch(()=>{});
}
const f=m=>440*2**((m-69)/12)*S.rate;
function tone(t,m,len,w,v,cut,o={}){
 const os=ctx.createOscillator();os.type=w;os.frequency.value=f(m);if(o.det)os.detune.value=o.det;
 const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.Q.value=o.env?5:.7;
 if(o.env){fl.frequency.setValueAtTime(cut*3,t);fl.frequency.exponentialRampToValueAtTime(cut*.6,t+Math.max(.06,len))}else fl.frequency.value=cut;
 const g=ctx.createGain(),a=o.a??.004,r=o.r??.06,end=t+Math.max(len,a+.01);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);
 if(o.pluck)g.gain.exponentialRampToValueAtTime(.0005,end+r);else{g.gain.setValueAtTime(v,end);g.gain.exponentialRampToValueAtTime(.0005,end+r)}
 let n=os;if(o.dist){const ws=ctx.createWaveShaper();ws.curve=CURVE;os.connect(ws);n=ws}
 n.connect(fl);fl.connect(g);g.connect(bus);
 if(o.vib){const l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=5.5;lg.gain.value=f(m)*.012;l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(end+r+.05)}
 os.start(t);os.stop(end+r+.05);
}
function noise(t,dur,type,fr,v,q=1,dest=bus){const s=ctx.createBufferSource();s.buffer=noiseBuf;const fl=ctx.createBiquadFilter();fl.type=type;fl.frequency.value=fr;fl.Q.value=q;const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*1.5);s.stop(t+dur+.03)}
function kick(t){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(150*S.rate,t);o.frequency.exponentialRampToValueAtTime(42*S.rate,t+.12);g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.42)}
function snare(t){noise(t,.2,'bandpass',1900,.75,.8);const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=190*S.rate;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.1)}
function clap(t){for(let i=0;i<3;i++)noise(t+i*.011,.04,'bandpass',1300,.5,1.2);noise(t+.033,.2,'bandpass',1300,.5,1.2)}
function hat(t,open){noise(t,open?.28:.045,'highpass',7500,open?.2:.17)}
function bass(t,m,len,s){if(s.bw==='reese'){tone(t,m,len,'sawtooth',.26,s.bc,{det:-14,env:1});tone(t,m,len,'sawtooth',.26,s.bc,{det:14,env:1})}else tone(t,m,len,s.bw,.45,s.bc,{env:1,dist:s.dist})}
function pad(t,ch,len){ch.forEach(n=>{tone(t,n,len,'sawtooth',.04,1400,{a:.35,r:.5,det:-10});tone(t,n,len,'sawtooth',.04,1400,{a:.35,r:.5,det:10})})}
function stab(t,ch,len){const l=Math.min(len,.2);ch.forEach(n=>{tone(t,n,l,'sawtooth',.065,2600,{env:1,r:.08,det:-8});tone(t,n,l,'sawtooth',.065,2600,{env:1,r:.08,det:8})})}
function rhodes(t,ch,len){ch.forEach(n=>{tone(t,n,len,'sine',.085,3000,{pluck:1,r:.3});tone(t,n+12,len*.4,'triangle',.02,3000,{pluck:1,r:.1})})}
function lead(t,m,len,s){const saw=s.lw==='sawtooth';tone(t,m,len,s.lw,saw?.07:.11,s.lc,{a:.01,r:.12,vib:s.vib,det:saw?7:0});if(saw)tone(t,m,len,s.lw,.07,s.lc,{a:.01,r:.12,det:-7})}
function arp(t,m,sd){tone(t,m,sd*.7,'square',.035,2000,{pluck:1,r:.04})}
const gap=(p,st)=>{for(let i=1;i<=16;i++)if(p[(st+i)%16]!=='.')return i;return 16};

function play(s,b,st,t,sd){
 const c=b%16,brk=b>=16&&c<2,drums=b>=2&&!brk,bassOn=b>=4&&!brk,ch=s.ch[b%4];
 if(drums){if(s.kick[st]==='x')kick(t);if(s.snare[st]==='x')(s.clap?clap:snare)(t)}
 if(s.hat[st]==='x')hat(t,0);if(s.ohat&&s.ohat[st]==='x'&&b>=2)hat(t,1);
 if(bassOn&&s.bass[st]!=='.')bass(t,ch[0]-s.drop+(s.bass[st]==='o'?12:0),gap(s.bass,st)*sd*.85,s);
 if(s.pad==='saw'){if(st===0)pad(t,ch,16*sd)}
 else if(s.stab[st]==='x'&&(s.pad==='rhodes'||b>=1))(s.pad==='rhodes'?rhodes:stab)(t,ch,gap(s.stab,st)*sd);
 if(s.arp&&b>=4){const n=[...ch,ch[0]+12,ch[1]+12];arp(t,n[[0,1,2,3,4,3,2,1][st%8]%n.length]+12,sd)}
 if(b>=8){const k=(b%4)*16+st,v=s.lead[k];if(typeof v==='number'){let d=1;while(s.lead[k+d]==='-')d++;lead(t,v,d*sd*.92,s)}}
}
let seq=null,timer=0;
function pump(){
 if(!seq)return;const s=seq.s;
 while(seq.t<ctx.currentTime+.15){const sd=60/(s.bpm*S.rate)/4,st=seq.step;play(s,seq.bar,st,seq.t+(st%2?s.swing*sd:0),sd);seq.t+=sd;seq.step++;if(seq.step>15){seq.step=0;seq.bar++}}
 S.pos={bar:seq.bar,step:seq.step};
}
function synthStart(s){const n=ctx.currentTime;bus.gain.cancelScheduledValues(n);bus.gain.setValueAtTime(.55,n);seq={s,bar:S.pos.bar,step:S.pos.step,t:n+.06};clearInterval(timer);timer=setInterval(pump,25);pump()}
function synthStop(){clearInterval(timer);seq=null;const n=ctx.currentTime;bus.gain.cancelScheduledValues(n);bus.gain.setValueAtTime(bus.gain.value,n);bus.gain.linearRampToValueAtTime(0,n+.4)}
function sweep(from,to,dur){const n=ctx.currentTime;lp.frequency.cancelScheduledValues(n);lp.frequency.setValueAtTime(from,n);lp.frequency.exponentialRampToValueAtTime(to,n+dur)}
function rampRate(from,to,ms,tok,done){const t0=performance.now();const step=()=>{if(tok!==S.token&&to>from)return;const k=Math.min(1,(performance.now()-t0)/ms);audio.playbackRate=Math.max(.1,from+(to-from)*k);if(k<1)requestAnimationFrame(step);else done&&done()};step()}

/* ---------- controle da vitrola ---------- */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function hint(t){$('hint').textContent=t}
function setLabel(d){$('labC').setAttribute('fill',d.c1);$('labR').setAttribute('stroke',d.c2);for(const k of['labT','labA','labS'])$(k).setAttribute('fill',d.tc);const im=$('labImg');if(d.img){im.setAttribute('href',d.img);im.style.display=''}else im.style.display='none';$('labT').textContent=d.img?'':d.user?d.ct:d.url?d.ct.slice(0,14):d.ct;$('labA').textContent=d.img?'':d.user?d.a.toUpperCase().slice(0,22):d.url?'SEU ARQUIVO':d.a.toUpperCase();$('labS').textContent=d.img?'':(S.rate>1?'45 RPM':'33⅓ RPM')+' · LADO '+(S.side||'A')}
function showRec(v){$('rec').style.opacity=v?1:0;$('sheen').style.opacity=v?1:0}
function markShelf(){DISCS.forEach(d=>$('s-'+d.id)?.classList.toggle('on',S.cur===d));document.querySelectorAll('[data-hit]').forEach(b=>b.classList.toggle('on',S.cur?.id===b.dataset.hit))}
function lcd(){
 const d=S.cur;
 $('lstat').textContent=S.playing?'▸ TOCANDO':d?'❚❚ PAUSADO':'■ PARADO';
 $('lbpm').textContent=d&&!d.url?Math.round(d.song.bpm*S.rate)+' BPM':'--- BPM';
 $('lsrc').textContent=d?(d.url?'ARQUIVO':'SINTETIZADOR'):'44 kHz ESTÉREO';
 $('lrpm').textContent=S.rate>1?'45 RPM':'33⅓ RPM';
 $('bStart').textContent=S.playing?'■ STOP':'▸ START';
 $('lamp').setAttribute('fill',S.playing?'#ff3b30':'#5a1a17');$('lampG').setAttribute('opacity',S.playing?.9:0);
}
function setNow(d){
 $('nowCover').innerHTML=d?cover(d):'';
 $('nowT').textContent=d?(d.user?d.t:d.url?d.fname:d.t):'Nenhum disco';
 $('nowA').textContent=d?(d.user?[d.a,d.g!=='Sua coleção'?d.g:'',d.y].filter(Boolean).join(' · '):d.url?(d.id==='home'?'arquivo do seu computador':'seu MP3 na capa de '+d.t):d.a+' · '+d.y+' · '+d.g):'a vitrola está esperando';
 $('nowN').textContent=d?(d.user?'Da sua coleção, guardado '+where()+'.':d.url?'Esse arquivo toca só aqui no seu navegador e não é enviado pra lugar nenhum.':d.notes):'Escolha um disco na estante. Cada um tem uma faixa original, tocada por um sintetizador aqui mesmo no navegador.';
 $('lscroll').textContent=d?`*** ${(d.user?d.t+' — '+d.a:d.url?d.fname:d.t+' — '+d.a).toUpperCase()} *** ${d.g.toUpperCase()} *** VITROLA 98 ***`:'*** ESCOLHA UM DISCO NA ESTANTE ***';
}
async function fly(el,d){
 const a=el.getBoundingClientRect(),b=$('recHit').getBoundingClientRect();
 const x=document.createElement('div');x.className='disc';
 x.style.cssText=`position:fixed;z-index:60;pointer-events:none;inset:auto;left:${a.left+a.width*.05}px;top:${a.top+a.height*.05}px;width:${a.width*.9}px;height:${a.width*.9}px;--c1:${d.c1};--c2:${d.c2}`;
 document.body.appendChild(x);
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2),sc=b.width/(a.width*.9);
 try{await x.animate([{transform:'translate(0,0) scale(1) rotate(0)'},{transform:`translate(${dx*.5}px,${dy*.5-120}px) scale(${(1+sc)/2}) rotate(200deg)`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${sc}) rotate(360deg)`}],{duration:850,easing:'cubic-bezier(.5,0,.3,1)'}).finished}catch(e){}
 x.remove();
}
async function choose(d,el){
 if(S.busy)return;
 ensure();
 if(d.id==='home'){pick(d);return}
 if(S.cur===d){S.playing?stop():start();return}
 S.busy=true;
 if(S.cur){await stop();showRec(0);await sleep(300)}
 S.cur=d;S.side='A';S.elapsed=0;S.pos={bar:0,step:0};audio.removeAttribute('src');S.loaded=null;
 setLabel(d);setNow(d);markShelf();lcd();barra();
 if(el&&!reduce){await fly(el,d)}
 showRec(1);S.busy=false;start();
}
function start(){
 if(!S.cur||S.playing)return;
 ensure();S.playing=true;const tok=++S.token;S.armT=28;lcd();
 hint('Agulha descendo... Arraste o vinil pra fazer scratch. Clique de novo no disco ou em STOP pra parar.');
 setTimeout(()=>{if(tok!==S.token)return;
  const n=ctx.currentTime,d=S.cur;bus.gain.cancelScheduledValues(n);bus.gain.setValueAtTime(.55,n);
  noise(n,.14,'lowpass',240,.9);cg.gain.setTargetAtTime(.55*(d.song?.crk??.7),n,.1);
  if(d.url){S.mode='mp3';if(S.loaded!==d.url){audio.src=d.url;S.loaded=d.url}audio.playbackRate=.35*S.rate;fadeIn();
   audio.play().then(()=>{rampRate(.35*S.rate,S.rate,500,tok);sessao(d)}).catch(err=>{hint(err&&err.name==='NotAllowedError'?'O navegador quer um clique antes de tocar: aperte START.':'Não consegui tocar esse arquivo. Tente outro formato (MP3, WAV ou OGG).');stop()})}
  else{S.mode='syn';sweep(260,20000,.6);synthStart(d.song)}
 },reduce?60:750);
}
async function stop(){
 if(!S.playing)return;S.playing=false;const tok=++S.token;S.armT=0;lcd();
 if(ctx){cg.gain.setTargetAtTime(0,ctx.currentTime,.15);
  if(S.mode==='mp3'&&!audio.paused){rampRate(audio.playbackRate,.25,550,tok,()=>{if(!S.playing)audio.pause()})}
  if(S.mode==='syn'){sweep(lp.frequency.value||20000,180,.45);synthStop()}}
 S.mode=null;if('mediaSession' in navigator)navigator.mediaSession.playbackState='paused';await sleep(500);
}
async function eject(){if(!S.cur)return;await stop();showRec(0);S.cur=null;markShelf();setNow(null);lcd();hint('Vitrola vazia. Escolha outro disco na estante.')}
function setRate(r){S.rate=r;$('b33').setAttribute('aria-pressed',r===1);$('b45').setAttribute('aria-pressed',r>1);$('led33').setAttribute('fill',r===1?'#ff3b30':'#333');$('led45').setAttribute('fill',r>1?'#ff3b30':'#333');$('knob').style.transform=r>1?'translateY(-44px)':'none';if(S.mode==='mp3'&&!audio.paused)audio.playbackRate=r;if(S.cur)setLabel(S.cur);lcd()}
audio.addEventListener('ended',()=>{if(S.playing)acabou()});

/* ---------- arquivos ---------- */
let pickFor=null;
function pick(d){pickFor=d;ensure();const fi=$('fileIn');fi.multiple=d.id==='home';fi.value='';fi.click()}
const isAudio=f=>f&&(f.type.startsWith('audio')||/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(f.name));
function useFile(d,file){
 if(!isAudio(file)){hint('Esse arquivo não parece ser de áudio.');return}
 if(d.url&&S.cur!==d)URL.revokeObjectURL(d.url);
 d.url=URL.createObjectURL(file);d.fname=file.name;
 renderShelf();
 const el=$('s-'+d.id).querySelector('.sl-btn');
 if(S.cur===d){S.cur=null;showRec(0);stop().then(()=>choose(d,el))}else choose(d,el);
}
$('fileIn').addEventListener('change',e=>{if(!pickFor)return;if(pickFor.id==='home')addFiles(e.target.files);else useFile(pickFor,e.target.files[0])});

shelf.addEventListener('click',e=>{
 const b=e.target.closest('.sl-btn');if(b){choose(byId(b.dataset.id),b);return}
 const eb=e.target.closest('[data-ed]');if(eb){openEd(byId(eb.dataset.ed));return}
 const m=e.target.closest('[data-mp3]');if(!m)return;const d=byId(m.dataset.mp3);
 if(d.url&&d.id!=='home'){const was=S.cur===d;URL.revokeObjectURL(d.url);d.url=null;d.fname=null;renderShelf();if(was){S.cur=null;showRec(0);stop().then(()=>choose(d,null))}}
 else pick(d);
});
shelf.addEventListener('dragstart',e=>{const b=e.target.closest('.sl-btn');if(b)e.dataTransfer.setData('text/plain',b.dataset.id)});
const deck=$('deck');
deck.addEventListener('dragover',e=>{e.preventDefault();deck.classList.add('over')});
deck.addEventListener('dragleave',()=>deck.classList.remove('over'));
deck.addEventListener('drop',e=>{e.preventDefault();deck.classList.remove('over');
 if(e.dataTransfer.files&&e.dataTransfer.files.length){addFiles(e.dataTransfer.files);return}
 const d=byId(e.dataTransfer.getData('text/plain'));if(d)choose(d,null)});

$('bStart').addEventListener('click',()=>{if(!S.cur){hint('Primeiro escolha um disco na estante ali embaixo.');return}S.playing?stop():start()});
$('b33').addEventListener('click',()=>setRate(1));
$('b45').addEventListener('click',()=>setRate(1.35));
$('bEject').addEventListener('click',eject);
$('vol').addEventListener('input',e=>{if(master)master.gain.setTargetAtTime(e.target.value/100,ctx.currentTime,.02)});

/* ---------- scratch ---------- */
const tt=$('tt');
const pt=e=>{const r=tt.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*400,y:(e.clientY-r.top)/r.height*300}};
tt.addEventListener('pointerdown',e=>{
 if(braco(e))return;
 if(!S.cur||S.busy)return;const p=pt(e);if(Math.hypot(p.x-148,p.y-150)>122)return;
 ensure();S.scr=true;S.scrA=Math.atan2(p.y-150,p.x-148);S.scrT=performance.now();tt.setPointerCapture(e.pointerId);
 duck.gain.setTargetAtTime(.25,ctx.currentTime,.02);e.preventDefault();
});
tt.addEventListener('pointermove',e=>{
 if(!S.scr)return;const p=pt(e),a=Math.atan2(p.y-150,p.x-148),now=performance.now();
 let da=a-S.scrA;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;
 const deg=da*180/Math.PI,v=deg/Math.max(8,now-S.scrT)*1000;S.ang+=deg;S.scrA=a;S.scrT=now;S.lastMove=now;
 const m=Math.min(1,Math.abs(v)/900),n=ctx.currentTime;
 scrG.gain.setTargetAtTime(m*.8,n,.01);scrBP.frequency.setTargetAtTime(250+m*(v>0?2600:1700),n,.015);
});
const endScr=()=>{if(!S.scr)return;S.scr=false;const n=ctx.currentTime;scrG.gain.setTargetAtTime(0,n,.03);duck.gain.setTargetAtTime(1,n,.05)};
tt.addEventListener('pointerup',endScr);tt.addEventListener('pointercancel',endScr);

/* ---------- animação + visualizador ---------- */
const cv=$('viz'),cx=cv.getContext('2d');let peaks=[];
const sizeViz=()=>{const r=devicePixelRatio||1;cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r};
const roViz=new ResizeObserver(sizeViz);roViz.observe(cv);
let last=performance.now(),lastLcd=0;
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const target=S.playing?200*S.rate:0;S.spd+=(target-S.spd)*Math.min(1,dt*(S.playing?2.2:1.6));
 if(!S.scr)S.ang+=S.spd*dt;else if(ctx&&now-S.lastMove>70)scrG.gain.setTargetAtTime(0,ctx.currentTime,.02);
 $('spin').setAttribute('transform',`rotate(${(S.ang%360).toFixed(2)} 148 150)`);
 if(S.playing&&S.mode){
  if(S.mode==='syn')S.elapsed+=dt*S.rate;else S.elapsed=audio.currentTime||0;
  const p=S.mode==='mp3'&&audio.duration?audio.currentTime/audio.duration:(S.elapsed%300)/300;if(!S.armDrag)S.armT=28+14*p;
 }
 S.arm+=(S.armT-S.arm)*Math.min(1,dt*3.2);
 $('arm').setAttribute('transform',`rotate(${S.arm.toFixed(2)} 332 42)`);
 if(now-lastLcd>250){lastLcd=now;const s=Math.floor(S.elapsed);$('ltime').textContent=mmss(s);barra()}
 const W=cv.width,H=cv.height,n=28;cx.clearRect(0,0,W,H);
 if(ana)ana.getByteFrequencyData(freq);
 const bw=W/n,seg=Math.max(3,H/26);
 for(let i=0;i<n;i++){
  const idx=freq?Math.floor(2+((i/n)**1.8)*freq.length*.55):0;
  const v=ana?freq[idx]/255:0,h=v*H;peaks[i]=Math.max(h,(peaks[i]||0)-H*dt*.6);
  for(let y=0;y<h;y+=seg){const k=y/H;cx.fillStyle=k>.78?'#ff3b30':k>.55?'#ffe14d':'#3dff6e';cx.fillRect(i*bw+1,H-y-seg+1,bw-3,seg-1.5)}
  cx.fillStyle='#ff2fa8';cx.fillRect(i*bw+1,H-peaks[i]-3,bw-3,2);
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);


/* ---------- sua coleção: tags ID3, capas e armazenamento ---------- */
async function readTags(file){
 const out={};const nm0=file.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').replace(/\s+/g,' ').trim().replace(/^\d{1,3}\s*[-.)]\s*/,'').replace(/^0\d\s+/,'').split(' - ');
 if(nm0.length>1){out.a=nm0[0].trim();out.t=nm0.slice(1).join(' - ').trim()}else out.t=nm0[0].trim();
 try{
  const h=new Uint8Array(await file.slice(0,10).arrayBuffer());
  if(h[0]!==73||h[1]!==68||h[2]!==51)return out;
  const ver=h[3],ss=(b,o)=>(b[o]<<21)|(b[o+1]<<14)|(b[o+2]<<7)|b[o+3],u32=(b,o)=>((b[o]<<24)|(b[o+1]<<16)|(b[o+2]<<8)|b[o+3])>>>0;
  const b=new Uint8Array(await file.slice(10,10+ss(h,6)).arrayBuffer());
  let p=0;if(h[5]&0x40)p=ver===4?ss(b,0):u32(b,0)+4;
  const dec=(enc,a)=>{try{return new TextDecoder(enc===0?'latin1':enc===3?'utf-8':enc===1?'utf-16':'utf-16be').decode(a)}catch(e){return ''}};
  const clean=s=>s.replace(/\0+$/,'').replace(/\0/g,' / ').trim();
  const v22=ver===2,il=v22?3:4,hd=v22?6:10;
  while(p+hd<=b.length){
   const id=String.fromCharCode(...b.subarray(p,p+il));if(!/^[A-Z0-9]+$/.test(id))break;
   const sz=v22?(b[p+3]<<16)|(b[p+4]<<8)|b[p+5]:ver===4?ss(b,p+4):u32(b,p+4);
   const d=b.subarray(p+hd,p+hd+sz);p+=hd+sz;if(!sz)continue;
   const txt=()=>clean(dec(d[0],d.subarray(1)));
   if(id==='TIT2'||id==='TT2')out.t=txt()||out.t;
   else if(id==='TPE1'||id==='TP1')out.a=txt()||out.a;
   else if(id==='TALB'||id==='TAL')out.al=txt();
   else if(id==='TYER'||id==='TDRC'||id==='TYE')out.y=txt().slice(0,4);
   else if((id==='APIC'||id==='PIC')&&!out.pic){
    const enc=d[0];let q=1,mime;
    if(id==='PIC'){mime=String.fromCharCode(...d.subarray(1,4)).toLowerCase()==='png'?'image/png':'image/jpeg';q=4}
    else{while(q<d.length&&d[q]!==0)q++;mime=dec(0,d.subarray(1,q)).toLowerCase()||'image/jpeg';q++;if(!mime.includes('/'))mime='image/'+mime.replace('jpg','jpeg')}
    q++;
    if(enc===1||enc===2){while(q+1<d.length&&!(d[q]===0&&d[q+1]===0))q+=2;q+=2}else{while(q<d.length&&d[q]!==0)q++;q++}
    if(q<d.length)out.pic=new Blob([d.slice(q)],{type:mime});
   }
  }
 }catch(e){}
 return out;
}
let dbp=null;
function idb(mode,fn){
 try{
  dbp=dbp||new Promise((res,rej)=>{const r=indexedDB.open('vitrola98',1);r.onupgradeneeded=()=>r.result.createObjectStore('discos',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
  return dbp.then(db=>new Promise((res,rej)=>{const tx=db.transaction('discos',mode),r=fn(tx.objectStore('discos'));tx.oncomplete=()=>res(r&&r.result);tx.onerror=()=>rej(tx.error)})).catch(()=>null);
 }catch(e){return Promise.resolve(null)}
}

const local={
 list:()=>idb('readonly',s=>s.getAll()),
 add:async rec=>{if((await idb('readwrite',s=>s.put({id:rec.id,t:rec.t,a:rec.a,y:rec.y,al:rec.al,c1:rec.c1,cat:rec.cat||null,file:rec.file,pic:rec.pic})))===null)throw new Error('o navegador não deixou guardar');return rec},
 update:async rec=>{await idb('readwrite',s=>s.put({id:rec.id,t:rec.t,a:rec.a,y:rec.y,al:rec.al,c1:rec.c1,cat:rec.cat||null,file:rec.file,pic:rec.pic}));return rec},
 remove:rec=>idb('readwrite',s=>s.delete(rec.id)),
 _c:()=>{try{return JSON.parse(localStorage.getItem('v98-cats')||'[]')}catch(e){return[]}},
 _s:l=>{try{localStorage.setItem('v98-cats',JSON.stringify(l))}catch(e){}},
 async cats(){return this._c()},
 async addCat(nome){const c={id:'c'+Date.now().toString(36),nome},l=this._c();l.push(c);this._s(l);return c},
 async renameCat(id,nome){this._s(this._c().map(c=>c.id===id?{...c,nome}:c))},
 async delCat(id){this._s(this._c().filter(c=>c.id!==id))},
 _f:()=>{try{return JSON.parse(localStorage.getItem('v98-fitas')||'[]')}catch(e){return[]}},
 _fs:l=>{try{localStorage.setItem('v98-fitas',JSON.stringify(l))}catch(e){}},
 async fitas(){return this._f()},
 async addFita(nome){const f={id:'f'+Date.now().toString(36),nome,faixas:[]},l=this._f();l.push(f);this._fs(l);return f},
 async renameFita(id,nome){this._fs(this._f().map(f=>f.id===id?{...f,nome}:f))},
 async setFaixas(id,faixas){this._fs(this._f().map(f=>f.id===id?{...f,faixas}:f))},
 async delFita(id){this._fs(this._f().filter(f=>f.id!==id))},
 async espaco(){let b=0;for(const d of DISCS)if(d.user){b+=d.rec.file?.size||0;b+=d.rec.pic?.size||0}return b}
};
let store=null;
const where=()=>store===local?'neste navegador':'na sua conta';
async function shrink(b){
 try{const bm=await createImageBitmap(b),k=Math.min(1,600/Math.max(bm.width,bm.height)),c=document.createElement('canvas');
  c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(x=>r(x||b),'image/jpeg',.86))}catch(e){return b}
}
const freeUrl=u=>{if(u&&u.startsWith('blob:'))URL.revokeObjectURL(u)};
function mkDisc(r){
 return{id:r.id,t:r.t,a:r.a||'Artista desconhecido',y:r.y||'',g:r.al||'Sua coleção',art:'user',c1:r.c1,c2:'#ffe14d',tc:'#ffffff',ct:r.t.toUpperCase().slice(0,15),
  url:r.file?URL.createObjectURL(r.file):r.audioUrl,fname:r.file?.name||r.t,song:null,user:true,img:r.pic?URL.createObjectURL(r.pic):(r.coverUrl||null),rec:r};
}
async function loadColl(recs){
 if(S.cur&&S.cur.user)await eject();
 for(let i=DISCS.length-1;i>=0;i--)if(DISCS[i].user){freeUrl(DISCS[i].url);freeUrl(DISCS[i].img);DISCS.splice(i,1)}
 (recs||[]).forEach(r=>{if(r.file||r.audioUrl)DISCS.splice(DISCS.length-1,0,mkDisc(r))});
 renderShelf();medir();
}
async function addFiles(list){
 const fs=[...list].filter(isAudio);if(!fs.length){hint('Nenhum arquivo de áudio ali. Use MP3, WAV, OGG ou M4A.');return}
 if(!store){hint('Entre na sua conta (botão no topo da estante) pra adicionar discos.');if(nuvem.enabled&&!me)openLg('in');return}
 hint('Lendo capas e nomes dos arquivos...');const made=[];
 for(const[i,f]of fs.entries()){
  const tg=await readTags(f),pic=tg.pic?await shrink(tg.pic):null;
  const rec={id:'u'+Date.now().toString(36)+i,t:tg.t||f.name,a:tg.a||'',y:tg.y||'',al:tg.al||'',c1:`hsl(${Math.random()*360|0},62%,34%)`,cat:CATS.some(c=>c.id===filtro)?filtro:null,file:f,pic};
  const d=mkDisc(rec);DISCS.splice(DISCS.length-1,0,d);made.push(d);
 }
 renderShelf();await choose(made[0],$('s-'+made[0].id)?.querySelector('.sl-btn')||null);
 let ok=0;
 for(const[i,d]of made.entries()){
  try{await store.add(d.rec,p=>hint(`Enviando ${i+1} de ${made.length}: ${d.t}${p<1?'...':' ✓'}`));ok++}
  catch(e){console.error(e);hint(`Não consegui guardar "${d.t}": ${e.code||e.message}`);return}
 }
 medir();renderTabs();hint(`${ok} disco${ok>1?'s':''} guardado${ok>1?'s':''} ${where()}. Faltam dados? Clique em "Editar disco" e use "Buscar dados".`);
}
let edD=null,edPic=undefined;
const edPrev=()=>{const tmp={...edD,img:edPic===undefined?edD.img:edPic?URL.createObjectURL(edPic):null};$('edPv').innerHTML=cover(tmp)};
function openEd(d){$('ed-cat').innerHTML='<option value="">Sem classe</option>'+CATS.map(c=>`<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join('');$('ed-cat').value=CATS.some(c=>c.id===d.rec.cat)?d.rec.cat:'';$('edFitasW').hidden=!FITAS.length;$('ed-fitas').innerHTML=FITAS.map(f=>`<label><input type="checkbox" value="${esc(f.id)}"${f.faixas.includes(d.id)?' checked':''}> ${esc(f.nome)}</label>`).join('');$('edRes').innerHTML='';edD=d;edPic=undefined;$('ed-t').value=d.t;$('ed-a').value=d.rec.a||'';$('ed-al').value=d.rec.al||'';$('ed-y').value=d.y||'';edPrev();$('edOv').hidden=false;$('ed-t').focus()}
const closeEd=()=>{$('edOv').hidden=true;const b=edD&&$('s-'+edD.id)?.querySelector('[data-ed]');edD=null;b&&b.focus()};
$('edX').addEventListener('click',closeEd);
$('edOv').addEventListener('click',e=>{if(e.target===e.currentTarget)closeEd()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('edOv').hidden)closeEd()});
$('edCov').addEventListener('click',()=>{$('coverIn').value='';$('coverIn').click()});
$('edNoCov').addEventListener('click',()=>{edPic=null;edPrev()});
$('coverIn').addEventListener('change',e=>{const f=e.target.files[0];if(f&&edD){edPic=f;edPrev()}});
$('edDel').addEventListener('click',()=>{const d=edD;closeEd();delDisc(d)});
$('edF').addEventListener('submit',async e=>{
 e.preventDefault();const d=edD;if(!d)return;const r=d.rec,changed=edPic!==undefined;
 r.t=$('ed-t').value.trim()||r.t;r.a=$('ed-a').value.trim();r.al=$('ed-al').value.trim();r.y=$('ed-y').value.trim();r.cat=$('ed-cat').value||null;const marc=[...$('ed-fitas').querySelectorAll('input')].map(i=>[i.value,i.checked]);
 if(changed)r.pic=edPic?await shrink(edPic):null;
 closeEd();
 if(store){hint('Salvando...');try{await store.update(r,changed);hint('Disco atualizado '+where()+'.')}catch(err){hint('Não consegui salvar: '+(err.code||err.message))}}
 const old=d.img,n=mkDisc(r);if(n.url!==d.url)freeUrl(n.url);n.url=d.url;
 if(!changed){if(n.img!==old)freeUrl(n.img);n.img=old}else freeUrl(old);
 Object.assign(d,n);
 for(const[id,on]of marc){const f=FITAS.find(x=>x.id===id);if(!f)continue;const tem=f.faixas.includes(d.id);if(on!==tem){f.faixas=on?[...f.faixas,d.id]:f.faixas.filter(x=>x!==d.id);try{await store?.setFaixas(f.id,f.faixas)}catch(err){hint('Não consegui salvar a fita: '+(err.code||err.message))}}}
 renderShelf();if(S.cur===d){setLabel(d);setNow(d)}
});
async function delDisc(d){
 if(!d)return;if(S.cur===d)await eject();
 freeUrl(d.url);freeUrl(d.img);DISCS.splice(DISCS.indexOf(d),1);renderShelf();
 try{await store?.remove(d.rec)}catch(e){hint('Não consegui apagar da nuvem: '+(e.code||e.message))}
 for(const f of FITAS)if(f.faixas.includes(d.id)){f.faixas=f.faixas.filter(x=>x!==d.id);try{await store?.setFaixas(f.id,f.faixas)}catch(e){}}
 renderShelf();medir();
}

/* ---------- classes ---------- */
let askRes=null;
function ask(titulo,texto,valor){
 $('askT').textContent=titulo;$('askP').textContent=texto;
 const inp=$('ask-v');inp.hidden=valor===null;inp.value=valor||'';inp.required=valor!==null;
 $('askOv').hidden=false;(valor===null?$('askOk'):inp).focus();
 return new Promise(r=>askRes=r);
}
const askEnd=v=>{$('askOv').hidden=true;const r=askRes;askRes=null;r&&r(v)};
$('askF').addEventListener('submit',e=>{e.preventDefault();askEnd($('ask-v').hidden?true:$('ask-v').value.trim()||null)});
$('askNo').addEventListener('click',()=>askEnd(null));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('askOv').hidden)askEnd(null)});
$('tabs').addEventListener('click',async e=>{
 const t=e.target.closest('[data-tab]');if(t){filtro=t.dataset.tab;renderShelf();return}
 const a=e.target.closest('[data-act]')?.dataset.act;if(!a)return;
 if(a==='demo'){demos=!demos;try{localStorage.setItem('v98-demos',demos?'1':'0')}catch(err){}if(S.cur&&!S.cur.user&&!demos)await eject();renderShelf();return}
 if(!store)return;
 const cur=CATS.find(c=>c.id===filtro);
 try{
  if(a==='nova'){const n=await ask('nova_classe.exe','Nome da classe (ex: Rock, Blues, Jazz):','');if(!n)return;
   if(CATS.some(c=>c.nome.toLowerCase()===n.toLowerCase())){hint('Já existe uma classe com esse nome.');return}
   const c=await store.addCat(n);CATS.push(c);filtro=c.id;renderShelf();hint(`Classe "${n}" criada. Discos que você adicionar agora já entram nela, e dá pra mudar a classe de qualquer disco em "Editar disco".`)}
  else if(a==='ren'&&cur){const n=await ask('renomear.exe','Novo nome da classe:',cur.nome);if(!n||n===cur.nome)return;await store.renameCat(cur.id,n);cur.nome=n;renderShelf()}
  else if(a==='del'&&cur){const ok=await ask('apagar.exe',`Apagar a classe "${cur.nome}"? Os discos continuam na estante, só ficam sem classe.`,null);if(!ok)return;
   await store.delCat(cur.id);CATS=CATS.filter(c=>c!==cur);
   for(const d of DISCS)if(d.user&&d.rec.cat===cur.id){d.rec.cat=null;if(store===local)await local.update(d.rec)}
   filtro='todos';renderShelf()}
 }catch(err){console.error(err);hint('Não consegui mexer nas classes: '+(err.code||err.message))}
});

/* ---------- buscar dados da música (iTunes Search API, grátis e sem cadastro) ---------- */
function jsonp(url){
 return new Promise((res,rej)=>{
  const cb='v98cb'+Date.now(),sc=document.createElement('script'),t=setTimeout(()=>{fim();rej(new Error('demorou demais'))},9000);
  const fim=()=>{clearTimeout(t);delete window[cb];sc.remove()};
  window[cb]=d=>{fim();res(d)};sc.onerror=()=>{fim();rej(new Error('sem conexão'))};
  sc.src=url+'&callback='+cb;document.head.appendChild(sc);
 });
}
async function itunes(term){
 const url=`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=8&country=BR`;
 try{const r=await fetch(url);if(!r.ok)throw 0;return await r.json()}catch(e){return jsonp(url)}
}
let found=[];
$('edFind').addEventListener('click',async()=>{
 const term=[$('ed-t').value,$('ed-a').value].map(x=>x.trim()).filter(Boolean).join(' ');
 const box=$('edRes');if(!term){box.innerHTML='<p>Escreva o nome da música primeiro.</p>';return}
 box.innerHTML='<p>Procurando...</p>';
 try{
  const d=await itunes(term);found=(d.results||[]).filter(x=>x.trackName);
  box.innerHTML=found.length?found.map((x,i)=>`<div class="it">${x.artworkUrl100?`<img src="${esc(x.artworkUrl100)}" alt="">`:'<span></span>'}<div><b>${esc(x.trackName)}</b><span>${esc(x.artistName||'')} · ${esc(x.collectionName||'')} · ${esc((x.releaseDate||'').slice(0,4))}</span><div class="bt"><button class="btn" type="button" data-use="${i}">Usar dados</button>${x.artworkUrl100?`<button class="btn" type="button" data-use="${i}" data-cov="1">Usar dados e capa</button>`:''}</div></div></div>`).join('')
   :'<p>Nada encontrado. Tente só o nome da música, ou nome + artista.</p>';
 }catch(err){box.innerHTML='<p>Não consegui buscar agora ('+esc(err.message)+'). Tente de novo daqui a pouco.</p>'}
});
$('edRes').addEventListener('click',async e=>{
 const b=e.target.closest('[data-use]');if(!b)return;const x=found[+b.dataset.use];if(!x)return;
 $('ed-t').value=x.trackName||$('ed-t').value;$('ed-a').value=x.artistName||'';$('ed-al').value=x.collectionName||'';$('ed-y').value=(x.releaseDate||'').slice(0,4);
 if(b.dataset.cov){
  b.textContent='Baixando capa...';
  try{const r=await fetch(x.artworkUrl100.replace(/\/\d+x\d+bb\./,'/600x600bb.'));if(!r.ok)throw 0;edPic=await r.blob();edPrev();$('edRes').innerHTML='<p>Dados e capa preenchidos. Confira e clique em Salvar.</p>'}
  catch(err){$('edRes').innerHTML='<p>Dados preenchidos, mas não consegui baixar a capa. Salve a imagem no computador e use "Escolher capa".</p>'}
 }else $('edRes').innerHTML='<p>Dados preenchidos. Confira e clique em Salvar.</p>';
});
/* ---------- login ---------- */
let me=null;
function setAuth(u,busy){
 me=u;$('authTxt').textContent=busy?'Conectando...':u?'Coleção de '+u.email:'Entre ou crie uma conta pra ver e guardar sua coleção.';
 $('authBtn').textContent=u?'Sair':'Entrar / Criar conta';$('authBtn').disabled=!!busy;
}
$('authBtn').addEventListener('click',()=>{if(me)nuvem.logout();else openLg('in')});
/* janela de login: entrar, criar conta, esqueci a senha, nova senha */
let lgMode='in';
const lgMsg=t=>$('lgMsg').textContent=t||'';
function setLg(m){
 lgMode=m;const rec=m==='rec',up=m==='up';
 $('lgTitle').textContent=rec?'nova_senha.exe':up?'criar_conta.exe':'login.exe';
 $('lgTabs').hidden=rec;$('lgTabIn').setAttribute('aria-pressed',m==='in');$('lgTabUp').setAttribute('aria-pressed',up);
 $('lgGw').hidden=rec||!nuvem.temGoogle;$('lgGoogle').textContent=up?'Criar conta com Google':'Entrar com Google';
 $('lgEw').hidden=rec;$('lg-p').autocomplete=up||rec?'new-password':'current-password';
 $('lgP2w').hidden=!(up||rec);$('lgForgot').hidden=m!=='in';
 $('lgGo').innerHTML='<b>'+(rec?'Salvar senha':up?'Criar conta':'Entrar')+'</b>';
 $('lg-p').value='';$('lg-p2').value='';lgMsg(rec?'Escolha uma senha nova pra sua conta.':'');
}
function openLg(m){setLg(m);$('lgOv').hidden=false;(m==='rec'?$('lg-p'):$('lg-e').value?$('lg-p'):$('lg-e')).focus()}
const closeLg=()=>{$('lgOv').hidden=true;$('authBtn').focus()};
$('lgX').addEventListener('click',closeLg);
$('lgOv').addEventListener('click',e=>{if(e.target===e.currentTarget)closeLg()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('lgOv').hidden)closeLg()});
$('lgTabIn').addEventListener('click',()=>setLg('in'));
$('lgTabUp').addEventListener('click',()=>setLg('up'));
function traduz(err){
 const m=String(err&&(err.message||err)||'');
 if(/invalid login credentials/i.test(m))return 'E-mail ou senha errados.';
 if(/email not confirmed/i.test(m))return 'Confirme seu e-mail primeiro: clique no link que chegou na sua caixa de entrada (confira o spam).';
 if(/already registered|already been registered/i.test(m))return 'Esse e-mail já tem conta. Use a aba Entrar.';
 if(/rate limit|too many/i.test(m))return 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.';
 if(/password should|weak/i.test(m))return 'Senha fraca: use pelo menos 6 caracteres, misturando letras e números.';
 if(/signups not allowed|signup.*disabled/i.test(m))return 'O cadastro está desligado no Supabase (Authentication > Sign In / Providers).';
 if(/provider is not enabled/i.test(m))return 'O login com Google ainda não foi ligado no Supabase.';
 if(/invalid.*email|email.*invalid/i.test(m))return 'Esse e-mail não parece válido.';
 return m||'Algo deu errado. Tente de novo.';
}
$('lgF').addEventListener('submit',async e=>{
 e.preventDefault();
 const em=$('lg-e').value.trim(),p=$('lg-p').value,p2=$('lg-p2').value,m=lgMode;
 if(m!=='rec'&&!/^\S+@\S+\.\S+$/.test(em)){lgMsg('Digite seu e-mail.');$('lg-e').focus();return}
 if(p.length<6){lgMsg('A senha precisa ter pelo menos 6 caracteres.');$('lg-p').focus();return}
 if(m!=='in'&&p!==p2){lgMsg('As duas senhas não são iguais.');$('lg-p2').focus();return}
 $('lgGo').disabled=true;lgMsg(m==='up'?'Criando conta...':m==='rec'?'Salvando...':'Entrando...');
 try{
  if(m==='in'){await nuvem.entrar(em,p);closeLg()}
  else if(m==='up'){
   const r=await nuvem.cadastrar(em,p);
   if(r.jaExiste){lgMsg('Esse e-mail já tem conta. Use a aba Entrar (ou "Esqueci a senha").')}
   else if(r.confirmar){setLg('in');lgMsg('Conta criada! Mandamos um e-mail de confirmação pra '+em+'. Clique no link e depois entre aqui com sua senha.')}
   else closeLg();
  }else{await nuvem.novaSenha(p);closeLg();hint('Senha trocada! Da próxima vez, entre com ela.')}
 }catch(err){console.error(err);lgMsg(traduz(err))}
 $('lgGo').disabled=false;
});
$('lgForgot').addEventListener('click',async()=>{
 const em=$('lg-e').value.trim();if(!/^\S+@\S+\.\S+$/.test(em)){lgMsg('Digite seu e-mail no campo acima e clique de novo em "Esqueci a senha".');$('lg-e').focus();return}
 try{await nuvem.esqueci(em);lgMsg('Se esse e-mail tiver conta, chegou um link pra criar uma senha nova. Confira o spam.')}catch(err){lgMsg(traduz(err))}
});
$('lgGoogle').addEventListener('click',async()=>{lgMsg('Abrindo o Google...');try{await nuvem.google()}catch(err){lgMsg(traduz(err))}});
async function boot(){
 if(!nuvem.enabled){store=local;CATS=await local.cats();FITAS=await local.fitas();loadColl(await local.list());loadBook();return}
 $('auth').hidden=false;setAuth(null,true);
 {const q=new URLSearchParams(location.hash.slice(1)+'&'+location.search.slice(1)),er=q.get('error_description');if(er){hint('Não deu pra entrar: '+traduz(er.replace(/\+/g,' ')));history.replaceState(null,'',location.pathname)}}
 try{
  nuvem.onRecovery(()=>openLg('rec'));
  await nuvem.onUser(async u=>{
   setAuth(u);
   if(!u){store=null;CATS=[];FITAS=[];loadColl([]);return}
   try{const recs=await nuvem.list();store=nuvem;CATS=await nuvem.cats();FITAS=await nuvem.fitas().catch(e=>{console.error(e);return[]});loadColl(recs)}
   catch(e){console.error(e);store=null;loadColl([]);hint('Você entrou, mas essa conta ainda não tem estante liberada. Se você é o dono do site, confira a lista de e-mails no Supabase (veja o COMO-ATUALIZAR).')}
  });
 }catch(e){console.error(e);$('auth').hidden=true;hint('Não consegui conectar ao Supabase. Confira o arquivo js/config.js. Por enquanto a coleção fica neste navegador.');store=local;CATS=await local.cats();FITAS=await local.fitas();loadColl(await local.list())}
 loadBook();
}
/* ---------- extras 90s ---------- */
$('rave').addEventListener('click',e=>{const on=document.body.classList.toggle('rave');e.currentTarget.setAttribute('aria-pressed',on)});
{let n=1;try{n=+(localStorage.getItem('v98-hits')||0)+1;localStorage.setItem('v98-hits',n)}catch(e){}
 $('odo').innerHTML=String(n).padStart(6,'0').split('').map(c=>`<span>${c}</span>`).join('')}
const SAMPLE=[{n:'xXx_Roqueira_xXx',m:'Amei o site!!! Passa no meu também, tem MIDI de fundo e gif de fogo',d:'12/03/1998'},{n:'Carlão do Fliperama',m:'A Pista Neon tocou no meu walkman o dia inteiro. Valeu!',d:'02/03/1998'},{n:'Ju_Disquete',m:'Como faz esse letreiro que anda??? me ensina por e-mail',d:'27/02/1998'}];
let book=[];
const gbLocal=()=>{try{return JSON.parse(localStorage.getItem('v98-gb')||'[]')}catch(e){return[]}};
const drawBook=()=>{$('ent').innerHTML=[...book,...SAMPLE].map(e=>`<article><b>${esc(e.n)}</b><small>${esc(e.d)}</small><p>${esc(e.m)}</p></article>`).join('')};
drawBook();
async function loadBook(){
 if(nuvem.enabled){try{book=await nuvem.recados();$('gbNote').textContent='Os três últimos recados são de exemplo. Os outros ficam no Supabase e qualquer visitante vê.'}catch(e){console.error(e);book=gbLocal()}}
 else book=gbLocal();
 drawBook();
}
$('gbf').addEventListener('submit',async e=>{e.preventDefault();const n=$('gb-name').value.trim(),m=$('gb-msg').value.trim();if(!n||!m)return;
 if(nuvem.enabled){try{await nuvem.recadar(n,m)}catch(err){hint('Não consegui assinar o livro: '+(err.code||err.message));return}}
 book.unshift({n,m,d:new Date().toLocaleDateString('pt-BR')});
 if(!nuvem.enabled)try{localStorage.setItem('v98-gb',JSON.stringify(book))}catch(err){}
 drawBook();e.target.reset()});
if(!reduce){let lt=0;const cols=['#ffe14d','#ff2fa8','#00e5ff','#b6ff00','#fff'];
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.timeStamp-lt<40)return;lt=e.timeStamp;
  const s=document.createElement('span');s.textContent='✦';s.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;color:${cols[Math.random()*5|0]};pointer-events:none;z-index:70;font-size:${10+Math.random()*10}px;text-shadow:0 0 6px currentColor`;
  document.body.appendChild(s);s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${-50+(Math.random()*40-20)}%,${80+Math.random()*60}%) scale(.2) rotate(180deg)`,opacity:0}],{duration:800,easing:'ease-out'}).onfinish=()=>s.remove()})}
/* ===================== EXTRAS: fila, fitas, busca, EQ, lote, temas, app ===================== */
const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const fmtMB=b=>b<1048576?Math.round(b/1024)+' KB':(b/1048576).toFixed(b<1e8?1:0).replace('.',',')+' MB';
function bate(d){const q=norm($('busca').value.trim());if(!q||d.id==='home')return true;return norm([d.t,d.a,d.g,d.y].join(' ')).includes(q)}
function ordenados(){
 const vis=DISCS.filter(visivel),demo=vis.filter(d=>!d.user&&d.id!=='home'),mine=vis.filter(d=>d.user),home=vis.filter(d=>d.id==='home');
 const f=FITAS.find(x=>'fita:'+x.id===filtro),cmp=(a,b)=>String(a||'').localeCompare(String(b||''),'pt',{sensitivity:'base'});
 if(f)mine.sort((a,b)=>f.faixas.indexOf(a.id)-f.faixas.indexOf(b.id));
 else{const o=$('ordem').value;
  if(o==='recentes')mine.reverse();
  else if(o==='artista')mine.sort((a,b)=>cmp(a.a,b.a)||cmp(a.t,b.t));
  else if(o==='musica')mine.sort((a,b)=>cmp(a.t,b.t));
  else if(o==='ano')mine.sort((a,b)=>cmp(a.y||'9999',b.y||'9999')||cmp(a.t,b.t));}
 return[...demo,...mine,...home];
}
/* ---- fitas K7 ---- */
function renderFitas(){
 const bar=$('fitasBar'),cur=FITAS.find(f=>'fita:'+f.id===filtro);
 $('ordem').disabled=!!cur;
 if(!store&&!FITAS.length){bar.innerHTML='';return}
 bar.innerHTML='<span class="tlabel">Fitas K7:</span>'+FITAS.map(f=>`<button class="btn k7" data-fita="${esc(f.id)}" aria-pressed="${'fita:'+f.id===filtro}">${esc(f.nome)} (${f.faixas.filter(id=>byId(id)).length})</button>`).join('')
  +(store?'<button class="btn" data-fact="nova">+ Nova fita</button>':'')
  +(cur?`<button class="mini" data-fact="tocar">tocar a fita</button>`+(store?`<button class="mini" data-fact="ren">renomear “${esc(cur.nome)}”</button><button class="mini" data-fact="del">apagar fita</button>`:''):'');
}
$('fitasBar').addEventListener('click',async e=>{
 const t=e.target.closest('[data-fita]');if(t){const id='fita:'+t.dataset.fita;filtro=filtro===id?'todos':id;renderShelf();return}
 const a=e.target.closest('[data-fact]')?.dataset.fact;if(!a)return;
 const cur=FITAS.find(f=>'fita:'+f.id===filtro);
 try{
  if(a==='nova'){const n=await ask('nova_fita.exe','Nome da fita (ex: Domingo de blues, Pra dirigir):','');if(!n)return;
   const f=await store.addFita(n);f.faixas=f.faixas||[];FITAS.push(f);filtro='fita:'+f.id;renderShelf();
   hint(`Fita "${n}" criada. Pra gravar músicas nela, abra "Editar disco" em cada música e marque a fita.`)}
  else if(a==='tocar'&&cur){const l=ordenados().filter(d=>d.user);if(!l.length){hint('Essa fita ainda está vazia.');return}tocar(l[0],'fly')}
  else if(a==='ren'&&cur){const n=await ask('renomear.exe','Novo nome da fita:',cur.nome);if(!n||n===cur.nome)return;await store.renameFita(cur.id,n);cur.nome=n;renderShelf()}
  else if(a==='del'&&cur){const ok=await ask('apagar.exe',`Apagar a fita "${cur.nome}"? As músicas continuam na estante.`,null);if(!ok)return;await store.delFita(cur.id);FITAS=FITAS.filter(f=>f!==cur);filtro='todos';renderShelf()}
 }catch(err){console.error(err);hint('Não consegui mexer nas fitas: '+(err.code||err.message))}
});
/* ---- fila: próxima, anterior, aleatório, repetir ---- */
function fila(){const vis=ordenados().filter(d=>d.id!=='home');if(!S.cur)return vis;const same=vis.filter(d=>!!d.user===!!S.cur.user);return same.length?same:vis}
function proxima(auto){
 const l=fila();if(!l.length)return null;
 if(S.shuf&&l.length>1){let d;do{d=l[Math.random()*l.length|0]}while(d===S.cur);return d}
 const i=l.indexOf(S.cur);if(i+1<l.length)return l[i+1];
 return(!auto||S.rep==='todas')?l[0]:null;
}
function anterior(){const l=fila();if(!l.length)return null;const i=l.indexOf(S.cur);return l[i<0?0:(i-1+l.length)%l.length]}
async function virar(meio){
 const g=$('rec');g.style.transformBox='fill-box';g.style.transformOrigin='50% 50%';
 try{await g.animate([{transform:'scaleX(1)'},{transform:'scaleX(.03)'}],{duration:260,easing:'ease-in'}).finished}catch(e){}
 meio();
 try{await g.animate([{transform:'scaleX(.03)'},{transform:'scaleX(1)'}],{duration:260,easing:'ease-out'}).finished}catch(e){}
}
async function tocar(d,how){
 if(!d||d.id==='home'||S.busy)return;ensure();S.busy=true;
 if(S.cur&&S.playing){S.playing=false;S.token++;if(S.mode==='mp3')audio.pause();if(S.mode==='syn')synthStop();cg.gain.setTargetAtTime(0,ctx.currentTime,.05);S.mode=null}
 const el=$('s-'+d.id)?.querySelector('.sl-btn');
 const trocar=()=>{S.cur=d;S.elapsed=0;S.pos={bar:0,step:0};audio.removeAttribute('src');S.loaded=null;setLabel(d);setNow(d);markShelf();lcd();barra()};
 if(how==='flip'&&S.cur&&!reduce){S.side=S.side==='B'?'A':'B';await virar(trocar)}
 else{S.side='A';if(S.cur){showRec(0);await sleep(250)}trocar();if(el&&!reduce)await fly(el,d)}
 showRec(1);S.busy=false;start();
}
function acabou(){
 if(S.rep==='uma'){audio.currentTime=0;fadeIn();audio.play().catch(()=>{});return}
 const d=proxima(true);
 if(d){hint('Virando o disco: '+d.t);tocar(d,'flip')}
 else{stop();S.elapsed=0;hint('Fim da fila. Aperte START pra ouvir de novo, ou ligue "Repetir: todas".')}
}
/* ---- fade entre músicas ---- */
function fadeIn(){
 S.fadingOut=false;if(!tg||!ctx)return;const n=ctx.currentTime;tg.gain.cancelScheduledValues(n);
 if(S.fade){tg.gain.setValueAtTime(.0001,n);tg.gain.exponentialRampToValueAtTime(1,n+2.5)}else tg.gain.setValueAtTime(1,n);
}
audio.addEventListener('timeupdate',()=>{
 if(S.fade&&S.playing&&S.mode==='mp3'&&tg&&audio.duration>8&&!S.fadingOut&&!S.seeking){
  const rest=audio.duration-audio.currentTime;
  if(rest<2.6){S.fadingOut=true;const n=ctx.currentTime;tg.gain.cancelScheduledValues(n);tg.gain.setValueAtTime(Math.max(.0001,tg.gain.value),n);tg.gain.linearRampToValueAtTime(.0001,n+Math.max(.3,rest))}
 }
 posicao();
});
/* ---- barra de progresso e braço ---- */
const sk=$('seek');
function barra(){
 const d=S.cur,ok=!!(d&&d.url&&audio.duration&&S.loaded===d.url);
 sk.disabled=!ok;if(!S.seeking)sk.value=ok?Math.round(audio.currentTime/audio.duration*1000):0;
 $('ldur').textContent=d?(d.url?(ok?mmss(audio.duration):'--:--'):'∞'):'--:--';
}
function pular(p){
 if(!audio.duration)return;audio.currentTime=Math.max(0,Math.min(audio.duration-.5,p*audio.duration));S.elapsed=audio.currentTime;
 S.fadingOut=false;if(tg&&ctx){const n=ctx.currentTime;tg.gain.cancelScheduledValues(n);tg.gain.setValueAtTime(1,n)}
 S.seeking=false;$('ltime').textContent=mmss(S.elapsed);barra();posicao();
}
sk.addEventListener('input',()=>{S.seeking=true;if(audio.duration)$('ltime').textContent=mmss(sk.value/1000*audio.duration)});
sk.addEventListener('change',()=>pular(sk.value/1000));
function braco(e){
 if(!S.cur||!S.cur.url||!S.playing||!audio.duration)return false;
 const p=pt(e),th=S.arm*Math.PI/180,nx=332-212*Math.sin(th),ny=42+212*Math.cos(th);
 if(Math.hypot(p.x-nx,p.y-ny)>28)return false;
 S.armDrag=true;tt.setPointerCapture(e.pointerId);e.preventDefault();hint('Solte o braço onde quiser que a música continue.');return true;
}
tt.addEventListener('pointermove',e=>{
 if(!S.armDrag)return;const p=pt(e),th=Math.atan2(332-p.x,p.y-42)*180/Math.PI;
 S.armT=S.arm=Math.max(28,Math.min(42,th));$('ltime').textContent=mmss((S.armT-28)/14*audio.duration);
});
const soltaBraco=()=>{if(!S.armDrag)return;S.armDrag=false;pular((S.armT-28)/14);hint('Pronto! Arraste o braço de novo pra pular pra outra parte.')};
tt.addEventListener('pointerup',soltaBraco);tt.addEventListener('pointercancel',soltaBraco);
/* ---- teclas de mídia e tela de bloqueio ---- */
function sessao(d){
 if(!('mediaSession' in navigator))return;
 try{navigator.mediaSession.metadata=new MediaMetadata({title:d.t,artist:d.a,album:d.g&&d.g!=='Sua coleção'?d.g:'Vitrola 98',
  artwork:d.img?[{src:d.img,sizes:'600x600',type:'image/jpeg'}]:[{src:'icons/icon-512.png',sizes:'512x512',type:'image/png'}]});
  navigator.mediaSession.playbackState='playing'}catch(e){}
}
function posicao(){
 if(!('mediaSession' in navigator)||!audio.duration||S.mode!=='mp3')return;
 try{navigator.mediaSession.setPositionState({duration:audio.duration,playbackRate:audio.playbackRate||1,position:Math.min(audio.currentTime,audio.duration)})}catch(e){}
}
/* ---- equalizador ---- */
const BANDAS=[[60,'lowshelf','60'],[230,'peaking','230'],[910,'peaking','910'],[3600,'peaking','3,6k'],[14000,'highshelf','14k']];
const PRESETS={'Normal':[0,0,0,0,0],'Rock':[5,2,-2,3,5],'Blues':[4,2,0,1,2],'Jazz':[3,1,2,2,3],'Pop':[-1,2,4,2,-1],'Grave turbinado':[8,4,0,0,0],'Voz em destaque':[-2,0,4,3,0],'Rádio AM':[-12,-3,6,-3,-12]};
let EQV=[0,0,0,0,0],eqN=[];
try{const v=JSON.parse(localStorage.getItem('v98-eq')||'null');if(Array.isArray(v)&&v.length===5)EQV=v.map(Number)}catch(e){}
function buildEq(a,b){
 eqN=BANDAS.map(([fq,t],i)=>{const f=ctx.createBiquadFilter();f.type=t;f.frequency.value=fq;f.Q.value=1;f.gain.value=EQV[i];return f});
 let n=a;for(const f of eqN){n.connect(f);n=f}n.connect(b);
}
function eqSet(i,v,salvar=true){EQV[i]=v;if(eqN[i]&&ctx)eqN[i].gain.setTargetAtTime(v,ctx.currentTime,.02);if(salvar)try{localStorage.setItem('v98-eq',JSON.stringify(EQV))}catch(e){}}
function eqUI(){
 $('bands').innerHTML=BANDAS.map(([,,lab],i)=>`<label><span id="eqv${i}">${EQV[i]>0?'+':''}${EQV[i]}</span><input type="range" min="-12" max="12" step="1" value="${EQV[i]}" data-b="${i}" aria-label="Faixa de ${lab} hertz"><span>${lab}</span></label>`).join('');
 const nome=Object.keys(PRESETS).find(k=>PRESETS[k].every((x,i)=>x===EQV[i]));
 $('eqPre').innerHTML=Object.keys(PRESETS).map(k=>`<option>${k}</option>`).join('')+'<option value="" disabled>Personalizado</option>';
 $('eqPre').value=nome||'';
}
/* ---- completar dados em lote ---- */
let loteTok=0,loteRes=[];
async function abrirLote(){
 const lista=DISCS.filter(d=>d.user&&(!d.rec.a||!d.rec.al||!d.rec.y));
 $('loteList').innerHTML='';$('loteGo').disabled=true;loteRes=[];$('loteOv').hidden=false;
 if(!lista.length){$('loteMsg').textContent='Todos os seus discos já têm artista, álbum e ano. Pra corrigir um só, use "Editar disco".';return}
 const tok=++loteTok;let achou=0;
 for(const[i,d]of lista.entries()){
  $('loteMsg').textContent=`Procurando ${i+1} de ${lista.length}: ${d.t}...`;
  let x=null;try{const r=await itunes([d.t,d.rec.a].filter(Boolean).join(' '));x=(r.results||[]).find(z=>z.trackName)||null}catch(e){}
  if(tok!==loteTok)return;
  loteRes.push({d,x});if(x)achou++;
  const row=document.createElement('label');row.className='row2';
  row.innerHTML=x?`<input type="checkbox" data-l="${loteRes.length-1}" checked><span><b>${esc(d.t)}</b><small class="ok">→ ${esc(x.trackName)} · ${esc(x.artistName||'')} · ${esc(x.collectionName||'')} · ${esc((x.releaseDate||'').slice(0,4))}</small></span>`
   :`<input type="checkbox" disabled><span><b>${esc(d.t)}</b><small class="no">nada encontrado: tente "Editar disco" e escreva o nome do artista junto</small></span>`;
  $('loteList').appendChild(row);
  if(i<lista.length-1)await sleep(1500);
  if(tok!==loteTok)return;
 }
 $('loteMsg').textContent=achou?`Pronto: ${achou} de ${lista.length} com sugestão. Desmarque as erradas e clique em "Aplicar marcados".`:'Não achei sugestões. Tente "Editar disco" com o nome do artista junto.';
 $('loteGo').disabled=!achou;
}
const fecharLote=()=>{loteTok++;$('loteOv').hidden=true};
$('loteX').addEventListener('click',fecharLote);$('loteNo').addEventListener('click',fecharLote);
$('loteOv').addEventListener('click',e=>{if(e.target===e.currentTarget)fecharLote()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('loteOv').hidden)fecharLote()});
$('loteF').addEventListener('submit',async e=>{
 e.preventDefault();if(!store)return;
 const marc=[...$('loteList').querySelectorAll('input[data-l]:checked')].map(i=>loteRes[+i.dataset.l]).filter(z=>z&&z.x);
 if(!marc.length)return;$('loteGo').disabled=true;const nome=$('loteNome').checked,capa=$('loteCapa').checked;let feitos=0;
 for(const{d,x}of marc){
  $('loteMsg').textContent=`Salvando ${feitos+1} de ${marc.length}: ${x.trackName}...`;
  const r=d.rec;if(nome&&x.trackName)r.t=x.trackName;r.a=x.artistName||r.a;r.al=x.collectionName||r.al;r.y=(x.releaseDate||'').slice(0,4)||r.y;
  let mudou=false;
  if(capa&&!d.img&&x.artworkUrl100){try{const rs=await fetch(x.artworkUrl100.replace(/\/\d+x\d+bb\./,'/600x600bb.'));if(rs.ok){r.pic=await shrink(await rs.blob());mudou=true}}catch(err){}}
  try{await store.update(r,mudou)}catch(err){console.error(err);$('loteMsg').textContent='Não consegui salvar "'+r.t+'": '+(err.code||err.message);$('loteGo').disabled=false;return}
  const old=d.img,n=mkDisc(r);if(n.url!==d.url)freeUrl(n.url);n.url=d.url;if(!mudou){if(n.img!==old)freeUrl(n.img);n.img=old}else freeUrl(old);
  Object.assign(d,n);feitos++;
 }
 renderShelf();medir();if(S.cur&&marc.some(z=>z.d===S.cur)){setLabel(S.cur);setNow(S.cur)}
 fecharLote();hint(`${feitos} disco${feitos>1?'s':''} atualizado${feitos>1?'s':''} ${where()}.`);
});
/* ---- espaço usado ---- */
async function medir(){
 const el=$('espaco');if(!store||!DISCS.some(d=>d.user)){el.hidden=true;return}
 try{
  const b=await store.espaco();el.hidden=false;
  if(store===local){$('espacoBar').style.width='0';$('espacoTxt').textContent=fmtMB(b)+' guardados neste navegador';el.classList.remove('warn')}
  else{const pc=Math.min(100,b/1073741824*100);$('espacoBar').style.width=pc.toFixed(1)+'%';el.classList.toggle('warn',pc>80);
   $('espacoTxt').textContent=`${fmtMB(b)} de 1 GB usados`+(pc>80?' · quase cheio!':'')}
 }catch(e){console.error(e);el.hidden=true}
}
/* ---- inicialização dos extras ---- */
function iniciarExtras(){
 try{const p=JSON.parse(localStorage.getItem('v98-play')||'{}');S.shuf=!!p.shuf;S.rep=p.rep||'nao';S.fade=!!p.fade}catch(e){S.rep='nao'}
 const salvaPlay=()=>{try{localStorage.setItem('v98-play',JSON.stringify({shuf:S.shuf,rep:S.rep,fade:S.fade}))}catch(e){}};
 const pinta=()=>{$('bShuf').setAttribute('aria-pressed',S.shuf);$('bFade').setAttribute('aria-pressed',S.fade);$('bRep').textContent='Repetir: '+({nao:'não',todas:'todas',uma:'esta'})[S.rep]};pinta();
 $('bShuf').addEventListener('click',()=>{S.shuf=!S.shuf;pinta();salvaPlay()});
 $('bFade').addEventListener('click',()=>{S.fade=!S.fade;pinta();salvaPlay();hint(S.fade?'Fade ligado: cada música termina sumindo e a próxima entra devagar.':'Fade desligado.')});
 $('bRep').addEventListener('click',()=>{S.rep={nao:'todas',todas:'uma',uma:'nao'}[S.rep];pinta();salvaPlay()});
 $('bNext').addEventListener('click',()=>{if(!S.cur){const l=fila();if(l.length)tocar(l[0],'fly');return}const d=proxima(false);if(d)tocar(d,'flip')});
 $('bPrev').addEventListener('click',()=>{if(!S.cur)return;if(S.mode==='mp3'&&audio.currentTime>3){pular(0);return}const d=anterior();if(d)tocar(d,'flip')});
 $('busca').addEventListener('input',()=>renderShelf());
 $('ordem').addEventListener('change',()=>{try{localStorage.setItem('v98-ordem',$('ordem').value)}catch(e){}renderShelf()});
 try{const o=localStorage.getItem('v98-ordem');if(o)$('ordem').value=o}catch(e){}
 $('bLote').addEventListener('click',abrirLote);
 eqUI();
 $('bands').addEventListener('input',e=>{const i=+e.target.dataset.b;if(isNaN(i))return;const v=+e.target.value;eqSet(i,v);$('eqv'+i).textContent=(v>0?'+':'')+v;const nome=Object.keys(PRESETS).find(k=>PRESETS[k].every((x,j)=>x===EQV[j]));$('eqPre').value=nome||''});
 $('eqPre').addEventListener('change',()=>{const p=PRESETS[$('eqPre').value];if(!p)return;p.forEach((v,i)=>eqSet(i,v,false));try{localStorage.setItem('v98-eq',JSON.stringify(EQV))}catch(e){}eqUI()});
 try{const sk=localStorage.getItem('v98-skin')||'';$('skin').value=sk;if(sk)document.body.dataset.skin=sk}catch(e){}
 $('skin').addEventListener('change',()=>{const v=$('skin').value;if(v)document.body.dataset.skin=v;else delete document.body.dataset.skin;try{localStorage.setItem('v98-skin',v)}catch(e){}});
 if('mediaSession' in navigator){const ms=navigator.mediaSession,h=(a,f)=>{try{ms.setActionHandler(a,f)}catch(e){}};
  h('play',()=>{if(S.cur&&!S.playing)start()});h('pause',()=>{if(S.playing)stop()});
  h('nexttrack',()=>$('bNext').click());h('previoustrack',()=>$('bPrev').click());
  h('seekto',d=>{if(audio.duration&&d.seekTime!=null)pular(d.seekTime/audio.duration)});
  h('seekbackward',d=>{if(audio.duration)pular((audio.currentTime-(d.seekOffset||10))/audio.duration)});
  h('seekforward',d=>{if(audio.duration)pular((audio.currentTime+(d.seekOffset||10))/audio.duration)});}
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable]')||document.querySelector('.ov:not([hidden])'))return;
  if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();$('bStart').click()}
  else if(e.key==='ArrowRight'&&audio.duration&&S.mode==='mp3'){e.preventDefault();pular((audio.currentTime+10)/audio.duration)}
  else if(e.key==='ArrowLeft'&&audio.duration&&S.mode==='mp3'){e.preventDefault();pular((audio.currentTime-10)/audio.duration)}
  else if(e.key==='n'||e.key==='N')$('bNext').click();
  else if(e.key==='p'||e.key==='P')$('bPrev').click();
 });
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw',e));
 let pedido=null;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedido=e;$('bInstall').hidden=false});
 addEventListener('appinstalled',()=>{$('bInstall').hidden=true;hint('Vitrola 98 instalada! Procure o ícone no seu computador ou celular.')});
 $('bInstall').addEventListener('click',async()=>{if(!pedido)return;pedido.prompt();try{await pedido.userChoice}catch(e){}pedido=null;$('bInstall').hidden=true});
 if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone)$('iosTip').hidden=false;
 barra();
}
renderShelf();setRate(1);lcd();boot();iniciarExtras();
}
