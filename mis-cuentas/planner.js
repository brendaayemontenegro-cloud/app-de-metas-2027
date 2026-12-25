/* Mi planner 2027, dentro de Mis Cuentas.
   Todo va aislado en un shadow root: no comparte estilos ni ids con la app de cuentas.
   Se monta dentro de .app para que la pantalla del PIN también lo tape. */
const CSS=`
:host{color-scheme:light;--bg:#f5efed;--card:#fff;--ink:#303030;--mut:#716665;--line:#e6dad7;--dark:#303030;--dark2:#444040;--sky:#d9b0ac;--skyd:#8a5250;--red:#9c3b40;--serif:"Instrument Serif",Georgia,serif}
*{box-sizing:border-box;min-width:0}
.raiz{min-height:100vh;background:var(--bg);color:var(--ink);font:15.5px/1.45 "Plus Jakarta Sans",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,p,ul{margin:0}ul{padding:0;list-style:none}
h1{font:400 clamp(38px,6vw,50px)/1 var(--serif);letter-spacing:-.01em}
h2{font-size:16px;font-weight:700;line-height:1.25}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none;padding:0;text-align:inherit}
:focus-visible{outline:3px solid var(--skyd);outline-offset:2px}
[hidden]{display:none!important}
svg.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
#pmain{padding:22px clamp(16px,3vw,36px) 60px;max-width:1280px;width:100%}
#cap{display:flex;gap:8px;max-width:620px;margin-bottom:22px}
#cap input{flex:1}
.in,#cap input{min-height:46px;width:100%;padding:9px 14px;border:1px solid var(--line);border-radius:11px;background:var(--card);font-size:16px}
.btn{min-height:44px;padding:0 17px;border-radius:11px;background:var(--dark);color:#fff;font-weight:600;white-space:nowrap}
.btn.g{background:var(--card);color:var(--ink);border:1px solid var(--line)}.btn.r{background:none;color:var(--red);border:1px solid #dfb9b3}
.head{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:end;justify-content:space-between;margin-bottom:18px}
.head p{color:var(--mut);margin-top:6px;max-width:60ch}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.seg{display:flex;flex-wrap:wrap;gap:6px}
.seg button,.seg a{min-height:44px;padding:0 15px;border-radius:11px;display:grid;place-items:center;border:1px solid var(--line);background:var(--card);font-weight:600;color:inherit;text-decoration:none}
.seg .on{background:var(--dark);color:#fff;border-color:var(--dark)}
.grid{display:grid;gap:14px;grid-template-columns:repeat(12,minmax(0,1fr))}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px}
.c3{grid-column:span 3}.c4{grid-column:span 4}.c5{grid-column:span 5}.c6{grid-column:span 6}.c7{grid-column:span 7}.c8{grid-column:span 8}.c12{grid-column:1/-1}
.ch{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
.lk{min-height:44px;margin:-10px 0;color:var(--skyd);font-weight:600;font-size:15px;display:inline-flex;align-items:center;text-decoration:none}
.mut{color:var(--mut);font-size:14px}
.dk{background:var(--dark);color:#fdf6f5;border-color:var(--dark)}.dk .mut{color:#c9bcba}
.big{font:400 44px/1 var(--serif)}
.bar{height:9px;border-radius:9px;background:#3030301c;overflow:hidden}.bar i{display:block;height:100%;border-radius:9px;background:var(--dark)}
.dk .bar{background:#ffffff26}.dk .bar i{background:var(--sky)}
/* hero */
.hero{display:grid;gap:18px;padding:22px}
.hero>div:first-child{display:flex;gap:20px;align-items:center}
.hero .n{font:400 clamp(92px,15vw,136px)/.76 var(--serif);letter-spacing:-.05em}
.hero h1{font-size:clamp(28px,4.6vw,42px)}
.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.week a{background:var(--dark2);border-radius:11px;min-height:70px;display:grid;place-content:center;justify-items:center;gap:5px;color:inherit;text-decoration:none;font-size:14px}
.week a.on{background:var(--sky);color:var(--ink)}
.rg{--p:0;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:radial-gradient(circle,var(--rb,#444040) 57%,#0000 59%),conic-gradient(currentColor calc(var(--p)*1%),#ffffff2b 0)}
.week .on .rg{--rb:var(--sky);background:radial-gradient(circle,var(--sky) 57%,#0000 59%),conic-gradient(currentColor calc(var(--p)*1%),#30303030 0)}
.ring{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;font:400 34px/1 var(--serif);background:radial-gradient(circle,var(--card) 60%,#0000 61.5%),conic-gradient(var(--skyd) calc(var(--p)*1%),#efe3e1 0);flex:none}
.tl{position:relative;height:54px;margin:4px 0 2px}
.tl::before{content:"";position:absolute;inset:26px 0 auto;height:2px;background:var(--dark)}
.tl i{position:absolute;top:15px;height:24px;border-radius:6px;border:1px solid #30303055}
.tl i.pt{width:12px;height:12px;top:21px;border-radius:50%;margin-left:-6px;border:2px solid var(--dark)}
.tl u{position:absolute;top:8px;bottom:8px;width:3px;margin-left:-1px;background:var(--red);border-radius:3px}
.hrs{display:flex;justify-content:space-between;font-size:13px;color:var(--mut)}
.hero.dk{background:#cd9e9a;color:var(--ink);border-color:#0000}.hero.dk .mut{color:#3f302f;font-size:15px}
.hero h1 em,.head h1 em{font-style:italic}.hero .week a{background:#ffffff80}.hero .week a.on{background:var(--dark);color:#fff}
.hero .rg{background:radial-gradient(circle,#ecd8d5 57%,#0000 59%),conic-gradient(var(--dark) calc(var(--p)*1%),#3030301f 0)}.hero .week .on .rg{background:radial-gradient(circle,var(--dark) 57%,#0000 59%),conic-gradient(var(--sky) calc(var(--p)*1%),#ffffff30 0)}
.stk{display:grid;gap:14px;align-content:start}.pal{font:400 46px/.95 var(--serif)}.pal i{color:#8a5250}
/* listas */
.li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 8px;align-items:center;border-top:1px solid var(--line);min-height:48px}
.li:first-child{border-top:0}.li>button.t{padding:9px 0;overflow-wrap:anywhere}.li .t small{display:block;color:var(--mut);font-size:13.5px}
.dk .li{border-color:#ffffff24}.dk .li .t small{color:#c9bcba}
.ck{width:44px;height:44px;margin-left:-10px;display:grid;place-items:center;flex:none}
.ck::before{content:"";width:22px;height:22px;border-radius:7px;border:2px solid currentColor;display:grid;place-items:center;font-weight:800;font-size:14px;line-height:1}
.ck.on::before{content:"✓";background:var(--dark);border-color:var(--dark);color:#fff}
.dk .ck.on::before{background:var(--sky);border-color:var(--sky);color:var(--ink)}
.off{text-decoration:line-through;opacity:.58}
.add{min-height:44px;color:var(--mut);font-weight:600;font-size:15px}
.none{color:var(--mut);padding:8px 0}
/* hábitos */
.habs{display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:10px}
.hb{background:var(--k);border-radius:14px;padding:13px;min-height:98px;display:grid;align-content:space-between;gap:10px;font-weight:600;line-height:1.2;transition:background .25s,color .25s}
.hb span{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:500}
.hb em{font-style:normal;width:24px;height:24px;border-radius:50%;border:2px solid currentColor;display:grid;place-items:center;font-size:13px}
.hb.on{background:#e6e0df;color:#6b6160}.hb.on>b{text-decoration:line-through}.hb.on em{background:var(--dark);border-color:var(--dark);color:#fff}
.hb b{font-weight:600}
.mood{display:flex;flex-wrap:wrap;gap:6px}.mood button{min-height:44px;padding:0 13px;border-radius:11px;background:#ffffff8c;border:1px solid #30303022;font-weight:500}.mood .on{background:var(--dark);color:#fff}
.agua{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}.agua button{height:48px;border-radius:5px 5px 11px 11px;border:2px solid var(--skyd);background:#fff8}.agua .on{background:#c78f8b}
.ht{width:100%;table-layout:fixed;border-collapse:collapse}.ht th:first-child{width:34%}.ht th{font-weight:500;font-size:13px;color:var(--mut);padding:4px 0}.ht td{padding:0;text-align:center;border-top:1px solid var(--line)}
.ht td:first-child{text-align:left;width:34%}.ht td:first-child button{min-height:46px;width:100%;font-weight:500;line-height:1.2}
.sq{width:100%;height:46px;display:grid;place-items:center}.sq::before{content:"";width:min(26px,80%);aspect-ratio:1;border-radius:7px;background:#efe5e3}.sq.on::before{background:var(--k);box-shadow:inset 0 0 0 2px var(--dark)}
.cols{display:flex;gap:8px;height:170px;align-items:end}.cols div{flex:1;display:grid;gap:5px;text-align:center;font-size:13px;height:100%;grid-template-rows:auto 1fr auto}
.cols span{display:flex;align-items:end}.cols i{width:100%;min-height:4px;border-radius:7px;background:var(--dark)}
.yr{display:grid;grid-template-rows:repeat(7,12px);grid-auto-flow:column;grid-auto-columns:12px;gap:3px}.yr i{border-radius:3px;background:#efe5e3}.yr i.h{outline:2px solid var(--dark)}
.scroll{overflow-x:auto}
/* tablero */
.board{display:grid;grid-template-columns:repeat(7,minmax(152px,1fr));gap:8px;overflow-x:auto;padding:3px 3px 10px;scroll-snap-type:x proximity}
.dc{border-radius:14px;padding:10px;background:var(--k);scroll-snap-align:start;align-content:start;display:grid;gap:6px}
.dc.hoy{outline:2px solid var(--dark)}
.dc h2{display:flex;justify-content:space-between}.dc h2 a{color:inherit;min-height:32px;text-decoration:none}
.it{background:#ffffff;border-radius:10px;display:grid;grid-template-columns:auto minmax(0,1fr);border-left:5px solid var(--a);font-size:14px;line-height:1.25}
.it .ck{margin:0;width:36px}.it .ck::before{width:19px;height:19px;border-radius:6px}.it .t{padding:9px 8px 9px 0;overflow-wrap:anywhere}.it .t small{display:block;font-weight:700;font-size:13px}
/* horario */
.hz{overflow:auto;max-height:74vh;border:1px solid var(--line);border-radius:16px;background:var(--card);position:relative}
.hz .top{display:grid;position:sticky;top:0;z-index:4;background:var(--card);border-bottom:1px solid var(--line)}
.hz .top>*{padding:9px 6px;text-align:center;font-weight:600;color:inherit;text-decoration:none;min-height:44px}.hz .top .hoy{background:var(--sky)}
.hz .top span:first-child,.ax{position:sticky;left:0;z-index:3;background:var(--card)}
.w7 .top,.w7 .bod{grid-template-columns:48px repeat(7,minmax(128px,1fr));min-width:944px}
.w1 .bod{grid-template-columns:48px minmax(0,1fr)}
.bod{display:grid}
.ax div{height:54px;font-size:13px;color:var(--mut);padding:2px 0 0 8px;border-top:1px solid var(--line)}
.dy{position:relative;border-left:1px solid var(--line);background:repeating-linear-gradient(var(--line) 0 1px,#0000 1px 54px);cursor:copy}
.ev{position:absolute;border-radius:8px;background:var(--a);padding:4px 7px;font-size:13px;line-height:1.2;overflow:hidden;border:1px solid #3030303d;font-weight:600;cursor:pointer;display:block}
.ev small{font-size:13px;font-weight:500;display:block}.ev.pt{border-left:4px solid var(--dark);white-space:nowrap;text-overflow:ellipsis;line-height:22px}.ev.off{opacity:.5}
.now{position:absolute;left:0;right:0;height:2px;background:var(--red);z-index:2;pointer-events:none}.now::before{content:"";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--red)}
.day2{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:14px;align-items:start}
/* metas, compras */
.ar{background:var(--k);border-color:#0000}.ar .li{border-color:#3030301f}.ar h2{font:400 27px/1.05 var(--serif)}
.masonry{columns:2;column-gap:14px}.masonry>*{break-inside:avoid;margin-bottom:14px}
.tag{font-size:13px;color:var(--mut);white-space:nowrap}
.ib{width:44px;height:44px;display:grid;place-items:center;color:var(--mut)}
.stats{display:flex;flex-wrap:wrap;gap:14px 40px}
.stats span{display:block;font-size:14px}
/* diálogo */
#dlg{border:0;border-radius:20px;padding:22px;width:min(520px,calc(100vw - 24px));max-height:92vh;overflow:auto;background:var(--card);color:var(--ink)}
#velo{position:fixed;inset:0;z-index:45;background:#30303099;display:grid;place-items:center;padding:12px}
#dlg h2{font:400 32px/1 var(--serif);margin-bottom:14px}
#dlg form{display:grid;gap:13px}#dlg label{display:grid;gap:5px;font-size:14px;font-weight:600}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.dw{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.dw label{position:relative;display:block}.dw input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer}.dw span{display:grid;place-items:center;height:44px;border:1px solid var(--line);border-radius:10px;font-size:15px}.dw input:checked+span{background:var(--dark);color:#fff}.dw input:focus-visible+span{outline:3px solid var(--skyd)}
#err{color:var(--red);font-weight:600}
#toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:var(--dark);color:#fff;border-radius:13px;padding:8px 16px;display:flex;gap:14px;align-items:center;z-index:30;width:max-content;max-width:calc(100vw - 24px);min-height:48px}
#toast button{color:var(--sky);font-weight:700;min-height:40px}
#net{background:#f8dfa0;border-radius:11px;padding:11px 15px;margin-bottom:16px}
/* diario */
.fe{display:flex;flex-wrap:wrap;gap:6px}.fe button{min-height:44px;padding:0 14px;border-radius:11px;background:#ffffff8c;border:1px solid #30303022;font-weight:500}.fe .on{background:var(--dark);color:#fff}
textarea.in{resize:vertical;line-height:1.5}
.vs{font:400 25px/1.25 var(--serif);text-wrap:pretty}.vr{font-weight:600;font-size:14px;margin-top:8px}
.pre{white-space:pre-line;overflow-wrap:anywhere}.je{display:grid;gap:14px;max-width:75ch}.je blockquote{margin:0;background:#ecd6d3;border-radius:14px;padding:15px 17px}
.me{background:var(--bg);border-radius:14px;padding:11px 14px}.ay{background:#f8dfa0;border-radius:14px;padding:15px 17px}.ay a{color:inherit;font-weight:700;display:inline-flex;align-items:center;min-height:44px}
/* links */
.lkg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;align-items:start}
.lkg .card{background:var(--k);border-color:#0000}.lkg h2{font:400 27px/1.05 var(--serif)}
.ln{display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:center;background:#ffffffb8;border-radius:11px;margin-top:6px}
.ln a{display:block;padding:10px 4px 10px 13px;color:inherit;text-decoration:none;font-weight:600;overflow-wrap:anywhere;min-height:44px}.ln a:hover{text-decoration:underline}.ln small{display:block;font-weight:500;color:#5f5554;font-size:13.5px}
/* terra */
.mes{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.mes>b{font-size:13px;font-weight:600;color:var(--mut);padding:0 4px}
.md{background:var(--card);border:1px solid var(--line);border-radius:11px;min-height:104px;padding:6px;display:grid;gap:4px;align-content:start;cursor:copy}.md.hoy{outline:2px solid var(--dark)}.md>span{font-size:13px;font-weight:700}
.pz{background:var(--f);border-radius:7px;padding:5px 7px;font-size:13px;line-height:1.2;font-weight:600;overflow-wrap:anywhere;width:100%}.pz small{display:block;font-size:13px;font-weight:500}.pz.off{opacity:.55}
.tb{display:grid;grid-template-columns:repeat(5,minmax(190px,1fr));gap:8px;overflow-x:auto;padding-bottom:8px}
.tb section{background:#ece4e2;border-radius:14px;padding:10px;display:grid;gap:7px;align-content:start}.tb h2{display:flex;justify-content:space-between}
.tc{background:var(--card);border-radius:10px;border-left:5px solid var(--f);padding:9px 10px}.tc>button{width:100%;min-height:44px;overflow-wrap:anywhere;font-weight:600;line-height:1.25}.tc small{display:block;font-size:13.5px;font-weight:500;color:var(--mut)}
.st{min-height:44px;width:100%;margin-top:7px;border:1px solid var(--line);border-radius:9px;background:var(--bg);padding:0 8px;font-size:16px}
.ag{display:none}
.mas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.mas a{background:var(--k);border-radius:16px;padding:16px;min-height:112px;display:grid;align-content:space-between;color:inherit;text-decoration:none;font:400 27px/1 var(--serif)}.mas svg{width:26px;height:26px}
@media(max-width:900px){.raiz{padding-bottom:calc(84px + env(safe-area-inset-bottom,0px))}#toast{bottom:calc(92px + env(safe-area-inset-bottom,0px))}}
@media(max-width:1000px){.c3,.c4,.c5{grid-column:span 6}.c7,.c8{grid-column:1/-1}}
@media(max-width:760px){
#pmain{padding:14px 16px 20px}
.c3,.c4,.c5,.c6{grid-column:1/-1}.day2{grid-template-columns:minmax(0,1fr)}.masonry{columns:1}
.board{grid-template-columns:repeat(7,72vw)}.tb{grid-template-columns:repeat(5,72vw)}.mes{display:none}.ag{display:grid;gap:8px}.lkg{grid-template-columns:minmax(0,1fr)}.hero{padding:16px}.week{gap:4px}.hero>div:first-child{gap:14px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
details.ay summary{cursor:pointer;font-weight:700;min-height:28px}details.ay[open] summary{margin-bottom:6px}
`;
const MARCO=`
.pl-tabs{display:none}
#planner{min-width:0;background:#f5efed}
.pl-nav{display:grid;gap:4px}
.pl-nav b{font:400 27px/1 "Instrument Serif",Georgia,serif;padding:0 12px 14px}.pl-nav b i{color:var(--nav-alt)}
.nav .pl-nav svg,.pl-tabs svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.nav .pl-nav .pl-ch{font-size:13px;font-weight:500;margin-top:10px}
body:not(.en-planner) .pl-nav{padding-bottom:14px;margin-bottom:10px;border-bottom:1px solid #ffffff26}
body:not(.en-planner) #planner,body.en-planner #main,body.en-planner #fab,body.en-planner .nav>:not(.pl-nav){display:none!important}
@media(min-width:901px){.nav{overflow-y:auto}}
@media(max-width:900px){
.pl-nav,body.en-planner .nav{display:none!important}
.pl-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;inset:auto 0 0;z-index:25;background:var(--nav);color:var(--nav-muted);padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px))}
.pl-tabs button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;justify-items:center;gap:3px;font-size:13px;font-weight:500;padding:7px 0;min-height:50px;border-radius:10px;letter-spacing:-.02em}
.pl-tabs button[aria-current=page]{background:#d9b0ac;color:#303030}.pl-tabs button:focus-visible{outline:2px solid var(--rose)}
body.con-planner .fab{bottom:calc(88px + env(safe-area-inset-bottom,0px))}body.con-planner #main{padding-bottom:170px}body.con-planner>.toast{bottom:calc(92px + env(safe-area-inset-bottom,0px))}
}
`;
const COLECCIONES=['goals','blocks','habits','days','buys','spaces','terra','journal'];

