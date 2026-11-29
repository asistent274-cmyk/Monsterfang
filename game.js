window.__mf=1;
const SP=[
{n:'Flämmling',t:'F',c:'#ff7a45',h:18,f:'flame'},
{n:'Glutzahn',t:'F',c:'#e5383b',h:24,f:'horn'},
{n:'Tropfi',t:'W',c:'#4cc9f0',h:20,f:'drop'},
{n:'Wellbär',t:'W',c:'#4361ee',h:26,f:'ears'},
{n:'Blattu',t:'P',c:'#7fd36b',h:20,f:'leaf'},
{n:'Moosbock',t:'P',c:'#2d9a5b',h:26,f:'horn'},
{n:'Funkel',t:'E',c:'#ffd23f',h:18,f:'bolt'},
{n:'Blitzkralle',t:'E',c:'#9b5de5',h:24,f:'claw'},
{n:'Felsling',t:'G',c:'#8d7b68',h:28,f:'rock'},
{n:'Sandwurm',t:'G',c:'#e0b565',h:22,f:'worm'},
{n:'Solaris',t:'F',c:'#ffb703',h:34,f:'mane',r:'Legendär'},
{n:'Tidalon',t:'W',c:'#00b4d8',h:34,f:'fins',r:'Legendär'},
{n:'Mythra',t:'E',c:'#c77dff',h:30,f:'halo',r:'Mythisch'},
{n:'Omegon',t:'G',c:'#3d405b',h:40,f:'crystal',r:'Mythisch'},
{n:'Omnion',t:'N',c:'#eaf4ff',h:1000000,f:'cosmos',r:'Ur-Mythisch'}];
const TN={F:'Feuer',W:'Wasser',P:'Pflanze',E:'Elektro',G:'Erde',N:'Normal',I:'Eis',Y:'Gift',K:'Kampf',L:'Flug',S:'Stahl',D:'Dunkel',M:'Fee',C:'Psycho',H:'Geist',A:'Drache'};
const EV=[['Flämmling','Flammwolf','Flammdrache'],['Glutzahn','Glutbulle','Glutkoloss'],['Tropfi','Quellgeist','Flutwesen'],['Wellbär','Brandungsbär','Sturmbär'],['Blattu','Blütling','Waldwächter'],['Moosbock','Moosriese','Urzeitbock'],['Funkel','Donnerfunk','Sturmblitz'],['Blitzkralle','Donnerkralle','Gewitterkönig'],['Felsling','Felsgolem','Bergkoloss'],['Sandwurm','Dünenwurm','Wüstenschlange'],['Solaris','Sonnenkönig','Sonnengott'],['Tidalon','Tidalon Prime','Meereskaiser'],['Mythra','Mythra Prime','Himmelsgeist'],['Omegon','Omegon Prime','Weltenwächter'],['Omnion','Omnion Prime','Omnion Ultima']];
const BD=[[30,34],[40,26],[36,30],[40,32],[28,32],[38,28],[24,26],[34,36],[42,34],[44,18],[40,36],[34,32],[28,30],[46,34],[48,40]];
/* Formen: Gewöhnlich 5, Legendär 15, Mythisch 25, Omnion 100 */
const NF=s=>s===14?100:SP[s].r==='Mythisch'?25:SP[s].r?15:5,MAXL=m=>m.s===14?1e6:1000;
const FT=(s,f)=>{if(f<=0)return 0;if(s===14)return f*1e4;if(f===1)return 8;if(f===2)return 16;const n=NF(s),top=n===5?100:n===15?400:700;return Math.round(16+(f-2)/(n-3)*(top-16))};
const fOf=(s,l)=>{let f=0;const n=NF(s);while(f<n-1&&l>=FT(s,f+1))f++;return f};
const vf=m=>(m.f||0)/(NF(m.s)-1)*2;
const ROM=n=>{let r='';[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].forEach(q=>{while(n>=q[0]){r+=q[1];n-=q[0]}});return r};
const EA=['Licht','Schatten','Sturm','Glut','Frost','Stern','Mond','Donner','Nebel','Kristall'],EB=['späher','jäger','wächter','herold','fürst','bezwinger','herr','kaiser','gott','ahn'];
const fname=(s,f)=>{if(EV[s][f])return EV[s][f];const k=f-3;return EV[s][2]+' '+EA[k%10]+EB[Math.min(9,Math.floor(k/10))]};
const nm=m=>fname(m.s,m.f||0);
const BS=[[2,0,3],[3,2,0],[1,0,4],[0,3,-1],[0,1,2],[1,3,-2],[0,0,5],[4,0,3],[2,5,-3],[3,1,1],[5,3,4],[4,5,2],[6,2,6],[6,6,0],[0,0,0]];
const pw=m=>m.s===14?1e6*m.l:5+m.l*2+BS[m.s][0]+(m.a||0)+(m.f||0)*3;
const df=m=>m.s===14?1e6*m.l:2+Math.floor(m.l*1.2)+BS[m.s][1]+(m.d||0)+(m.f||0)*2;
const sp=m=>m.s===14?1e6*m.l:5+m.l+BS[m.s][2]+(m.v||0)+(m.f||0)*2;
const BEAT={F:'PIS',W:'FG',P:'WG',E:'WL',G:'FEYS',N:'',I:'PLAG',Y:'PM',K:'NIDS',L:'PK',S:'IM',D:'CH',M:'AKD',C:'KY',H:'CH',A:'A'};
SP.forEach(p=>p.ts=[p.t]);[0,1,4].forEach(i=>SP[i].tl=1);[1,5].forEach(i=>SP[i].pt=1);
/* 3000 Monster: 15 handgemachte + generierte */
const NT=3000,TK='FWPEGNIYKLSDMCHA',TH={F:15,W:195,P:105,E:50,G:35,N:230,I:190,Y:285,K:15,L:225,S:215,D:255,M:325,C:300,H:265,A:235};
const FC=['flame','horn','drop','ears','leaf','bolt','claw','rock','worm','fins','crystal'],FR=['mane','fins','halo','crystal'];
const S1=['Fl','Gl','Tr','Wel','Bl','Moo','Fun','Bli','Fel','Sand','Kra','Zi','Dra','Nor','Vel','Mu','Pi','Ska','Lum','Tor','Ru','Sy','Gro','Qui','Ha','Ke','Ba','Ni','Or','Ze'],S2=['ra','mi','ko','lu','ne','ta','vo','shi','dor','gen','mor','fi','lo','ba','zu','ri','ka','po','xe','wi'],S3=['x','n','s','lin','fox','bär','zahn','ling','kin','ron','tus','mon','dix','rex','eon','ix'];
const COM=[0,1,2,3,4,5,6,7,8,9],LEG=[10,11],MYT=[12,13],USED=new Set(EV.flat());
(function(){let z=12345;const r=n=>{z=(z*1664525+1013904223)>>>0;return Math.floor(z/4294967296*n)};
for(let i=15;i<NT;i++){let n,g=0;do{n=S1[r(30)]+S2[r(20)]+S3[r(16)];if(++g>40)n+=r(99)}while(USED.has(n)||USED.has(n+'ar'));USED.add(n);USED.add(n+'ar');USED.add(n+'agon');
const rr=i%61===0?'Mythisch':i%23===0?'Legendär':null,t1=TK[r(16)],ts=[t1];if(r(100)<45){let t2;do t2=TK[r(16)];while(t2===t1);ts.push(t2)}
const hu=(TH[t1]+r(40)-20+360)%360,c=`hsl(${hu},${55+r(25)}%,${48+r(14)}%)`;
const p={n,t:t1,ts,c,h:rr?32+r(10):16+r(16),f:(rr?FR:FC)[r(rr?4:11)],bl:`hsl(${hu},60%,88%)`,tl:r(3)===0,pt:r(4)===0};if(rr)p.r=rr;
SP.push(p);BD.push(rr?[34+r(14),30+r(10)]:[24+r(24),18+r(24)]);BS.push(rr?[3+r(4),2+r(4),r(5)]:[r(7)-1,r(6)-1,r(7)-3]);EV.push([n,n+'ar',n+'agon']);
(rr==='Mythisch'?MYT:rr?LEG:COM).push(i)}})();
const pick=()=>COM[Math.floor(Math.random()*Math.min(COM.length,10+(S.fl||1)*6))];
const tys=s=>SP[s].ts.map(t=>TN[t]).join('/');
const BEL2=['#ffd9a8','#ffc2c2','#d8f4ff','#f3e2c8','#eaffd0','#c9e8c0','#fff3a8','#e3d1ff','#c9bfb4','#f6e3b0','#ffe8b0','#cdf4ff','#f1e2ff','#d9d2c0','#ffffff'],bel2=s=>BEL2[s]||SP[s].bl;
let S={team:[],box:0},B=null,msg='';
/* Google-Anmeldung: trage hier deine OAuth-Client-ID ein (siehe Anleitung) */
const CLIENT_ID='DEINE_CLIENT_ID.apps.googleusercontent.com';
let GU=null;try{GU=JSON.parse(localStorage.getItem('mf1u')||'null')}catch(e){}
const SK=()=>GU?'mf1_g_'+GU.id:'mf1';
function norm(){S.bank=S.bank||[];S.coins=S.coins||0;S.inv=S.inv||{ball:5,sball:0,pot:0,spot:0};S.fl=S.fl||1;S.mx=S.mx||1;S.ch=S.ch||0;S.tn=S.tn||{r:1};S.th=S.th||'std';S.ths=S.ths||{};S.ths.std=1;S.rd=S.rd||{};S.dex=S.dex||{};(S.team||[]).concat(S.bank).forEach(m=>{m.f=fOf(m.s,m.l);if(!S.dex[m.s])S.dex[m.s]={d:m.cd||0,p:m.cp||'unbekannt',l:m.l,n:1}})}
function loadS(){let s=null;try{s=JSON.parse(localStorage.getItem(SK())||'null')}catch(e){}S=s||{team:[],box:0};norm()}
loadS();
const save=()=>{try{localStorage.setItem(SK(),JSON.stringify(S))}catch(e){}};
const rnd=n=>Math.floor(Math.random()*n);
const mx=m=>m.s===14?1e6*m.l:SP[m.s].h+m.l*4+(m.g||0)*2+(m.f||0)*10;
const mk=(s,l)=>{const m={s,l,a:rnd(4),d:rnd(4),v:rnd(4),g:rnd(4),k:rnd(6),xp:0};m.f=fOf(s,l);m.hp=mx(m);return m};