/* Firestore: planner/{uid}/{coleccion}/{id}. Nunca adentro de hogares/, que es compartido.
   fs = {doc,collection,setDoc,deleteDoc,onSnapshot,getDocs,writeBatch} de firebase/firestore */
export function plannerDb(fs,firestore,uid){
 const ref=(c,id)=>fs.doc(firestore,'planner',uid,c,id),col=c=>fs.collection(firestore,'planner',uid,c);
 const tandas=async(L,f)=>{for(let i=0;i<L.length;i+=400){const b=fs.writeBatch(firestore);L.slice(i,i+400).forEach(x=>f(b,x));await b.commit()}};
 return{
  guardar:(c,id,o)=>fs.setDoc(ref(c,id),o),
  combinar:(c,id,o)=>fs.setDoc(ref(c,id),o,{merge:true}),
  borrar:(c,id)=>fs.deleteDoc(ref(c,id)),
  guardarVarios:L=>tandas(L,(b,[c,id,o])=>b.set(ref(c,id),o)),
  /* includeMetadataChanges: sin esto, si lo guardado en el teléfono ya está al día, nunca avisa que se conectó */
  observar:(c,si,no)=>fs.onSnapshot(col(c),{includeMetadataChanges:true},s=>si(new Map(s.docs.map(d=>[d.id,d.data()])),s.metadata.fromCache),no),
  borrarTodo:async()=>{for(const c of COLECCIONES)await tandas((await fs.getDocs(col(c))).docs,(b,d)=>b.delete(d.ref))}
 }}

/* En memoria, para el modo de prueba (?demo) */
export function plannerDbPrueba(datos={}){
 const M={},O={};COLECCIONES.forEach(c=>{M[c]=new Map(Object.entries(datos[c]||{}));O[c]=new Set()});
 const av=c=>queueMicrotask(()=>O[c].forEach(f=>f(new Map(M[c]),false)));
 const mz=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?mz(o[k]||{},b[k]):b[k];return o};
 const guardar=async(c,id,o)=>{M[c].set(id,structuredClone(o));av(c)};
 return{guardar,combinar:async(c,id,o)=>{M[c].set(id,mz(M[c].get(id)||{},o));av(c)},borrar:async(c,id)=>{M[c].delete(id);av(c)},
  guardarVarios:async L=>{for(const x of L)await guardar(...x)},observar:(c,si)=>{O[c].add(si);av(c);return()=>O[c].delete(si)},borrarTodo:async()=>COLECCIONES.forEach(c=>{M[c].clear();av(c)})}}