const ARC=s=>s<15?[0,6,5,6,0,6,0,0,6,2,3,5,1,6,3][s]:((s*2654435761)>>>0)%7;
const HA=[[24,0],[16,-14],[20,-21],[26,-6],[22,6],[12,5],[0,-18]];
const eye=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+1}" cy="${y}" r="${r*.55}" fill="#101a2b"/><circle cx="${x+1.6}" cy="${y-1.2}" r="${r*.2}" fill="#fff"/>`;
const sk=(w=2)=>`stroke="#0b1220" stroke-opacity=".5" stroke-width="${w}" stroke-linejoin="round"`;
const FE=c=>({flame:'<path d="M50 14c8 10 10 16 0 24-10-8-8-14 0-24z" fill="#ffd166"/>',horn:'<path d="M34 28l6-20 8 18zM66 28l-6-20-8 18z" fill="#eef2f7"/>',drop:'<path d="M50 8c10 14 12 22 0 28-12-6-10-14 0-28z" fill="#bff0ff"/>',ears:`<circle cx="30" cy="30" r="10" fill="${c}"/><circle cx="70" cy="30" r="10" fill="${c}"/>`,leaf:'<path d="M50 30C40 14 56 6 70 12 66 26 58 32 50 30z" fill="#b7f08a"/>',bolt:'<path d="M50 4l-9 16h9l-6 14 15-19h-10l7-11z" fill="#fff6a0"/>',claw:'<path d="M34 34l-6-20 12 14zM66 34l6-20-12 14z" fill="#e0c3ff"/>',rock:'<circle cx="38" cy="32" r="9" fill="#6e6258"/><circle cx="58" cy="28" r="11" fill="#7d7064"/>',worm:'<path d="M30 48q20-30 40 0z" fill="#c4903f"/>',mane:'<circle cx="50" cy="48" r="38" fill="#ffb703" opacity=".5"/><circle cx="50" cy="48" r="30" fill="#ff7a00" opacity=".35"/>',fins:'<path d="M30 40l8-24 6 18 6-24 6 24 6-18 8 24z" fill="#2a9fd6"/>',halo:'<ellipse cx="50" cy="12" rx="16" ry="5" fill="none" stroke="#fff6a0" stroke-width="4"/>',crystal:'<path d="M30 40l6-26 6 22zM46 34l6-30 6 28zM62 40l6-24 6 24z" fill="#ffd166"/>',cosmos:'<circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><circle cx="50" cy="50" r="38" fill="none" stroke="#ffd166" stroke-opacity=".6" stroke-width="2"/>'});
const AN=[
(c,l)=>`<path d="M18 58q-18-4-14-26q12 8 18 20z" fill="${c}" ${sk()}/><path d="M24 74h10v16H24zM40 76h10v14H40zM56 76h10v14H56zM68 72h10v18H68z" fill="${c}" ${sk()}/><ellipse cx="45" cy="62" rx="28" ry="18" fill="${c}" ${sk()}/><ellipse cx="45" cy="70" rx="18" ry="8" fill="${l}" opacity=".6"/><path d="M64 40l4-18 9 13zM76 38l9-15 3 18z" fill="${c}" ${sk()}/><ellipse cx="74" cy="48" rx="15" ry="13" fill="${c}" ${sk()}/><ellipse cx="86" cy="53" rx="8" ry="6" fill="${l}" ${sk(1.5)}/><circle cx="92" cy="52" r="2.2" fill="#101a2b"/>${eye(77,44)}<path d="M82 58q4 3 8 0" stroke="#101a2b" stroke-width="2" fill="none"/>`,
(c,l)=>`<path d="M30 70l-24 16 26 2zM32 74l-10 18 16-8z" fill="${c}" ${sk()}/><path d="M44 78v12m12-12v12" stroke="#ffb703" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="58" rx="24" ry="22" fill="${c}" ${sk()}/><ellipse cx="52" cy="66" rx="14" ry="12" fill="${l}" opacity=".7"/><path d="M36 52q-24 6-24 30q18-4 30-20z" fill="${c}" ${sk()}/><circle cx="66" cy="34" r="13" fill="${c}" ${sk()}/><path d="M78 31l17 6-17 6z" fill="#ffb703" ${sk(1.5)}/>${eye(70,31)}`,
(c,l)=>`<path d="M16 88q-14-24 16-30t24-20q4-12 12-12" fill="none" stroke="#0b1220" stroke-opacity=".4" stroke-width="22" stroke-linecap="round"/><path d="M16 88q-14-24 16-30t24-20q4-12 12-12" fill="none" stroke="${c}" stroke-width="18" stroke-linecap="round"/><path d="M16 88q-14-24 16-30t24-20q4-12 12-12" fill="none" stroke="${l}" stroke-width="5" opacity=".5" stroke-linecap="round"/><ellipse cx="72" cy="26" rx="15" ry="11" fill="${c}" ${sk()}/>${eye(76,22,3.6)}<path d="M86 28l9 1m-9-1l8-6" stroke="#ef476f" stroke-width="2" fill="none"/>`,
(c,l)=>`<path d="M26 66q-24 2-24 22q16-8 28-12z" fill="${c}" ${sk()}/><path d="M40 48Q18 8 4 24q10 6 8 18q12-2 28 10z" fill="${c}" opacity=".7" ${sk()}/><path d="M26 76h9v14h-9zM56 76h9v14h-9z" fill="${c}" ${sk()}/><ellipse cx="46" cy="62" rx="26" ry="19" fill="${c}" ${sk()}/><ellipse cx="46" cy="70" rx="16" ry="8" fill="${l}" opacity=".6"/><path d="M60 54q8-18 12-22l8 10q-4 8-8 20z" fill="${c}" ${sk()}/><ellipse cx="78" cy="38" rx="14" ry="10" fill="${c}" ${sk()}/><path d="M74 30l-4-14 9 10zM82 30l4-12 4 12z" fill="${l}"/>${eye(80,35,3.4)}<circle cx="90" cy="40" r="1.6" fill="#101a2b"/>`,
(c,l)=>`<path d="M44 68l-12 22M52 70l-2 20M60 68l10 20M44 62l-16 10M60 60l14 12" stroke="#0b1220" stroke-opacity=".6" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="30" cy="62" r="17" fill="${c}" ${sk()}/><circle cx="52" cy="58" r="13" fill="${c}" ${sk()}/><circle cx="72" cy="52" r="11" fill="${c}" ${sk()}/><path d="M30 50v24M24 52v20M36 52v20" stroke="#0b1220" stroke-opacity=".25" stroke-width="2"/><ellipse cx="44" cy="42" rx="20" ry="8" transform="rotate(-20 44 42)" fill="#fff" opacity=".4"/><path d="M76 42q-2-16-12-20M80 44q8-16 18-12" stroke="#0b1220" stroke-opacity=".6" stroke-width="2.5" fill="none" stroke-linecap="round"/>${eye(76,50,4.5)}`,
(c,l)=>`<path d="M20 54l-18-18v36z" fill="${c}" ${sk()}/><path d="M36 38l12-18 14 20z" fill="${c}" ${sk()}/><path d="M44 70l6 14 8-14z" fill="${c}" ${sk()}/><ellipse cx="48" cy="54" rx="30" ry="20" fill="${c}" ${sk()}/><ellipse cx="50" cy="64" rx="22" ry="9" fill="${l}" opacity=".6"/><path d="M60 38q-8 16 0 32" stroke="#0b1220" stroke-opacity=".3" stroke-width="3" fill="none"/>${eye(70,48,4.5)}<path d="M78 60q4 2 8 0" stroke="#101a2b" stroke-width="2" fill="none"/>`,
(c,l)=>`<ellipse cx="22" cy="64" rx="8" ry="16" fill="${c}" ${sk()} transform="rotate(12 22 64)"/><ellipse cx="78" cy="64" rx="8" ry="16" fill="${c}" ${sk()} transform="rotate(-12 78 64)"/><ellipse cx="36" cy="88" rx="12" ry="7" fill="${c}" ${sk()}/><ellipse cx="64" cy="88" rx="12" ry="7" fill="${c}" ${sk()}/><ellipse cx="50" cy="64" rx="27" ry="24" fill="${c}" ${sk()}/><ellipse cx="50" cy="68" rx="16" ry="15" fill="${l}" opacity=".6"/><circle cx="35" cy="22" r="7" fill="${c}" ${sk()}/><circle cx="65" cy="22" r="7" fill="${c}" ${sk()}/><circle cx="50" cy="34" r="17" fill="${c}" ${sk()}/><ellipse cx="50" cy="40" rx="9" ry="7" fill="${l}"/><ellipse cx="50" cy="37" rx="3" ry="2" fill="#101a2b"/>${eye(42,30,3.6)}${eye(58,30,3.6)}`];
function art(m){const s=m.s,k=m.k||0,p=SP[s],c=p.c,a=ARC(s),l=bel2(s),H=HA[a],n=NF(s),f=Math.min(m.f||0,n-1),t=n>1?f/(n-1):1,ti=Math.min(4,Math.floor(t*5)),sc=.74+.4*t,sx=(.85+BD[s][0]/250)*sc,sy=(.85+BD[s][1]/250)*sc*(ti===0?.94:1),ac=`hsl(${(s*17+f*41)%360},85%,62%)`;
const nof=p.f==='mane'||p.f==='cosmos',fs=.55+.45*t,ft=` transform="translate(${H[0]+50*(1-fs)} ${H[1]+36*(1-fs)}) scale(${fs})"`,fo=nof?'':ft;
const cr=ti>=2?Math.min(9,1+Math.floor(t*9)):0,crest=Array.from({length:cr},(_,i)=>{const an=(cr>1?-62+124*i/(cr-1):0)*Math.PI/180,sn=Math.sin(an),cs=Math.cos(an),r1=18+7*t,bx=50+sn*9,by=44-cs*9,tx=50+sn*r1,ty=44-cs*r1,px=cs*3,py=sn*3;return `<path d="M${bx-px} ${by-py}L${tx} ${ty}L${bx+px} ${by+py}z" fill="${ac}" ${sk(1)}/>`}).join('');
const sp2=ti>=1?Math.floor(t*8)+1:0,spk=Array.from({length:sp2},(_,i)=>{const an=i/sp2*6.283+f*.7;return `<circle cx="${(50+Math.cos(an)*(42+t*4)).toFixed(1)}" cy="${(55+Math.sin(an)*(38+t*4)).toFixed(1)}" r="${(1.6+t*1.4).toFixed(1)}" fill="${ac}"/>`}).join('');
const aura=ti>=4?`<circle cx="50" cy="56" r="47" fill="${ac}" opacity=".14"/><circle cx="50" cy="56" r="47" fill="none" stroke="${ac}" stroke-width="1.5" opacity=".5"/>`:ti===3?`<circle cx="50" cy="56" r="44" fill="none" stroke="${ac}" stroke-width="1" opacity=".35"/>`:'';
const wing=ti>=3?`<g transform="translate(50 60) scale(${ti===3?.65:1}) translate(-50 -60)"><path d="M16 60Q0 30 22 34zM84 60Q100 30 78 34z" fill="${ti>=4?'#ffd166':ac}"/>${ti>=4?'<path d="M18 66Q-6 52 8 20Q24 38 28 58zM82 66Q106 52 92 20Q76 38 72 58z" fill="#ffd166" opacity=".7"/>':''}</g>`:'';
const spots=k%2?'<circle cx="38" cy="66" r="4" fill="#fff" opacity=".35"/><circle cx="54" cy="58" r="3" fill="#fff" opacity=".35"/>':'';
return `<svg viewBox="0 0 100 100" aria-hidden="true" style="overflow:visible;filter:hue-rotate(${k*14-35+(m.sh?160:0)}deg) saturate(${(.72+.38*t).toFixed(2)}) brightness(${(1.12-.12*t).toFixed(2)})">${aura}${spk}<g transform="translate(50 90) scale(${sx} ${sy}) translate(-50 -90)">${wing}${AN[a](c,l)}<ellipse cx="44" cy="54" rx="16" ry="6" fill="#fff" opacity=".16"/>${spots}<g${ft}>${crest}</g><g${fo}>${ti>=1?(FE(c)[p.f]||''):''}</g></g></svg>`}

function hp(m){const r=Math.max(0,m.hp)/mx(m)*100;return `<div class="bar"><i class="${r<30?'low':''}" style="width:${r}%"></i></div>`}
function box(m,x){return `<div class="grow"><b>${nm(m)}${m.sh?' ★':''}</b> <span class="tag">Lv ${m.l} · ${tys(m.s)}${SP[m.s].r?' · '+SP[m.s].r:''}</span>${hp(m)}${x?`<div class="tag">${Math.max(0,m.hp)}/${mx(m)} LP · Form ${(m.f||0)+1}/${NF(m.s)}${(m.f||0)<NF(m.s)-1?' · Entwicklung bei Lv '+nf(FT(m.s,(m.f||0)+1)):''}</div><div class="stats"><span>Angriff <b>${pw(m)}</b></span><span>Verteidigung <b>${df(m)}</b></span><span>Tempo <b>${sp(m)}</b></span></div>`:''}</div>`}
const alive=()=>S.team.findIndex(m=>m.hp>0);

let R=null,SC,CM,G={},CUR={},fx={me:0,w:0,hm:0,hw:0},P;
function can3d(){if(R!==null)return R;if(typeof THREE==="undefined")return 0;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
SC=new THREE.Scene();SC.fog=new THREE.Fog(0x101a2b,14,30);CM=new THREE.PerspectiveCamera(35,1.6,.1,60);CM.position.set(0,2.4,9.5);CM.lookAt(0,1,0);
SC.add(new THREE.HemisphereLight(0xbcd4ff,0x1b2940,.95));
const d=new THREE.DirectionalLight(0xffffff,1.1);d.position.set(4,8,6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-7,right:7,top:6,bottom:-4,near:1,far:25});d.shadow.camera.updateProjectionMatrix();d.shadow.bias=-.0008;SC.add(d);
const rm=new THREE.DirectionalLight(0x6fe0ff,.7);rm.position.set(-5,3,-6);SC.add(rm);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x16243a,roughness:.9}));fl.rotation.x=-Math.PI/2;fl.position.y=-.14;fl.receiveShadow=true;SC.add(fl);
[-2.4,2.4].forEach(x=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(1.9,2,.28,48),new THREE.MeshStandardMaterial({color:0x2a4a6b,roughness:.6}));p.position.set(x,-.14,0);p.receiveShadow=true;SC.add(p);const r=new THREE.Mesh(new THREE.TorusGeometry(1.9,.05,8,64),new THREE.MeshBasicMaterial({color:0x5ee0b0}));r.rotation.x=Math.PI/2;r.position.set(x,0,0);SC.add(r)});
const pt=[];for(let i=0;i<90;i++)pt.push((Math.random()-.5)*16,Math.random()*6,(Math.random()-.5)*10-2);
const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.Float32BufferAttribute(pt,3));P=new THREE.Points(gm,new THREE.PointsMaterial({color:0x9fe8ff,size:.07}));SC.add(P)}catch(e){R=0}return R}
/* ---- 3D-Monster: gleiche 7 Grundformen, Farben, Bäuche, Augen und Merkmale wie die 2D-Zeichnungen ---- */
let TM3=null,GE3=null;
function toon3(){if(!TM3){TM3=new THREE.DataTexture(new Uint8Array([150,205,255]),3,1,THREE.LuminanceFormat);TM3.minFilter=TM3.magFilter=THREE.NearestFilter;TM3.generateMipmaps=false;TM3.needsUpdate=true}return TM3}
function geo3(){return GE3||(GE3={Sp:new THREE.SphereGeometry(1,28,20),Cn:new THREE.ConeGeometry(1,2,16),Cy:new THREE.CylinderGeometry(1,.85,1,12),Ar:new THREE.TorusGeometry(1,.16,8,20,Math.PI)})}
function mon3(m){
const s=m.s,k=m.k||0,a=ARC(s),p=SP[s],ft=p.f,hd=(k*14-35+(m.sh?160:0))/360,nF=NF(s),fi=Math.min(m.f||0,nF-1),tp=nF>1?fi/(nF-1):1,ti=Math.min(4,Math.floor(tp*5));
const g=new THREE.Group(),U=g.userData;U.eyes=[];U.wings=[];U.orbs=[];
const {Sp,Cn,Cy,Ar}=geo3();
const C=h=>new THREE.Color(h).offsetHSL(hd,-(1-tp)*.25,(1-tp)*.06);
const T=(c,e,o)=>new THREE.MeshToonMaterial(Object.assign({color:c,gradientMap:toon3(),emissive:e||0},o||{}));
const F=(c,e,o)=>T(C(c),e?C(e):0,o);
const cm=T(C(p.c)),lt=T(C(bel2(s))),dk=T(0x23304a),wd=T(C(p.c).multiplyScalar(.82));
const eyeW=new THREE.MeshBasicMaterial({color:0xffffff}),eyeB=new THREE.MeshBasicMaterial({color:0x101a2b}),OL=new THREE.MeshBasicMaterial({color:0x0b1220,side:THREE.BackSide});
U.body=cm;
/* Teil hinzufügen; mit dunklem Umriss wie die Striche in den 2D-Bildern */
const add=(geo,mat,x,y,z,f,par,no)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);if(f)f(o);o.castShadow=!no;(par||g).add(o);
if(!no){const mn=Math.min(o.scale.x,o.scale.y,o.scale.z),t=Math.min(.05,mn*.35),h=new THREE.Mesh(geo,OL);h.scale.set(1+t/o.scale.x,1+t/o.scale.y,1+t/o.scale.z);o.add(h)}return o};
const eye=(x,y,z,r)=>{const e=new THREE.Group();e.position.set(x,y,z);g.add(e);U.eyes.push(e);
add(Sp,eyeW,0,0,0,o=>o.scale.setScalar(r),e,1);add(Sp,eyeB,r*.14,0,r*.55,o=>o.scale.setScalar(r*.62),e,1);add(Sp,eyeW,r*.34,r*.3,r*.98,o=>o.scale.setScalar(r*.2),e,1);return e};
const W=.8+BD[s][0]/130,Hh=.8+BD[s][1]/130,Q=(W+Hh)/2;
let hc=[0,1.6,.3,.5],wg=[.7,1.3,-.2],sb=[0,1,0,.7,.6,.7];
const leg=(x,z,h)=>{add(Cy,cm,x,h/2,z,o=>o.scale.set(.15,h,.15));add(Sp,cm,x,.07,z+.05,o=>o.scale.set(.19,.11,.25))};
const pivot=(x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);g.add(q);return q};