/* db: plannerDb(...) · nombre: para el saludo · empezarEnCuentas: true si se abrió para cargar un gasto */
export function montarPlanner({db,nombre='Yo',empezarEnCuentas=false}){
if(document.getElementById('planner'))return;
if(!document.querySelector('link[data-planner]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.planner='';l.href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap';document.head.append(l)}
const marco=document.createElement('style');marco.textContent=MARCO;document.head.append(marco);
const app=document.querySelector('.app'),nav=document.getElementById('nav'),caja=document.createElement('section'),lat=document.createElement('div'),tabs=document.createElement('nav');
caja.id='planner';caja.setAttribute('aria-label','Mi planner');lat.className='pl-nav';tabs.className='pl-tabs';tabs.setAttribute('aria-label','Secciones');
const R0=caja.attachShadow({mode:'open'});
R0.innerHTML=`<style>${CSS}</style><div class="raiz"><div id="pmain"><form id="cap"><input id="capi" aria-label="Anotar algo rápido" placeholder="Mañana 17:30 dentista" autocomplete="off"><button class="btn">Anotar</button></form><div id="net" role="status" hidden></div><div id="view"><p class="none">Abriendo tus cosas…</p></div></div><div id="velo" hidden><div id="dlg" role="dialog" aria-modal="true" aria-label="Editar" tabindex="-1"></div></div><div id="toast" role="status" hidden></div></div>`;
app.append(caja,tabs);document.body.classList.add('con-planner');
const $=i=>R0.getElementById(i),esc=v=>String(v??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const AR={facu:['Facu','#cfd6da'],esp:['Vida espiritual','#d9cedb'],salud:['Salud','#d3dbd0'],plata:['Trabajo y plata','#e2bfbb'],crec:['Crecimiento','#ead4c6'],lim:['Límites','#ddd5d2'],vida:['Disfrutar','#e4c8ce'],compras:['Compras','#e8dcc6'],otro:['General','#ece6e4']};
const an=a=>(AR[a]||AR.otro)[0],ak=a=>(AR[a]||AR.otro)[1];
const TRI=['Ene–Mar','Abr–Jun','Jul–Sep','Oct–Dic','Todo el año'],MOOD=['Agotada','Cansada','Bien','Con energía','Radiante'];
const DN=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'],DS=['L','M','M','J','V','S','D'],MN=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DK=['#ebd2cf','#e6dde6','#f0e0d5','#dfe5db','#ecd6da','#dde2e4','#ebe5e3'];
const IC={inicio:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',semana:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',habitos:'<path d="M5 12a7 7 0 0112-5l2 2M19 4v5h-5M19 12a7 7 0 01-12 5l-2-2M5 20v-5h5"/>',metas:'<path d="M6 21V4h12l-3 4 3 4H6"/>',compras:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/>',cuentas:'<path d="M3 7h18v12H3zM3 11h18M16 15h2"/>',trabajo:'<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',terra:'<path d="M7 7v10M17 7v10M4 9.5v5M20 9.5v5M7 12h10"/>',iglesia:'<path d="M12 3v6M10 5h4M12 9l7 5v6H5v-6zM10 20v-4h4v4"/>',diario:'<path d="M6 4h11a2 2 0 012 2v14H8a2 2 0 01-2-2zM6 17h13M10 8h5"/>',copia:'<path d="M12 4v11M8 11l4 4 4-4M5 19h14"/>',mas:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>',edit:'<path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"/>',cal:'<path d="M4 6h16v14H4zM4 10h16M12 12v6M9 15h6"/>'};
const ico=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* fechas */
const p2=n=>String(n).padStart(2,'0'),key=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,par=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const plus=(k,n)=>{const d=par(k);d.setDate(d.getDate()+n);return key(d)},wd=k=>(par(k).getDay()+6)%7,mon=k=>plus(k,-wd(k)),now=()=>key(new Date()),mins=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const hm=m=>`${p2(Math.floor(m/60)%24)}:${p2(m%60)}`,toM=s=>{const[a,b]=s.split(':').map(Number);return a*60+b},dl=k=>`${par(k).getDate()} ${MN[par(k).getMonth()].slice(0,3)}`;
const wk7=k=>Array.from({length:7},(_,i)=>plus(mon(k),i));
/* datos */
const C=['goals','blocks','habits','days','buys','spaces','terra','journal'],D={},ok={},vivo=new Set();C.forEach(c=>D[c]=new Map());
let sel=now(),tri='Todas',view='inicio',lastDay=now();
const ready=c=>{if(ok[c])return true;toast('Todavía no se conectó. Probá en unos segundos.');return false};
const falla=()=>toast('No se pudo guardar. Revisá la conexión y probá de nuevo.');
/* cambia lo que se ve al instante; si el servidor lo rechaza, Firestore vuelve al valor anterior solo */
function put(c,id,o){const old=D[c].get(id);if(o)D[c].set(id,o);else D[c].delete(id);Promise.resolve(o?db.guardar(c,id,o):db.borrar(c,id)).catch(falla);render();return old}
/* guarda solo lo que cambió, para no pisar lo marcado desde otro dispositivo */
const mezcla=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?mezcla(o[k]||{},b[k]):b[k];return o};
function patch(c,id,p){D[c].set(id,mezcla(D[c].get(id)||{},p));Promise.resolve(db.combinar(c,id,p)).catch(falla);render()}
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const all=c=>[...D[c]].map(([id,o])=>({...o,id})),srt=c=>all(c).sort((a,b)=>(a.o??1e15)-(b.o??1e15)||(a.id<b.id?-1:1));
const has=(b,k)=>Array.isArray(b.days)&&b.days.length?b.days.includes(wd(k))&&(!b.from||k>=b.from)&&(!b.until||k<=b.until)&&!(b.skip&&b.skip[k]):b.date===k;
/* terra: lo que tiene fecha también aparece en Mi plan */
const EST=['Idea','Por hacer','Grabado','Editado','Publicado'],FO={Reel:'#e2bfbb',Historia:'#d9cedb',Carrusel:'#e8dcc6',Flyer:'#cfd6da',Grabación:'#d3dbd0'},fo=f=>FO[f]||'#ece6e4';
const tb=k=>all('terra').filter(x=>x.date===k).map(x=>x.k==='rec'?{id:'terra:'+x.id,t:'Terra · Grabar: '+x.t,a:'plata',s:null,e:null,done:x.d?{[k]:1}:{}}:{id:'terra:'+x.id,t:`Terra · ${x.f} · ${x.t}`,a:'plata',s:x.s??null,e:null,done:x.st==='Publicado'?{[k]:1}:{}});
const on=k=>all('blocks').filter(b=>has(b,k)).concat(tb(k)).sort((a,b)=>(a.s??-1)-(b.s??-1)),dn=(b,k)=>!!(b.done&&b.done[k]);
const day=k=>D.days.get(k)||{},hd=(k,h)=>!!(day(k).h&&day(k).h[h]),hc=k=>srt('habits').filter(h=>hd(k,h.id)).length;
const pct=(a,b)=>b?Math.round(100*a/b):0,dp=k=>{const b=on(k);return pct(b.filter(x=>dn(x,k)).length+hc(k),b.length+D.habits.size)};
const streak=h=>{let k=now(),n=0;if(!hd(k,h))k=plus(k,-1);while(hd(k,h)){n++;k=plus(k,-1)}return n};
const setDay=(k,p)=>{if(ready('days'))patch('days',k,p)};
const money=(n,c)=>`${c==='USD'?'USD ':'$ '}${Math.round(n).toLocaleString('es-AR')}`;
const time=b=>b.s==null?'':hm(b.s)+(b.e!=null?' a '+hm(b.e):'');
/* piezas */
const ck=(act,id,k,v,l)=>`<button class="ck ${v?'on':''}" id="c-${esc(id)}-${k}" data-a="${act}" data-i="${esc(id)}" data-k="${k}" aria-pressed="${!!v}" aria-label="${esc(l)}"></button>`;
const li=(b,k)=>`<li class="li">${ck('done',b.id,k,dn(b,k),'Marcar '+b.t)}<button class="t ${dn(b,k)?'off':''}" data-a="edit" data-i="${esc(b.id)}" data-k="${k}">${esc(b.t)}<small>${esc([time(b),an(b.a),b.n].filter(Boolean).join(' · '))}</small></button></li>`;
const hab=k=>srt('habits').map(h=>{const v=hd(k,h.id),s=streak(h.id);return`<button class="hb ${v?'on':''}" id="h-${esc(h.id)}" style="--k:${ak(h.a)}" data-a="hab" data-i="${esc(h.id)}" data-k="${k}" aria-pressed="${v}"><b>${esc(h.n)}</b><span>${s?`${s} ${s===1?'día':'días'} seguidos`.replace('1 día seguidos','1 día'):'Sin racha'}<em>${v?'✓':''}</em></span></button>`}).join('')||'<p class="none">Todavía no hay hábitos.</p>';
const mood=k=>`<div class="mood">${MOOD.map((m,i)=>`<button id="m${i}" class="${day(k).mood===m?'on':''}" data-a="mood" data-v="${m}" data-k="${k}">${m}</button>`).join('')}</div>`;
const agua=k=>`<div class="agua">${Array.from({length:8},(_,i)=>`<button id="w${i}" class="${i<(day(k).water||0)?'on':''}" data-a="agua" data-v="${i+1}" data-k="${k}" aria-label="${i+1} vasos"></button>`).join('')}</div>`;
const wnav=()=>`<div class="row"><button class="btn g" data-a="go" data-v="-7">Anterior</button><button class="btn g" data-a="hoy">Hoy</button><button class="btn g" data-a="go" data-v="7">Siguiente</button></div>`;
const plan=(t,s,nav)=>`<div class="head"><div><h1>Mi plan</h1><p>${s}</p></div><button class="btn" data-a="new" data-k="${sel}">Agregar</button></div><div class="head"><div class="seg">${[['semana','Semana'],['horario','Horario'],['dia','Día']].map(x=>`<a href="#${x[0]}" class="${x[0]===t?'on':''}">${x[1]}</a>`).join('')}</div>${nav}</div>`;
function timeline(k){const A=420,Z=1440,x=m=>100*(Math.min(Z,Math.max(A,m))-A)/(Z-A),L=on(k).filter(b=>b.s!=null),m=mins();
 return`<div class="tl" aria-hidden="true">${L.map(b=>b.e!=null?`<i style="left:${x(b.s)}%;width:${x(b.e)-x(b.s)}%;background:${ak(b.a)}"></i>`:`<i class="pt" style="left:${x(b.s)}%;background:${ak(b.a)}"></i>`).join('')}${m>=A?`<u style="left:${x(m)}%"></u>`:''}</div><div class="hrs" aria-hidden="true"><span>7</span><span>10</span><span>13</span><span>16</span><span>19</span><span>22</span><span>24</span></div>`}
function lay(L){let G=[],end=-1,out=[];const fin=()=>{let c=[];G.forEach(b=>{let i=c.findIndex(e=>e<=b.s);if(i<0)i=c.length;c[i]=b.x;b.l=i});G.forEach(b=>b.c=c.length);out.push(...G);G=[]};
 L.map(b=>({...b,x:Math.max(b.e??0,b.s+38)})).sort((a,b)=>a.s-b.s).forEach(b=>{if(b.s>=end&&G.length)fin();if(!G.length)end=-1;G.push(b);end=Math.max(end,b.x)});if(G.length)fin();return out}
function hours(ks){const L=ks.map(k=>on(k).filter(b=>b.s!=null)),h0=Math.min(7,...L.flat().map(b=>Math.floor(b.s/60))),Y=m=>(m-h0*60)*.9;
 return{h0,html:`<div class="bod"><div class="ax">${Array.from({length:24-h0},(_,i)=>`<div>${p2(i+h0)}:00</div>`).join('')}</div>${ks.map((k,j)=>{let E=L[j];
 if(ks.length>1){const q={},r=[];E.forEach(b=>{if(b.e!=null)return r.push(b);const z=Math.floor(b.s/60);(q[z]=q[z]||[]).push(b)});Object.values(q).forEach(g=>r.push(g.length>1?{id:'',s:g[0].s,a:g[0].a,t:g.length+' cosas',done:g.every(b=>dn(b,k))?{[k]:1}:{}}:g[0]));E=r}
 return`<div class="dy" data-a="slot" data-k="${k}" data-h="${h0}">${lay(E).map(b=>`<button class="ev ${b.e==null?'pt':''} ${dn(b,k)?'off':''}" data-a="${b.id?'edit':'open'}" data-i="${esc(b.id)}" data-k="${k}" style="--a:${ak(b.a)};top:${Y(b.s)}px;height:${(b.x-b.s)*.9-2}px;left:calc(${100*b.l/b.c}% + 2px);width:calc(${100/b.c}% - 4px)">${b.e==null?`${time(b)} ${esc(b.t)}`:`${esc(b.t)}<small>${time(b)}</small>`}</button>`).join('')}${k===now()&&mins()>=h0*60?`<div class="now" style="top:${Y(mins())}px"></div>`:''}</div>`}).join('')}</div>`}}
const rango=()=>{const w=wk7(sel);return`Del ${dl(w[0])} al ${dl(w[6])}`};
/* vistas */
const V={
inicio(){const k=now(),d=new Date(),h=d.getHours(),B=on(k),hs=D.habits.size,G=all('goals').filter(g=>g.a!=='main'),mn=D.goals.get('main'),by=srt('buys').filter(b=>!b.d);
 return`<div class="grid"><section class="card dk hero c8"><div><div class="n">${d.getDate()}</div><div><h1>${h<6||h>=20?'Buenas noches':h<13?'Buen día':'Buenas tardes'}, <em>${esc(nombre)}</em></h1><p class="mut" style="margin-top:8px">${DN[wd(k)]} ${d.getDate()} de ${MN[d.getMonth()]}.</p></div></div><div class="week">${wk7(k).map(x=>`<a href="#dia" data-a="day" data-k="${x}" class="${x===k?'on':''}">${DN[wd(x)].slice(0,3)}<span class="rg" style="--p:${dp(x)}">${par(x).getDate()}</span></a>`).join('')}</div></section>
<section class="card c4"><h2>Hoy llevás</h2><div class="row" style="gap:18px;flex-wrap:nowrap;margin-top:14px"><div class="ring" style="--p:${dp(k)}">${dp(k)}%</div><div><b>${B.filter(b=>dn(b,k)).length} de ${B.length}</b><p class="mut">del plan</p><b>${hc(k)} de ${hs}</b><p class="mut">hábitos</p><b>${day(k).water||0} de 8</b><p class="mut">vasos de agua</p></div></div></section>
<section class="card c12"><div class="ch"><h2>Tu día</h2><a class="lk" href="#dia" data-a="day" data-k="${k}">Ver por horas</a></div>${timeline(k)}</section>
<section class="card c7"><div class="ch"><h2>Plan de hoy</h2><button class="lk" data-a="new" data-k="${k}">Agregar</button></div><ul>${B.map(b=>li(b,k)).join('')||'<li class="none">Hoy está libre. Agregá algo o dejalo así.</li>'}</ul></section>
<div class="stk c5"><section class="card" style="background:#ecd6d3;border-color:#0000"><h2 style="margin-bottom:10px">¿Cómo estás hoy?</h2>${mood(k)}<h2 style="margin:20px 0 10px">Agua</h2>${agua(k)}</section><section class="card dk">${vcard([],'<a class="lk" style="color:var(--sky);margin:8px 0 -8px" href="#diario">Escribir en mi diario</a>')}</section>${mn?.w?`<section class="card"><p class="mut">Mi palabra del año</p><p class="pal" style="margin:6px 0 10px"><i>${esc(mn.w)}</i></p><p>${esc(mn.f)}</p><h2 style="margin:18px 0 4px">Mis prioridades</h2><p>${esc(mn.p)}</p><h2 style="margin:14px 0 4px">Lo que suelto</h2><p>${esc(mn.x)}</p></section>`:''}</div>
<section class="c12"><div class="ch"><h2>Hábitos de hoy</h2><a class="lk" href="#habitos">Ver la semana</a></div><div class="habs">${hab(k)}</div></section>
<section class="card dk c7"><div class="ch"><h2>Mi objetivo principal</h2><a class="lk" style="color:var(--sky)" href="#metas">Ver metas</a></div><p style="font:400 27px/1.15 var(--serif)">${esc(mn?mn.t:'')||'Todavía no lo escribiste.'}</p><p class="mut" style="margin:16px 0 7px">${G.filter(g=>g.d).length} de ${G.length} metas cumplidas</p><div class="bar"><i style="width:${pct(G.filter(g=>g.d).length,G.length)}%"></i></div></section>
<section class="card c5" style="background:#d9cedb;border-color:#0000"><div class="ch"><h2>Próximas compras</h2><a class="lk" href="#compras">Ver todas</a></div><ul>${by.slice(0,3).map(b=>`<li class="li" style="grid-template-columns:minmax(0,1fr) auto;border-color:#3030301f"><span>${esc(b.t)}</span><span class="mut">${b.p?pct(b.s||0,b.p)+'%':'Sin precio'}</span></li>`).join('')||'<li class="none">Nada pendiente.</li>'}</ul></section></div>`},
semana(){return plan('semana',rango(),wnav())+`<div class="board" id="board">${wk7(sel).map((k,i)=>`<section class="dc ${k===now()?'hoy':''}" style="--k:${DK[i]}"><h2><a href="#dia" data-a="day" data-k="${k}">${DN[i]}</a><span>${par(k).getDate()}</span></h2>${on(k).map(b=>`<div class="it" style="--a:color-mix(in srgb,${ak(b.a)} 72%,#303030)">${ck('done',b.id,k,dn(b,k),'Marcar '+b.t)}<button class="t ${dn(b,k)?'off':''}" data-a="edit" data-i="${esc(b.id)}" data-k="${k}">${b.s!=null?`<small>${time(b)}</small>`:''}${esc(b.t)}</button></div>`).join('')}<button class="add" data-a="new" data-k="${k}">+ Agregar</button></section>`).join('')}</div>`},
horario(){const w=wk7(sel);return plan('horario',rango()+'. Tocá un hueco para cargar algo a esa hora.',wnav())+`<div class="hz w7" id="hz" tabindex="0" aria-label="Horario de la semana"><div class="top"><span></span>${w.map((k,i)=>`<a href="#dia" data-a="day" data-k="${k}" class="${k===now()?'hoy':''}">${DN[i].slice(0,3)} ${par(k).getDate()}</a>`).join('')}</div>${hours(w).html}</div>`},
dia(){const k=sel,F=on(k).filter(b=>b.s==null),L=on(k).filter(b=>b.s!=null);return plan('dia',`${DN[wd(k)]} ${par(k).getDate()} de ${MN[par(k).getMonth()]}. Tocá un hueco para cargar algo a esa hora.`,`<div class="row"><button class="btn g" data-a="go" data-v="-1">Anterior</button><button class="btn g" data-a="hoy">Hoy</button><button class="btn g" data-a="go" data-v="1">Siguiente</button></div>`)+`<div class="day2"><div class="hz w1" id="hz" tabindex="0" aria-label="Horario del día">${hours([k]).html}</div><div class="grid"><section class="card c12"><h2>Sin horario</h2><ul>${F.map(b=>li(b,k)).join('')||'<li class="none">Nada pendiente sin hora.</li>'}</ul><button class="add" data-a="new" data-k="${k}">+ Agregar pendiente</button></section><section class="card c12"><h2>Con horario</h2><ul>${L.map(b=>li(b,k)).join('')||'<li class="none">Todavía no hay nada con hora.</li>'}</ul></section></div></div>`},
habitos(){const k=now(),w=wk7(sel),H=srt('habits'),y0='2027-01-01',off=wd(y0);return`<div class="head"><div><h1>Hábitos</h1><p>Tocá uno cuando lo hacés y se apaga hasta mañana.</p></div><button class="btn" data-a="nhab">Nuevo hábito</button></div><div class="grid"><section class="c12"><div class="habs">${hab(k)}</div></section>
<section class="card c7"><div class="ch"><h2>${rango()}</h2></div>${wnav()}<table class="ht" style="margin-top:10px"><thead><tr><th></th>${w.map((x,i)=>`<th scope="col">${DS[i]}<br>${par(x).getDate()}</th>`).join('')}</tr></thead><tbody>${H.map(h=>`<tr><td><button data-a="ehab" data-i="${esc(h.id)}">${esc(h.n)}</button></td>${w.map(x=>`<td><button class="sq ${hd(x,h.id)?'on':''}" id="s-${esc(h.id)}-${x}" style="--k:${ak(h.a)}" data-a="hab" data-i="${esc(h.id)}" data-k="${x}" aria-pressed="${hd(x,h.id)}" aria-label="${esc(h.n)}, ${dl(x)}"></button></td>`).join('')}</tr>`).join('')}</tbody></table><p class="mut" style="margin-top:10px">Tocá el nombre para cambiarlo o borrarlo.</p></section>
<section class="card c5"><h2 style="margin-bottom:14px">Cuántos hiciste por día</h2><div class="cols">${w.map((x,i)=>`<div>${hc(x)}<span><i style="height:${pct(hc(x),H.length)}%"></i></span>${DS[i]}</div>`).join('')}</div><h2 style="margin:24px 0 10px">Agua de hoy</h2>${agua(k)}<h2 style="margin:20px 0 10px">Ánimo de hoy</h2>${mood(k)}</section>
<section class="card c12"><h2 style="margin-bottom:12px">Tu 2027, día por día</h2><div class="scroll" id="yr" tabindex="0" aria-label="Mapa del año"><div class="yr">${off?`<i style="grid-row:span ${off};background:none"></i>`:''}${Array.from({length:365},(_,i)=>{const x=plus(y0,i),n=pct(hc(x),H.length);return`<i title="${dl(x)}: ${hc(x)}" class="${x===k?'h':''}"${n?` style="background:color-mix(in srgb,var(--skyd) ${25+.75*n}%,#f0e0de)"`:''}></i>`}).join('')}</div></div><p class="mut" style="margin-top:8px">De enero a diciembre. Cuanto más oscuro, más hábitos hiciste ese día.</p></section></div>`},
metas(){const G=srt('goals').filter(g=>g.a!=='main'),mn=D.goals.get('main'),F=G.filter(g=>tri==='Todas'||g.q===tri),dd=G.filter(g=>g.d).length;return`<div class="head"><div><h1>Metas 2027</h1><p>Tocá el calendario de una meta para darle día y hora en tu semana.</p></div><button class="btn" data-a="ngoal">Nueva meta</button></div><section class="card dk" style="margin-bottom:14px"><button data-a="egoal" data-i="main"><span class="mut">Mi objetivo principal</span><span style="display:block;font:400 clamp(26px,4vw,36px)/1.12 var(--serif);margin:6px 0 18px">${esc(mn?mn.t:'')||'Tocá para escribirlo'}</span></button><div class="bar"><i style="width:${pct(dd,G.length)}%"></i></div><p class="mut" style="margin-top:8px">${dd} de ${G.length} metas cumplidas</p></section><div class="seg" style="margin-bottom:14px">${['Todas',...TRI].map(t=>`<button class="${t===tri?'on':''}" data-a="tri" data-v="${t}">${t}</button>`).join('')}</div><div class="masonry">${Object.keys(AR).map(a=>{const T=G.filter(g=>g.a===a),L=F.filter(g=>g.a===a);if(!L.length)return'';return`<section class="card ar" style="--k:${ak(a)}"><div class="ch"><h2>${an(a)}</h2><span class="mut">${T.filter(g=>g.d).length} de ${T.length}</span></div>${mn?.why?.[a]?`<p style="margin:-2px 0 12px">${esc(mn.why[a])}</p>`:''}<div class="bar"><i style="width:${pct(T.filter(g=>g.d).length,T.length)}%"></i></div><ul style="margin-top:8px">${L.map(gl).join('')}</ul></section>`}).join('')||'<p class="none">No hay metas en este trimestre.</p>'}</div>`},
compras(){const B=srt('buys'),P=B.filter(b=>!b.d),G=srt('goals').filter(g=>g.a==='compras'),st=['USD','ARS'].map(c=>{const L=P.filter(b=>b.p&&(b.c||'ARS')===c);return L.length?`<div><span class="mut">Falta juntar</span><div class="big">${money(L.reduce((s,b)=>s+Math.max(0,b.p-(b.s||0)),0),c)}</div></div><div><span class="mut">Ya ahorraste</span><div class="big">${money(L.reduce((s,b)=>s+(b.s||0),0),c)}</div></div>`:''}).join(''),sp=P.filter(b=>!b.p).length;
 return`<div class="head"><div><h1>Compras</h1><p>Equipo nuevo con plata ahorrada, sin endeudarte.</p></div><button class="btn" data-a="nbuy">Nueva compra</button></div><section class="card dk" style="margin-bottom:14px"><div class="stats">${st||'<p>Poné un precio y la app calcula cuánto separar por mes.</p>'}</div>${sp?`<p class="mut" style="margin-top:14px">${sp===1?'Hay 1 compra sin precio y no suma':`Hay ${sp} compras sin precio y no suman`} en este total.</p>`:''}</section><div class="grid">${B.map((b,i)=>{const f=Math.max(0,(b.p||0)-(b.s||0));let m='Poné una fecha para saber cuánto separar por mes.';if(b.d)m='¡Comprado!';else if(!b.p)m='Falta el precio.';else if(!f)m='Ya tenés toda la plata.';else if(b.w){const[y,q]=b.w.split('-').map(Number),d=new Date(),n=(y-d.getFullYear())*12+q-1-d.getMonth();m=n<0?'La fecha ya pasó. Elegí una nueva.':`${money(Math.ceil(f/Math.max(1,n)),b.c)} por mes hasta ${MN[q-1]} de ${y}.`}
 return`<section class="card ar c4" style="--k:${b.d?'#e6e0df':['#e2bfbb','#d9cedb','#ead4c6','#e8dcc6'][i%4]}"><div class="ch" style="align-items:start"><button data-a="ebuy" data-i="${esc(b.id)}"><h2 class="${b.d?'off':''}">${esc(b.t)}</h2></button>${ck('buy',b.id,'x',b.d,'Comprado: '+b.t)}</div><p style="font-weight:700;margin-bottom:8px">${b.p?`${money(b.s||0,b.c)} de ${money(b.p,b.c)}`:'Sin precio'}</p><div class="bar"><i style="width:${Math.min(100,pct(b.s||0,b.p||0))}%"></i></div><p style="margin:10px 0 14px">${m}</p>${b.n?`<p class="mut" style="margin-bottom:12px">${esc(b.n)}</p>`:''}<button class="btn g" data-a="ebuy" data-i="${esc(b.id)}">Cargar precio o ahorro</button></section>`}).join('')||'<p class="none c12">Todavía no hay compras.</p>'}<section class="card c12"><div class="ch"><h2>Cómo lo junto</h2><button class="lk" data-a="ngoal" data-v="compras">Agregar</button></div><ul>${G.map(gl).join('')||'<li class="none">Sin pasos todavía.</li>'}</ul></section></div>`}};
const gl=g=>`<li class="li">${ck('goal',g.id,'x',g.d,'Cumplida: '+g.t)}<button class="t ${g.d?'off':''}" data-a="egoal" data-i="${esc(g.id)}">${esc(g.t)}<small>${esc(g.q||'')}</small></button><button class="ib" data-a="agen" data-i="${esc(g.id)}" aria-label="Agendar: ${esc(g.t)}">${ico('cal')}</button></li>`;
/* links por grupo */
const GK=['#e2bfbb','#d9cedb','#ead4c6','#d3dbd0','#e8dcc6','#cfd6da','#ece6e4'],GN=['Rosa viejo','Lila','Durazno','Verde','Arena','Gris azulado','Neutro'],SEC={trabajo:'Trabajo',iglesia:'Iglesia'};
const grp=s=>srt('spaces').filter(g=>g.sec===s),lks=g=>Array.isArray(g.links)?g.links:[];
const url=u=>{try{const x=new URL(/^[a-z][\w+.-]*:/i.test(u)?u:'https://'+u);return x.protocol==='https:'&&x.hostname.includes('.')?x.href:''}catch(_){return''}};
const site=u=>{let h='';try{h=new URL(u).hostname.replace(/^www\./,'')}catch(_){}return/notion/.test(h)?'Notion':h==='docs.google.com'?(/spreadsheets/.test(u)?'Planilla':'Google Docs'):h==='drive.google.com'?'Drive':/canva/.test(h)?'Canva':/instagram/.test(h)?'Instagram':h==='claude.ai'?'Claude':/whatsapp|wa\.me/.test(h)?'WhatsApp':h};
const gcard=g=>{const nx=all('blocks').filter(b=>b.date>=now()&&String(b.t).startsWith(g.t+' · ')&&!dn(b,b.date)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.s??0)-(b.s??0))[0];
 return`<section class="card" style="--k:${GK[g.c]||GK[0]}"><div class="ch" style="margin-bottom:4px"><h2>${esc(g.t)}</h2><button class="ib" style="margin:-10px -10px -10px 0;color:inherit" data-a="egrp" data-i="${esc(g.id)}" aria-label="Personalizar ${esc(g.t)}">${ico('edit')}</button></div>${g.n?`<p style="white-space:pre-line">${esc(g.n)}</p>`:''}${nx?`<p style="margin-top:6px;font-size:14.5px"><b>Próximo:</b> ${esc(nx.t.slice(g.t.length+3))}, ${dl(nx.date)}${nx.s!=null?' '+hm(nx.s):''}</p>`:''}${lks(g).map((l,j)=>{const u=url(l.u||'');return`<div class="ln">${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l.t)}<small>${esc(l.n||site(u))}</small></a>`:`<span style="padding:10px 13px">${esc(l.t)}</span>`}<button class="ib" data-a="elink" data-i="${esc(g.id)}" data-v="${j}" aria-label="Editar ${esc(l.t)}">${ico('edit')}</button></div>`}).join('')}<div class="row" style="margin-top:8px"><button class="add" style="color:inherit" data-a="nlink" data-i="${esc(g.id)}">+ Agregar link</button>${g.go==='terra'&&view!=='terra'?'<a class="btn" style="display:grid;place-items:center;text-decoration:none;margin-left:auto" href="#terra">Abrir planner</a>':''}</div></section>`};
const lpage=(s,p)=>`<div class="head"><div><h1>${SEC[s]}</h1><p>${p}</p></div><button class="btn" data-a="ngrp" data-v="${s}">Nuevo grupo</button></div><div class="lkg">${grp(s).map(gcard).join('')||'<p class="none">Todavía no hay grupos. Creá uno y sumale tus links.</p>'}</div>`;
V.trabajo=()=>lpage('trabajo','Los links de cada cliente. Con el lápiz cambiás nombre, color, orden o los borrás.');
V.iglesia=()=>lpage('iglesia','Todo lo de multimedia a mano. Con el lápiz cambiás nombre, color, orden o los borrás.');
V.mas=()=>`<div class="head"><h1>Más</h1></div><div class="mas">${[...NAV.filter(n=>!BAR.includes(n[0])),['copia','Copia']].map((n,i)=>`<a href="#${n[0]}" style="--k:${GK[i%7]}">${ico(n[0])}${n[1]}</a>`).join('')}</div>`;
/* diario: versículos textuales de la Reina-Valera 1909 (dominio público) */
const FE=['Agradecida','Contenta','Tranquila','Cansada','Ansiosa','Triste','Enojada','Sola','Confundida','Con culpa','Con miedo','Sin ganas'],MF={Agotada:3,Cansada:3,Bien:2,'Con energía':1,Radiante:0};
const VS=[["Salmos 103:1-2","Bendice, alma mía, a Jehová; y bendigan todas mis entrañas su santo nombre. Bendice, alma mía a Jehová, y no olvides ninguno de sus beneficios.",[0]],["Salmos 118:24","Este es el día que hizo Jehová: nos gozaremos y alegraremos en él.",[0,1]],["Salmos 126:3","Grandes cosas ha hecho Jehová con nosotros; estaremos alegres.",[0,1]],["1 Tesalonicenses 5:16-18","Estad siempre gozosos. Orad sin cesar. Dad gracias en todo; porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.",[0,1]],["Santiago 1:17","Toda buena dádiva y todo don perfecto es de lo alto, que desciende del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.",[0]],["Colosenses 3:15","Y la paz de Dios gobierne en vuestros corazones, a la cual asimismo sois llamados en un cuerpo; y sed agradecidos.",[0,2]],["Filipenses 4:4","Gozaos en el Señor siempre: otra vez digo: Que os gocéis.",[1]],["Salmos 16:11","Me mostrarás la senda de la vida: hartura de alegrías hay con tu rostro; deleites en tu diestra para siempre.",[1]],["Romanos 15:13","Y el Dios de esperanza os llene de todo gozo y paz creyendo, para que abundéis en esperanza por la virtud del Espíritu Santo.",[1,2]],["Salmos 23:1-3","Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará yacer: junto a aguas de reposo me pastoreará. Confortará mi alma; guiaráme por sendas de justicia por amor de su nombre.",[2,3]],["Juan 14:27","La paz os dejo, mi paz os doy: no como el mundo la da, yo os la doy. No se turbe vuestro corazón, ni tenga miedo.",[2,4,10]],["Salmos 4:8","En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado.",[2,4]],["Isaías 26:3","Tú le guardarás en completa paz, cuyo pensamiento en ti persevera; porque en ti se ha confiado.",[2,4]],["Salmos 46:10","Estad quietos, y conoced que yo soy Dios: ensalzado he de ser entre las gentes, ensalzado seré en la tierra.",[2,3]],["Mateo 11:28-30","Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar. Llevad mi yugo sobre vosotros, y aprended de mí, que soy manso y humilde de corazón; y hallaréis descanso para vuestras almas. Porque mi yugo es fácil, y ligera mi carga.",[3]],["Isaías 40:29-31","El da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas. Los mancebos se fatigan y se cansan, los mozos flaquean y caen: Mas los que esperan a Jehová tendrán nuevas fuerzas; levantarán las alas como águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.",[3,11]],["Marcos 6:31","Y él les dijo: Venid vosotros aparte al lugar desierto, y reposad un poco. Porque eran muchos los que iban y venían, que ni aun tenían lugar de comer.",[3]],["Salmos 127:2","Por demás os es el madrugar a levantaros, el veniros tarde a reposar, el comer pan de dolores: pues que a su amado dará Dios el sueño.",[3]],["Éxodo 33:14","Y él dijo: Mi rostro irá contigo, y te haré descansar.",[3,7]],["Filipenses 4:6-7","Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias. Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús.",[4]],["1 Pedro 5:7","Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros.",[4]],["Mateo 6:34","Así que, no os congojéis por el día de mañana; que el día de mañana traerá su fatiga: basta al día su afán.",[4]],["Salmos 94:19","En la multitud de mis pensamientos dentro de mí, tus consolaciones alegraban mi alma.",[4]],["Salmos 55:22","Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.",[4,3]],["Salmos 34:18","Cercano está Jehová a los quebrantados de corazón; y salvará a los contritos de espíritu.",[5]],["Salmos 30:5","Porque un momento será su furor; mas en su voluntad está la vida: por la tarde durará el lloro, y a la mañana vendrá la alegría.",[5]],["Mateo 5:4","Bienaventurados los que lloran: porque ellos recibirán consolación.",[5]],["Salmos 42:11","¿Por qué te abates, oh alma mía, y por qué te conturbas en mí? Espera a Dios; porque aun le tengo de alabar; es él salvamento delante de mí, y el Dios mío.",[5,11]],["Lamentaciones 3:22-23","Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.",[5,9]],["Apocalipsis 21:4","Y limpiará Dios toda lágrima de los ojos de ellos; y la muerte no será más; y no habrá más llanto, ni clamor, ni dolor: porque las primeras cosas son pasadas.",[5]],["Santiago 1:19-20","Por esto, mis amados hermanos, todo hombre sea pronto para oir, tardío para hablar, tardío para airarse: Porque la ira del hombre no obra la justicia de Dios.",[6]],["Efesios 4:26","Airaos, y no pequéis; no se ponga el sol sobre vuestro enojo",[6]],["Efesios 4:32","Antes sed los unos con los otros benignos, misericordiosos, perdonándoos los unos a los otros, como también Dios os perdonó en Cristo.",[6]],["Proverbios 15:1","La blanda respuesta quita la ira: mas la palabra áspera hace subir el furor.",[6]],["Romanos 12:18","Si se puede hacer, cuanto está en vosotros, tened paz con todos los hombres.",[6]],["Salmos 27:10","Aunque mi padre y mi madre me dejaran, Jehová con todo me recogerá.",[7]],["Isaías 41:10","No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",[7,10]],["Mateo 28:20","Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.",[7]],["Deuteronomio 31:8","Y Jehová es el que va delante de ti; él será contigo, no te dejará, ni te desamparará; no temas, ni te intimides.",[7,10]],["Salmos 139:9-10","Si tomare las alas del alba, y habitare en el extremo de la mar, Aun allí me guiará tu mano, y me asirá tu diestra.",[7]],["Proverbios 3:5-6","Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas.",[8]],["Santiago 1:5","Y si alguno de vosotros tiene falta de sabiduría, demándela a Dios, el cual da a todos abundantemente, y no zahiere; y le será dada.",[8]],["Salmos 119:105","Lámpara es a mis pies tu palabra, y lumbrera a mi camino.",[8]],["Salmos 32:8","Te haré entender, y te enseñaré el camino en que debes andar: sobre ti fijaré mis ojos.",[8]],["Jeremías 29:11","Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",[8,11]],["1 Juan 1:9","Si confesamos nuestros pecados, él es fiel y justo para que nos perdone nuestros pecados, y nos limpie de toda maldad.",[9]],["Romanos 8:1","Ahora pues, ninguna condenación hay para los que están en Cristo Jesús, los que no andan conforme a la carne, mas conforme al espíritu.",[9]],["Salmos 103:12","Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones.",[9]],["Isaías 1:18","Venid luego, dirá Jehová, y estemos a cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos: si fueren rojos como el carmesí, vendrán a ser como blanca lana.",[9]],["2 Corintios 5:17","De modo que si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas.",[9]],["Josué 1:9","Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.",[10]],["Salmos 27:1","Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?",[10]],["2 Timoteo 1:7","Porque no nos ha dado Dios el espíritu de temor, sino el de fortaleza, y de amor, y de templanza.",[10]],["Salmos 56:3","En el día que temo, yo en ti confío.",[10]],["Gálatas 6:9","No nos cansemos, pues, de hacer bien; que a su tiempo segaremos, si no hubiéremos desmayado.",[11]],["Filipenses 4:13","Todo lo puedo en Cristo que me fortalece.",[11]],["Colosenses 3:23","Y todo lo que hagáis, hacedlo de ánimo, como al Señor, y no a los hombres",[11]],["Filipenses 1:6","Estando confiado de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo",[11]],["2 Corintios 12:9","Y me ha dicho: Bástate mi gracia; porque mi potencia en la flaqueza se perfecciona. Por tanto, de buena gana me gloriaré más bien en mis flaquezas, porque habite en mí la potencia de Cristo.",[11,3]]];
let jd={x:'',f:[]},jo=null,vn=0;
const vpick=F=>{const n=F.length?F:day(now()).mood in MF?[MF[day(now()).mood]]:[],L=n.length?VS.filter(v=>v[2].some(x=>n.includes(x))):VS,d=par(now());return L[(Math.floor(d/864e5)+vn)%L.length]};
const vcard=(F,more)=>{const v=vpick(F);return`<p class="mut">Palabra para hoy</p><p class="vs" style="margin-top:8px">${esc(v[1])}</p><p class="vr">${v[0]}</p>${more}`};
const HOT=/suicid|matarme|quitarme la vida|no quiero (vivir|seguir viviendo|estar viva)|quiero (morir|desaparecer)|ganas de (vivir|morir)|cortarme|lastimarme|hacerme da[ñn]o|me (peg[aóo]|abus[aóo]|viol[aóo])/i;
const ayuda='<div class="ay" role="note"><b>Esto no lo tenés que cargar sola.</b><p style="margin-top:6px">Contáselo hoy a alguien de confianza que pueda estar con vos. Si estás en peligro ahora, llamá al 911 o al 107.</p><p><a href="tel:+541152751135">(011) 5275-1135</a>, Centro de Asistencia al Suicida, desde todo el país. En Capital y Gran Buenos Aires, <a href="tel:135">135</a>.</p><p><a href="tel:144">144</a>, si alguien te está lastimando.</p></div>';
const jall=()=>all('journal').sort((a,b)=>(b.at||0)-(a.at||0));
const jver=j=>{const n=(j.f||[]).map(x=>FE.indexOf(x)).filter(x=>x>=0),L=VS.filter(v=>v[2].some(x=>n.includes(x)));if(!L.length)return'';const v=L[Math.floor((j.at||0)/1000)%L.length];return`<blockquote><p class="vs">${esc(v[1])}</p><p class="vr">${v[0]}</p></blockquote>`};
const jent=j=>{const d=new Date(j.at||0),T=`${DN[(d.getDay()+6)%7]} ${d.getDate()} de ${MN[d.getMonth()]}, ${hm(d.getHours()*60+d.getMinutes())}`,ab=jo===j.id;
 return`<section class="card c12">${ab?'<div class="ch">':''}<button style="${ab?'':'width:100%;'}min-height:44px" data-a="jopen" data-i="${esc(j.id)}" aria-expanded="${ab}"><span class="mut">${T}${j.f?.length?' · '+esc(j.f.join(', ')):''}</span>${ab?'':`<span style="display:block;margin-top:4px;overflow-wrap:anywhere">${esc((j.x||'').slice(0,130))}${(j.x||'').length>130?'…':''}</span>`}</button>${ab?`<button class="ib" data-a="ejou" data-i="${esc(j.id)}" aria-label="Editar esta entrada">${ico('edit')}</button></div><div class="je">${j.x?`<p class="pre">${esc(j.x)}</p>`:''}${HOT.test(j.x||'')?ayuda:''}${jver(j)}</div>`:''}</section>`};
V.diario=()=>{const F=jd.f,L=jall();return`<div class="head"><div><h1>Diario</h1><p>Escribí como te salga, sin ordenar nada.</p></div></div><div class="grid"><section class="card c7" style="background:#ecd6d3;border-color:#0000"><h2 style="margin-bottom:10px">¿Cómo estás?</h2><div class="fe">${FE.map((f,i)=>`<button id="fe${i}" class="${F.includes(i)?'on':''}" aria-pressed="${F.includes(i)}" data-a="jfe" data-v="${i}">${f}</button>`).join('')}</div><label for="jx" style="display:block;font-weight:700;margin:18px 0 8px">Contame qué pasó</label><textarea class="in" id="jx" rows="7" maxlength="8000">${esc(jd.x)}</textarea><div class="row" style="margin-top:12px"><button class="btn" data-a="jsave">Guardar</button></div><p class="mut" style="margin-top:12px;color:#5f4f4d">El versículo cambia según lo que marques. Tu diario se guarda en tu usuario, separado de las cuentas de la casa.</p></section><section class="card dk c5">${vcard(F,'<button class="btn g" style="margin-top:18px;background:none;color:inherit;border-color:#ffffff50" data-a="jotro">Otro versículo</button>')}</section><details class="ay c12"><summary>¿Estás pasando un momento difícil? Acá hay ayuda</summary>${ayuda.replace('class="ay"','')}</details>${L.length?`<h2 class="c12" style="font:400 30px/1 var(--serif);margin-top:12px">Lo que escribiste</h2>${L.map(jent).join('')}<p class="mut c12">Versículos: Reina-Valera 1909.</p>`:''}</div>`};
R0.addEventListener('input',e=>{if(e.target.id==='jx')jd.x=e.target.value});
/* planner de Terra Gym */
let tv='mes',tm=now().slice(0,7);
const posts=()=>all('terra').filter(x=>x.k!=='rec').sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:(a.date||'9')>(b.date||'9')?1:(a.s??0)-(b.s??0)),recs=()=>all('terra').filter(x=>x.k==='rec').sort((a,b)=>(!!a.d-!!b.d)||((a.date||'9')<(b.date||'9')?-1:1));
const cuando=x=>x.date?`${DN[wd(x.date)].slice(0,3)} ${dl(x.date)}${x.s!=null?' '+hm(x.s):''}`:'Sin fecha';
const tcard=x=>`<div class="tc" style="--f:${fo(x.f)}"><button data-a="etp" data-i="${esc(x.id)}"><small>${esc(x.f)} · ${cuando(x)}</small>${esc(x.t)}</button><select class="st" id="e-${esc(x.id)}" data-st="${esc(x.id)}" aria-label="Estado de ${esc(x.t)}">${opt(EST.map(e=>[e,e]),x.st)}</select></div>`;
V.terra=()=>{const A=posts(),R=recs(),M=A.filter(x=>x.date?.startsWith(tm)),[y,m]=tm.split('-').map(Number),n=new Date(y,m,0).getDate(),f=wd(tm+'-01'),nx=A.find(x=>x.date>=now()&&x.st!=='Publicado'),nr=R.filter(x=>!x.d).length,g=all('spaces').find(g=>g.go==='terra');
 const nav=`<div class="row"><button class="btn g" data-a="tmes" data-v="-1">Anterior</button><button class="btn g" data-a="tmes" data-v="0">Este mes</button><button class="btn g" data-a="tmes" data-v="1">Siguiente</button></div>`;
 let b='';
 if(tv==='mes')b=`<div class="head" style="margin-bottom:12px"><h2 style="font:400 30px/1 var(--serif)">${MN[m-1][0].toUpperCase()+MN[m-1].slice(1)} ${y}</h2>${nav}</div><div class="mes">${DN.map(d=>`<b>${d.slice(0,3)}</b>`).join('')}${f?`<i style="grid-column:span ${f}"></i>`:''}${Array.from({length:n},(_,i)=>{const k=`${tm}-${p2(i+1)}`;return`<div class="md ${k===now()?'hoy':''}" data-a="ntp" data-k="${k}"><span>${i+1}</span>${M.filter(x=>x.date===k).map(x=>`<button class="pz ${x.st==='Publicado'?'off':''}" style="--f:${fo(x.f)}" data-a="etp" data-i="${esc(x.id)}"><small>${x.s!=null?hm(x.s)+' ':''}${esc(x.f)}</small>${esc(x.t)}</button>`).join('')}</div>`}).join('')}</div><div class="ag">${M.map(tcard).join('')||'<p class="none">No hay nada cargado este mes.</p>'}</div>`;
 if(tv==='tablero')b=`<div class="tb" id="tb">${(A.some(x=>x.st==='Idea')?EST:[...EST.slice(1),'Idea']).map(e=>{const L=A.filter(x=>x.st===e);return`<section><h2>${e}<span>${L.length}</span></h2>${L.map(tcard).join('')||'<p class="mut">Nada por acá.</p>'}</section>`}).join('')}</div>`;
 if(tv==='grabar')b=`<div class="lkg">${R.map(x=>`<section class="card" style="--k:${x.d?'#e6e0df':FO.Grabación}"><div class="ch" style="align-items:start;margin-bottom:4px"><button data-a="etr" data-i="${esc(x.id)}"><h2 class="${x.d?'off':''}">${esc(x.t)}</h2></button>${ck('trec',x.id,'x',x.d,'Grabado: '+x.t)}</div><p><b>${x.date?`Antes del ${dl(x.date)}`:'Sin fecha'}</b>${!x.d&&x.date&&x.date<now()?' <span style="color:var(--red);font-weight:700">Pasó la fecha</span>':''}</p>${x.n?`<p style="margin-top:8px;white-space:pre-line">${esc(x.n)}</p>`:''}${x.w?`<p style="margin-top:8px"><b>Quién:</b> ${esc(x.w)}</p>`:''}${x.l?`<p style="margin-top:4px"><b>Dónde:</b> ${esc(x.l)}</p>`:''}<button class="add" style="color:inherit;margin-top:6px" data-a="etr" data-i="${esc(x.id)}">Editar</button></section>`).join('')||'<p class="none">No hay grabaciones cargadas.</p>'}</div>`;
 if(tv==='links')b=g?`<div class="lkg">${gcard(g)}</div>`:'<p class="none">Todavía no hay links de Terra. Creá el grupo en Trabajo.</p>';
 return`<div class="head"><div><h1>Terra <em>Gym</em></h1><p>Lo que tiene fecha también aparece en Mi plan.</p></div><button class="btn" data-a="${tv==='grabar'?'ntr':'ntp'}">${tv==='grabar'?'Nueva grabación':'Nueva publicación'}</button></div><section class="card dk" style="margin-bottom:14px"><p class="mut">Lo próximo</p>${nx?`<button data-a="etp" data-i="${esc(nx.id)}" style="font:400 clamp(25px,4vw,33px)/1.12 var(--serif);margin:5px 0 8px;min-height:44px">${esc(nx.t)}</button><p>${esc(nx.f)} · ${cuando(nx)} · ${esc(nx.st)}</p>`:'<p style="margin-top:6px">No hay nada programado.</p>'}<p class="mut" style="margin-top:12px">${nr===1?'Queda 1 grabación':`Quedan ${nr} grabaciones`} por hacer.</p></section><div class="seg" style="margin-bottom:16px">${[['mes','Calendario'],['tablero','Tablero'],['grabar','Grabaciones'],['links','Links']].map(t=>`<button id="tv-${t[0]}" class="${tv===t[0]?'on':''}" data-a="tv" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${b}`};
/* render */
const BAR=['inicio','semana','habitos','cuentas'];
const NAV=[['inicio','Inicio'],['semana','Mi plan','Plan'],['habitos','Hábitos'],['diario','Mi diario'],['metas','Metas'],['compras','Compras'],['trabajo','Trabajo'],['terra','Terra Gym'],['iglesia','Iglesia'],['cuentas','Mis cuentas','Cuentas']];
/* copia y traspaso */
let imp='',ocup=false;
V.copia=()=>{const n=C.reduce((s,c)=>s+D[c].size,0);return`<div class="head"><div><h1>Copia del planner</h1><p>Es aparte de la copia de tus cuentas, que se baja desde Ajustes.</p></div></div><div class="grid"><section class="card c6"><h2>Descargar</h2><p style="margin:8px 0 14px">Baja un archivo con todo tu planner y tu diario (${n} ${n===1?'ficha':'fichas'}). Guardalo en un lugar privado.</p><button class="btn" data-a="exportar">Descargar copia</button></section><section class="card c6"><h2>Traer desde un archivo</h2><p style="margin:8px 0 14px">Suma lo que falta y no pisa nada de lo que ya tenés acá.</p><label class="btn g" style="display:inline-grid;place-items:center;cursor:pointer;position:relative">Elegir archivo<input type="file" id="impf" accept=".json,application/json" style="position:absolute;inset:0;opacity:0;cursor:pointer;font-size:0"${ocup?' disabled':''}></label><p id="impm" role="status" style="margin-top:12px;font-weight:600">${esc(imp)}</p></section></div>`};
function exportar(){if(!C.every(c=>ok[c]))return toast('Todavía no se cargó todo. Probá en unos segundos.');const datos={};C.forEach(c=>datos[c]=Object.fromEntries(D[c]));const u=URL.createObjectURL(new Blob([JSON.stringify({app:'planner-2027',version:1,exportado:new Date().toISOString(),datos},null,1)],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download=`mis-datos-planner-${now()}.json`;l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}
async function importar(f){if(!f||ocup)return;const di=t=>{imp=t;render()};if(!C.every(c=>ok[c]))return di('Todavía no se cargó todo. Probá en unos segundos.');
 let q;try{q=JSON.parse(await f.text())}catch(_){return di('No pude leer ese archivo.')}
 if(q?.app!=='planner-2027'||!q.datos||typeof q.datos!=='object')return di('Ese archivo no es una copia del planner.');
 const L=[];let ya=0;C.forEach(c=>Object.entries(q.datos[c]||{}).forEach(([id,o])=>{if(!/^[\w.-]{1,120}$/.test(id)||/^\.+$|^__/.test(id)||!o||typeof o!=='object'||Array.isArray(o))return;if(D[c].has(id))ya++;else L.push([c,id,o])}));
 const rep=ya?` ${ya} ya ${ya===1?'estaba y quedó':'estaban y quedaron'} como ${ya===1?'estaba':'estaban'}.`:'';
 if(!L.length)return di('No había nada nuevo para traer.'+rep);ocup=true;di(`Pasando ${L.length} fichas…`);
 try{await db.guardarVarios(L);imp=`Listo: ${L.length} ${L.length===1?'ficha nueva':'fichas nuevas'}.`+rep}catch(_){imp='Se cortó a mitad de camino. Volvé a elegir el mismo archivo: sigue con lo que falta.'}ocup=false;render()}
let drawn='';
const cur=()=>view==='horario'||view==='dia'?'semana':view;
function menu(){const c=cur(),en=view!=='cuentas';document.body.classList.toggle('en-planner',en);
 const h=en?`<b>${esc(nombre)} <i>2027</i></b>`+NAV.map(n=>`<button type="button" data-pl="${n[0]}"${c===n[0]?' aria-current="page"':''}>${ico(n[0])}${n[1]}</button>`).join('')+`<button type="button" class="pl-ch" data-pl="copia"${c==='copia'?' aria-current="page"':''}>Copia del planner</button>`:`<button type="button" data-pl="inicio">${ico('semana')}Mi planner</button>`;
 if(lat.dataset.h!==h){lat.innerHTML=h;lat.dataset.h=h}if(lat.parentNode!==nav)nav.prepend(lat);
 const t=[...NAV.filter(n=>BAR.includes(n[0])),['mas','Más']].map(n=>`<button type="button" data-pl="${n[0]}"${c===n[0]||n[0]==='mas'&&!BAR.includes(c)?' aria-current="page"':''}>${ico(n[0])}${n[2]||n[1]}</button>`).join('');if(tabs.dataset.h!==t){tabs.innerHTML=t;tabs.dataset.h=t}}
function render(){menu();if(view==='cuentas'){drawn='';return}
 const ae=R0.activeElement,f=ae?.id,cr=ae?.tagName==='TEXTAREA'?[ae.selectionStart,ae.selectionEnd]:null,y=scrollY;
 const loading=!C.every(c=>c in ok),dk=view+sel;if(loading&&!C.some(c=>D[c].size))return;
 const S=['hz','board','yr','tb'].map(i=>[i,$(i)?.scrollLeft,$(i)?.scrollTop]);$('view').innerHTML=V[view]();
 if(drawn===dk){S.forEach(([i,l,t])=>{const e=$(i);if(e&&l!=null){e.scrollLeft=l;e.scrollTop=t}});scrollTo(0,y)}
 else{const z=$('hz'),b=$('board'),i=wk7(sel).indexOf(now());if(z){z.scrollTop=Math.max(0,(sel===now()||i>=0?mins()-60:480)-420)*.9;if(view==='horario'&&i>0)z.scrollLeft=(z.scrollWidth-48)/7*i}if(b&&i>0)b.scrollLeft=b.children[i].offsetLeft-b.offsetLeft-4;if($('yr')){const h=R0.querySelector('.yr .h');if(h)$('yr').scrollLeft=h.offsetLeft-200}}
 drawn=dk;if(f&&f!=='capi'){const e=$(f);e?.focus({preventScroll:true});if(cr&&e?.setSelectionRange)e.setSelectionRange(...cr)}}
function route(){const h=location.hash.slice(1),v=V[h]||h==='cuentas'?h:'inicio';if(v!==view){if(F)cerrar();view=v;drawn='';scrollTo(0,0)}render()}
let tt;function toast(t,undo){const e=$('toast');e.textContent=t;if(undo){const b=document.createElement('button');b.textContent='Deshacer';b.onclick=()=>{e.hidden=true;undo()};e.append(b)}e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,undo?7000:4000)}
/* formularios */
const opt=(o,v)=>o.map(([a,b])=>`<option value="${a}"${a===v?' selected':''}>${b}</option>`).join(''),aopt=v=>opt(Object.keys(AR).map(a=>[a,an(a)]),v||'otro');
const tx=(n,l,v,x='')=>`<label>${l}<input class="in" id="f-${n}" name="${n}" value="${esc(v??'')}" autocomplete="off" ${x}></label>`;
const area=(n,l,v)=>`<label>${l}<textarea class="in" id="f-${n}" name="${n}" rows="5" maxlength="4000">${esc(v??'')}</textarea></label>`;
const pos=(n,i)=>`<label>Lugar en la lista<select class="in" id="f-pos" name="pos">${Array.from({length:Math.max(1,n)},(_,j)=>`<option value="${j}"${j===i?' selected':''}>${j+1}</option>`).join('')}</select></label>`;
let F=null,volver=null;const cerrar=()=>{F=null;$('velo').hidden=true;$('dlg').innerHTML='';$('pmain').inert=false;volver?.focus?.({preventScroll:true});volver=null};
function form(kind,id,v,k){const nw=!id;F={kind,id,k};let T,b;
 if(kind==='block'){T=nw?'Agregar al plan':'Editar';b=tx('t','¿Qué es?',v.t,'required maxlength="200"')+`<label>Área<select class="in" id="f-a" name="a">${aopt(v.a)}</select></label>`+tx('date',v.days?.length?'Desde qué día':'Día',v.days?.length?v.from:v.date,'type="date" required')+`<div class="two">${tx('s','Empieza (opcional)',v.s!=null?hm(v.s):'','type="time"')}${tx('e','Termina (opcional)',v.e!=null?hm(v.e):'','type="time"')}</div><div><p style="font-size:14px;font-weight:600;margin-bottom:5px">Se repite todas las semanas (opcional)</p><div class="dw">${DS.map((d,i)=>`<label><input type="checkbox" id="f-d${i}" name="days" value="${i}" aria-label="${DN[i]}"${v.days?.includes(i)?' checked':''}><span>${d}</span></label>`).join('')}</div></div>`+tx('until','Hasta (solo si se repite)',v.until,'type="date"')+tx('n','Nota',v.n,'maxlength="500"')+(!nw&&v.days?.length?'<p class="mut">Los cambios valen para todas las repeticiones.</p>':'')}
 if(kind==='goal'){T=id==='main'?'Mi objetivo principal':nw?'Nueva meta':'Editar meta';b=tx('t','Meta',v.t,'required maxlength="300"')+(id==='main'?'':`<div class="two"><label>Área<select class="in" id="f-a" name="a">${aopt(v.a)}</select></label><label>Cuándo<select class="in" id="f-q" name="q">${opt(TRI.map(t=>[t,t]),v.q||'Todo el año')}</select></label></div>`)}
 if(kind==='habit'){T=nw?'Nuevo hábito':'Editar hábito';b=tx('t','Hábito',v.n,'required maxlength="80"')+`<label>Área<select class="in" id="f-a" name="a">${aopt(v.a)}</select></label>`}
 if(kind==='buy'){T=nw?'Nueva compra':'Editar compra';b=tx('t','¿Qué querés comprar?',v.t,'required maxlength="200"')+`<div class="two">${tx('p','Precio',v.p,'inputmode="numeric" placeholder="Sin definir"')}<label>Moneda<select class="in" id="f-c" name="c">${opt([['USD','Dólares'],['ARS','Pesos']],v.c||'ARS')}</select></label></div><div class="two">${tx('s','Ya ahorré',v.s||'','inputmode="numeric" placeholder="0"')}${tx('w','Para cuándo',v.w,'type="month" placeholder="2027-06"')}</div>`+tx('n','Nota',v.n,'maxlength="500"')}
 if(kind==='group'){const N=grp(v.sec||'trabajo').length+(nw?1:0);T=nw?'Nuevo grupo':'Personalizar grupo';b=tx('t','Nombre',v.t,'required maxlength="80"')+`<label>Nota (opcional)<textarea class="in" id="f-n" name="n" rows="3" maxlength="1000">${esc(v.n??'')}</textarea></label><div class="two"><label>Color<select class="in" id="f-c" name="c">${GN.map((g,i)=>`<option value="${i}"${i===(v.c||0)?' selected':''}>${g}</option>`).join('')}</select></label><label>Sección<select class="in" id="f-sec" name="sec">${opt(Object.entries(SEC),v.sec)}</select></label></div>`+pos(N,nw?N-1:grp(v.sec).findIndex(g=>g.id===id))}
 if(kind==='link'){const N=lks(D.spaces.get(k)||{}).length+(nw?1:0);T=nw?'Agregar link':'Editar link';b=tx('t','Nombre',v.t,'required maxlength="120"')+tx('u','Link',v.u,'required inputmode="url" autocapitalize="off" placeholder="https://"')+tx('n','Detalle (opcional)',v.n,'maxlength="200"')+`<label>Grupo<select class="in" id="f-g" name="g">${['trabajo','iglesia'].flatMap(grp).map(g=>`<option value="${esc(g.id)}"${g.id===k?' selected':''}>${esc(g.t)}</option>`).join('')}</select></label>`+pos(N,nw?N-1:+id)}
 if(kind==='jou'){T='Editar entrada';b=area('t','Lo que escribiste',v.x).replace('maxlength="4000"','maxlength="8000"')}
 if(kind==='tpost'){T=nw?'Nueva publicación':'Editar publicación';b=tx('t','Idea o título',v.t,'required maxlength="200"')+`<div class="two"><label>Formato<select class="in" id="f-f" name="f">${opt(['Reel','Historia','Carrusel','Flyer'].map(x=>[x,x]),v.f||'Reel')}</select></label><label>Estado<select class="in" id="f-st" name="st">${opt(EST.map(x=>[x,x]),v.st||(v.date?'Por hacer':'Idea'))}</select></label></div><div class="two">${tx('date','Día (opcional)',v.date,'type="date"')}${tx('s','Hora (opcional)',v.s!=null?hm(v.s):'','type="time"')}</div>${area('n','Copy, stickers y detalles',v.n)}`}
 if(kind==='trec'){T=nw?'Nueva grabación':'Editar grabación';b=tx('t','¿Para qué es?',v.t,'required maxlength="200"')+tx('date','Grabar antes del',v.date,'type="date"')+area('n','Qué grabar',v.n)+tx('w','Quién',v.w,'maxlength="300"')+tx('l','Dónde y cuándo',v.l,'maxlength="400"')}
 $('dlg').innerHTML=`<h2>${T}</h2><form id="frm" novalidate>${b}<p id="err" role="alert"></p><div class="row"><button class="btn">Guardar</button><button type="button" class="btn g" data-a="close">Cancelar</button>${!nw&&kind==='block'&&v.days?.length&&k?`<button type="button" class="btn r" data-a="skip">Quitar solo este día</button>`:''}${!nw&&id!=='main'?`<button type="button" class="btn r" data-a="del">${kind==='block'&&v.days?.length?'Borrar todas':'Borrar'}</button>`:''}</div></form>`;if($('velo').hidden)volver=R0.activeElement;$('velo').hidden=false;$('pmain').inert=true;(nw?$('f-t'):$('dlg')).focus()}
const COL={block:'blocks',goal:'goals',habit:'habits',buy:'buys',group:'spaces',link:'spaces',tpost:'terra',trec:'terra',jou:'journal'};
const place=(L,i,x)=>{L.splice(Math.min(i,L.length),0,x);return L};
const num=s=>{s=String(s).trim().replace(/[^\d.,]/g,'');if(!s)return null;s=s.replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.');const n=Number(s);return isFinite(n)?n:null};
function save(){const q=new FormData($('frm')),g=n=>String(q.get(n)||'').trim(),c=COL[F.kind],old=F.id&&F.kind!=='link'?structuredClone(D[c].get(F.id)||{}):{};const bad=m=>{$('err').textContent=m};
 if(!g('t')&&F.kind!=='jou')return bad('Escribí un nombre.');if(!ready(c))return;let o;
 if(F.kind==='block'){const ds=q.getAll('days').map(Number),s=g('s')?toM(g('s')):null;let e=g('e')?toM(g('e')):null;if(!g('date'))return bad('Elegí un día.');if(e!=null&&s==null)return bad('Poné también a qué hora empieza.');if(e===0)e=1440;if(e!=null&&e<=s)return bad('Tiene que terminar después de empezar.');if(ds.length&&g('until')&&g('until')<g('date'))return bad('La fecha final es anterior al comienzo.');
  o={...old,t:g('t'),a:g('a'),s,e,n:g('n')};if(ds.length){o.days=ds;o.from=g('date');o.until=g('until')||null;delete o.date}else{o.date=g('date');delete o.days;delete o.from;delete o.until;delete o.skip}
  if(!ds.length)sel=o.date}
 if(F.kind==='jou')o={...old,x:g('t')};
 if(F.kind==='tpost'){if(g('s')&&!g('date'))return bad('Poné también el día.');o={...old,k:'post',t:g('t'),f:g('f'),st:g('st'),date:g('date')||null,s:g('s')?toM(g('s')):null,n:g('n')};if(o.date)tm=o.date.slice(0,7)}
 if(F.kind==='trec')o={...old,k:'rec',t:g('t'),date:g('date')||null,n:g('n'),w:g('w'),l:g('l'),d:!!old.d};
 if(F.kind==='link'){const u=url(g('u'));if(!u)return bad('Pegá un link completo, que empiece con https://');const src=structuredClone(D.spaces.get(F.k)),dst=g('g')===F.k?src:structuredClone(D.spaces.get(g('g')));if(!src||!dst)return bad('Ese grupo ya no existe. Elegí otro.');src.links=lks(src);dst.links=lks(dst);const was=F.id!=null?src.links.splice(+F.id,1)[0]:{};place(dst.links,dst===src?+g('pos'):1e9,{...was,t:g('t'),u,n:g('n')});const de=F.k,a=g('g');cerrar();put('spaces',a,dst);if(dst!==src)put('spaces',de,src);return toast('Guardado')}
 if(F.kind==='group'){const id=F.id||nid(),L=grp(g('sec')).filter(x=>x.id!==id).map(x=>x.id),i=old.sec&&old.sec!==g('sec')?1e9:+g('pos');place(L,i,id);o={links:[],...old,t:g('t'),n:g('n'),c:+g('c'),sec:g('sec')};cerrar();L.forEach((x,j)=>{if(x===id)put('spaces',id,{...o,o:j});else{const z=D.spaces.get(x);if(z.o!==j)put('spaces',x,{...z,o:j})}});return toast('Guardado')}
 if(F.kind==='goal')o=F.id==='main'?{...old,t:g('t'),a:'main'}:{...old,t:g('t'),a:g('a'),q:g('q'),d:!!old.d,o:old.o??Date.now()};
 if(F.kind==='habit')o={...old,n:g('t'),a:g('a'),o:old.o??Date.now()};
 if(F.kind==='buy'){const p=num(g('p')),s=num(g('s'));if(g('p')&&p==null)return bad('El precio tiene que ser un número.');if(g('w')&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(g('w')))return bad('Escribí el mes así: 2027-06.');o={...old,t:g('t'),p,c:g('c'),s:s||0,w:g('w')||null,n:g('n'),d:!!old.d,o:old.o??Date.now()}}
 const fid=F.id||nid();cerrar();put(c,fid,o);toast('Guardado')}
const kill=(c,id,t)=>{if(!ready(c))return;const o=put(c,id,null);toast(t||'Borrado',()=>put(c,id,o))};
/* anotar rápido */
const WD=['lunes','martes','mi[ée]rcoles','jueves','viernes','s[áa]bado','domingo'];
const guess=t=>[['facu',/facu|parcial|estudi/],['esp',/iglesia|biblia|orar|oraci|service|ensayo/],['crec',/piano|ingl[ée]s|leer|libro/],['salud',/gym|entren|m[ée]dic|dentista|nutri/],['plata',/reel|historia|carrusel|cliente|grabar|editar|cobr/],['vida',/amig|cumple|viaje|cine|cena/]].find(x=>x[1].test(t.toLowerCase()))?.[0]||'otro';
function quick(raw){let t=' '+raw.trim()+' ',d=now(),dated=false,s=null,e=null,m;const cut=r=>{m=t.match(r);if(m)t=t.replace(m[0],' ');return m};
 const H=(h,q,pm)=>{h=+h;if(h>24||+(q||0)>59)return null;if(pm&&h<7&&h>0)h+=12;return(h%24)*60+ +(q||0)};
 if(cut(/ pasado ma[ñn]ana(?= )/i)){d=plus(d,2);dated=true}else if(/(?<! la)(?<! de) ma[ñn]ana(?= )/i.test(t)){t=t.replace(/(?<! la)(?<! de) ma[ñn]ana(?= )/i,' ');d=plus(d,1);dated=true}else if(cut(/ hoy(?= )/i))dated=true;
 else WD.some((w,i)=>{if(!cut(new RegExp(` (?:el |este )?${w}(?= )`,'i')))return false;d=plus(d,(i-wd(d)+7)%7);return dated=true});
 if(cut(/ de (\d{1,2})(?::(\d\d))? a (\d{1,2})(?::(\d\d))?(?: ?hs?)?(?= )/i)){s=H(m[1],m[2],1);e=H(m[3],m[4],1);if(e===0)e=1440;if(e!=null&&s!=null&&e<=s)e=null}
 else if(cut(/ a las (\d{1,2})(?::(\d\d))?(?: ?hs?)?(?= )/i))s=H(m[1],m[2],!m[2]);
 else if(cut(/ (\d{1,2}):(\d\d)(?: ?hs?)?(?= )/i)||cut(/ (\d{1,2})()(?: )?hs?(?= )/i))s=H(m[1],m[2]);
 t=t.replace(/\s+/g,' ').trim();if(!t)return false;const T=t[0].toUpperCase()+t.slice(1),id=nid();
 if(!dated&&s==null&&(m=t.match(/^comprar (.+)/i))){if(!ready('buys'))return false;const n=m[1];put('buys',id,{t:n[0].toUpperCase()+n.slice(1),p:null,c:'ARS',s:0,w:null,n:'',d:false,o:Date.now()});toast('Quedó en Compras',()=>put('buys',id,null));return true}
 if(!ready('blocks'))return false;put('blocks',id,{t:T,a:guess(t),date:d,s,e,n:''});toast(`Quedó para ${d===now()?'hoy':DN[wd(d)].toLowerCase()+' '+dl(d)}${s!=null?' a las '+hm(s):''}`,()=>put('blocks',id,null));return true}
$('cap').onsubmit=e=>{e.preventDefault();if(quick($('capi').value))$('capi').value=''};
/* acciones */
const tedit=i=>{const x=D.terra.get(i);if(x)form(x.k==='rec'?'trec':'tpost',i,x)};
const tset=(i,st)=>{const x=D.terra.get(i);if(!x||!ready('terra'))return render();put('terra',i,{...x,st,ant:x.st})};
const tfin=i=>{const x=D.terra.get(i);if(!x||!ready('terra'))return;if(x.k==='rec')put('terra',i,{...x,d:!x.d});else tset(i,x.st==='Publicado'?(x.ant&&x.ant!=='Publicado'?x.ant:'Por hacer'):'Publicado')};
R0.addEventListener('change',e=>{if(e.target.id==='impf')return importar(e.target.files[0]);const i=e.target.dataset?.st;if(i)tset(i,e.target.value)});
R0.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const{a,i,k,v}=b.dataset;if(i?.startsWith('terra:')){const x=i.slice(6);if(a==='done')return tfin(x);if(a==='edit')return tedit(x)}
 const tog=(c,f)=>{if(!ready(c)||!D[c].has(i))return;const o=structuredClone(D[c].get(i));f(o);put(c,i,o)};
 if(a==='done'){if(ready('blocks')&&D.blocks.has(i))patch('blocks',i,{done:{[k]:dn(D.blocks.get(i),k)?0:1}})}
 else if(a==='goal'||a==='buy')tog(a+'s',o=>{o.d=!o.d});
 else if(a==='hab')setDay(k,{h:{[i]:hd(k,i)?0:1}});
 else if(a==='mood')setDay(k,{mood:day(k).mood===v?'':v});
 else if(a==='agua')setDay(k,{water:day(k).water===+v?+v-1:+v});
 else if(a==='day'){sel=k;drawn=''}
 else if(a==='open'){sel=k;location.hash='dia'}
 else if(a==='go'){sel=plus(sel,+v);render()}else if(a==='hoy'){sel=now();drawn='';render()}
 else if(a==='tri'){tri=v;render()}
 else if(a==='new')form('block',null,{date:k});
 else if(a==='slot'){const m=Math.min(1410,Math.floor((ev.clientY-b.getBoundingClientRect().top)/27)*30+ +b.dataset.h*60);form('block',null,{date:k,s:m,e:Math.min(1440,m+60)})}
 else if(a==='edit'&&D.blocks.has(i))form('block',i,D.blocks.get(i),k);
 else if(a==='ngoal')form('goal',null,{a:v||'facu'});
 else if(a==='egoal')form('goal',i,D.goals.get(i)||{});
 else if(a==='agen'){const g=D.goals.get(i);if(g)form('block',null,{t:g.t,a:g.a,date:now()})}
 else if(a==='nhab')form('habit',null,{});else if(a==='ehab'&&D.habits.has(i))form('habit',i,D.habits.get(i));
 else if(a==='nbuy')form('buy',null,{});else if(a==='ebuy'&&D.buys.has(i))form('buy',i,D.buys.get(i));
 else if(a==='jfe'){const n=+v;vn=0;jd.f=jd.f.includes(n)?jd.f.filter(x=>x!==n):[...jd.f,n];render()}
 else if(a==='jotro'){vn++;render()}
 else if(a==='jsave'){if(!jd.x.trim()&&!jd.f.length)return toast('Escribí algo o marcá cómo estás.');if(!ready('journal'))return;const id=nid();jo=id;const o={at:Date.now(),x:jd.x.trim(),f:jd.f.map(n=>FE[n])};jd={x:'',f:[]};put('journal',id,o);toast('Guardado en tu diario');$('view').querySelector('[data-a=jopen][aria-expanded=true]')?.scrollIntoView({block:'center'})}
 else if(a==='jopen'){jo=jo===i?null:i;render()}
 else if(a==='ejou'&&D.journal.has(i))form('jou',i,D.journal.get(i));
 else if(a==='ngrp'){if(ready('spaces'))form('group',null,{sec:v,c:grp(v).length%7})}
 else if(a==='egrp'&&D.spaces.has(i))form('group',i,D.spaces.get(i));
 else if(a==='nlink'){if(ready('spaces'))form('link',null,{},i)}
 else if(a==='elink'){const l=lks(D.spaces.get(i)||{})[+v];if(l)form('link',v,l,i)}
 else if(a==='tv'){tv=v;render()}
 else if(a==='tmes'){if(v==='0')tm=now().slice(0,7);else{const[y,m]=tm.split('-').map(Number),d=new Date(y,m-1+ +v,1);tm=key(d).slice(0,7)}render()}
 else if(a==='ntp')form('tpost',null,{date:k});else if(a==='ntr')form('trec',null,{});
 else if(a==='etp'||a==='etr')tedit(i);else if(a==='trec')tfin(i);
 else if(a==='close')cerrar();
 else if(a==='exportar')exportar();
 else if(a==='del'){const F0=F;cerrar();if(F0.kind==='link'){if(!ready('spaces'))return;const id=F0.k,o=structuredClone(D.spaces.get(id));if(!o)return;const old=D.spaces.get(id);o.links=lks(o);o.links.splice(+F0.id,1);put('spaces',id,o);toast('Borrado',()=>put('spaces',id,old))}else kill(COL[F0.kind],F0.id)}
 else if(a==='skip'){if(!ready('blocks'))return;const o=structuredClone(D.blocks.get(F.id)),id=F.id;o.skip={...o.skip,[F.k]:1};cerrar();const old=put('blocks',id,o);toast('Quitado de ese día',()=>put('blocks',id,old))}});
R0.addEventListener('submit',e=>{if(e.target.id==='frm'){e.preventDefault();save()}});
const reloj=setInterval(()=>{if(lastDay!==now()){if(sel===lastDay)sel=now();lastDay=now()}if(!F&&!document.hidden&&view!=='cuentas'&&!/TEXTAREA|SELECT/.test(R0.activeElement?.tagName))render()},60000);
/* menú: la app de cuentas redibuja #nav entero, así que se vuelve a poner cada vez */
const ojo=new MutationObserver(()=>{if(lat.parentNode!==nav)nav.prepend(lat)});ojo.observe(nav,{childList:true});
const ir=e=>{const b=e.target.closest('[data-pl]');if(b)location.hash=b.dataset.pl};lat.addEventListener('click',ir);tabs.addEventListener('click',ir);
addEventListener('hashchange',route);
const tecla=e=>{if(!F||document.body.classList.contains('con-bloqueo'))return;if(e.key==='Escape'){e.stopPropagation();return cerrar()}if(e.key!=='Tab')return;
 const L=[...$('dlg').querySelectorAll('button,input,select,textarea')],a=R0.activeElement;if(e.shiftKey&&(a===L[0]||a===$('dlg'))){e.preventDefault();L.at(-1).focus()}else if(!e.shiftKey&&a===L.at(-1)){e.preventDefault();L[0].focus()}};document.addEventListener('keydown',tecla);
if(empezarEnCuentas)history.replaceState(history.state,'',location.pathname+location.search+'#cuentas');
route();
/* conexión */
const net=t=>{$('net').textContent=t;$('net').hidden=!t};
const T=setTimeout(()=>net('Sin conexión. Podés seguir: lo que anotes se guarda cuando vuelva internet.'),10000);
const bajas=C.map(c=>db.observar(c,(M,cache)=>{D[c]=M;if(!cache||M.size)ok[c]=true;if(!cache)vivo.add(c);if(vivo.size===C.length){clearTimeout(T);net('')}render()},()=>{clearTimeout(T);ok[c]=false;net('Se cortó la conexión con tu planner. Cerrá y volvé a abrir la app.')}));
return{borrarTodo:db.borrarTodo,desmontar(){bajas.forEach(f=>f());ojo.disconnect();clearInterval(reloj);clearTimeout(T);removeEventListener('hashchange',route);document.removeEventListener('keydown',tecla);[caja,lat,tabs,marco].forEach(x=>x.remove());document.body.classList.remove('con-planner','en-planner')}};
}