if(a===0){ /* Wolf: vier Beine, Spitzohren, Schnauze, Schwanz */
const by=.95*Hh+.12,hy=by+.42*Hh,hz=.9*W;
add(Sp,cm,0,by,0,o=>o.scale.set(.6*W,.5*Hh,.95*W));
add(Sp,lt,0,by-.2*Hh,.3*W,o=>o.scale.set(.45*W,.33*Hh,.7*W),0,1);
[-1,1].forEach(i=>[-1,1].forEach(j=>leg(i*.38*W,j*.5*W,.72)));
add(Sp,cm,0,hy,hz,o=>o.scale.set(.46,.42,.47));
add(Sp,lt,0,hy-.1,hz+.36,o=>o.scale.set(.22,.17,.24));
add(Sp,eyeB,0,hy-.05,hz+.58,o=>o.scale.set(.07,.055,.06),0,1);
[-1,1].forEach(i=>{add(Cn,cm,i*.26,hy+.4,hz-.08,o=>{o.scale.set(.15,.3,.12);o.rotation.z=-i*.25});eye(i*.21,hy+.1,hz+.35,.095)});
U.tail=pivot(0,by+.1*Hh,-.85*W);add(Cn,cm,0,.1,-.4,o=>{o.scale.set(.2,.5,.2);o.rotation.x=-1.3},U.tail);
hc=[0,hy,hz,.42];wg=[.62*W,by+.3,-.25];sb=[0,by,0,.6*W,.5*Hh,.95*W]}
else if(a===1){ /* Vogel-Drache: rund, Schnabel, Flügelchen, Schwanzfedern, orange Füße */
const by=.95*Hh+.2,hy=by+.78*Hh,hz=.22;
add(Sp,cm,0,by,0,o=>o.scale.set(.68*W,.66*H
