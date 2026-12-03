(function(){
"use strict";
/* ---------- helpers ---------- */
const $ = (s, el=document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function hash(str){let h=5381;for(let i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))|0}return (h>>>0).toString(36)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function dayKey(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dayNum(key){const [y,m,d]=key.split("-").map(Number);return Math.round(new Date(y,m-1,d).getTime()/864e5)}
const todayNum = () => dayNum(dayKey());
const pct = (a,b) => b ? Math.round(100*a/b) : null;
/* ---------- content packs (data/*.js call HUB.add) ---------- */
const PACKS=(window.HUB&&window.HUB.packs)||[];
const BLOCKS=[], TOPICS=[], NOTES={}, CARDS=[], MCQ=[], FIGS={}, SA=[], PROBS=[];
const CHECKS={};
PACKS.forEach(p=>{ Object.assign(CHECKS,p.checks||{}); (p.blocks||[]).forEach(b=>BLOCKS.push(b)); (p.topics||[]).forEach(t=>TOPICS.push(t)); Object.assign(NOTES,p.notes||{}); Object.assign(FIGS,p.figs||{});
  (p.cards||[]).forEach(x=>CARDS.push(x)); (p.mcq||[]).forEach(x=>MCQ.push(x)); (p.sa||[]).forEach(x=>SA.push(x)); (p.probs||[]).forEach(x=>PROBS.push(x)) });
BLOCKS.sort((a,b)=>a.n-b.n);
const BLK=Object.fromEntries(BLOCKS.map(b=>[b.id,b]));
TOPICS.sort((a,b)=>BLK[a.block].n-BLK[b.block].n);
const TOPIC = Object.fromEntries(TOPICS.map(t=>[t.id,t]));
const BLOCKNAME = Object.fromEntries(BLOCKS.map(b=>[b.id,"Topic "+b.n+" · "+b.name]));
const UPCOMING=(window.HUB_UPCOMING||[]).filter(u=>!BLOCKS.some(b=>b.n===u.n));
const EMPH=b=>BLK[b]&&BLK[b].n>=8;   // final emphasis: Topics 8–11
(function blockCss(){
  const dk=BLOCKS.map(b=>`:root:not([data-theme="light"]) .${b.id}{--bk:${b.cd};--bks:${b.sd}}`).join("");
  const dk2=BLOCKS.map(b=>`:root[data-theme="dark"] .${b.id}{--bk:${b.cd};--bks:${b.sd}}`).join("");
  const st=document.createElement("style"); st.textContent=BLOCKS.map(b=>`.${b.id}{--bk:${b.c};--bks:${b.s}}`).join("")+`@media (prefers-color-scheme: dark){${dk}}`+dk2; document.head.appendChild(st) })();

/* ---------- data with stable ids ---------- */
const cards = CARDS.map(([t,f,b,g]) => ({id:"c"+hash(f), t, f, b, g}));
const mcqs = MCQ.map(([t,q,c,d,e,g,x,lv]) => ({id:"q"+hash(q), t, q, c, d, e, g, x, lv:lv||2}));
let deepOpen=false; try{ deepOpen=localStorage.getItem("biol311-deep-open")==="1" }catch(e){}
function deepHtml(q,closed,picked){ if(!q.x) return ""; const [s,w,t]=q.x;
  return `<details class="deep" ${deepOpen&&!closed?"open":""}><summary>Explain more</summary><div class="deepin">
   <div class="label">Step by step</div><ol>${s.map(x=>`<li>${x}</li>`).join("")}</ol>
   <div class="label">Why the other options are wrong</div><ul class="whyno">${q.d.map((o,i)=>`<li class="${o===picked?"mine":""}"><b>${esc(o)}${o===picked?` <span class="pill b">your answer</span>`:""}</b><span>${w[i]}</span></li>`).join("")}</ul>
   <div class="keyidea"><span class="label">Key idea</span><span>${t}</span></div></div></details>`; }
document.addEventListener("toggle",e=>{ if(e.target.classList&&e.target.classList.contains("deep")&&e.target.closest(".stage-q")){ deepOpen=e.target.open; try{localStorage.setItem("biol311-deep-open",deepOpen?"1":"0")}catch(_){} } },true);
/* ---------- Ask Claude (follow-up tutor under every answered question) ---------- */
const ASK=new Map(), ASKCTX=new Map();
const htmlText=h=>{ const d=document.createElement("div"); d.innerHTML=String(h||""); return d.textContent.replace(/\s+\n/g,"\n").replace(/[ \t]+/g," ").trim() };
function askFmt(s){ return esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n{2,}/g,"</p><p>").replace(/\n/g,"<br>") }
function askConvo(st){ return st.hist.map((m,i)=>`<div class="askmsg ${m.role}">${m.role==="user"?`<span class="label">You</span><p>${esc(i===0?st.first:m.content)}</p>`:`<span class="label">Claude</span><p>${askFmt(m.content)}</p>`}</div>`).join("") }
function askHtml(key,ctx,chips){
  ASKCTX.set(key,ctx); const st=ASK.get(key)||{open:false,hist:[],draft:"",busy:false,err:""};
  ASK.set(key,st); chips=chips||["Why is that the answer?","Explain it more simply","Give me a similar question to try"];
  return `<details class="deep ask" data-ask="${esc(key)}" ${st.open?"open":""}><summary>Ask Claude</summary><div class="deepin">
   <div class="askthread">${askConvo(st)}${st.busy?`<div class="askmsg assistant live"><span class="label">Claude</span><p class="muted">Thinking…</p></div>`:""}</div>
   ${st.err?`<div class="aibox err">${esc(st.err)}</div>`:""}
   ${st.hist.length?"":`<div class="row askchips">${chips.map(c=>`<button class="btn small" data-askchip="${esc(c)}">${esc(c)}</button>`).join("")}</div>`}
   <div class="askrow"><textarea class="askin" rows="2" placeholder="${st.hist.length?"Ask a follow-up…":"What's confusing you about this one?"}" ${st.busy?"disabled":""}>${esc(st.draft)}</textarea><button class="btn primary small" data-askgo ${st.busy?"disabled":""}>Ask</button></div>
   <p class="muted" style="font-size:12px;margin:0">Uses Claude on your account. It knows this question, the answer key and what you put. Not saved to your progress.</p>
  </div></details>`;
}
function askSys(ctx){ return `You are a patient genetics tutor helping a University of Calgary student study for the BIOL 311 (Genetics) final. The student has just attempted the practice item below and wants to understand it deeply, not just be told the answer. Ground everything in the item, its answer key and standard undergraduate genetics. Be concise (usually under 150 words), explain the reasoning step by step, point out the exact misconception if their answer was wrong, and when it helps, end with one short question that checks their understanding. If asked for a similar question, write one new question at the same level but do NOT give its answer unless they ask for it. Use plain text; **bold** is allowed; no headings or tables. Use proper notation (5′/3′, superscripts like lacIˢ as Unicode).

PRACTICE ITEM
${ctx()}` }
async function askSend(key,q){
  const st=ASK.get(key), ctx=ASKCTX.get(key); q=(q||"").trim(); if(!st||!ctx||!q||st.busy) return;
  const ai=await getAI(); if(!ai){ st.err="Ask Claude isn't available in this view."; render(); return }
  const first=!st.hist.length; st.hist.push({role:"user",content:first?askSys(ctx)+"\n\nSTUDENT'S QUESTION\n"+q:q}); if(first) st.first=q;
  st.draft=""; st.busy=true; st.err=""; render();
  const live=()=>document.querySelector(`details.ask[data-ask="${CSS.escape(key)}"] .askmsg.live p`);
  try{ const out=await ai(st.hist.map(m=>({role:m.role,content:m.content})),{cache:false,modelTier:"default",onText:({text})=>{ const el=live(); if(el&&text){ el.classList.remove("muted"); el.innerHTML=askFmt(text) } }});
    st.hist.push({role:"assistant",content:(out&&out.text)||"(no answer)"});
  }catch(e){ st.hist.pop(); if(first) st.first=""; st.draft=q; const c=e&&e.code; st.err=c==="not_granted"?"Claude access was declined for this page.":c==="rate_limited"?"Too many requests right now. Wait a minute and try again.":"Claude couldn't answer that. Try again."; }
  st.busy=false; render();
}
document.addEventListener("toggle",e=>{ const d=e.target; if(d.classList&&d.classList.contains("ask")){ const st=ASK.get(d.dataset.ask); if(st) st.open=d.open } },true);
document.addEventListener("input",e=>{ if(e.target.classList.contains("askin")){ const d=e.target.closest("details.ask"); const st=d&&ASK.get(d.dataset.ask); if(st) st.draft=e.target.value } });
document.addEventListener("click",e=>{ const g=e.target.closest("[data-askgo],[data-askchip]"); if(!g) return; const d=g.closest("details.ask"); if(!d) return; e.stopPropagation();
  askSend(d.dataset.ask, g.dataset.askchip || (d.querySelector(".askin")||{}).value) },true);
document.addEventListener("keydown",e=>{ if(e.key==="Enter"&&!e.shiftKey&&e.target.classList&&e.target.classList.contains("askin")){ e.preventDefault(); e.stopPropagation(); const d=e.target.closest("details.ask"); askSend(d.dataset.ask,e.target.value) } },true);
/* remember each figure's size once loaded, so later redraws reserve its space and the page never shrinks */
const FIGDIM={};
document.addEventListener("load",e=>{ const t=e.target; if(t&&t.tagName==="IMG"&&t.naturalWidth){ const k=t.getAttribute("src"); if(k&&!FIGDIM[k]) FIGDIM[k]=[t.naturalWidth,t.naturalHeight] } },true);
function figHtml(k, small){
  const F=FIGS[k]; if(!F) return "";
  if(F.svg) return `<figure class="fig${small?" small":""}"><div class="figbox">${F.svg}</div><figcaption>${esc(F.cap)}</figcaption></figure>`;
  const d=FIGDIM[F.src];
  return `<figure class="fig${small?" small":""}"><button class="figbtn" data-zoom="${k}" aria-label="Enlarge figure"><img src="${F.src}" ${d?`width="${d[0]}" height="${d[1]}" loading="lazy"`:'loading="eager"'} alt="${esc(F.cap)}"></button><figcaption>${esc(F.cap)} <span class="muted">· tap to enlarge</span></figcaption></figure>`;
}
let zoomKey=null;
function lightbox(){ const L=$("#lightbox"); if(!L) return; if(!zoomKey){L.hidden=true; L.innerHTML=""; return}
  const F=FIGS[zoomKey]; L.hidden=false; L.innerHTML=`<div class="lbinner"><img src="${F.src}" alt="${esc(F.cap)}"><div class="lbcap">${esc(F.cap)}</div><button class="btn" id="lbClose">Close</button></div>`; }
document.addEventListener("click",e=>{ const z=e.target.closest("[data-zoom]"); if(z){ e.stopPropagation(); zoomKey=z.dataset.zoom; lightbox(); return }
  if(e.target.closest("#lbClose")||e.target.id==="lightbox"){ zoomKey=null; lightbox() } }, true);
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&zoomKey){ zoomKey=null; lightbox() } });
const sas = SA.map(([t,q,k]) => ({id:"s"+hash(q), t, q, k}));
const byTopic = (arr,t) => arr.filter(x=>x.t===t);

/* ---------- progress state: merge-safe sync with backups ---------- */
const LS_KEY = "biol311-final-progress-v1", LS_BAK = "biol311-final-backups-v1";
function blank(){return {v:1, ep:0, updated:0, q:{}, c:{}, s:{}, p:{}, dr:{}, w:{}, k:{}, cfg:{}, cal:{s:[0,0],l:[0,0],g:[0,0]}, n:{}, exams:[], lab:{d:{n:0,c:0},p:{n:0,c:0}}, log:{}, mocks:[], plan:{}}}
function fix(p){ const b=blank(); const o=Object.assign(b, p&&typeof p==="object"?JSON.parse(JSON.stringify(p)):{});
  for(const k of ["q","c","s","p","dr","w","k","cfg","n","log","plan"]) if(!o[k]||typeof o[k]!=="object"||Array.isArray(o[k])) o[k]={};
  for(const k of ["mocks","exams"]) if(!Array.isArray(o[k])) o[k]=[];
  if(!o.cal||typeof o.cal!=="object") o.cal=blank().cal; for(const k of ["s","l","g"]) if(!Array.isArray(o.cal[k])) o.cal[k]=[0,0];
  if(!o.lab||!o.lab.d||!o.lab.p) o.lab=blank().lab; o.ep=o.ep||0; o.updated=o.updated||0; return o }
function activity(p){ if(!p) return 0; let n=0; const add=(o,f)=>{for(const r of Object.values(o||{})) n+=(r&&r[f])||0};
  add(p.q,"a"); add(p.c,"a"); add(p.s,"n"); add(p.p,"n"); add(p.w,"n"); add(p.k,"a"); for(const r of Object.values(p.n||{})) n+=((r&&r.reads)||[]).length+((r&&r.opens)||0);
  n+=(p.mocks||[]).length+(p.exams||[]).length+((p.lab&&p.lab.d&&p.lab.d.n)||0)+((p.lab&&p.lab.p&&p.lab.p.n)||0); return n }
/* Merge never loses work: every record keeps whichever copy has more done on it. */
function mergeP(A,B){
  const a=fix(A), b=fix(B);
  if(a.ep!==b.ep) return a.ep>b.ep?a:b;      // an intentional reset (newer epoch) wins
  const o=blank(); o.ep=a.ep; o.updated=Math.max(a.updated,b.updated);
  const by=(k,score)=>{ const keys=new Set([...Object.keys(a[k]),...Object.keys(b[k])]); for(const id of keys){ const x=a[k][id], y=b[k][id]; o[k][id]=!x?y:!y?x:(score(y)>score(x)?y:x) } };
  by("q",r=>(r.a||0)*1e13+(r.t||0)); by("c",r=>(r.a||0)*1e6+(r.d||0)); by("s",r=>r.n||0); by("p",r=>r.n||0); by("dr",r=>r.max||0); by("w",r=>r.n||0); by("k",r=>(r.a||0)*1e13+(r.t||0));
  o.cfg=((b.cfg.at||0)>(a.cfg.at||0))?Object.assign({},b.cfg):Object.assign({},a.cfg);
  for(const id of new Set([...Object.keys(a.n),...Object.keys(b.n)])){ const x=a.n[id]||{}, y=b.n[id]||{};
    o.n[id]={opens:Math.max(x.opens||0,y.opens||0),secs:Math.max(x.secs||0,y.secs||0),reads:[...new Set([...(x.reads||[]),...(y.reads||[])])].sort((m,n)=>m-n)} }
  for(const d of new Set([...Object.keys(a.log),...Object.keys(b.log)])){ const x=a.log[d]||{}, y=b.log[d]||{}; const r={}; for(const f of new Set([...Object.keys(x),...Object.keys(y)])) r[f]=Math.max(x[f]||0,y[f]||0); o.log[d]=r }
  for(const d of new Set([...Object.keys(a.plan),...Object.keys(b.plan)])){ const x=a.plan[d]||[], y=b.plan[d]||[]; const r=[]; for(let i=0;i<Math.max(x.length,y.length);i++) r[i]=!!(x[i]||y[i]); o.plan[d]=r }
  for(const k of ["s","l","g"]) o.cal[k]=(a.cal[k][0]>=b.cal[k][0]?a.cal[k]:b.cal[k]).slice();
  o.lab={d:a.lab.d.n>=b.lab.d.n?a.lab.d:b.lab.d, p:a.lab.p.n>=b.lab.p.n?a.lab.p:b.lab.p};
  for(const k of ["mocks","exams"]){ const seen=new Set(); o[k]=[...a[k],...b[k]].filter(m=>{const s=JSON.stringify(m); if(seen.has(s)) return false; seen.add(s); return true}) }
  const newer=b.updated>a.updated?b:a, older=newer===a?b:a;
  for(const k of new Set([...Object.keys(a),...Object.keys(b)])) if(!(k in o)) o[k]=(k in newer)?newer[k]:older[k];
  return o;
}

let P = blank();
try{ const raw=localStorage.getItem(LS_KEY); if(raw){ const p=JSON.parse(raw); if(p&&p.v===1) P=fix(p) } }catch(e){}

/* local backup ring: a snapshot at most every 10 minutes, newest 12 kept */
function localBackups(){ try{ return JSON.parse(localStorage.getItem(LS_BAK)||"[]") }catch(e){ return [] } }
function snapLocal(force){ try{ const list=localBackups(); const last=list[list.length-1]; const act=activity(P);
  if(!act) return; if(!force && last && Date.now()-last.at<600000 && last.act===act) return;
  if(!force && last && Date.now()-last.at<600000){ list[list.length-1]={at:Date.now(),act,data:JSON.parse(JSON.stringify(P))} }
  else list.push({at:Date.now(),act,data:JSON.parse(JSON.stringify(P))});
  while(list.length>12) list.shift(); localStorage.setItem(LS_BAK, JSON.stringify(list)) }catch(e){} }

let dbDoc=null, dbCol=null, loaded=false, saveTimer=null, saving=false, pending=false, lastRemoteBak=0, lastSaved=0, retryTimer=null, connectTries=0;
/* keeps the account copy well under the 256 KiB document cap: only old review timestamps and old mock rows are trimmed; every answer and card record stays */
function trimForSize(){ for(const r of Object.values(P.n||{})) if(r&&r.reads&&r.reads.length>40) r.reads=r.reads.slice(-40); if(P.mocks.length>150) P.mocks=P.mocks.slice(-150); if(P.exams.length>60) P.exams=P.exams.slice(-60); saveLocal() }
/* send a pending save right away when the tab is hidden or closed */
function flushNow(){ saveLocal(); try{ saveResume(); saveBoards() }catch(e){} if(saveTimer&&dbDoc&&loaded){ clearTimeout(saveTimer); saveTimer=null; pushRemote() } }
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden") flushNow(); else if(!loaded&&connectTries<6) connect() });
window.addEventListener("pagehide",flushNow);
function setSync(ok,text){const el=$("#sync"); if(!el) return; el.classList.toggle("ok",ok); el.querySelector("span").textContent=text}
function saveLocal(){
  const txt=JSON.stringify(P);
  try{ localStorage.setItem(LS_KEY, txt); return true }catch(e){}
  try{ const list=localBackups(); while(list.length>2){ list.shift(); try{ localStorage.setItem(LS_BAK, JSON.stringify(list)) }catch(e2){} try{ localStorage.setItem(LS_KEY, txt); return true }catch(e3){} } }catch(e){}
  try{ localStorage.removeItem(LS_BAK); localStorage.setItem(LS_KEY, txt); return true }catch(e){ return false }
}
function persist(){
  P.updated = Date.now();
  saveLocal();
  snapLocal(false);
  if(!dbDoc || !loaded) return;           // never push before your account copy has been loaded and merged
  clearTimeout(saveTimer); saveTimer=setTimeout(pushRemote, 1500);
}
async function pushRemote(){
  if(!dbDoc || !loaded) return;
  if(saving){pending=true;return}
  saving=true;
  try{
    // re-read and merge right before writing, so another device's work can't be overwritten
    const snap=await dbDoc.get(); const remote=snap.exists?snap.data():null;
    if(remote && remote.v===1){ const m=mergeP(P,remote); if(activity(m)<activity(remote)&&m.ep===remote.ep){ throw new Error("merge would lose data") } P=m; saveLocal() }
    if(JSON.stringify(P).length>220000) trimForSize();
    await dbDoc.set(JSON.parse(JSON.stringify(P)));
    clearTimeout(retryTimer);
    lastSaved=Date.now();
    if(Date.now()-lastRemoteBak>30*60000){ await dbCol.doc("backup-"+dayKey()).set({at:Date.now(),act:activity(P),data:JSON.parse(JSON.stringify(P))}); lastRemoteBak=Date.now() }
    setSync(true,"Saved to your account · backed up");
  }catch(e){ setSync(false,"Couldn't reach your account; kept safely in this browser · retrying"); clearTimeout(retryTimer); retryTimer=setTimeout(pushRemote,30000) }
  saving=false;
  if(pending){pending=false;pushRemote()}
}
async function connect(){
  try{
    if(!window.claude || !window.claude.use) return;
    const [user, db] = await Promise.all([window.claude.use("user"), window.claude.use("db")]);
    if(!user || !db) return;
    const id = await user.id(); if(!id) return;
    dbCol = db.collection("data/users/"+id); dbDoc = dbCol.doc("progress");
    const snap = await dbDoc.get();
    const remote = snap.exists ? snap.data() : null;
    if(remote && remote.v===1){
      // keep a copy of what the account held before this session touched it
      try{ await dbCol.doc("backup-session").set({at:Date.now(),act:activity(remote),data:JSON.parse(JSON.stringify(remote))}) }catch(e){}
      P = mergeP(P, remote);
    }
    // progress carried over from the Test 2 packet: merged in once, then the carrier doc is removed
    let imported=false;
    try{ const im=await dbCol.doc("import-test2").get(); if(im.exists){ const d=im.data(); const src=fix(d.data||d); src.ep=P.ep; P=mergeP(P,src); imported=true; try{ await dbCol.doc("backup-test2-packet").set({at:Date.now(),act:activity(src),data:JSON.parse(JSON.stringify(src))}) }catch(e){} } }catch(e){}
    saveLocal();
    loaded = true; snapLocal(true);
    if(imported){ await pushRemote(); try{ const chk=await dbDoc.get(); if(chk.exists&&activity(chk.data())>=activity(P)-1) await dbCol.doc("import-test2").delete() }catch(e){} }
    if(!remote || activity(P)>activity(remote) || (P.updated||0)>(remote.updated||0)) await pushRemote();
    else setSync(true,"Synced with your account · backed up");
    render();
  }catch(e){ dbDoc=null; dbCol=null; loaded=false; connectTries++; setSync(false,"Saving in this browser · will reconnect"); if(connectTries<6) setTimeout(connect, 15000*connectTries) }
}
/* backups UI helpers */
async function remoteBackups(){
  if(!dbCol) return [];
  const out=[]; const days=[]; for(let i=0;i<21;i++){ days.push(dayKey(new Date(Date.now()-i*864e5))) }
  const ids=["backup-session","backup-before-reset","backup-test2-packet",...days.map(d=>"backup-"+d)];
  await Promise.all(ids.map(async id=>{ try{ const s=await dbCol.doc(id).get(); if(s.exists){ const d=s.data(); out.push({id,at:d.at,act:d.act,data:d.data}) } }catch(e){} }));
  return out.sort((x,y)=>y.at-x.at);
}
function restoreFrom(data){ const before=activity(P); const src=fix(data); src.ep=P.ep; P=mergeP(P, src); persist(); render(); return activity(P)-before }
async function hardReset(){
  snapLocal(true);
  if(dbCol){ try{ await dbCol.doc("backup-before-reset").set({at:Date.now(),act:activity(P),data:JSON.parse(JSON.stringify(P))}) }catch(e){} }
  P=blank(); P.ep=Date.now(); P.updated=Date.now(); clearResume();
  if(dbCol){ try{ await dbCol.doc("import-test2").delete() }catch(e){} }
  saveLocal();
  if(dbDoc&&loaded){ try{ await dbDoc.set(JSON.parse(JSON.stringify(P))) }catch(e){} }
  render();
}

function logAnswer(correct){
  const k=dayKey(); const L=P.log[k]||(P.log[k]={n:0,c:0}); L.n++; if(correct) L.c++;
}
function recordMCQ(id, correct, f){
  if(f!=null){ const ck=["g","l","s"][f]; const C=P.cal[ck]||(P.cal[ck]=[0,0]); C[0]++; if(correct) C[1]++ }
  { const r0=P.q[id]||(P.q[id]={a:0,c:0,l:0}); r0.f=(f==null?null:f) }
  const r=P.q[id]||(P.q[id]={a:0,c:0,l:0}); r.a++; if(correct) r.c++; r.l=correct?1:0; r.t=Date.now();
  logAnswer(correct);
}
const INTERVAL=[0,1,1,2,3,5];
function rateCard(id, rating){ // 0 again, 1 hard, 2 good
  const r=P.c[id]||(P.c[id]={b:0,d:0,a:0,c:0});
  r.a++; if(rating===2) r.c++;
  if(rating===0){r.b=0; r.d=todayNum()}
  else if(rating===1){r.b=Math.max(r.b,1); r.d=todayNum()+1}
  else {r.b=Math.min(r.b+1,5); r.d=todayNum()+INTERVAL[r.b]}
  logAnswer(rating===2);
}
function recordSA(id, hit, total){
  const r=P.s[id]||(P.s[id]={n:0,best:0,last:0}); const f=total?hit/total:0;
  r.n++; r.last=f; r.best=Math.max(r.best,f);
  const k=dayKey(); const L=P.log[k]||(P.log[k]={n:0,c:0}); L.sa=(L.sa||0)+1;
}

/* ---------- metrics ---------- */
function topicStats(t){
  const qs=byTopic(mcqs,t), cs=byTopic(cards,t), ss=byTopic(sas,t);
  let att=0,cor=0,seen=0,lastRight=0,lucky=0;
  qs.forEach(q=>{const r=P.q[q.id]; if(r){att+=r.a;cor+=r.c;seen++; if(r.l){ if(r.f!=null&&r.f<2) lucky++; else lastRight++ }}});
  let mastered=0,studied=0,due=0;
  cs.forEach(c=>{const r=P.c[c.id]; if(r){studied++; if(r.b>=3) mastered++; if(r.d<=todayNum()) due++} else due++});
  let saDone=0,saSum=0; ss.forEach(s=>{const r=P.s[s.id]; if(r){saDone++; saSum+=r.last}});
  const ps=probs.filter(p=>p.t===t); let pDone=0,pSum=0; ps.forEach(p=>{const r=P.p[p.id]; if(r){pDone++; pSum+=r.last}});
  const readiness = Math.round(100*(0.6*(qs.length?lastRight/qs.length:0) + 0.4*(cs.length?mastered/cs.length:0)));
  return {lucky,np:ps.length,pDone,pAvg:pDone?pSum/pDone:null,nq:qs.length,nc:cs.length,ns:ss.length,att,cor,seen,lastRight,mastered,studied,due,saDone,saAvg:saDone?saSum/saDone:null,acc:pct(cor,att),readiness};
}
function overall(){
  let att=0,cor=0,mastered=0,seenQ=0,lastRight=0;
  Object.values(P.q).forEach(r=>{att+=r.a;cor+=r.c});
  mcqs.forEach(q=>{const r=P.q[q.id]; if(r){seenQ++; if(r.l&&!(r.f!=null&&r.f<2)) lastRight++}});
  cards.forEach(c=>{const r=P.c[c.id]; if(r&&r.b>=3) mastered++});
  let cardReviews=0; Object.values(P.c).forEach(r=>cardReviews+=r.a);
  const ready=Math.round(TOPICS.reduce((s,t)=>s+topicStats(t.id).readiness,0)/TOPICS.length);
  const days=Object.keys(P.log).length;
  let streak=0; for(let d=todayNum();;d--){const k=dayKey(new Date(d*864e5+43200000)); if(P.log[k]&&P.log[k].n) streak++; else if(d===todayNum()) continue; else break}
  return {att,cor,acc:pct(cor,att),mastered,seenQ,lastRight,cardReviews,ready,days,streak};
}

/* ---------- header ---------- */
function examDate(){ const k=P.cfg&&P.cfg.exam; if(!k) return null; const [y,m,d]=k.split("-").map(Number); const [hh,mm]=(P.cfg.time||"09:00").split(":").map(Number); return new Date(y,m-1,d,hh,mm) }
function renderHead(){
  const EXAM=examDate(); const now=new Date();
  if(!EXAM){ $("#cd-days").textContent="Dec 8–18"; $("#cd-text").innerHTML=`final window · <button class="linkbtn" data-go="plan">set your date</button>` }
  else { const diff=EXAM-now;
  const d=Math.ceil((new Date(EXAM.getFullYear(),EXAM.getMonth(),EXAM.getDate())-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
  const lab=EXAM.toLocaleDateString("en-CA",{weekday:"short",month:"short",day:"numeric"});
  if(diff<=-3*3600e3){$("#cd-days").textContent="✓";$("#cd-text").textContent="Final done"}
  else if(d<=0){$("#cd-days").textContent="Today";$("#cd-text").textContent="Final · 2 h · 30%"}
  else {$("#cd-days").textContent=d;$("#cd-text").textContent=(d===1?"day":"days")+" to the final · "+lab+" · 30%"} }
  const o=overall();
  $("#headstats").innerHTML=[
    [o.ready+"%","Exam readiness"],
    [o.acc==null?"–":o.acc+"%","MC accuracy ("+o.att+" answered)"],
    [o.mastered+"/"+cards.length,"Flashcards mastered"],
    [o.seenQ+"/"+mcqs.length,"MC questions seen"]
  ].map(([v,k])=>`<div class="stat"><div class="v">${v}</div><div class="k">${k}</div></div>`).join("");
}

/* ---------- tabs ---------- */
const TABS=[["plan","Plan"],["notes","Notes"],["cards","Flashcards"],["mcq","Multiple choice"],["prob","Problems"],["draw","Whiteboard"],["short","Short answer"],["mock","Mock exam"],["progress","Progress"]];
let tab = (location.hash||"").slice(1); if(!TABS.some(t=>t[0]===tab)) tab="plan";
function renderTabs(){
  $("#tabs").innerHTML=TABS.map(([id,n])=>`<button role="tab" data-tab="${id}" aria-selected="${id===tab}">${n}</button>`).join("");
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-tab]"); if(b) go(b.dataset.tab)});
function go(t){ tab=t; try{history.replaceState(null,"","#"+t)}catch(e){} renderTabs(); render(); window.scrollTo({top:0}) }

/* ---------- topic filter (shared) ---------- */
let filter = new Set(TOPICS.map(t=>t.id));
const PRESETS=[["all","Everything",()=>true],["emph","Final focus · 8–11",b=>EMPH(b)],["pet","Petersen · 1–5",b=>BLK[b].n<=5],["ban","Banerjee · 6–11",b=>BLK[b].n>=6]];
let topicsOpen=false;
function filterUI(){
  const sameSet=ids=>ids.length===filter.size&&ids.every(i=>filter.has(i));
  const blockState=b=>{const ts=TOPICS.filter(t=>t.block===b); const n=ts.filter(t=>filter.has(t.id)).length; return n===ts.length?"true":n?"mixed":"false"};
  return `<div class="filter" id="filter">
   <div class="row" style="justify-content:space-between">
    <div class="seg wrapseg" role="group" aria-label="Quick select">${PRESETS.map(([k,n,f])=>`<button data-preset="${k}" aria-pressed="${sameSet(TOPICS.filter(t=>f(t.block)).map(t=>t.id))}">${n}</button>`).join("")}</div>
    <span class="muted" style="font-size:14px">${filter.size} of ${TOPICS.length} sections</span>
   </div>
   <div class="chips">${BLOCKS.map(b=>`<button class="chip blkchip ${b.id}" data-blk="${b.id}" aria-pressed="${blockState(b.id)}"><span class="dot"></span>T${b.n} · ${esc(b.name)}</button>`).join("")}${UPCOMING.map(u=>`<span class="chip soon" title="Added once the notes are in">T${u.n} · ${esc(u.name)} · soon</span>`).join("")}</div>
   <details class="tpick" ${topicsOpen?"open":""}><summary>Pick individual sections</summary>
   <div class="chips">${TOPICS.map(t=>`<button class="chip ${t.block}" data-tp="${t.id}" aria-pressed="${filter.has(t.id)}"><span class="dot"></span>${esc(t.title)}</button>`).join("")}</div></details>
  </div>`;
}
document.addEventListener("toggle",e=>{ if(e.target.classList&&e.target.classList.contains("tpick")) topicsOpen=e.target.open },true);
document.addEventListener("click",e=>{
  const f=e.target.closest("#filter"); if(!f) return;
  const pr=e.target.closest("[data-preset]"), b=e.target.closest("[data-blk]"), c=e.target.closest("[data-tp]");
  if(pr){ const f=PRESETS.find(x=>x[0]===pr.dataset.preset)[2]; filter=new Set(TOPICS.filter(t=>f(t.block)).map(t=>t.id)); render() }
  else if(b){ const ids=TOPICS.filter(t=>t.block===b.dataset.blk).map(t=>t.id); const allIn=ids.every(i=>filter.has(i));
    if(allIn){ if(filter.size>ids.length) ids.forEach(i=>filter.delete(i)) } else ids.forEach(i=>filter.add(i)); render() }
  else if(c){ const id=c.dataset.tp; if(filter.has(id)){ if(filter.size>1) filter.delete(id) } else filter.add(id); render() }
});

/* ---------- PLAN ---------- */
const PLAN=window.HUB_PLAN||[];
function renderPlan(){
  const tk=dayKey(); const ex=P.cfg.exam||""; const tm=P.cfg.time||"";
  const nB=BLOCKS.length, nT=TOPICS.length;
  return `<section class="pane">
   <div class="pane-head"><div><h2>Plan to the final</h2><p>Weekly checklists from term break to the exam. Tick items as you go; ticks save with your progress. The Progress tab shows where extra time should go.</p></div></div>
   <div class="callout"><b>The final.</b> Tue Dec 8, 5:00–7:00 PM (ST 139 / 141 / 143 / 145), 30% of your grade. <b>62 points: 30 multiple choice + 32 short answer.</b> Cumulative over all 11 topics, with <b>half the marks from Topics 8–11</b> (not on the midterms) and half from Topics 1–7. The Final format mock below matches this exactly.</div>
   <div class="examset">
    <label for="exDate"><span class="label">Your exam date</span><input type="date" id="exDate" min="2026-12-08" max="2026-12-18" value="${esc(ex)}"></label>
    <label for="exTime"><span class="label">Start time</span><input type="time" id="exTime" value="${esc(tm)}"></label>
    <span class="muted" style="font-size:14px">${ex?"Saved. The countdown in the header uses it.":"Set it once the Registrar posts the schedule."}</span>
   </div>
   <div class="twocol">
    <div class="callout info"><b>What's in here now.</b> ${nT} sections across Topics ${BLOCKS.map(b=>b.n).join(", ")}: ${cards.length} flashcards, ${mcqs.length} multiple choice (easy, medium and hard), ${probs.length} worked problems, ${Object.keys(DRILLS).length} endless auto-graded drills, ${DRAWS.length} whiteboard tasks and ${sas.length} short-answer prompts. ${UPCOMING.length?`Topics ${UPCOMING.map(u=>u.n).join(", ")} get added as you upload their notes.`:""}</div>
    <div class="callout info"><b>Daily loop (≈90 min).</b> 1) Due flashcards. 2) One notes section, actively. 3) 20 MC on that section, Ramp order (easy → hard). 4) One drill or whiteboard task. 5) Redo Missed or lucky until clean.</div>
   </div>
   <div class="plan">${PLAN.map(([k,title,items])=>{
     const done=P.plan[k]||[]; const end=dayNum(k)+6; const cls=(todayNum()>=dayNum(k)&&todayNum()<=end)?"today":(end<todayNum()?"past":"");
     const d=new Date(...k.split("-").map((v,i)=>i===1?v-1:+v)); const e=new Date(d.getTime()+6*864e5);
     const f=x=>x.toLocaleDateString("en-CA",{month:"short",day:"numeric"});
     return `<div class="day ${cls}"><div class="date">Week of<b>${f(d)}</b>${cls==="today"?'<span class="pill g">This week</span>':""}</div>
      <div><h3>${esc(title)}</h3><ul>${items.map((it,i)=>`<li class="${done[i]?"done":""}"><label><input type="checkbox" id="plan-${k}-${i}" data-plan="${k}" data-i="${i}" ${done[i]?"checked":""}><span>${esc(it)}</span></label></li>`).join("")}</ul></div></div>`}).join("")}
   </div></section>`;
}
document.addEventListener("change",e=>{
  if(e.target.id==="exDate"||e.target.id==="exTime"){ P.cfg=Object.assign({},P.cfg,{exam:$("#exDate").value||"",time:$("#exTime").value||"",at:Date.now()}); persist(); render(); return }
  const c=e.target.closest("[data-plan]"); if(!c) return;
  const k=c.dataset.plan, i=+c.dataset.i; const arr=P.plan[k]||(P.plan[k]=[]); arr[i]=c.checked; persist(); render();
});

/* ---------- NOTES (with read tracking) ---------- */
let noteTopic=(TOPICS.find(t=>EMPH(t.block))||TOPICS[0]).id;
const STALE_DAYS=7;
function noteRec(id){ if(!P.n) P.n={}; return P.n[id]||(P.n[id]={opens:0,secs:0,reads:[]}) }
function noteRead(id){ const r=P.n&&P.n[id]; return r&&r.reads.length?r.reads[r.reads.length-1]:null }
const fmtDay=ts=>new Date(ts).toLocaleDateString("en-CA",{weekday:"short",month:"short",day:"numeric"});
const fmtMin=s=>s<60?(s?"<1 min":"0 min"):Math.round(s/60)+" min";
function daysAgo(ts){ return todayNum()-dayNum(dayKey(new Date(ts))) }
function agoText(ts){ const d=daysAgo(ts); return d===0?"today":d===1?"yesterday":d+" days ago" }
function noteState(id){ const last=noteRead(id); if(!last) return "unread"; return daysAgo(last)>=STALE_DAYS?"stale":"read" }
function checkMark(state){
  if(state==="unread") return `<span class="nchk none" aria-label="Not read yet"></span>`;
  return `<span class="nchk ${state}" aria-label="${state==="read"?"Read":"Read, due for a review"}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
}
function markRead(id){ const r=noteRec(id); r.reads.push(Date.now()); persist(); render() }
function undoRead(id){ const r=noteRec(id); r.reads.pop(); persist(); render() }

/* viewing: count an open each time a topic is shown; count reading time while the page is visible and you've interacted recently */
let lastShown=null, lastActive=Date.now(), pendingSecs=0;
["scroll","click","keydown","touchstart","mousemove"].forEach(ev=>window.addEventListener&&window.addEventListener(ev,()=>{lastActive=Date.now()},{passive:true}));
function noteOpened(id){ if(lastShown===id) return; lastShown=id; noteRec(id).opens++; persist() }
setInterval(()=>{
  if(tab!=="notes"||sess) return;
  if(typeof document.visibilityState==="string"&&document.visibilityState!=="visible") return;
  if(Date.now()-lastActive>120000) return;
  noteRec(noteTopic).secs+=15; pendingSecs+=15;
  const el=$("#nTime"); if(el) el.textContent=fmtMin(noteRec(noteTopic).secs);
  if(pendingSecs>=60){ pendingSecs=0; persist() }
},15000);

function renderNotes(){
  const t=TOPIC[noteTopic]; const s=topicStats(noteTopic);
  noteOpened(noteTopic);
  const r=noteRec(noteTopic); const last=noteRead(noteTopic); const st=noteState(noteTopic);
  const readToday=last&&daysAgo(last)===0;
  const nRead=TOPICS.filter(x=>noteRead(x.id)).length, nStale=TOPICS.filter(x=>noteState(x.id)==="stale").length;
  const body=withChecks(noteTopic, NOTES[noteTopic].replace(/<table>/g,'<div class="tbl"><table>').replace(/<\/table>/g,'</table></div>').replace(/<!--fig:([\w-]+)-->/g,(m,k)=>figHtml(k)));
  const ck=(CHECKS[noteTopic]||[]), ckDone=ck.filter(c=>P.k[chkId(noteTopic,c)]).length, ckRight=ck.filter(c=>{const r=P.k[chkId(noteTopic,c)]; return r&&r.l}).length;
  const status = last
    ? `<span class="nstatus ${st}">${checkMark(st)}<b>${st==="stale"?"Due for a review":"Read"}</b> · last reviewed ${fmtDay(last)} (${agoText(last)})</span>`
    : `<span class="nstatus unread">${checkMark("unread")}<b>Not marked read yet</b></span>`;
  const meta=`<span class="muted">Opened ${r.opens}× · <span id="nTime">${fmtMin(r.secs)}</span> reading · ${r.reads.length} review${r.reads.length===1?"":"s"}</span>`;
  return `<section class="pane">
   <div class="pane-head"><div><h2>Review notes</h2><p>Everything examinable from the slides, condensed. Read actively: cover a table and rebuild it before checking. Mark a section read when you finish it; it turns amber after ${STALE_DAYS} days so you know to come back.</p></div>
    <div class="nprog"><b class="mono">${nRead}/${TOPICS.length}</b><span>sections read${nStale?` · ${nStale} due again`:""}</span></div></div>
   <div class="notes">
    <div class="toc" role="list">${BLOCKS.map(b=>`<div class="tochead ${b.id}"><span class="dot"></span>Topic ${b.n} · ${esc(b.name)}${EMPH(b.id)?' <span class="pill w">final focus</span>':""}</div>`+TOPICS.filter(x=>x.block===b.id).map(x=>{const lr=noteRead(x.id); return `<button class="${x.block}" data-note="${x.id}" aria-current="${x.id===noteTopic}"><span class="toc-t">${checkMark(noteState(x.id))}<span>${esc(x.title)}</span></span><small>${esc(x.lec)}${lr?` · ${lr&&daysAgo(lr)===0?"read today":"read "+new Date(lr).toLocaleDateString("en-CA",{month:"short",day:"numeric"})}`:""}</small></button>`}).join("")).join("")}
     ${UPCOMING.map(u=>`<div class="tochead soon"><span class="dot"></span>Topic ${u.n} · ${esc(u.name)}</div><div class="tocsoon">${esc(u.when)} · added when you upload the notes</div>`).join("")}</div>
    <div style="display:flex;flex-direction:column;gap:12px;min-width:0">
     <select class="toc-select" id="toc-select" aria-label="Choose topic">${TOPICS.map(x=>{const q=noteState(x.id);return `<option value="${x.id}" ${x.id===noteTopic?"selected":""}>${q==="read"?"✓ ":q==="stale"?"↻ ":"○ "}T${BLK[x.block].n} · ${esc(x.title)}</option>`}).join("")}</select>
     <article class="note">
      <span class="tag ${t.block}"><span class="dot"></span>${BLOCKNAME[t.block]} · ${esc(t.lec)}</span>
      <h3>${esc(t.title)}</h3>
      <div class="nbar">${status}${meta}${ck.length?`<span class="cktally">Check yourself: <b class="mono">${ckRight}/${ck.length}</b> right${ckDone>ckRight?` · ${ckDone-ckRight} to revisit`:""}</span>`:""}</div>
      ${body}
      <div class="readbox ${st}">
       ${readToday
         ? `<div class="row"><span class="nstatus read">${checkMark("read")}<b>Marked read today</b></span><button class="btn small" id="undoRead">Undo</button></div>`
         : `<button class="btn primary readbtn" id="markRead">${checkMark("read")}${last?"Mark reviewed again":"Mark as read"}</button>`}
       ${r.reads.length?`<div class="muted" style="font-size:13px">Review history: ${r.reads.map(ts=>new Date(ts).toLocaleDateString("en-CA",{month:"short",day:"numeric"})).join(" · ")}</div>`:""}
      </div>
      <div class="note-actions">
       <button class="btn primary" data-drill="cards">Flashcards (${s.nc})</button>
       <button class="btn" data-drill="mcq">Multiple choice (${s.nq})</button>
       <button class="btn" data-drill="prob">Problems (${s.np})</button>
       <button class="btn" data-drill="short">Short answer (${s.ns})</button>
       ${DRAWS.some(d=>d.t===noteTopic)?`<button class="btn" data-drill="draw">Whiteboard (${DRAWS.filter(d=>d.t===noteTopic).length})</button>`:""}
      </div>
     </article>
    </div>
   </div></section>`;
}
document.addEventListener("click",e=>{
  const n=e.target.closest("[data-note]"); if(n){noteTopic=n.dataset.note; render(); window.scrollTo({top:0}); return}
  const d=e.target.closest("[data-drill]"); if(d){ const t=d.dataset.topic||noteTopic; filter=new Set([t]); sess=null; go(d.dataset.drill) }
  if(e.target.closest("#markRead")) markRead(noteTopic);
  if(e.target.closest("#undoRead")) undoRead(noteTopic);
});
document.addEventListener("change",e=>{ if(e.target.id==="toc-select"){noteTopic=e.target.value; render(); window.scrollTo({top:0})} });

/* ---------- session state ---------- */
let sess=null; // {kind, items, i, ...}
let cardMode="due", mcqMode="smart", mcqCount=20, mockCount=40, saMode="unseen", mcqLvl=0;
const LVLN={1:"Easy",2:"Medium",3:"Hard"};

/* ---------- FLASHCARDS ---------- */
function cardPool(){
  const pool=cards.filter(c=>filter.has(c.t));
  if(cardMode==="due") return pool.filter(c=>{const r=P.c[c.id]; return !r || r.d<=todayNum()});
  if(cardMode==="weak") return pool.filter(c=>{const r=P.c[c.id]; return r && r.b<2});
  return pool;
}
function startCards(){
  const pool=cardPool();
  const items=shuffle(pool).sort((a,b)=>((P.c[a.id]||{b:-1}).b)-((P.c[b.id]||{b:-1}).b));
  sess={kind:"cards",items,i:0,flip:false,good:0,again:0,total:items.length};
  render();
}
function renderCards(){
  if(sess && sess.kind==="cards") return sess.i>=sess.items.length ? cardsDone() : cardStage();
  const pool=cardPool(); const all=cards.filter(c=>filter.has(c.t));
  const due=all.filter(c=>{const r=P.c[c.id];return !r||r.d<=todayNum()}).length;
  const mast=all.filter(c=>(P.c[c.id]||{}).b>=3).length;
  return `<section class="pane">
   <div class="pane-head"><div><h2>Flashcards</h2><p>Spaced repetition. <b>Good</b> moves a card up a box and pushes it out 1–5 days; <b>Hard</b> brings it back tomorrow; <b>Again</b> repeats it this session. A card is mastered at box 3.</p></div></div>
   ${filterUI()}
   <div class="stage setup">
    <div class="row"><span class="label">Deck</span><div class="seg">
     ${[["due","Due now"],["all","All cards"],["weak","Weak only"]].map(([k,n])=>`<button data-cmode="${k}" aria-pressed="${cardMode===k}">${n}</button>`).join("")}</div></div>
    <div class="row"><span class="label">In filter</span><span>${all.length} cards · <b>${due}</b> due · ${mast} mastered</span></div>
    <div class="row"><button class="btn primary" id="startCards" ${pool.length?"":"disabled"}>Start ${pool.length} card${pool.length===1?"":"s"}</button>
    ${pool.length?"":`<span class="muted">Nothing ${cardMode==="due"?"due":"weak"} in these topics. Pick “All cards” to keep going.</span>`}</div>
    <div class="muted" style="font-size:14px">Keys: <span class="kbd">Space</span> flip · <span class="kbd">1</span> Again · <span class="kbd">2</span> Hard · <span class="kbd">3</span> Good</div>
   </div></section>`;
}
function cardStage(){
  const c=sess.items[sess.i]; const t=TOPIC[c.t]; const r=P.c[c.id];
  return `<section class="pane"><div class="stage">
   <div class="stage-top"><span class="tag ${t.block}"><span class="dot"></span>${esc(t.title)}</span><span class="mono muted">${sess.i+1} / ${sess.items.length} · box ${r?r.b:0}</span></div>
   <div class="progressbar"><i style="width:${100*sess.i/sess.items.length}%"></i></div>
   <div class="flash" id="flash" role="button" tabindex="0" aria-label="Flip card">
    <div class="q">${esc(c.f)}</div>
    ${sess.flip?`<div class="a">${esc(c.b)}</div>${c.g?figHtml(c.g,true):""}`:`<div class="muted" style="font-size:14px">Answer out loud first, then tap to flip</div>`}
   </div>
   ${sess.flip?`<div class="rate">
     <button class="again" data-rate="0">Again<small>missed it</small></button>
     <button class="hard" data-rate="1">Hard<small>partly / slow</small></button>
     <button class="good" data-rate="2">Good<small>knew it cold</small></button></div>`
   :`<button class="btn primary" id="flipBtn">Show answer</button>`}
   <div class="row" style="justify-content:space-between"><span class="muted mono">Good ${sess.good} · Again ${sess.again}</span><button class="btn small" data-endsess>End session</button></div>
  </div></section>`;
}
function cardsDone(){
  return `<section class="pane"><div class="stage summary">
   <h2>Deck finished</h2><div class="big">${sess.good}/${sess.total}</div><p class="muted">first-try Good · ${sess.again} cards needed another pass</p>
   <div class="row"><button class="btn primary" data-endsess>Back to decks</button><button class="btn" data-go="mcq">Do multiple choice on these topics</button></div>
  </div></section>`;
}
function flip(){ if(sess&&sess.kind==="cards"&&!sess.flip){sess.flip=true; render()} }
function rate(v){
  if(!sess||sess.kind!=="cards"||!sess.flip) return;
  const c=sess.items[sess.i];
  if(!c._seen){ c._seen=true; if(v===2) sess.good++; }
  if(v===0){ sess.again++; const pos=Math.min(sess.items.length, sess.i+4); sess.items.splice(pos,0,c) }
  rateCard(c.id,v); persist();
  sess.i++; sess.flip=false; render();
}
document.addEventListener("click",e=>{
  if(e.target.closest("#flash")||e.target.closest("#flipBtn")) flip();
  const r=e.target.closest("[data-rate]"); if(r) rate(+r.dataset.rate);
  const m=e.target.closest("[data-cmode]"); if(m){cardMode=m.dataset.cmode; render()}
  if(e.target.closest("#startCards")) startCards();
  if(e.target.closest("[data-endsess]")){ sess=null; render() }
  const g=e.target.closest("[data-go]"); if(g){ sess=null; go(g.dataset.go) }
});

/* ---------- MULTIPLE CHOICE (with confidence) ---------- */
const CONF=[["g","Guess","no real idea"],["l","Leaning","think so, not certain"],["s","Sure","would bet on it"]];
const CF_KEY={g:0,l:1,s:2};
const isShaky=r=>r && (!r.l || (r.f!=null && r.f<2));
function mcqPool(){
  let pool=mcqs.filter(q=>filter.has(q.t)&&(!mcqLvl||q.lv===mcqLvl));
  if(mcqMode==="missed") pool=pool.filter(q=>{const r=P.q[q.id];return r&&!r.l});
  if(mcqMode==="shaky") pool=pool.filter(q=>isShaky(P.q[q.id]));
  if(mcqMode==="unseen") pool=pool.filter(q=>!P.q[q.id]);
  return pool;
}
function smartOrder(pool){
  const score=q=>{const r=P.q[q.id];
    if(!r) return 1+Math.random()*.5;
    if(!r.l) return (r.f===2?2.4:2)+Math.random()*.5;      // confidently wrong first
    if(r.f!=null && r.f<2) return (r.f===0?1.8:1.5)+Math.random()*.5; // lucky
    return (r.c/r.a<.8?.8:0)+Math.random()*.5};
  return pool.map(q=>[score(q),q]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
function prepQ(q){ return Object.assign({}, q, {opts: shuffle([q.c, ...q.d])}) }
function newMcqSess(items){ return {kind:"mcq",items,i:0,pick:null,cf:null,score:0,miss:[],lucky:[],tally:{sr:0,sw:0,ur:0,uw:0}} }
function startMCQ(){
  let pool=mcqPool();
  pool = mcqMode==="smart" ? smartOrder(pool) : shuffle(pool);
  if(mcqMode==="ramp"){ pool=shuffle(mcqPool().filter(q=>{const r=P.q[q.id]; return !r||!r.l||(r.f!=null&&r.f<2)})); if(mcqCount) pool=pool.slice(0,mcqCount); pool.sort((a,b)=>a.lv-b.lv) }
  if(mcqCount&&mcqMode!=="ramp") pool=pool.slice(0,mcqCount);
  sess=newMcqSess(pool.map(prepQ));
  render();
}
function renderMCQ(){
  if(sess && sess.kind==="mcq") return sess.i>=sess.items.length ? mcqDone() : mcqStage();
  const pool=mcqPool(); const n=mcqCount?Math.min(mcqCount,pool.length):pool.length;
  const all=mcqs.filter(q=>filter.has(q.t));
  const missed=all.filter(q=>{const r=P.q[q.id];return r&&!r.l}).length;
  const lucky=all.filter(q=>{const r=P.q[q.id];return r&&r.l&&r.f!=null&&r.f<2}).length;
  return `<section class="pane">
   <div class="pane-head"><div><h2>Multiple choice</h2><p>Pick an answer, then say how sure you are before it's marked. A right answer you guessed counts as <b>lucky</b> and comes back; a wrong answer you were sure of is a <b>misconception</b> and comes back first.</p></div></div>
   ${filterUI()}
   <div class="stage setup">
    <div class="row"><span class="label">Order</span><div class="seg">
     ${[["smart","Smart"],["ramp","Ramp: easy → hard"],["random","Random"],["unseen","Unseen only"],["shaky","Missed or lucky"],["missed","Missed only"]].map(([k,nm])=>`<button data-mmode="${k}" aria-pressed="${mcqMode===k}">${nm}</button>`).join("")}</div></div>
    <div class="row"><span class="label">Difficulty</span><div class="seg">${[[0,"All"],[1,"Easy"],[2,"Medium"],[3,"Hard"]].map(([k,nm])=>`<button data-mlvl="${k}" aria-pressed="${mcqLvl===k}">${nm}${k?` <span class="mono muted">${mcqs.filter(q=>filter.has(q.t)&&q.lv===k).length}</span>`:""}</button>`).join("")}</div></div>
    <div class="row"><span class="label">Length</span><div class="seg">
     ${[10,20,40,0].map(k=>`<button data-mcount="${k}" aria-pressed="${mcqCount===k}">${k||"All"}</button>`).join("")}</div></div>
    <div class="row"><span class="label">In filter</span><span>${all.length} questions · ${all.filter(q=>P.q[q.id]).length} seen · <b>${missed}</b> missed · <b>${lucky}</b> lucky</span></div>
    <div class="muted" style="font-size:14px"><b>Easy</b> = recall a fact or definition · <b>Medium</b> = apply one idea · <b>Hard</b> = multi-step data, calculations or a common trap. Ramp serves unseen, missed and lucky questions from easy to hard.</div>
    <div class="row"><button class="btn primary" id="startMCQ" ${n?"":"disabled"}>Start ${n} question${n===1?"":"s"}</button>
     ${n?"":`<span class="muted">${mcqMode==="missed"||mcqMode==="shaky"?"Nothing shaky here. Nice.":"Nothing left in this set."}</span>`}</div>
    <div class="muted" style="font-size:14px">Smart order: confidently wrong → missed → lucky → unseen → solid. Keys: <span class="kbd">A–D</span>/<span class="kbd">1–4</span> pick · <span class="kbd">G</span> guess · <span class="kbd">L</span> leaning · <span class="kbd">S</span> sure · <span class="kbd">Enter</span> next.</div>
   </div></section>`;
}
function confRow(cur, locked){
  return `<div class="confrow"><span class="label">How sure are you?</span><div class="seg conf">${CONF.map(([k,n,sub])=>`<button data-cf="${k}" aria-pressed="${cur===CF_KEY[k]}" ${locked?"disabled":""}>${n}<small>${sub}</small></button>`).join("")}</div></div>`;
}
function verdict(ok, f){
  if(ok && f===2) return ["ok","Correct, and you knew it.",""];
  if(ok && f===1) return ["warn","Correct, but you weren't sure.","Counted as lucky: it will come back until you get it right while sure."];
  if(ok) return ["warn","Correct, but it was a guess.","Counted as lucky: it will come back until you get it right while sure."];
  if(f===2) return ["no","Confidently wrong. Answer: ","This is a misconception, the most valuable kind of mistake to catch. It comes back first."];
  return ["no","Not quite. Answer: ",""];
}
function mcqStage(){
  const q=sess.items[sess.i]; const t=TOPIC[q.t]; const mock=sess.kind==="mock";
  const revealed=!mock && sess.cf!==null;
  const optHtml=q.opts.map((o,i)=>{
    let cls="";
    if(revealed){ if(o===q.c) cls="right"; else if(i===sess.pick) cls="wrong" }
    else if(!mock && i===sess.pick) cls="picked";
    if(mock && sess.answers[sess.i]===i) cls="picked";
    return `<button class="opt ${cls}" data-opt="${i}" ${revealed?"disabled":""}><span class="let">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`}).join("");
  const ok=revealed && q.opts[sess.pick]===q.c;
  const v=revealed?verdict(ok,sess.cf):null;
  return `<section class="pane"><div class="stage stage-q">
   <div class="stage-top"><span class="tag ${t.block}"><span class="dot"></span>${esc(t.title)}${mock?"":` <span class="pill lvp${q.lv}">${LVLN[q.lv]}</span>`}</span><span class="mono muted">${sess.i+1} / ${sess.items.length}${mock?` · <span id="mocktime">${fmtTime(Date.now()-sess.start)}</span>`:` · ${sess.score} right`}</span></div>
   <div class="progressbar"><i style="width:${100*sess.i/sess.items.length}%"></i></div>
   <div class="qtext">${esc(q.q)}</div>
   <div class="opts">${optHtml}</div>
   ${mock?confRow(sess.conf[sess.i]??null,false):(sess.pick!==null?confRow(sess.cf,revealed):"")}
   ${revealed?`<div class="explain ${v[0]}"><b>${v[1]}${ok?"":esc(q.c)}</b>${v[2]?`<span class="muted">${v[2]}</span><br>`:""}${esc(q.e)}</div>${q.g?figHtml(q.g,true):""}${deepHtml(q,false,mock?null:q.opts[sess.pick])}${askHtml("m"+q.id,()=>`Multiple choice (${t.title}).\nQuestion: ${q.q}\nOptions: ${q.opts.map((o,i)=>"ABCD"[i]+") "+o).join(" | ")}\nCorrect answer: ${q.c}\nStudent picked: ${q.opts[sess.pick]} (${ok?"correct":"wrong"})\nKey explanation: ${q.e}${q.x?"\nSteps: "+q.x[0].map(htmlText).join(" / ")+"\nKey idea: "+htmlText(q.x[2]):""}`, ok?null:["Why is my answer wrong?","Explain it more simply","Give me a similar question to try"])}
     <div class="row"><button class="btn primary" id="nextQ">${sess.i+1<sess.items.length?"Next question":"See results"}</button></div>`:""}
   ${mock?`<div class="row" style="justify-content:space-between"><button class="btn" data-mnav="-1" ${sess.i?"":"disabled"}>Back</button><span class="muted mono">${sess.answers.filter(a=>a!=null).length} answered</span><button class="btn primary" data-mnav="1">${sess.i+1<sess.items.length?"Next":"Review & submit"}</button></div>`
     :`<div class="row" style="justify-content:flex-end"><button class="btn small" data-endsess>End session</button></div>`}
  </div></section>`;
}
function answer(i){
  if(!sess||sess.i>=sess.items.length) return;
  if(sess.kind==="mock"){ sess.answers[sess.i]=i; render(); return }
  if(sess.kind!=="mcq"||sess.cf!==null) return;
  sess.pick=i; render();
}
function setConf(k){
  if(!sess||sess.i>=sess.items.length) return; const f=CF_KEY[k];
  if(sess.kind==="mock"){ sess.conf[sess.i]=f; render(); return }
  if(sess.kind!=="mcq"||sess.pick===null||sess.cf!==null) return;
  const q=sess.items[sess.i]; sess.cf=f; const ok=q.opts[sess.pick]===q.c;
  if(ok){ sess.score++; if(f<2) sess.lucky.push({q,picked:q.opts[sess.pick],f}) } else sess.miss.push({q,picked:q.opts[sess.pick],f});
  const T=sess.tally; if(f===2){ ok?T.sr++:T.sw++ } else { ok?T.ur++:T.uw++ }
  recordMCQ(q.id,ok,f); persist(); render();
}
function nextQ(){ if(sess&&sess.kind==="mcq"&&sess.cf!==null){sess.i++; sess.pick=null; sess.cf=null; render(); window.scrollTo({top:0})} }
const CFNAME=["guess","leaning","sure"];
function missHtml(miss){
  if(!miss.length) return `<p class="muted">No misses. Clean round.</p>`;
  return `<ul class="misslist">${miss.map(m=>`<li><div>${esc(m.q.q)}</div><div>You: <s>${esc(m.picked||"(blank)")}</s>${m.f!=null?` <span class="pill ${m.f===2?"b":"n"}">${CFNAME[m.f]}</span>`:""}</div><div>Answer: <b>${esc(m.q.c)}</b></div><div class="muted" style="font-size:14px">${esc(m.q.e)}</div>${deepHtml(m.q,true,m.picked)}</li>`).join("")}</ul>`;
}
function luckyHtml(list){
  if(!list.length) return "";
  return `<h3 style="font-size:18px">Lucky (right, but not sure)</h3><ul class="misslist">${list.map(m=>`<li><div>${esc(m.q.q)}</div><div>Answer: <b>${esc(m.q.c)}</b> <span class="pill w">${CFNAME[m.f]}</span></div><div class="muted" style="font-size:14px">${esc(m.q.e)}</div>${deepHtml(m.q,true,m.picked)}</li>`).join("")}</ul>`;
}
function calGrid(T){
  return `<div class="calgrid">
   <div class="cal good"><b>${T.sr}</b><span>Sure &amp; right<small>solid</small></span></div>
   <div class="cal warn"><b>${T.ur}</b><span>Unsure &amp; right<small>lucky: review</small></span></div>
   <div class="cal muted"><b>${T.uw}</b><span>Unsure &amp; wrong<small>known gap</small></span></div>
   <div class="cal bad"><b>${T.sw}</b><span>Sure &amp; wrong<small>misconception: fix first</small></span></div></div>`;
}
function mcqDone(){
  const n=sess.items.length; const redo=sess.miss.length+sess.lucky.length;
  return `<section class="pane"><div class="stage summary">
   <h2>Round complete</h2><div class="big">${pct(sess.score,n)}%</div><p class="muted">${sess.score} of ${n} correct · <b>${sess.tally.sr}</b> of them solid (sure &amp; right)</p>
   ${calGrid(sess.tally)}
   <div class="row"><button class="btn primary" id="redoMissed" ${redo?"":"disabled"}>Redo the ${redo} missed or lucky</button><button class="btn" data-endsess>New round</button></div>
   <h3 style="font-size:18px">Missed</h3>${missHtml(sess.miss.slice().sort((a,b)=>(b.f||0)-(a.f||0)))}
   ${luckyHtml(sess.lucky)}
  </div></section>`;
}
document.addEventListener("click",e=>{
  const o=e.target.closest("[data-opt]"); if(o&&!o.disabled) answer(+o.dataset.opt);
  const cf=e.target.closest("[data-cf]"); if(cf&&!cf.disabled) setConf(cf.dataset.cf);
  if(e.target.closest("#nextQ")) nextQ();
  const m=e.target.closest("[data-mmode]"); if(m){mcqMode=m.dataset.mmode; render()}
  const lv=e.target.closest("[data-mlvl]"); if(lv){mcqLvl=+lv.dataset.mlvl; render()}
  const c=e.target.closest("[data-mcount]"); if(c){mcqCount=+c.dataset.mcount; render()}
  if(e.target.closest("#startMCQ")) startMCQ();
  if(e.target.closest("#redoMissed")){ const items=shuffle([...sess.miss,...(sess.lucky||[])].map(m=>prepQ(m.q))); sess=newMcqSess(items); if(tab!=="mcq") go("mcq"); else render() }
});

function calBox(){
  const row=(k,n)=>{const c=P.cal[k]||[0,0]; return `<div class="cal ${k==="s"?"good":k==="l"?"warn":"muted"}"><b>${c[0]?pct(c[1],c[0])+"%":"–"}</b><span>right when ${n}<small>${c[0]} answers</small></span></div>`};
  const s=P.cal.s||[0,0];
  const note=s[0]>=10?(pct(s[1],s[0])>=90?"Your “sure” is trustworthy.":pct(s[1],s[0])>=75?"Your “sure” is a bit optimistic; slow down on those.":"You're often wrong when sure: look for misconceptions in Missed or lucky."):"Calibration fills in as you answer.";
  return `<div class="chartbox"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="label">Confidence calibration</span><span class="muted" style="font-size:13px">${note}</span></div><div class="calgrid three">${row("s","sure")}${row("l","leaning")}${row("g","guessing")}</div></div>`;
}

/* ---------- SHORT ANSWER ---------- */
function saPool(){
  let pool=sas.filter(s=>filter.has(s.t));
  if(saMode==="unseen") { const u=pool.filter(s=>!P.s[s.id]); if(u.length) pool=u }
  if(saMode==="weak") pool=pool.filter(s=>{const r=P.s[s.id]; return !r || r.last<.8});
  return pool;
}
function startSA(){ const items=shuffle(saPool()); sess={kind:"sa",items,i:0,shown:false,draft:"",hits:[]}; render() }
function renderSA(){
  if(sess && sess.kind==="sa"){
    if(sess.i>=sess.items.length) return `<section class="pane"><div class="stage summary"><h2>All prompts done</h2><p class="muted">Scores are saved per prompt on the Progress tab.</p><div class="row"><button class="btn primary" data-endsess>Back</button></div></div></section>`;
    const s=sess.items[sess.i]; const t=TOPIC[s.t];
    return `<section class="pane"><div class="stage">
     <div class="stage-top"><span class="tag ${t.block}"><span class="dot"></span>${esc(t.title)}</span><span class="mono muted">${sess.i+1} / ${sess.items.length}</span></div>
     <div class="qtext">${esc(s.q)}</div>
     <textarea id="sa-draft" placeholder="Write or say your answer from memory before checking. Bullet points are fine." ${sess.shown?"readonly":""}>${esc(sess.draft)}</textarea>
     ${sess.shown?`<div><div class="label" style="margin-bottom:6px">Tick each point your answer covered</div>
       ${askHtml("s"+s.id,()=>`Short-answer prompt (${t.title}): ${s.q}\nKey points: ${s.k.join(" | ")}\nStudent's answer: ${sess.draft||"(blank)"}`,["Which key points did my answer miss?","Explain it more simply","Give me a similar prompt to try"])}<ul class="keys">${s.k.map((k,i)=>`<li><label><input type="checkbox" id="sa-k-${i}" data-key="${i}" ${sess.hits[i]?"checked":""}><span>${esc(k)}</span></label></li>`).join("")}</ul></div>
       <div class="row"><button class="btn primary" id="saSave">Save score (${sess.hits.filter(Boolean).length}/${s.k.length}) and next</button><button class="btn" id="saSkip">Skip without saving</button></div>`
     :`<div class="row"><button class="btn primary" id="saShow">Check against key points</button><button class="btn" id="saSkip">Skip</button></div>`}
     <div class="row" style="justify-content:flex-end"><button class="btn small" data-endsess>End session</button></div>
    </div></section>`;
  }
  const pool=saPool(); const all=sas.filter(s=>filter.has(s.t));
  return `<section class="pane">
   <div class="pane-head"><div><h2>Short answer</h2><p>Explain it in your own words first, then mark yourself against the key points. If you can explain it in full sentences, you can answer the MC and the written questions.</p></div></div>
   ${filterUI()}
   <div class="stage setup">
    <div class="row"><span class="label">Prompts</span><div class="seg">${[["unseen","Unseen first"],["all","All"],["weak","Below 80%"]].map(([k,n])=>`<button data-smode="${k}" aria-pressed="${saMode===k}">${n}</button>`).join("")}</div></div>
    <div class="row"><span class="label">In filter</span><span>${all.length} prompts · ${all.filter(s=>P.s[s.id]).length} attempted</span></div>
    <div class="row"><button class="btn primary" id="startSA" ${pool.length?"":"disabled"}>Start ${pool.length} prompt${pool.length===1?"":"s"}</button></div>
   </div></section>`;
}
document.addEventListener("input",e=>{ if(e.target.id==="sa-draft"&&sess) sess.draft=e.target.value });
document.addEventListener("change",e=>{ const k=e.target.closest("[data-key]"); if(k&&sess){ sess.hits[+k.dataset.key]=k.checked; const b=$("#saSave"); if(b) b.textContent=`Save score (${sess.hits.filter(Boolean).length}/${sess.items[sess.i].k.length}) and next` } });
document.addEventListener("click",e=>{
  const m=e.target.closest("[data-smode]"); if(m){saMode=m.dataset.smode; render()}
  if(e.target.closest("#startSA")) startSA();
  if(e.target.closest("#saShow")){ sess.shown=true; render() }
  if(e.target.closest("#saSave")){ const s=sess.items[sess.i]; recordSA(s.id, sess.hits.filter(Boolean).length, s.k.length); persist(); sess.i++; sess.shown=false; sess.draft=""; sess.hits=[]; render(); window.scrollTo({top:0}) }
  if(e.target.closest("#saSkip")){ sess.i++; sess.shown=false; sess.draft=""; sess.hits=[]; render() }
});

/* ---------- MOCK EXAM ---------- */
let mockTick=null;
function fmtTime(ms){const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function startMock(){
  // spread questions across topics, proportional to topic size
  const byT=TOPICS.filter(t=>filter.has(t.id)).map(t=>shuffle(byTopic(mcqs,t.id)));
  const picks=[]; let k=0;
  const avail=byT.reduce((a,x)=>a+x.length,0);
  while(picks.length<Math.min(mockCount,avail)){ const arr=byT[k%byT.length]; if(arr.length) picks.push(arr.pop()); k++ }
  sess={kind:"mock",items:shuffle(picks).map(prepQ),i:0,answers:[],conf:[],start:Date.now(),done:false,review:false};
  render();
}
function submitMock(){
  let score=0; const miss=[]; const per={}; const lucky=[]; const T={sr:0,sw:0,ur:0,uw:0};
  sess.items.forEach((q,i)=>{ const a=sess.answers[i]; const ok=a!=null&&q.opts[a]===q.c; const f=sess.conf[i]??null; if(ok){ score++; if(f!=null&&f<2) lucky.push({q,picked:q.opts[a],f}) } else miss.push({q,picked:a!=null?q.opts[a]:null,f});
    if(f!=null){ if(f===2){ ok?T.sr++:T.sw++ } else { ok?T.ur++:T.uw++ } }
    recordMCQ(q.id,ok,f); const p=per[q.t]||(per[q.t]={n:0,c:0}); p.n++; if(ok) p.c++ });
  const secs=Math.round((Date.now()-sess.start)/1000);
  P.mocks.push({date:dayKey(),score,total:sess.items.length,secs});
  persist();
  sess.done=true; sess.score=score; sess.miss=miss; sess.lucky=lucky; sess.tally=T; sess.per=per; sess.secs=secs; if(sess.exam){ finishExamMC(); window.scrollTo({top:0}) } render();
}
function renderMock(){
  if(EX && EX.stage==="done") return examDone();
  if(EX && EX.stage==="B" && sess && sess.exam){ if(sess.i>=sess.items.length){ finishExam(); return examDone() } return examBar()+probStage() }
  if(EX && sess && sess.exam && !sess.done && !sess.review) return examBar()+mcqStage();
  if(sess && sess.kind==="mock"){
    if(sess.done){
      return `<section class="pane"><div class="stage summary">
       <h2>Mock exam result</h2><div class="big">${pct(sess.score,sess.items.length)}%</div>
       <p class="muted">${sess.score} of ${sess.items.length} in ${fmtTime(sess.secs*1000)} (${Math.round(sess.secs/sess.items.length)} s per question)</p>
       <div class="ttable"><table><tr><th>Topic</th><th>Score</th></tr>${Object.entries(sess.per).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n).map(([t,p])=>`<tr><td class="t">${esc(TOPIC[t].title)}</td><td class="num">${p.c}/${p.n}</td></tr>`).join("")}</table></div>
       <div class="row"><button class="btn primary" id="mockB">Part B: written problems</button><button class="btn primary" id="mockC">Part C: test-format questions</button><button class="btn" id="redoMissed" ${sess.miss.length?"":"disabled"}>Drill the ${sess.miss.length+sess.lucky.length} missed or lucky</button><button class="btn" data-endsess>Done</button></div>
       ${Object.values(sess.tally).some(Boolean)?calGrid(sess.tally):""}<h3 style="font-size:18px">Every miss</h3>${missHtml(sess.miss)}${luckyHtml(sess.lucky)}
      </div></section>`;
    }
    if(sess.review){
      const blank=sess.items.map((q,i)=>sess.answers[i]==null?i:null).filter(x=>x!=null);
      return `<section class="pane"><div class="stage summary"><h2>Ready to submit?</h2>
       <p>${sess.items.length-blank.length} of ${sess.items.length} answered.${blank.length?` Unanswered: ${blank.map(i=>`<button class="btn small" data-jump="${i}">Q${i+1}</button>`).join(" ")}`:""}</p>
       <div class="row"><button class="btn primary" id="submitMock">Submit and mark</button><button class="btn" data-jump="${sess.items.length-1}">Keep working</button></div></div></section>`;
    }
    return mcqStage();
  }
  const hist=P.mocks.slice(-6).reverse();
  return `<section class="pane">
   <div class="pane-head"><div><h2>Mock exam</h2><p>No feedback until you submit, timer running. Treat it like the real thing: no notes, calculator only, one sitting. Rate your confidence on each question (G/L/S) so lucky right answers come back. The practice mock follows your topic filter; Part B adds written problems and Part C adds auto-graded drills. Every answer counts toward your stats.</p></div></div>
   ${examCard()}<h3 style="font-size:18px">Practice mock (multiple choice only)</h3>
   ${filterUI()}
   <div class="stage setup">
    <div class="row"><span class="label">Length</span><div class="seg">${[20,40,60].map(k=>`<button data-mkcount="${k}" aria-pressed="${mockCount===k}">${k} questions</button>`).join("")}</div></div>
    <div class="row"><button class="btn primary" id="startMock">Start mock exam</button><span class="muted">Spread evenly across the ${filter.size} sections in your filter.</span></div>
   </div>
   ${hist.length?`<div class="ttable"><table><tr><th>Date</th><th>Score</th><th>Time</th></tr>${hist.map(m=>`<tr><td class="num">${m.date}</td><td class="num">${m.score}/${m.total} · ${pct(m.score,m.total)}%</td><td class="num">${fmtTime(m.secs*1000)}</td></tr>`).join("")}</table></div>`:""}
  </section>`;
}
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-mkcount]"); if(c){mockCount=+c.dataset.mkcount; render()}
  if(e.target.closest("#startMock")) startMock();
  const n=e.target.closest("[data-mnav]"); if(n&&sess&&sess.kind==="mock"){ const d=+n.dataset.mnav; if(d>0&&sess.i+1>=sess.items.length) sess.review=true; else sess.i=Math.max(0,sess.i+d); render(); window.scrollTo({top:0}) }
  const j=e.target.closest("[data-jump]"); if(j&&sess&&sess.kind==="mock"){ sess.review=false; sess.i=+j.dataset.jump; render() }
  if(e.target.closest("#submitMock")) submitMock();
});
setInterval(()=>{ const el=$("#mocktime"); if(el&&sess&&sess.kind==="mock"&&!sess.done) el.textContent=fmtTime(Date.now()-sess.start) },1000);

/* ---------- TEST-FORMAT DRILLS (generated, auto-graded, Petersen / D2L style) ---------- */
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sample=(a,n)=>shuffle(a).slice(0,n);
const normGene=s=>String(s||"").toLowerCase().replace(/[^a-z]/g,"");
const genesIn=s=>(String(s||"").toLowerCase().match(/[a-z]{3}/g)||[]);
const fx=(v,d=2)=>Number(v).toFixed(d);
const DRILLS={
 hfr:{name:"Hfr strains → circular map",t:"conj",gen:genHfr},
 rf:{name:"Hfr recombination mapping",t:"rfmap",gen:genRF},
 tdx:{name:"Three-marker transduction",t:"trans",gen:genTdx},
 neuro:{name:"Neurospora precursor puzzle",t:"path",gen:genNeuro},
};

function genHfr(){
  const pool=["ala","ser","ade","his","val","pro","met","lac","mal","gal","thr","leu","trp","arg","cys","asn","glu","tyr","gly","ile"];
  for(let tries=0;tries<400;tries++){
    const N=ri(7,8), g=sample(pool,N);
    let gaps=Array.from({length:N},()=>ri(5,20)); const sum=gaps.reduce((a,b)=>a+b,0);
    gaps=gaps.map(x=>Math.max(3,Math.round(x*100/sum)));
    const pos=[]; let acc=ri(0,9); for(let i=0;i<N;i++){pos.push(acc); acc+=gaps[i]}
    const total=acc-pos[0];
    const strains=[]; const names=sample(["A","B","C","D","H","Q","R","S","T"],4).sort();
    for(const nm of names){
      const gi=ri(0,N-1), cw=Math.random()<.5;
      const gap = cw ? gaps[(gi-1+N)%N] : gaps[gi];
      const first=ri(1,Math.min(gap-1,12));
      const order=[], times=[]; let t=first;
      for(let k=0;k<5;k++){
        const idx=cw?(gi+k)%N:(gi-k+N*5)%N; order.push(idx); times.push(t);
        const step=cw?gaps[idx]:gaps[(idx-1+N)%N]; t+=step;
      }
      const before=cw?(gi-1+N)%N:(gi+1)%N;
      strains.push({nm,cw,order,times,between:[before,gi]});
    }
    const cover=new Set(strains.flatMap(s=>s.order));
    if(cover.size<N) continue;
    if(strains.every(s=>s.cw)||strains.every(s=>!s.cw)) continue;
    const q=pick(strains);
    const table=`<div class="tbl"><table><tr>${strains.map(s=>`<th>Strain ${s.nm}</th>`).join("")}</tr>${[0,1,2,3,4].map(k=>`<tr>${strains.map(s=>`<td>${g[s.order[k]]}⁺ (${s.times[k]})</td>`).join("")}</tr>`).join("")}</table></div>`;
    const k2=N===8?pick([2,3,5,6]):pick([2,3,4,5]); const anchors=new Set([0,k2]);
    const slotLbl={}; {let c=0; g.forEach((_,i)=>{ if(!anchors.has(i)) slotLbl[i]="#"+(++c) })}
    const R=110,cx=150,cy=140;
    const pts=g.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+R*Math.cos(a),cy+R*Math.sin(a),a]});
    const svg=`<svg class="mapsvg" viewBox="0 0 300 290" role="img" aria-label="Partial circular map"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--muted)" stroke-width="2"/>
      <path d="M ${cx+18} ${cy-R-14} A ${R+14} ${R+14} 0 0 1 ${cx+R*0.62} ${cy-R*0.86}" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#ah)"/>
      <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="var(--accent)"/></marker></defs>
      ${pts.map(([x,y,a],i)=>{const lx=cx+(R+26)*Math.cos(a), ly=cy+(R+26)*Math.sin(a);return `<circle cx="${x}" cy="${y}" r="5" fill="${anchors.has(i)?"var(--t5)":"var(--surface)"}" stroke="var(--t5)" stroke-width="2"/><text x="${lx}" y="${ly+5}" text-anchor="middle" font-size="14" font-family="var(--f-mono)" fill="${anchors.has(i)?"var(--t5)":"var(--ink)"}" font-weight="700">${anchors.has(i)?g[i]+"⁺":slotLbl[i]}</text>`}).join("")}
      <text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="12" fill="var(--muted)" font-family="var(--f-body)">clockwise →</text></svg>`;
    const slotNo={}; let c=0; g.forEach((_,i)=>{ if(!anchors.has(i)) slotNo[i]=++c });
    const opts=g.filter((_,i)=>!anchors.has(i)).map(x=>x+"⁺");
    const parts=g.map((gene,i)=>anchors.has(i)?null:({label:`Position #${slotNo[i]}`,type:"select",opts:shuffle(opts),check:v=>normGene(v)===gene,ans:gene+"⁺"})).filter(Boolean);
    parts.push({label:`In Strain ${q.nm}, the F plasmid is inserted between which two genes? (enter gene names with the +)`,type:"text",check:v=>{const s=new Set(genesIn(v).filter(x=>g.includes(x)||x.length===3&&x!=="and"));return s.size===2&&s.has(g[q.between[0]])&&s.has(g[q.between[1]])},ans:`${g[q.between[0]]}⁺ and ${g[q.between[1]]}⁺`});
    parts.push({label:`In which direction is the origin of the fertility factor pointing in Strain ${q.nm}? (CW or CCW)`,type:"text",check:v=>String(v).trim().toUpperCase()===(q.cw?"CW":"CCW"),ans:q.cw?"CW":"CCW"});
    const circ=g.map(x=>x+"⁺").join(" → ");
    const explain=`<p>Write each strain's order, reverse any that run the other way, and overlap them. Clockwise from ${g[0]}⁺ the circle is <b>${circ}</b> (then back to ${g[0]}⁺).</p>
      <p>Check with distances: the gap between two neighbours is the same in every strain that transfers both (e.g. ${strains.map(s=>`Strain ${s.nm} ${s.cw?"runs CW":"runs CCW"} starting at ${g[s.order[0]]}⁺`).join("; ")}).</p>
      <p>Strain ${q.nm} transfers ${g[q.order[0]]}⁺ first, then ${g[q.order[1]]}⁺, which is ${q.cw?"clockwise":"counterclockwise"} on this map. F sits just before the first gene: between <b>${g[q.between[0]]}⁺ and ${g[q.between[1]]}⁺</b>, origin pointing <b>${q.cw?"CW":"CCW"}</b> toward ${g[q.order[0]]}⁺.</p>`;
    return {kind:"hfr",title:"Interrupted mating: build the map",html:`<p>Four Hfr strains (${names.join(", ")}) were all derived from the same F⁺ strain of <i>E. coli</i>. When each is used as a donor in an interrupted-conjugation experiment, the entry times of the <b>first five markers</b> are shown (minutes in brackets). Below is a partial map of the F⁺ strain (distances not proportional). Two genes are already placed. Match every other gene to its position.</p>${table}<div class="mapwrap">${svg}</div>`,parts,explain};
  }
}

const AUX=["leu","his","arg","met","pro","thr","trp","ade","cys","ile"], CARB=["lac","gal","mal","ara"];
const SUGAR={lac:"lactose",gal:"galactose",mal:"maltose",ara:"arabinose"};
const AA={leu:"leucine",his:"histidine",arg:"arginine",met:"methionine",pro:"proline",thr:"threonine",trp:"tryptophan",ade:"adenine",cys:"cysteine",ile:"isoleucine"};
function plateFor(genes, sel){
  const items=[]; let carbon="glucose";
  for(const x of genes){ if(x===sel){ if(CARB.includes(x)) carbon=SUGAR[x] } else if(AUX.includes(x)) items.push(AA[x]) }
  return {items:items.sort(), carbon};
}
function plateText(p, showCarbon){
  const all=[...p.items]; if(showCarbon) all.push(p.carbon);
  if(!all.length) return "Minimal media with nothing added.";
  return "Containing "+(all.length===1?all[0]:all.slice(0,-1).join(", ")+(all.length>2?",":"")+" and "+all[all.length-1])+".";
}
function plateOptions(genes, sel){
  const hasC=genes.some(x=>CARB.includes(x));
  const right=plateFor(genes,sel); const correct=plateText(right,hasC);
  const cand=new Set([correct]);
  const aaAll=genes.filter(x=>AUX.includes(x)).map(x=>AA[x]).sort();
  const sugars=hasC?["glucose",SUGAR[genes.find(x=>CARB.includes(x))]]:["glucose"];
  const variants=[];
  for(const c of sugars){
    variants.push(plateText({items:aaAll,carbon:c},hasC));
    for(const a of aaAll) variants.push(plateText({items:[a],carbon:c},hasC));
    variants.push(plateText({items:right.items,carbon:c},hasC));
    if(right.items.length) variants.push(plateText({items:right.items.slice(0,1),carbon:c},hasC));
  }
  variants.push("Minimal media with nothing added.");
  for(const v of shuffle(variants)){ if(cand.size>=6) break; cand.add(v) }
  return {opts:shuffle([...cand]), correct};
}
function genRF(){
  for(let t=0;t<200;t++){
    let genes=sample(AUX,3); if(Math.random()<.5){ genes[ri(0,2)]=pick(CARB) }
    if(new Set(genes).size<3) continue;
    const [first,mid,sel]=genes; // entry order; sel enters last
    const n=ri(250,650), p1=ri(3,18)/100, p2=ri(2,18)/100;
    const c_mm=Math.round(n*p1*(1-p2)), c_pm=Math.round(n*(1-p1)*p2), c_mp=ri(0,2), c_pp=n-c_mm-c_pm-c_mp;
    if(c_mm<3||c_pm<3) continue;
    const listed=shuffle(genes);
    const cls=[{s:{[sel]:1,[mid]:1,[first]:1},n:c_pp},{s:{[sel]:1,[mid]:0,[first]:0},n:c_mm},{s:{[sel]:1,[mid]:1,[first]:0},n:c_pm},{s:{[sel]:1,[mid]:0,[first]:1},n:c_mp}];
    const gt=s=>[sel,...listed.filter(x=>x!==sel)].map(x=>x+(s[x]?"⁺":"⁻")).join(" ");
    const rfOf=(x,y)=>100*cls.filter(c=>c.s[x]!==c.s[y]).reduce((a,c)=>a+c.n,0)/n;
    const pair=pick([[sel,mid],[mid,first],[sel,first]]);
    const rfv=rfOf(...pair);
    const pl=plateOptions(listed, sel);
    const parts=[
      {label:`Which type of plates will you use for your initial selection of ${sel}⁺ recombinants?`,type:"mc",opts:pl.opts,check:v=>v===pl.correct,ans:pl.correct},
      {label:"Determine the gene order. Which gene is in the middle? (type the gene name without + or −)",type:"text",check:v=>normGene(v)===mid,ans:mid},
      {label:`Calculate the map distance between ${pair[0]} and ${pair[1]}. Enter the recombination frequency in % (two decimal places, no units)`,type:"num",check:v=>Math.abs(parseFloat(v)-rfv)<=0.011,ans:fx(rfv)},
    ];
    const explain=`<p><b>Plates.</b> ${sel}⁺ is selected, so ${CARB.includes(sel)?`${SUGAR[sel]} must be the only carbon source`:`${AA[sel]} is left out`}. Every other auxotrophy of the recipient must be supplied (${plateFor(listed,sel).items.join(", ")||"none"})${listed.some(x=>CARB.includes(x)&&x!==sel)?`, and the carbon source must be glucose, because the recipient's ${listed.find(x=>CARB.includes(x))}⁻ allele can't use ${SUGAR[listed.find(x=>CARB.includes(x))]} and you don't want to select against it`:""}. Answer: <b>${pl.correct}</b></p>
      <p><b>Middle gene.</b> The rarest class is ${gt(cls[3].s)} (${c_mp}); it needs crossovers on both sides of the middle gene, so <b>${mid}</b> is in the middle: ${first} – ${mid} – ${sel}.</p>
      <p><b>RF ${pair[0]}–${pair[1]}.</b> Add every class where ${pair[0]} and ${pair[1]} differ: ${cls.filter(c=>c.s[pair[0]]!==c.s[pair[1]]).map(c=>c.n).join(" + ")} = ${cls.filter(c=>c.s[pair[0]]!==c.s[pair[1]]).reduce((a,c)=>a+c.n,0)}; ÷ ${n} × 100 = <b>${fx(rfv)}</b>.</p>`;
    return {kind:"rf",title:"Mapping by recombination after conjugation",html:`<p>You've crossed two strains: (Hfr) ${listed.map(x=>x+"⁺").join(" ")} with (F⁻) ${listed.map(x=>x+"⁻").join(" ")}. Interrupted mating studies indicated that <b>${sel}⁺ enters the cell last</b>, so you select for ${sel}⁺ recombinants to map the genes by recombination. Donors are killed separately, and the plate should not select for or against the other two markers. The following numbers are found for each genotype:</p><div class="tbl"><table><tr><th>Genotype</th><th>Number</th></tr>${shuffle(cls).map(c=>`<tr><td class="mono">${gt(c.s)}</td><td class="num">${c.n}</td></tr>`).join("")}</table></div>`,parts,explain};
  }
}
function genTdx(){
  if(Math.random()<.45) return genTdxMid();
  const g=sample(["pro","met","leu","lys","trp","his","arg","thr","cys","ade"],3);
  const [S,M,F]=g; // order S – M – F, S selected at end
  const n=ri(110,260), a=ri(12,35)/100;
  const noFit=Math.random()<.2;
  const triple=noFit?0:Math.max(2,Math.round(n*ri(1,9)/100)), rare=noFit?0:ri(0,1);
  const mOnly=Math.max(2,Math.round(n*a)-triple), none=n-triple-rare-mOnly;
  const listed=shuffle([M,F]);
  const cls=[{s:{[S]:1,[M]:1,[F]:1},n:triple},{s:{[S]:1,[M]:1,[F]:0},n:mOnly},{s:{[S]:1,[M]:0,[F]:1},n:rare},{s:{[S]:1,[M]:0,[F]:0},n:none}];
  const gt=s=>[...listed,S].map(x=>x+(s[x]?"⁺":"⁻")).join(" ");
  const distract=Math.random()<.6?`<p>Additionally, there were no transductants of the genotype: ${[...listed].map(x=>x+"⁺").join(" ")} ${S}⁻.</p>`:"";
  const parts=[
    {label:`What media will you use to do the initial selection for ${S}⁺ transductants? Which components will you add to minimal media? (3-letter abbreviation for each component; if adding fewer than 2, enter 0)`,type:"text",check:v=>{const s=new Set(genesIn(v).filter(x=>x!=="and"));return s.size===2&&s.has(M)&&s.has(F)},ans:`${M}, ${F}`},
    {label:`Which marker is closest to ${S}? (3-letter gene name without + or −)`,type:"text",check:v=>normGene(v)===M,ans:M},
  ];
  if(!noFit) parts.push({label:"Which marker is in the middle? (3-letter gene name without + or −)",type:"text",check:v=>normGene(v)===M,ans:M});
  parts.push({label:"Can the genomic region containing all three markers fit into the head of this transducing phage? (yes, no, or NA if we're unable to tell)",type:"text",check:v=>String(v).trim().toLowerCase()===(noFit?"no":"yes"),ans:noFit?"no":"yes"});
  const cM=100*(triple+mOnly)/n, cF=100*(triple+rare)/n;
  const explain=`<p><b>Media.</b> Leave out ${S} (that's what you select) and add what the recipient still can't make: <b>${M} and ${F}</b>.</p>
   <p><b>Closest.</b> Cotransduction with ${S}: ${M} = (${triple} + ${mOnly})/${n} = ${fx(cM,1)}%; ${F} = (${triple} + ${rare})/${n} = ${fx(cF,1)}%. Higher cotransduction = closer, so <b>${M}</b>.</p>
   ${noFit?`<p><b>Fit.</b> ${F}⁺ never comes in with ${S}⁺, so the ${S}…${F} region is longer than one phage head can carry: <b>no</b>. (With no ${F}⁺ transductants you can't place ${F} relative to the others, which is why there's no middle question.)</p>`
   :`<p><b>Middle.</b> <b>Test each case.</b> ${F}⁺ almost never arrives without ${M}⁺: ${gt(cls[2].s)} is only ${rare}, while ${M}⁺ alone is common. Any fragment reaching ${F} passes through ${M}, so <b>${M}</b> is in the middle: ${S} – ${M} – ${F}. (If ${S} were in the middle instead, ${F}⁺ alone would be common.)</p><p><b>Fit.</b> ${triple} transductants carry all three donor markers, so the region fits in one head: <b>yes</b>.</p>`}
   ${distract?`<p>The "no ${S}⁻ transductants" line is a distractor: you selected ${S}⁺, so ${S}⁻ cells never grew in the first place.</p>`:""}`;
  return {kind:"tdx",title:"Mapping by cotransduction",html:`<p>A transduction experiment was conducted using a prototrophic donor and a recipient that was auxotrophic for ${shuffle(g).join(", ")}. Initial selection was done for <b>${S}⁺</b> transductants. The ${S}⁺ transductants could be categorized into the following classes:</p><div class="tbl"><table><tr><th>Genotype</th><th>Number</th></tr>${shuffle(cls).map(c=>`<tr><td class="mono">${gt(c.s)}</td><td class="num">${c.n}</td></tr>`).join("")}</table></div>${distract}`,parts,explain};
}
function genNeuro(){
  const [cA,cB,cP]=pick([["clear","yellow","brown"],["white","orange","purple"],["colourless","pink","red"],["clear","green","black"]]);
  const s1X=Math.random()<.5; const supp=Math.random()<.65?"A":"B";
  const obsA=s=>s?cA:cB, obsB=s=>s?cP:cB; // s=true means X mutant
  const s2X=!s1X;
  const ratioOpts=[`9 ${cP} : 3 ${cB} : 4 ${cA}`,`9 ${cP} : 7 ${cA}`,`9 ${cP} : 3 ${cA} : 4 ${cB}`,`12 ${cP} : 4 ${cB}`,`12 ${cP} : 3 ${cB} : 1 ${cA}`,`9 ${cP} : 3 ${cB} : 3 ${cA} : 1 ${cA}`,`15 ${cP} : 1 ${cA}`];
  const correct = supp==="A" ? ratioOpts[0] : ratioOpts[3];
  const parts=[
    {label:"Which enzyme is mutated in Strain 1?",type:"select",opts:["Enzyme X","Enzyme Y"],check:v=>v===(s1X?"Enzyme X":"Enzyme Y"),ans:s1X?"Enzyme X":"Enzyme Y"},
    {label:"Which enzyme is mutated in Strain 2?",type:"select",opts:["Enzyme X","Enzyme Y"],check:v=>v===(s2X?"Enzyme X":"Enzyme Y"),ans:s2X?"Enzyme X":"Enzyme Y"},
    {label:"If you cross the true-breeding strains (treat the F1 as a diploid heterozygote at both genes), what phenotype would the F1 have if provided with Precursor A?",type:"select",opts:[cA,cB,cP],check:v=>v===cP,ans:cP},
    {label:`If you then performed a dihybrid cross of the F1, what phenotype ratio would you expect in the F2 if supplemented with Precursor ${supp}?`,type:"mc",opts:shuffle(ratioOpts.slice(0,5)),check:v=>v===correct,ans:correct},
  ];
  const explain=`<p><b>Strains.</b> An X mutant can't turn A into B, so on A it stays ${cA}; give it B and it makes ${cP}. A Y mutant turns A into B but stops there, so it is ${cB} on either precursor. Strain 1 is ${obsA(s1X)} on A and ${obsB(s1X)} on B → <b>${s1X?"X":"Y"}</b>; Strain 2 is ${obsA(s2X)} on A and ${obsB(s2X)} on B → <b>${s2X?"X":"Y"}</b>.</p>
   <p><b>F1.</b> X⁺/x ; Y⁺/y: each parent supplies the working copy the other lacks (complementation) → <b>${cP}</b>.</p>
   <p><b>F2 on Precursor ${supp}.</b> ${supp==="A"
     ?`X–Y– ${cP} (9); X–yy stuck at B, ${cB} (3); xxY– and xxyy stuck at A, ${cA} (3 + 1 = 4) → <b>9 ${cP} : 3 ${cB} : 4 ${cA}</b>. X is epistatic (recessive epistasis).`
     :`Supplying B bypasses enzyme X, so only Y matters: Y– ${cP} (9 + 3 = 12); yy ${cB} (3 + 1 = 4) → <b>12 ${cP} : 4 ${cB}</b>, i.e. 3 : 1. The X gene no longer shows.`}</p>`;
  return {kind:"neuro",title:"Precursor supplementation",html:`<p>Wild-type <i>Neurospora crassa</i> spores are ${cP} because of a pigment made by a pathway controlled by two enzymes, X and Y, whose genes are unlinked:</p>
   <p class="mono pathline">Precursor A (${cA}) —X→ Precursor B (${cB}) —Y→ ${cP} pigment</p>
   <p>You have two unidentified true-breeding, recessive loss-of-function mutant strains. When you supplement both strains with Precursor A, Strain 1 produces ${obsA(s1X)} spores, while Strain 2 produces ${obsA(s2X)} spores. When supplemented with Precursor B, Strain 1 ${obsB(s1X)===obsA(s1X)?"remains "+obsB(s1X):"now produces "+obsB(s1X)+" spores"}, while Strain 2 ${obsB(s2X)===obsA(s2X)?"remains "+obsB(s2X):"now produces "+obsB(s2X)+" spores"}.</p>`,parts,explain};
}

function genTdxMid(){
  const g=sample(["pro","met","leu","lys","trp","his","arg","thr","cys","ade"],3);
  const [S,A,B]=g; // order A – S – B, S selected (middle); A closer
  const n=ri(110,260); let pa, pb; do{ pa=ri(12,30); pb=ri(4,12) }while(pa-pb<5);
  const dbl=ri(1,3), aOnly=Math.round(n*pa/100)-dbl, bOnly=Math.round(n*pb/100)-dbl, none=n-dbl-aOnly-bOnly;
  const listed=shuffle([A,B]);
  const cls=[{s:{[S]:1,[A]:1,[B]:1},n:dbl},{s:{[S]:1,[A]:1,[B]:0},n:aOnly},{s:{[S]:1,[A]:0,[B]:1},n:bOnly},{s:{[S]:1,[A]:0,[B]:0},n:none}];
  const gt=s=>[...listed,S].map(x=>x+(s[x]?"⁺":"⁻")).join(" ");
  const distract=Math.random()<.6?`<p>Additionally, there were no transductants of the genotype: ${listed.map(x=>x+"⁺").join(" ")} ${S}⁻.</p>`:"";
  const parts=[
    {label:`What media will you use to do the initial selection for ${S}⁺ transductants? Which components will you add to minimal media? (3-letter abbreviation for each component; if adding fewer than 2, enter 0)`,type:"text",check:v=>{const x=new Set(genesIn(v).filter(y=>y!=="and"));return x.size===2&&x.has(A)&&x.has(B)},ans:`${A}, ${B}`},
    {label:`Which marker is closest to ${S}? (3-letter gene name without + or −)`,type:"text",check:v=>normGene(v)===A,ans:A},
    {label:"Which marker is in the middle? (3-letter gene name without + or −)",type:"text",check:v=>normGene(v)===S,ans:S},
    {label:"Can the genomic region containing all three markers fit into the head of this transducing phage? (yes, no, or NA if we're unable to tell)",type:"text",check:v=>String(v).trim().toLowerCase()==="yes",ans:"yes"},
  ];
  const cA=100*(dbl+aOnly)/n, cB=100*(dbl+bOnly)/n;
  const explain=`<p><b>Media.</b> Leave out ${S}; add <b>${A} and ${B}</b>.</p>
   <p><b>Closest.</b> ${A}: (${dbl} + ${aOnly})/${n} = ${fx(cA,1)}%; ${B}: (${dbl} + ${bOnly})/${n} = ${fx(cB,1)}%. Higher = closer → <b>${A}</b>.</p>
   <p><b>Middle: test each case.</b> If ${A} were between ${S} and ${B}, almost every ${B}⁺ transductant would also be ${A}⁺, so ${A}⁻ ${B}⁺ (${bOnly}) would be rare. If ${B} were between, ${A}⁺ ${B}⁻ (${aOnly}) would be rare. Neither is: each comes in alone, but ${A}⁺ ${B}⁺ together is rarest (${dbl}). They lie on opposite sides, so the <b>selected marker ${S} is in the middle</b>: ${A} – ${S} – ${B}. This is the same pattern as the lecture problem (his in the middle).</p>
   <p><b>Fit.</b> ${dbl} transductant${dbl===1?"":"s"} carried all three donor markers on one fragment: <b>yes</b>.</p>
   ${distract?`<p>The "no ${S}⁻ transductants" line is a distractor: ${S}⁻ cells can't grow on the selection plate.</p>`:""}`;
  return {kind:"tdx",title:"Mapping by cotransduction",html:`<p>A transduction experiment was conducted using a prototrophic donor and a recipient that was auxotrophic for ${shuffle(g).join(", ")}. Initial selection was done for <b>${S}⁺</b> transductants. The ${S}⁺ transductants could be categorized into the following classes:</p><div class="tbl"><table><tr><th>Genotype</th><th>Number</th></tr>${shuffle(cls).map(c=>`<tr><td class="mono">${gt(c.s)}</td><td class="num">${c.n}</td></tr>`).join("")}</table></div>${distract}`,parts,explain};
}
function startDrill(kinds, fromMock){
  sess={kind:"drill",items:kinds.map(k=>DRILLS[k].gen()),i:0,vals:{},checked:false,fromMock:!!fromMock,single:kinds.length===1,total:0,got:0};
  render(); window.scrollTo({top:0});
}
function drillStage(){
  const d=sess.items[sess.i];
  const res=sess.checked?d.parts.map((p,i)=>p.check(sess.vals[i]??"")):null;
  const score=res?res.filter(Boolean).length:0;
  const field=(p,i)=>{
    const v=sess.vals[i]??""; const ro=sess.checked?"disabled":"";
    if(p.type==="select") return `<select id="dr-${i}" data-dr="${i}" ${ro}><option value="">Choose…</option>${p.opts.map(o=>`<option ${o===v?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
    if(p.type==="mc") return `<div class="opts">${p.opts.map((o,j)=>`<label class="opt ${sess.checked?(o===p.ans?"right":(o===v?"wrong":"")):(o===v?"picked":"")}"><input type="radio" name="dr-${i}" id="dr-${i}-${j}" data-dr="${i}" value="${esc(o)}" ${o===v?"checked":""} ${ro}><span>${esc(o)}</span></label>`).join("")}</div>`;
    return `<input id="dr-${i}" data-dr="${i}" class="mono" autocomplete="off" spellcheck="false" ${p.type==="num"?'inputmode="decimal"':""} value="${esc(v)}" ${ro}>`;
  };
  return `<section class="pane"><div class="stage">
   <div class="stage-top"><span class="tag ${TOPIC[DRILLS[d.kind].t].block}"><span class="dot"></span>${esc(DRILLS[d.kind].name)}</span><span class="mono muted">${sess.fromMock?"Mock part C · ":""}${sess.single?"New version every time":`${sess.i+1} / ${sess.items.length}`}</span></div>
   <h3 class="ptitle">${esc(d.title)}</h3>
   <div class="pbody">${d.html}</div>
   <ol class="drparts">${d.parts.map((p,i)=>`<li class="${res?(res[i]?"ok":"no"):""}"><div class="drq">${esc(p.label)}</div>${field(p,i)}${res&&!res[i]?`<div class="fb no">Answer: <b>${esc(p.ans)}</b></div>`:""}${res&&res[i]?`<div class="fb ok">Correct.</div>`:""}</li>`).join("")}</ol>
   ${sess.checked?`<div class="explain ${score===d.parts.length?"ok":"no"}"><b>${score} / ${d.parts.length}</b></div><div class="solution"><span class="label">How to get there</span>${d.explain}</div>${DRILLS[d.kind].fig?figHtml(DRILLS[d.kind].fig,true):""}${askHtml("d"+(d._ak||(d._ak=Math.random().toString(36).slice(2))),()=>`Auto-graded problem: ${d.title}\n${htmlText(d.html)}\nParts (student answer → correct):\n${d.parts.map((p,i)=>`${i+1}. ${p.label}: ${sess.vals[i]||"(blank)"} → ${p.ans} ${res[i]?"✓":"✗"}`).join("\n")}\nWorked solution: ${htmlText(d.explain)}`)}
     <div class="row">${sess.single?`<button class="btn primary" id="drNew">New version</button>`:`<button class="btn primary" id="drNext">${sess.i+1<sess.items.length?"Next question":"See total"}</button>`}<button class="btn" data-endsess>Back to problems</button></div>`
   :`<div class="row"><button class="btn primary" id="drCheck">Check answers</button><button class="btn small" data-endsess>End</button></div>`}
  </div></section>`;
}
function drillDone(){
  return `<section class="pane"><div class="stage summary"><h2>${sess.fromMock?"Mock exam part C done":"Drill set done"}</h2><div class="big">${pct(sess.got,sess.total)}%</div><p class="muted">${sess.got} of ${sess.total} answer fields correct</p><div class="row"><button class="btn primary" data-endsess>Back to problems</button></div></div></section>`;
}
document.addEventListener("input",e=>{ const el=e.target.closest("[data-dr]"); if(el&&sess&&sess.kind==="drill"&&el.type!=="radio") sess.vals[+el.dataset.dr]=el.value });
document.addEventListener("change",e=>{ const el=e.target.closest("[data-dr]"); if(el&&sess&&sess.kind==="drill"){ sess.vals[+el.dataset.dr]=el.value; if(el.type==="radio") render() } });
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-drill-kind]"); if(b){ lab=null; startDrill([b.dataset.drillKind]); if(tab!=="prob") go("prob") }
  if(e.target.closest("#drAll")){ lab=null; const ks=Object.keys(DRILLS).filter(k=>filter.has(DRILLS[k].t)); startDrill(shuffle(ks.length?ks:Object.keys(DRILLS))) }
  if(e.target.closest("#drCheck")&&sess&&sess.kind==="drill"){
    const d=sess.items[sess.i]; sess.checked=true;
    const ok=d.parts.filter((p,i)=>p.check(sess.vals[i]??"")).length;
    sess.total+=d.parts.length; sess.got+=ok;
    const r=P.dr[d.kind]||(P.dr[d.kind]={n:0,pts:0,max:0}); r.n++; r.pts+=ok; r.max+=d.parts.length;
    logAnswer(ok===d.parts.length); persist(); render();
  }
  if(e.target.closest("#drNew")&&sess){ const k=sess.items[0].kind; sess.items=[DRILLS[k].gen()]; sess.vals={}; sess.checked=false; render(); window.scrollTo({top:0}) }
  if(e.target.closest("#drNext")&&sess){ sess.i++; sess.vals={}; sess.checked=false; render(); window.scrollTo({top:0}) }
  if(e.target.closest("#mockC")){ lab=null; sess=null; go("prob"); const ks=Object.keys(DRILLS).filter(k=>filter.has(DRILLS[k].t)); startDrill(shuffle(ks.length?ks:Object.keys(DRILLS)).slice(0,6),true) }
});

/* ---------- Topic 7 drills ---------- */
const DNAC={A:"T",T:"A",G:"C",C:"G"};
const compl=s=>s.split("").map(c=>DNAC[c]).join("");
const revc=s=>compl(s).split("").reverse().join("");
const cleanSeq=v=>String(v||"").toUpperCase().replace(/[^ACGT]/g,"");
const PUR=new Set(["A","G"]);
function gelSvg(lanes,{ladder=null,minv,maxv,height=260}={}){
  const top=40, cols=(ladder?[["Ladder",ladder,true]]:[]).concat(lanes.map(([l,v])=>[l,v,false]));
  const W=70+64*cols.length+40;
  const y=v=>top+18+(height-40)*(1-(v-minv)/((maxv-minv)||1));
  let o=`<svg viewBox="0 0 ${W} ${height+top}" role="img" aria-label="Gel"><rect x="40" y="${top}" width="${W-60}" height="${height}" rx="6" fill="var(--sunk)" stroke="var(--line)"/>`;
  o+=`<text x="24" y="${top+14}" font-size="13" font-family="var(--f-mono)" fill="var(--muted)">−</text><text x="24" y="${top+height-6}" font-size="13" font-family="var(--f-mono)" fill="var(--muted)">+</text>`;
  let x=70;
  for(const [lab,vs,isl] of cols){
    o+=`<rect x="${x-20}" y="${top+6}" width="40" height="8" rx="2" fill="var(--line)"/><text x="${x}" y="${top-10}" text-anchor="middle" font-size="12" font-weight="700" font-family="var(--f-body)" fill="var(--ink)">${lab}</text>`;
    for(const v of vs){ o+=`<rect x="${x-20}" y="${y(v)-3}" width="40" height="6" rx="2" fill="${isl?"var(--muted)":"var(--accent)"}"/>`;
      if(isl) o+=`<text x="${x-26}" y="${y(v)+4}" text-anchor="end" font-size="10.5" font-family="var(--f-mono)" fill="var(--muted)">${v}</text>` }
    x+=64;
  }
  return `<div class="figbox gel">${o}</svg></div>`;
}
function sangerGel(read){ return gelSvg(["A","C","G","T"].map(b=>["dd"+b+"TP",[...read].map((c,i)=>c===b?i+1:null).filter(v=>v!=null)]),{minv:1,maxv:read.length,height:34+16*read.length}) }

function genSanger(){
  const mode=Math.random()<.5?"read":"predict";
  if(mode==="read"){
    let read; do{ read=rseq(ri(10,13)) }while(new Set(read).size<4);
    const lanes=["A","C","G","T"], first=read[0];
    const parts=[
      {label:"Sequence of the newly synthesized strand, 5′→3′ (letters only)",type:"text",check:v=>cleanSeq(v)===read,ans:read},
      {label:"Sequence of the template strand for this region, written 5′→3′",type:"text",check:v=>cleanSeq(v)===revc(read),ans:revc(read)},
      {label:"Which lane holds the shortest fragment?",type:"select",opts:lanes.map(b=>"dd"+b+"TP"),check:v=>v==="dd"+first+"TP",ans:"dd"+first+"TP"},
    ];
    const explain=`<p><b>Read bottom → top.</b> The shortest fragments ran farthest. Going up the gel lane by lane gives the new strand 5′→3′: <span class="mono">5′-${read}-3′</span>.</p>
     <p><b>Template.</b> Complementary and antiparallel: complement <span class="mono">3′-${compl(read)}-5′</span>, written 5′→3′ as <span class="mono">5′-${revc(read)}-3′</span>.</p>
     <p><b>Shortest fragment.</b> The lowest band is primer + 1 base, so its lane (dd${first}TP) is the first base added.</p>`;
    return {kind:"sanger",title:"Read a Sanger gel",html:`<p>A Sanger reaction was run as four tubes (one ddNTP each) and separated on a polyacrylamide gel. Wells are at the top.</p>${sangerGel(read)}`,parts,explain};
  }
  let prim, read, tail, top;
  do{ prim=rseq(6); read=rseq(9); tail=rseq(4); top=prim+read+tail }while(new Set(read).size<4);
  const base=pick(["A","C","G","T"]); const nB=[...read].filter(c=>c===base).length;
  const parts=[
    {label:"Which strand does this primer use as its template?",type:"select",opts:["Top strand","Bottom strand"],check:v=>v==="Bottom strand",ans:"Bottom strand"},
    {label:"Sequence read from the gel, bottom to top, for the 9 bases after the primer (5′→3′)",type:"text",check:v=>cleanSeq(v)===read,ans:read},
    {label:"Which lane holds the shortest fragment?",type:"select",opts:["ddATP","ddCTP","ddGTP","ddTTP"],check:v=>v==="dd"+read[0]+"TP",ans:"dd"+read[0]+"TP"},
    {label:`How many bands appear in the dd${base}TP lane for those 9 bases?`,type:"num",check:v=>+v===nB,ans:String(nB)},
  ];
  const explain=`<p><b>Template.</b> The primer <span class="mono">5′-${prim}-3′</span> is identical to the start of the top strand, so it is complementary to, and anneals to, the <b>bottom</b> strand.</p>
   <p><b>Read.</b> The new strand grows from the primer's 3′ end copying the top-strand sequence after the primer: <span class="mono">${read}</span>.</p>
   <p><b>Shortest fragment.</b> The first base added is ${read[0]}, so the lowest band is in dd${read[0]}TP.</p>
   <p><b>Band count.</b> ${read} contains ${nB} ${base}${nB===1?"":"'s"}, so ${nB} band${nB===1?"":"s"} in that lane.</p>`;
  return {kind:"sanger",title:"Predict a Sanger gel from a primer",html:`<p>You sequence this fragment:</p><p class="mono">5′-${top}-3′<br>3′-${compl(top)}-5′</p><p>The sequencing primer is <span class="mono">5′-${prim}-3′</span>. Each of four tubes has one ddNTP.</p>`,parts,explain};
}

function genSTR(){
  const unit=pick(["GATA","TCTA","AGAT","AAAG"]); const L=unit.length;
  const F=2*ri(40,70); const size=n=>F+L*n;
  const gt=()=>{const a=ri(6,15), b=Math.random()<.15?a:ri(6,15); return [Math.min(a,b),Math.max(a,b)]};
  const crime=gt(); const match=Math.random()<.8?ri(0,2):-1;
  const sus=[0,1,2].map(i=>{ if(i===match) return crime.slice(); let g; do{ g=gt() }while(g[0]===crime[0]&&g[1]===crime[1]); return g });
  const all=[crime,...sus].flat().map(size); const lo=Math.floor((Math.min(...all)-8)/20)*20, hi=Math.ceil((Math.max(...all)+8)/20)*20;
  const ladder=[]; for(let v=lo;v<=hi;v+=20) ladder.push(v);
  const k=ri(5,18);
  const lanes=[["Crime",[...new Set(crime.map(size))]],...sus.map((g,i)=>["S"+(i+1),[...new Set(g.map(size))]])];
  const ans=match<0?"None":"S"+(match+1);
  const parts=[
    {label:"Which suspect matches the crime-scene sample at this locus?",type:"select",opts:["S1","S2","S3","None"],check:v=>v===ans,ans},
    {label:`The crime-scene sample's larger band is ${size(crime[1])} bp. How many ${unit} repeats does that allele have?`,type:"num",check:v=>+v===crime[1],ans:String(crime[1])},
    {label:`What PCR product size (bp) would an allele with ${k} repeats give?`,type:"num",check:v=>+v===size(k),ans:String(size(k))},
    {label:"Is the crime-scene sample homozygous or heterozygous at this locus?",type:"select",opts:["Homozygous","Heterozygous"],check:v=>v===(crime[0]===crime[1]?"Homozygous":"Heterozygous"),ans:crime[0]===crime[1]?"Homozygous":"Heterozygous"},
  ];
  const explain=`<p><b>Sizes.</b> Product = ${F} bp of flanking DNA + ${L} bp × repeats. Crime: ${crime.map(n=>`${n} repeats = ${size(n)} bp`).join(", ")}. ${sus.map((g,i)=>`S${i+1}: ${g.map(size).join(" + ")} bp`).join("; ")}.</p>
   <p><b>Match.</b> ${match<0?"No suspect has exactly the crime-scene bands, so all are excluded at this locus.":`S${match+1} has exactly the same bands; the others differ in at least one band and are excluded. One locus can exclude but can't prove identity: labs test ~20 loci.`}</p>
   <p><b>Repeats.</b> (${size(crime[1])} − ${F}) ÷ ${L} = ${crime[1]}. <b>Size for ${k} repeats.</b> ${F} + ${L} × ${k} = ${size(k)} bp.</p>
   <p><b>Zygosity.</b> ${crime[0]===crime[1]?"One band: both alleles are the same length (homozygous).":"Two bands: two different repeat numbers (heterozygous)."}</p>`;
  return {kind:"str",title:"STR fingerprint",html:`<p>One STR locus (repeat unit <span class="mono">${unit}</span>, ${L} bp) was PCR-amplified from a crime-scene sample and three suspects. The primers bind unique flanking DNA totalling <b>${F} bp</b>. Products were run on an agarose gel next to a ladder (bp).</p>${gelSvg(lanes,{ladder,minv:lo,maxv:hi,height:260})}`,parts,explain};
}

function genSNP(){
  if(Math.random()<.55){
    const ref=rseq(9); const p=ri(2,7); const old=ref[p];
    const nb=pick(["A","C","G","T"].filter(b=>b!==old)); const varr=ref.slice(0,p)+nb+ref.slice(p+1);
    const ts=PUR.has(old)===PUR.has(nb);
    const bot=DNAC[old]+"→"+DNAC[nb];
    const opts=shuffle([...new Set([bot, old+"→"+nb, DNAC[old]+"→"+nb, nb+"→"+old, DNAC[nb]+"→"+DNAC[old]])]).slice(0,4); if(!opts.includes(bot)) opts[0]=bot;
    const parts=[
      {label:"At which position (counting from the 5′ end of the top strand) is the SNP?",type:"num",check:v=>+v===p+1,ans:String(p+1)},
      {label:"Is it a transition or a transversion?",type:"select",opts:["Transition","Transversion"],check:v=>v===(ts?"Transition":"Transversion"),ans:ts?"Transition":"Transversion"},
      {label:"How does the same SNP appear on the bottom strand?",type:"select",opts:shuffle(opts),check:v=>v===bot,ans:bot},
    ];
    const explain=`<p>Position ${p+1}: ${old} → ${nb} on the top strand. ${old} is a ${PUR.has(old)?"purine":"pyrimidine"} and ${nb} is a ${PUR.has(nb)?"purine":"pyrimidine"}: ${ts?"same class, so a <b>transition</b>":"different classes, so a <b>transversion</b>"}.</p><p>The bottom strand carries the complements: ${DNAC[old]} → ${DNAC[nb]}.</p>`;
    return {kind:"snp",title:"Classify a SNP",html:`<p>A reference sequence and a variant from another individual (top strands 5′→3′, bottom strands below):</p><p class="mono">Reference 5′-${ref}-3′<br>          3′-${compl(ref)}-5′<br>Variant   5′-${varr}-3′<br>          3′-${compl(varr)}-5′</p>`,parts,explain};
  }
  let top, p, old;
  do{ top=rseq(ri(6,8)); p=ri(1,top.length-2); old=top[p] }while(!(old==="A"||old==="C"));
  const pairsWith=old==="A"?"C":"A", newBase=old==="A"?"G":"T", prod=old==="A"?"hypoxanthine":"uracil (U)";
  const mut=top.slice(0,p)+newBase+top.slice(p+1);
  const parts=[
    {label:"After a few rounds of replication, what is the mutated top strand (5′→3′)?",type:"text",check:v=>cleanSeq(v)===mut,ans:mut},
    {label:"Is this a transition or a transversion?",type:"select",opts:["Transition","Transversion"],check:v=>v==="Transition",ans:"Transition"},
    {label:"What base pair replaces the original pair at that position (top·bottom)?",type:"select",opts:shuffle([`${newBase}·${DNAC[newBase]}`,`${old}·${DNAC[old]}`,`${pairsWith}·${DNAC[pairsWith]}`,`${DNAC[old]}·${old}`]),check:v=>v===`${newBase}·${DNAC[newBase]}`,ans:`${newBase}·${DNAC[newBase]}`},
  ];
  const explain=`<p>Round 1: the damaged ${old} (now ${prod}) templates <b>${pairsWith}</b> in the new bottom strand. Round 2: that ${pairsWith} templates <b>${newBase}</b> in the new top strand.</p><p>Mutant top strand <span class="mono">5′-${mut}-3′</span>; ${old}·${DNAC[old]} became ${newBase}·${DNAC[newBase]}. ${old} → ${newBase} stays in the same ring class: a <b>transition</b>, the usual result of deamination.</p>`;
  return {kind:"snp",title:"Deamination → SNP",html:`<p class="mono">5′-${top}-3′<br>3′-${compl(top)}-5′</p><p>The <b>${old}</b> at position ${p+1} of the top strand is deaminated to ${prod}, which now pairs with <b>${pairsWith}</b>.</p>`,parts,explain};
}
Object.assign(DRILLS,{
 sanger:{name:"Sanger gel: read or predict",t:"seq",gen:genSanger},
 str:{name:"STR fingerprint",t:"str",gen:genSTR},
 snp:{name:"SNPs & deamination",t:"snp",gen:genSNP},
});

/* ---------- TEST 2 FORMAT EXAM (40 points, 90 minutes) ---------- */
let EX=null;
const EXAM_MIN=120;
const grp=t=>EMPH(TOPIC[t].block)?"em":"co";
const EX_MC=30, EX_EM=15;   // Real format: 30 MC (30 pts), half from Topics 8–11 (not on the midterms), half from Topics 1–7
function pickSpread(pool,n){
  const tids=[...new Set(pool.map(q=>q.t))]; const byT=tids.map(t=>shuffle(pool.filter(q=>q.t===t)));
  const out=[]; let k=0; while(out.length<n && byT.some(a=>a.length)){ const a=byT[k%byT.length]; if(a.length) out.push(a.pop()); k++ }
  return out;
}
function writtenPool(){
  const pr=probs.filter(p=>p.lvl>=2).map(p=>Object.assign({},p,{hints:[]}));
  const sa=sas.map(s=>({id:s.id,t:s.t,lvl:2,sa:true,title:"Short answer",prompt:`<p>${esc(s.q)}</p>`,hints:[],sol:`<p class="muted">Short-answer prompt: compare what you wrote with the marking points below.</p>`,keys:s.k}));
  return pr.concat(sa);
}
function pickToPoints(pool,target){
  let best=null;
  for(let tries=0;tries<600;tries++){
    const sh=shuffle(pool); const out=[]; let sum=0; const used=new Set();
    for(const it of sh){ if(used.has(it.t)&&Math.random()<.7) continue; if(sum+it.keys.length<=target){ out.push(it); sum+=it.keys.length; used.add(it.t) } if(sum===target) break }
    if(sum===target) return out;
    if(!best||Math.abs(target-sum)<Math.abs(target-best.sum)) best={out,sum};
  }
  return best.out;
}
function startExam(){
  const emPool=mcqs.filter(q=>grp(q.t)==="em"), coPool=mcqs.filter(q=>grp(q.t)==="co");
  const nEm=Math.min(EX_EM,emPool.length), mcEm=pickSpread(emPool,nEm), mcCo=pickSpread(coPool,EX_MC-nEm);
  const wp=writtenPool();
  const wEm=pickToPoints(wp.filter(p=>grp(p.t)==="em"),16), wCo=pickToPoints(wp.filter(p=>grp(p.t)==="co"),16);
  EX={start:Date.now(),stage:"A",written:shuffle(wEm).concat(shuffle(wCo)),wr:[],mc:null};
  sess={kind:"mock",exam:true,items:shuffle(mcEm.concat(mcCo)).map(prepQ),i:0,answers:[],conf:[],start:Date.now(),done:false,review:false};
  render(); window.scrollTo({top:0});
}
function examLeft(){ return EXAM_MIN*60000-(Date.now()-EX.start) }
function examClock(){ const l=examLeft(); return l>=0?fmtTime(l)+" left":fmtTime(-l)+" over" }
function examBar(){
  if(!EX) return "";
  const wPts=EX.written.reduce((a,p)=>a+p.keys.length,0);
  const stage=EX.stage==="A"?`Part A · multiple choice · ${EX_MC} points`:`Part B · written · ${EX.wr.length+1 > EX.written.length?EX.written.length:EX.wr.length+1} of ${EX.written.length} · ${wPts} points`;
  return `<div class="exambar ${examLeft()<0?"over":""}"><b>Final format</b><span>${stage}</span><span class="mono" id="examtime">${examClock()}</span></div>`;
}
function finishExamMC(){
  // called after submitMock has marked the MC
  const per={"em":[0,0],"co":[0,0]};
  sess.items.forEach((q,i)=>{ const a=sess.answers[i]; const ok=a!=null&&q.opts[a]===q.c; const g=per[grp(q.t)]; g[1]++; if(ok) g[0]++ });
  EX.mc={score:sess.score,per,miss:sess.miss,lucky:sess.lucky,tally:sess.tally};
  EX.stage="B";
  sess={kind:"prob",exam:true,items:EX.written,i:0,hints:0,shown:false,draft:"",hits:[],fromMock:true};
}
function finishExam(){
  EX.stage="done";
  const secs=Math.round((Date.now()-EX.start)/1000);
  const w={"em":[0,0],"co":[0,0]}; EX.wr.forEach(r=>{ const g=w[grp(r.t)]; g[0]+=r.hit; g[1]+=r.total });
  const wTot=w.em[0]+w.co[0], wMax=w.em[1]+w.co[1], nmc=EX.mc.per.em[1]+EX.mc.per.co[1];
  EX.result={fin:1,date:dayKey(),mc:EX.mc.score,mcMax:nmc,wr:wTot,wMax,total:EX.mc.score+wTot,max:nmc+wMax,secs,tem:EX.mc.per.em[0]+w.em[0],mem:EX.mc.per.em[1]+w.em[1],tco:EX.mc.per.co[0]+w.co[0],mco:EX.mc.per.co[1]+w.co[1]};
  if(!P.exams) P.exams=[]; P.exams.push(EX.result); persist();
  sess=null;
}
function examDone(){
  const R=EX.result;
  return `<section class="pane"><div class="stage summary">
   <h2>Final format: result</h2><div class="big">${R.total}/${R.max}</div>
   <p class="muted">${pct(R.total,R.max)}% · ${fmtTime(R.secs*1000)} used of 2:00:00${R.secs>EXAM_MIN*60?" (over time)":""}</p>
   <div class="grid4">
    <div class="kpi"><div class="v">${R.mc}/${R.mcMax}</div><div class="k">Part A · multiple choice</div></div>
    <div class="kpi"><div class="v">${R.wr}/${R.wMax}</div><div class="k">Part B · written (self-marked)</div></div>
    <div class="kpi"><div class="v">${R.tem}/${R.mem}</div><div class="k">Topics 8–11 (emphasis)</div></div>
    <div class="kpi"><div class="v">${R.tco}/${R.mco}</div><div class="k">Topics 1–7</div></div>
   </div>
   <div class="ttable"><table><tr><th>Written question</th><th>Topic</th><th>Points</th></tr>${EX.wr.map(r=>`<tr><td class="t">${esc(r.title)}</td><td class="t">${esc(TOPIC[r.t].title)}</td><td class="num">${r.hit}/${r.total}</td></tr>`).join("")}</table></div>
   <div class="row"><button class="btn primary" id="exRedo" ${EX.mc.miss.length+EX.mc.lucky.length?"":"disabled"}>Drill the ${EX.mc.miss.length+EX.mc.lucky.length} missed or lucky MC</button><button class="btn" id="exClose">Done</button></div>
   ${Object.values(EX.mc.tally).some(Boolean)?calGrid(EX.mc.tally):""}
   <h3 style="font-size:18px">Multiple-choice misses</h3>${missHtml(EX.mc.miss)}${luckyHtml(EX.mc.lucky)}
  </div></section>`;
}
function examCard(){
  const h=(P.exams||[]).filter(r=>r.fin).slice(-5).reverse();
  return `<div class="labcard examcard">
   <div><span class="label">Built for the cumulative final</span><h3>Final format: 62 points, 2 hours</h3>
   <p class="muted">Matches the real final. Part A: ${EX_MC} multiple choice (${EX_MC} points), ${EX_EM} from Topics 8–11 and ${EX_MC-EX_EM} from Topics 1–7. Part B: 32 points of short answer, 16 from each group, marked against key points with no hints. Half the exam is Topics 8–11 (not on the midterms), half is Topics 1–7. One 2-hour clock across both parts.</p></div>
   <div class="row"><button class="btn primary" id="startExam">Start final format exam</button></div>
   ${h.length?`<div class="ttable"><table><tr><th>Date</th><th>Total</th><th>MC</th><th>Written</th><th>T8–11</th><th>T1–7</th><th>Time</th></tr>${h.map(r=>`<tr><td class="num">${r.date}</td><td>${pill(pct(r.total,r.max))} <span class="mono muted">${r.total}/${r.max}</span></td><td class="num">${r.mc}/${r.mcMax}</td><td class="num">${r.wr}/${r.wMax}</td><td class="num">${r.tem}/${r.mem}</td><td class="num">${r.tco}/${r.mco}</td><td class="num">${fmtTime(r.secs*1000)}</td></tr>`).join("")}</table></div>`:""}
  </div>`;
}
document.addEventListener("click",e=>{
  if(e.target.closest("#startExam")) startExam();
  if(e.target.closest("#exClose")){ EX=null; sess=null; render() }
  if(e.target.closest("#exRedo")){ const items=shuffle([...EX.mc.miss,...EX.mc.lucky].map(m=>prepQ(m.q))); EX=null; sess=newMcqSess(items); go("mcq") }
});
setInterval(()=>{ const el=$("#examtime"); if(el&&EX&&EX.stage!=="done"){ el.textContent=examClock(); const bar=el.closest(".exambar"); if(bar) bar.classList.toggle("over",examLeft()<0) } },1000);

/* ---------- backups panel (Progress tab) ---------- */
let bakOpen=false, bakRemote=null, bakMsg="";
const fmtAt=ts=>new Date(ts).toLocaleString("en-CA",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
function backupPanel(){
  const loc=localBackups().slice().reverse();
  const rows=[...(bakRemote||[]).map(b=>({src:"Account",label:b.id==="backup-session"?"Start of last session":b.id==="backup-before-reset"?"Before last reset":b.id==="backup-test2-packet"?"Test 2 packet progress":"Daily "+b.id.slice(7),...b})),...loc.map((b,i)=>({src:"This browser",label:"Snapshot",id:"L"+i,...b}))];
  return `<div class="chartbox backups">
   <div class="row" style="justify-content:space-between"><span class="label">Your data &amp; backups</span><span class="muted" style="font-size:13px">${lastSaved?"Last saved to your account "+fmtAt(lastSaved):loaded?"Synced with your account":"Saving in this browser"}</span></div>
   <p style="margin:6px 0 10px;font-size:14px">Progress saves to your account and this browser after every answer. Each sync <b>merges</b> instead of overwriting, so a device with less progress can never erase a device with more. Copies are also kept: a snapshot in this browser every 10 minutes (last 12), an account copy at the start of each session, one per day, and one before any reset. Restoring merges a backup back in, so it can only add work, never remove it.</p>
   <div class="row"><button class="btn small" id="bakShow">${bakOpen?"Hide backups":"Show backups"}</button><button class="btn small" id="bakExport">Download a backup file</button><label class="btn small" for="bakFile" style="cursor:pointer">Restore from a file</label><input type="file" id="bakFile" accept="application/json,.json" hidden></div>
   ${bakMsg?`<p class="muted" style="font-size:14px;margin:8px 0 0">${esc(bakMsg)}</p>`:""}
   ${bakOpen?`<div class="ttable" style="margin-top:10px"><table><tr><th>Backup</th><th>Where</th><th>Saved</th><th>Work recorded</th><th></th></tr>
     ${rows.length?rows.map(r=>`<tr><td class="t">${esc(r.label)}</td><td>${r.src}</td><td class="num">${fmtAt(r.at)}</td><td class="num">${r.act} actions</td><td><button class="btn small" data-restore="${r.src==="Account"?"R:"+r.id:r.id}">Restore (merge)</button></td></tr>`).join(""):`<tr><td colspan="5" class="muted">${bakRemote?"No backups yet.":"Loading account backups…"}</td></tr>`}
     <tr><td class="t"><b>Current</b></td><td>—</td><td class="num">${P.updated?fmtAt(P.updated):"–"}</td><td class="num">${activity(P)} actions</td><td></td></tr></table></div>`:""}
  </div>`;
}
document.addEventListener("click",async e=>{
  if(e.target.closest("#bakShow")){ bakOpen=!bakOpen; render(); if(bakOpen){ bakRemote=null; bakRemote=await remoteBackups(); render() } }
  const r=e.target.closest("[data-restore]");
  if(r){ const id=r.dataset.restore; let data=null;
    if(id.startsWith("R:")){ const b=(bakRemote||[]).find(x=>x.id===id.slice(2)); data=b&&b.data } else { const loc=localBackups().slice().reverse(); data=(loc[+id.slice(1)]||{}).data }
    if(data){ const added=restoreFrom(data); bakMsg=added>0?`Restored: ${added} actions added back.`:"Nothing to add: everything in that backup is already in your current progress." ; render() } }
  if(e.target.closest("#bakExport")){
    const file=JSON.stringify({kind:"biol311-final-progress",exported:new Date().toISOString(),data:P});
    try{ const dl=await window.claude.use("downloads"); if(!dl) throw 0; await dl.save({filename:`biol311-progress-${dayKey()}.json`,data:file}); bakMsg="Backup file saved." }
    catch(err){ bakMsg=err&&err.code==="declined"?"Download cancelled.":"Downloads aren't available here; your account and browser backups still protect your data." }
    render();
  }
});
document.addEventListener("change",e=>{
  if(e.target.id!=="bakFile"||!e.target.files||!e.target.files[0]) return;
  const fr=new FileReader(); fr.onload=()=>{ try{ const j=JSON.parse(fr.result); const data=j.data||j; if(!data||data.v!==1) throw 0; const added=restoreFrom(data); bakMsg=added>0?`Restored from file: ${added} actions added back.`:"That file has nothing your current progress doesn't already have." }catch(err){ bakMsg="That file isn't a BIOL 311 progress backup." } render() };
  fr.readAsText(e.target.files[0]);
});

/* ---------- PROBLEMS ---------- */
const probs = PROBS.map(p=>Object.assign({id:"p"+hash(p.title)},p));
const LVL = {1:"Warm-up",2:"Exam level",3:"Challenge"};
let probMode="unseen", probLvl=0;
function recordProb(id, hit, total, hints){
  const r=P.p[id]||(P.p[id]={n:0,best:0,last:0,h:0}); const f=total?hit/total:0;
  r.n++; r.last=f; r.best=Math.max(r.best,f); r.h=hints;
  const k=dayKey(); const L=P.log[k]||(P.log[k]={n:0,c:0}); L.pr=(L.pr||0)+1;
}
function probPool(){
  let pool=probs.filter(p=>filter.has(p.t));
  if(probLvl) pool=pool.filter(p=>p.lvl===probLvl);
  if(probMode==="unseen"){ const u=pool.filter(p=>!P.p[p.id]); if(u.length) pool=u }
  if(probMode==="weak") pool=pool.filter(p=>{const r=P.p[p.id]; return !r || r.last<.8});
  return pool;
}
function startProbs(items, fromMock){ sess={kind:"prob",items,i:0,hints:0,shown:false,draft:"",hits:[],fromMock:!!fromMock}; render() }
function wrapTables(html){ return html.replace(/<table>/g,'<div class="tbl"><table>').replace(/<\/table>/g,'</table></div>') }
function probStage(){
  const p=sess.items[sess.i]; const t=TOPIC[p.t]; const r=P.p[p.id];
  const hintHtml=p.hints.slice(0,sess.hints).map((h,i)=>`<div class="hint"><span class="label">Hint ${i+1}</span><div>${h}</div></div>`).join("");
  return `<section class="pane"><div class="stage">
   <div class="stage-top"><span class="tag ${t.block}"><span class="dot"></span>${esc(t.title)}</span><span class="mono muted">${sess.fromMock?"Mock part B · ":""}${sess.i+1} / ${sess.items.length} · <span class="pill lv${p.lvl}">${LVL[p.lvl]}</span>${r?` · best ${Math.round(100*r.best)}%`:""}</span></div>
   <div class="progressbar"><i style="width:${100*sess.i/sess.items.length}%"></i></div>
   <h3 class="ptitle">${esc(p.title)}</h3>
   <div class="pbody">${wrapTables(p.prompt)}</div>
   <textarea id="pr-draft" placeholder="Work it out here first: set-up, numbers, answer. Paper is fine too." ${sess.shown?"readonly":""}>${esc(sess.draft)}</textarea>
   ${hintHtml}
   ${sess.shown?`<div class="solution"><span class="label">Worked solution</span>${wrapTables(p.sol)}</div>${p.fig?figHtml(p.fig,true):""}${askHtml("p"+p.id,()=>`Written problem (${t.title}): ${p.title}\n${htmlText(p.prompt)}\nWorked solution: ${htmlText(p.sol)}\nMarking points: ${p.keys.join(" | ")}\nStudent's working: ${sess.draft||"(blank)"}`,["Where did my working go wrong?","Walk me through the first step","Give me a similar problem to try"])}
     <div><div class="label" style="margin-bottom:6px">Tick each point your work got right</div>
     <ul class="keys">${p.keys.map((k,i)=>`<li><label><input type="checkbox" id="pr-k-${i}" data-pkey="${i}" ${sess.hits[i]?"checked":""}><span>${esc(k)}</span></label></li>`).join("")}</ul></div>
     <div class="row"><button class="btn primary" id="prSave">Save score (${sess.hits.filter(Boolean).length}/${p.keys.length}) and next</button><button class="btn" id="prSkip">Skip without saving</button></div>`
   :`<div class="row">${sess.hints<p.hints.length?`<button class="btn" id="prHint">Show hint ${sess.hints+1} of ${p.hints.length}</button>`:""}<button class="btn primary" id="prShow">Show worked solution</button><button class="btn" id="prSkip">Skip</button></div>`}
   <div class="row" style="justify-content:flex-end"><button class="btn small" data-endsess>End session</button></div>
  </div></section>`;
}
function renderProbs(){
  if(sess && sess.kind==="drill") return sess.i>=sess.items.length ? drillDone() : drillStage();
  if(sess && sess.kind==="prob"){
    if(sess.i>=sess.items.length) return `<section class="pane"><div class="stage summary"><h2>${sess.fromMock?"Mock exam finished":"Problem set done"}</h2><p class="muted">Scores are saved per problem on the Progress tab. Anything under 80% comes back with "Below 80%".</p><div class="row"><button class="btn primary" data-endsess>Back to problems</button></div></div></section>`;
    return probStage();
  }
  if(lab) return labStage();
  const pool=probPool(); const all=probs.filter(p=>filter.has(p.t));
  return `<section class="pane">
   <div class="pane-head"><div><h2>Problem working</h2><p>Multi-step problems like the ones on the midterms and practice sets. Work each one fully before opening hints; each hint is one nudge, not the answer. Then mark yourself against the worked solution. Stuck on paper? The <b>Scratch</b> button (top right) opens a whiteboard over any page.</p></div></div>
   <div class="labcard t6">
    <div><span class="label">Primer lab · endless practice</span><h3>Design and read PCR primers</h3><p class="muted">A new random template every time, checked letter by letter. It tells you exactly which mistake you made (wrong strand, not reversed, not complemented).</p></div>
    <div class="row"><button class="btn primary" data-lab="design">Design primers</button><button class="btn" data-lab="predict">Predict the product</button>
    <span class="muted mono" style="font-size:13px">${P.lab.d.n?`design ${P.lab.d.c}/${P.lab.d.n}`:""}${P.lab.p.n?` · predict ${P.lab.p.c}/${P.lab.p.n}`:""}</span></div>
   </div>
   <div class="labcard t5card">
    <div><span class="label">Test-format drills · endless, auto-graded</span><h3>Fresh exam questions every time</h3><p class="muted">Built from the D2L quizzes, Peer Fun Friday sets and practice problems: same set-ups and answer formats, new genes, sequences and numbers each round, with the full reasoning after you check.</p></div>
    ${BLOCKS.filter(b=>Object.values(DRILLS).some(d=>TOPIC[d.t]&&TOPIC[d.t].block===b.id)).map(b=>`<div class="drillrow ${b.id}"><span class="tag ${b.id}"><span class="dot"></span>T${b.n}</span><div class="row">${Object.entries(DRILLS).filter(([k,d])=>TOPIC[d.t]&&TOPIC[d.t].block===b.id).map(([k,d])=>`<button class="btn small" data-drill-kind="${k}">${esc(d.name)}${P.dr[k]?` <span class="mono muted">${P.dr[k].pts}/${P.dr[k].max}</span>`:""}</button>`).join("")}</div></div>`).join("")}
    <div class="row"><button class="btn primary" id="drAll">One of each in my filter</button></div>
   </div>
   ${filterUI()}
   <div class="stage setup">
    <div class="row"><span class="label">Level</span><div class="seg">${[[0,"All"],[1,"Warm-up"],[2,"Exam level"],[3,"Challenge"]].map(([k,n])=>`<button data-plvl="${k}" aria-pressed="${probLvl===k}">${n}</button>`).join("")}</div></div>
    <div class="row"><span class="label">Order</span><div class="seg">${[["unseen","Unseen first"],["all","All"],["weak","Below 80%"]].map(([k,n])=>`<button data-pmode="${k}" aria-pressed="${probMode===k}">${n}</button>`).join("")}</div></div>
    <div class="row"><span class="label">In filter</span><span>${all.length} problems · ${all.filter(p=>P.p[p.id]).length} attempted</span></div>
    <div class="row"><button class="btn primary" id="startProbs" ${pool.length?"":"disabled"}>Start ${pool.length} problem${pool.length===1?"":"s"}</button>${pool.length?"":`<span class="muted">Nothing here at this level. Try All.</span>`}</div>
   </div>
   <div class="ttable"><table><tr><th>Problem</th><th>Topic</th><th>Level</th><th>Best</th><th></th></tr>
   ${all.map(p=>{const r=P.p[p.id];return `<tr><td class="t">${esc(p.title)}</td><td class="t"><span class="tag ${TOPIC[p.t].block}" style="text-transform:none;letter-spacing:0;font-size:13px"><span class="dot"></span>${esc(TOPIC[p.t].title)}</span></td><td><span class="pill lv${p.lvl}">${LVL[p.lvl]}</span></td><td class="num">${r?Math.round(100*r.best)+"%":"–"}</td><td><button class="btn small" data-onep="${p.id}">Open</button></td></tr>`}).join("")}
   </table></div>
  </section>`;
}
document.addEventListener("input",e=>{ if(e.target.id==="pr-draft"&&sess) sess.draft=e.target.value });
document.addEventListener("change",e=>{ const k=e.target.closest("[data-pkey]"); if(k&&sess){ sess.hits[+k.dataset.pkey]=k.checked; const b=$("#prSave"); if(b) b.textContent=`Save score (${sess.hits.filter(Boolean).length}/${sess.items[sess.i].keys.length}) and next` } });
document.addEventListener("click",e=>{
  const l=e.target.closest("[data-plvl]"); if(l){probLvl=+l.dataset.plvl; render()}
  const m=e.target.closest("[data-pmode]"); if(m){probMode=m.dataset.pmode; render()}
  if(e.target.closest("#startProbs")) startProbs(shuffle(probPool()).sort((a,b)=>a.lvl-b.lvl));
  const o=e.target.closest("[data-onep]"); if(o){ startProbs([probs.find(p=>p.id===o.dataset.onep)]); window.scrollTo({top:0}) }
  if(e.target.closest("#prHint")){ sess.hints++; render() }
  if(e.target.closest("#prShow")){ sess.shown=true; render() }
  if(e.target.closest("#prSave")){ const p=sess.items[sess.i]; const hit=sess.hits.filter(Boolean).length; if(p.sa) recordSA(p.id, hit, p.keys.length); else recordProb(p.id, hit, p.keys.length, sess.hints); if(sess.exam) EX.wr.push({t:p.t,title:p.title==="Short answer"?p.prompt.replace(/<[^>]+>/g,"").slice(0,90):p.title,hit,total:p.keys.length}); persist(); sess.i++; sess.shown=false; sess.draft=""; sess.hits=[]; sess.hints=0; render(); window.scrollTo({top:0}) }
  if(e.target.closest("#prSkip")){ if(sess.exam){ const p=sess.items[sess.i]; EX.wr.push({t:p.t,title:p.title==="Short answer"?p.prompt.replace(/<[^>]+>/g,"").slice(0,90):p.title,hit:0,total:p.keys.length}) } sess.i++; sess.shown=false; sess.draft=""; sess.hits=[]; sess.hints=0; render(); window.scrollTo({top:0}) }
  if(e.target.closest("#mockB")){ const blocks=[...new Set(TOPICS.filter(t=>filter.has(t.id)).map(t=>t.block))].slice(-4); const items=blocks.map(b=>shuffle(probs.filter(p=>TOPIC[p.t].block===b&&p.lvl>=2))[0]).filter(Boolean); sess={kind:"prob",items,i:0,hints:0,shown:false,draft:"",hits:[],fromMock:true}; go("prob") }
});

/* ---------- PRIMER LAB ---------- */
let lab=null;
const COMP={A:"T",T:"A",G:"C",C:"G"};
const comp=s=>s.split("").map(c=>COMP[c]).join("");
const rev=s=>s.split("").reverse().join("");
const rc=s=>rev(comp(s));
const gcf=s=>s.split("").filter(c=>c==="G"||c==="C").length;
const wallace=s=>2*(s.length-gcf(s))+4*gcf(s);
function rseq(n){let s="";for(let i=0;i<n;i++) s+="ACGT"[Math.floor(Math.random()*4)];return s}
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function okPrimer(p){const g=gcf(p)/p.length; return g>=.4&&g<=.6&&/[GC]$/.test(p)&&!/(AAAA|TTTT|GGGG|CCCC)/.test(p)}
function newLab(mode){
  for(let tries=0;tries<500;tries++){
    const k=ri(0,1)?18:20;
    if(mode==="design"){
      const L=ri(66,78), s=ri(5,10), tl=ri(42,54), e=s+tl-1; if(e>L-5) continue;
      const seq=rseq(L); const f=seq.slice(s,s+k), rtop=seq.slice(e-k+1,e+1), r=rc(rtop);
      if(!okPrimer(f)||!okPrimer(r)) continue;
      return {mode,seq,s,e,k,f,r,rtop,len:tl,in:{f:"",r:"",n:""},checked:false};
    } else {
      const L=ri(74,90), s=ri(4,12), tl=ri(44,60), e=s+tl-1; if(e>L-4) continue;
      const seq=rseq(L); const f0=seq.slice(s,s+k), r0=rc(seq.slice(e-k+1,e+1));
      if(!okPrimer(f0)||!okPrimer(r0)) continue;
      const tails=["GAATTC","AAGCTT","GGATCC","CTCGAG"]; const tf=ri(0,2)===0?tails[ri(0,3)]:"", tr=ri(0,2)===0?tails[ri(0,3)]:"";
      return {mode,seq,s,e,k,f:tf+f0,r:tr+r0,tf,tr,len:tl+tf.length+tr.length,in:{n:"",a:"",b:""},checked:false};
    }
  }
}
function ruler(L){const a=Array(L).fill(" ");for(let i=5;i<=L;i+=5){if(i%10)a[i-1]="·";else{const t=String(i);for(let j=0;j<t.length;j++)a[i-t.length+j]=t[j]}}return a.join("")}
function strandHtml(seq, s, e, showBottom){
  const top=seq.split("").map((c,i)=>(i>=s&&i<=e)?`<b class="hl">${c}</b>`:c).join("");
  const bot=comp(seq);
  return `<div class="seqbox"><pre class="seq"><span class="muted">    ${ruler(seq.length)}</span>
5′  ${top}  3′${showBottom?`
3′  ${bot}  5′`:""}</pre></div>`;
}
function clean(v){return String(v||"").toUpperCase().replace(/[^ACGT]/g,"")}
function diagnose(given, want, kind, ctx){
  const g=clean(given);
  if(!g) return {ok:false,msg:"Type a sequence 5′→3′ (letters only)."};
  if(g===want) return {ok:true,msg:`Correct. T<sub>m</sub> ≈ ${wallace(want)} °C (Wallace rule), ${Math.round(100*gcf(want)/want.length)}% GC.`};
  if(kind==="f"){
    if(g===rc(want)) return {ok:false,msg:"That's the reverse complement. The forward primer is simply the top strand copied as written, starting at the first highlighted base."};
    if(g===comp(want)) return {ok:false,msg:"That's the bottom strand under the target, read left to right (3′→5′). The forward primer has the same sequence as the top strand."};
    if(g===rev(want)) return {ok:false,msg:"You reversed it. The top strand is already written 5′→3′, so copy it in the same order."};
  } else {
    if(g===ctx.rtop) return {ok:false,msg:"That's the top-strand sequence itself. It would anneal to the bottom strand and extend the same way as the forward primer, so nothing amplifies exponentially. Take the reverse complement."};
    if(g===comp(ctx.rtop)) return {ok:false,msg:"Right bases, wrong direction: that's the bottom strand read 3′→5′. Reverse it so it reads 5′→3′."};
    if(g===rev(ctx.rtop)) return {ok:false,msg:"Reversed but not complemented. Swap A↔T and G↔C as well."};
  }
  if(g.length!==want.length) return {ok:false,msg:`This primer should be ${want.length} nt; you have ${g.length}. Cover the first ${want.length} highlighted bases ${kind==="f"?"at the left end":"at the right end"}.`};
  let mism=0; for(let i=0;i<g.length;i++) if(g[i]!==want[i]) mism++;
  return {ok:false,msg:`${mism} base${mism===1?"":"s"} differ from the correct primer. Check which end of the target you used and your pairing.`};
}
function labStage(){
  const L=lab;
  if(L.mode==="design"){
    const res=L.checked?{f:diagnose(L.in.f,L.f,"f",L),r:diagnose(L.in.r,L.r,"r",L),n:{ok:+L.in.n===L.len,msg:+L.in.n===L.len?"Correct: from the forward primer's 5′ end to the reverse primer's 5′ end, primers included.":`Count the highlighted bases (positions ${L.s+1}–${L.e+1}): ${L.e+1} − ${L.s+1} + 1.`}}:null;
    const fb=k=>res?`<div class="fb ${res[k].ok?"ok":"no"}">${res[k].msg}</div>`:"";
    return `<section class="pane"><div class="stage">
     <div class="stage-top"><span class="label">Primer lab · design</span><button class="btn small" id="labExit">Back to problems</button></div>
     <p>Design <b>${L.k}-nt</b> primers to amplify exactly the highlighted region. Write both primers <b>5′→3′</b>.</p>
     ${strandHtml(L.seq,L.s,L.e,true)}
     <div class="labgrid">
      <label for="lab-f"><span class="label">Forward primer 5′→3′</span><input id="lab-f" class="mono" autocomplete="off" spellcheck="false" value="${esc(L.in.f)}" ${L.checked?"readonly":""}>${fb("f")}</label>
      <label for="lab-r"><span class="label">Reverse primer 5′→3′</span><input id="lab-r" class="mono" autocomplete="off" spellcheck="false" value="${esc(L.in.r)}" ${L.checked?"readonly":""}>${fb("r")}</label>
      <label for="lab-n"><span class="label">Product length (bp)</span><input id="lab-n" type="number" inputmode="numeric" value="${esc(L.in.n)}" ${L.checked?"readonly":""}>${fb("n")}</label>
     </div>
     ${L.checked?`<div class="solution"><span class="label">Answer</span><p class="mono">F 5′-${L.f}-3′ · T<sub>m</sub> ≈ ${wallace(L.f)} °C<br>R 5′-${L.r}-3′ · T<sub>m</sub> ≈ ${wallace(L.r)} °C<br>Product ${L.len} bp · anneal at ≈ ${Math.min(wallace(L.f),wallace(L.r))-5} °C</p>${Math.abs(wallace(L.f)-wallace(L.r))>5?`<p class="muted">These T<sub>m</sub>s differ by more than 5 °C; in a real design you'd lengthen or shift the lower one.</p>`:""}</div>
      <div class="row"><button class="btn primary" data-lab="design">New template</button><button class="btn" data-lab="predict">Switch to predict the product</button></div>`
     :`<div class="row"><button class="btn primary" id="labCheck">Check</button><button class="btn" data-lab="design">Skip to a new template</button></div>`}
    </div></section>`;
  }
  const ok={n:+L.in.n===L.len, a:+L.in.a===L.s+1, b:+L.in.b===L.e+1};
  const fb=(k,msg)=>L.checked?`<div class="fb ${ok[k]?"ok":"no"}">${ok[k]?"Correct.":msg}</div>`:"";
  return `<section class="pane"><div class="stage">
   <div class="stage-top"><span class="label">Primer lab · predict the product</span><button class="btn small" id="labExit">Back to problems</button></div>
   <p>Find where each primer binds on this template (top strand shown, positions numbered from 1), then predict the product. ${L.tf||L.tr?"<b>Watch the 5′ ends.</b>":""}</p>
   ${strandHtml(L.seq,-1,-1,false)}
   <p class="mono">Forward 5′-${L.f}-3′<br>Reverse 5′-${L.r}-3′</p>
   <div class="labgrid">
    <label for="lab-a"><span class="label">Template position where the forward primer's binding site starts</span><input id="lab-a" type="number" inputmode="numeric" value="${esc(L.in.a)}" ${L.checked?"readonly":""}>${fb("a",`It starts at ${L.s+1}. Search the top strand for the forward primer${L.tf?" (ignoring its 5′ tail, which doesn't match)":""}.`)}</label>
    <label for="lab-b"><span class="label">Top-strand position where the reverse primer's site ends</span><input id="lab-b" type="number" inputmode="numeric" value="${esc(L.in.b)}" ${L.checked?"readonly":""}>${fb("b",`It ends at ${L.e+1}. Reverse-complement the reverse primer${L.tr?" (minus its tail)":""}, then find that on the top strand.`)}</label>
    <label for="lab-n"><span class="label">Product length (bp)</span><input id="lab-n" type="number" inputmode="numeric" value="${esc(L.in.n)}" ${L.checked?"readonly":""}>${fb("n",`${L.e+1} − ${L.s+1} + 1 = ${L.e-L.s+1}${L.tf||L.tr?`, plus ${(L.tf+L.tr).length} nt of 5′ tails = ${L.len}`:""}.`)}</label>
   </div>
   ${L.checked?`${strandHtml(L.seq,L.s,L.e,false)}<div class="row"><button class="btn primary" data-lab="predict">New template</button><button class="btn" data-lab="design">Switch to design</button></div>`
   :`<div class="row"><button class="btn primary" id="labCheck">Check</button><button class="btn" data-lab="predict">Skip to a new template</button></div>`}
  </div></section>`;
}
document.addEventListener("input",e=>{ if(!lab) return; const id=e.target.id; if(id&&id.startsWith("lab-")) lab.in[id.slice(4)]=e.target.value });
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-lab]"); if(b){ sess=null; lab=newLab(b.dataset.lab); if(tab!=="prob") go("prob"); else render(); window.scrollTo({top:0}) }
  if(e.target.closest("#labExit")){ lab=null; render() }
  if(e.target.closest("#labCheck")&&lab){
    lab.checked=true;
    let right;
    if(lab.mode==="design") right = clean(lab.in.f)===lab.f && clean(lab.in.r)===lab.r && +lab.in.n===lab.len;
    else right = +lab.in.n===lab.len && +lab.in.a===lab.s+1 && +lab.in.b===lab.e+1;
    const s=lab.mode==="design"?P.lab.d:P.lab.p; s.n++; if(right) s.c++;
    logAnswer(right); persist(); render();
  }
});

/* ---------- PROGRESS ---------- */
let confirmReset=false;
function pill(v,thr=[85,65]){ if(v==null) return `<span class="pill n">no data</span>`; return `<span class="pill ${v>=thr[0]?"g":v>=thr[1]?"w":"b"}">${v}%</span>` }
function meter(v,color){ return `<span class="meter"><i style="width:${v||0}%;background:${color}"></i></span>` }
function chart(){
  const start=Math.max(dayNum("2026-11-09"),todayNum()-27), end=Math.max(start+13,todayNum()+(examDate()?Math.min(7,Math.max(0,Math.round((examDate()-new Date())/864e5))):0));
  const days=[]; for(let d=start; d<=end; d++){ const k=dayKey(new Date(d*864e5+43200000)); const L=P.log[k]||{n:0,c:0}; days.push({k,n:L.n,c:L.c}) }
  const W=640,H=220,pl=40,pr=40,pt=16,pb=34; const iw=W-pl-pr, ih=H-pt-pb;
  const max=Math.max(20,...days.map(d=>d.n)); const nice=Math.ceil(max/20)*20;
  const bw=iw/days.length;
  const y=v=>pt+ih-ih*v/nice, yp=v=>pt+ih-ih*v/100;
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Answers per day and accuracy">`;
  for(let g=0;g<=4;g++){const v=nice*g/4; s+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-mono)">${v}</text><text x="${W-pr+6}" y="${yp(g*25)+4}" font-size="11" fill="var(--muted)" font-family="var(--f-mono)">${g*25}%</text>`}
  days.forEach((d,i)=>{ const x=pl+i*bw; const h=ih*d.n/nice; s+=`<rect x="${x+bw*.18}" y="${pt+ih-h}" width="${bw*.64}" height="${h}" rx="3" fill="var(--accent)" opacity="${d.k===dayKey()?1:.55}"><title>${d.k}: ${d.n} answered, ${pct(d.c,d.n)??0}% right</title></rect><text x="${x+bw/2}" y="${H-12}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-mono)">${+d.k.slice(8)}</text>` });
  const pts=days.map((d,i)=>d.n?[pl+i*bw+bw/2, yp(100*d.c/d.n)]:null).filter(Boolean);
  if(pts.length>1) s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--good)" stroke-width="2"/>`;
  pts.forEach(p=>s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="var(--good)"/>`);
  s+=`</svg>`;
  return s;
}
function renderProgress(){
  const o=overall();
  const rows=TOPICS.map(t=>({t,s:topicStats(t.id)}));
  const weak=rows.slice().sort((a,b)=>a.s.readiness-b.s.readiness).slice(0,3);
  const colorOf=b=>`var(--bk)`;
  return `<section class="pane">
   <div class="pane-head"><div><h2>Progress</h2><p><b>Readiness</b> per topic = 60% share of its MC questions whose latest answer was right <i>and</i> not a guess (lucky answers don't count) + 40% share of its flashcards mastered. It only rises when you've covered and kept the material, not just attempted it.</p></div></div>
   <div class="grid4">
    <div class="kpi"><div class="v">${o.ready}%</div><div class="k">Exam readiness</div></div>
    <div class="kpi"><div class="v">${o.acc==null?"–":o.acc+"%"}</div><div class="k">MC accuracy, all ${o.att} attempts</div></div>
    <div class="kpi"><div class="v">${o.cardReviews}</div><div class="k">Flashcard reviews · ${o.mastered}/${cards.length} mastered</div></div>
    <div class="kpi"><div class="v">${o.streak}</div><div class="k">Day streak · ${o.days} study day${o.days===1?"":"s"}</div></div>
   </div>
   <div class="callout info"><b>Bringing your Test 2 work over.</b> Topics 4–7 here use the same questions and cards as the Test 2 packet. In that packet, use Progress → <i>Download a backup file</i>, then come back here and use <i>Restore from a file</i> below: your answers and flashcard boxes merge in.</div>
   <div class="callout info"><b>Work on next:</b> ${weak.map(w=>`<button class="btn small" data-weak="${w.t.id}">${esc(w.t.title)} · ${w.s.readiness}%</button>`).join(" ")} <span class="muted" style="font-size:14px">Opens a Smart MC round on that topic.</span></div>
   ${calBox()}<div class="chartbox"><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="label">Daily reps</span><span class="muted" style="font-size:13px"><span style="color:var(--accent)">■</span> answers (left axis) · <span style="color:var(--good)">●</span> % correct (right axis)</span></div>${chart()}</div>
   <div class="ttable"><table>
    <tr><th>Section</th><th>Notes</th><th>Readiness</th><th>MC accuracy</th><th>MC solid</th><th>Seen</th><th>Cards mastered</th><th>Due</th><th>Problems</th><th>Short ans.</th><th></th></tr>
    ${rows.map(({t,s})=>`<tr>
      <td class="t"><span class="tag ${t.block}" style="text-transform:none;letter-spacing:0;font-size:14px"><span class="dot"></span>T${BLK[t.block].n} · ${esc(t.title)}</span></td>
      <td class="num">${(()=>{const lr=noteRead(t.id), nr=(P.n||{})[t.id]; return lr?`<span class="toc-t">${checkMark(noteState(t.id))}${new Date(lr).toLocaleDateString("en-CA",{month:"short",day:"numeric"})}</span><span class="muted"> · ${fmtMin(nr.secs)}</span>`:`<span class="muted">unread${nr&&nr.secs?" · "+fmtMin(nr.secs):""}</span>`})()}</td>
      <td class="${t.block}">${meter(s.readiness,colorOf(t.block))}${pill(s.readiness)}</td>
      <td class="num">${s.acc==null?"–":s.acc+"%"} <span class="muted">(${s.cor}/${s.att})</span></td>
      <td class="num">${s.lastRight}/${s.nq}${s.lucky?` <span class="pill w">${s.lucky} lucky</span>`:""}</td>
      <td class="num">${pct(s.seen,s.nq)}%</td>
      <td class="num">${s.mastered}/${s.nc}</td>
      <td class="num">${s.due}</td>
      <td class="num">${s.pAvg==null?"–":Math.round(100*s.pAvg)+"%"} <span class="muted">${s.pDone}/${s.np}</span></td>
      <td class="num">${s.saAvg==null?"–":Math.round(100*s.saAvg)+"%"} <span class="muted">${s.saDone}/${s.ns}</span></td>
      <td><button class="btn small" data-weak="${t.id}">Drill</button></td></tr>`).join("")}
   </table></div>
   ${P.mocks.length?`<div class="ttable"><table><tr><th>Mock exams</th><th>Score</th><th>Time</th></tr>${P.mocks.slice().reverse().map(m=>`<tr><td class="num">${m.date}</td><td>${pill(pct(m.score,m.total))} <span class="mono muted">${m.score}/${m.total}</span></td><td class="num">${fmtTime(m.secs*1000)}</td></tr>`).join("")}</table></div>`:""}
   ${backupPanel()}<div class="row">${confirmReset?`<span class="confirm"><span>Erase all progress, on every device? A backup is kept first.</span><button class="btn small" id="resetYes" style="color:var(--bad)">Erase everything</button><button class="btn small" id="resetNo">Keep it</button></span>`:`<button class="btn small" id="resetAsk">Reset progress…</button>`}</div>
  </section>`;
}
document.addEventListener("click",e=>{
  const w=e.target.closest("[data-weak]"); if(w){ filter=new Set([w.dataset.weak]); mcqMode="smart"; mcqCount=20; sess=null; go("mcq"); return }
  if(e.target.closest("#resetAsk")){confirmReset=true; render()}
  if(e.target.closest("#resetNo")){confirmReset=false; render()}
  if(e.target.closest("#resetYes")){confirmReset=false; hardReset()}
});

/* ---------- keyboard ---------- */
document.addEventListener("keydown",e=>{
  if(e.target.matches("textarea,input,select")||(e.target.closest&&e.target.closest(".wb"))) return;
  if(!sess) return;
  const k=e.key.toLowerCase();
  if(sess.kind==="cards"){
    if(k===" "||k==="enter"){ e.preventDefault(); if(!sess.flip) flip(); else rate(2) }
    else if(sess.flip && "123".includes(k)) rate(+k-1);
  } else if(sess.kind==="mcq"||(sess.kind==="mock"&&!sess.done&&!sess.review)){
    if(e.key.length===1&&"gls".includes(k)){ setConf(k); return }
    const idx="abcd".indexOf(k)>=0?"abcd".indexOf(k):"1234".indexOf(k);
    if(idx>=0 && idx<4 && e.key.length===1){ const q=sess.items[sess.i]; if(q&&idx<q.opts.length) answer(idx) }
    else if(k==="enter"){ if(sess.kind==="mcq") nextQ(); else { if(sess.i+1>=sess.items.length) sess.review=true; else sess.i++; render() } }
  }
});

/* ---------- genetic code + sequence helpers (Topic 8 drills) ---------- */
const CODE=(()=>{const b="UCAG",aa="FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";const o={};let i=0;for(const x of b)for(const y of b)for(const z of b)o[x+y+z]=aa[i++];return o})();
const AA3={A:"Ala",R:"Arg",N:"Asn",D:"Asp",C:"Cys",Q:"Gln",E:"Glu",G:"Gly",H:"His",I:"Ile",L:"Leu",K:"Lys",M:"Met",F:"Phe",P:"Pro",S:"Ser",T:"Thr",W:"Trp",Y:"Tyr",V:"Val","*":"Stop"};
const toRNA=s=>s.replace(/T/g,"U"), toDNA=s=>s.replace(/U/g,"T");
const SENSE=Object.keys(CODE).filter(c=>CODE[c]!=="*"&&c!=="AUG");
const rnaSeq=n=>{let s;do{s=Array.from({length:n},()=>"ACGU"[Math.floor(Math.random()*4)]).join("")}while(s.includes("AUG"));return s};
function translate(m){ const s=m.indexOf("AUG"); if(s<0) return {aa:[],stop:false,start:-1}; const out=[]; for(let i=s;i+3<=m.length;i+=3){ const a=CODE[m.slice(i,i+3)]; if(a==="*") return {aa:out,stop:true,start:s,end:i+3}; out.push(a) } return {aa:out,stop:false,start:s} }
const pep3=aa=>aa.map(a=>AA3[a]).join("–");
const normPep=v=>String(v||"").toLowerCase().replace(/stop/g,"").replace(/[^a-z]/g,"");
const pepKey=aa=>aa.map(a=>AA3[a].toLowerCase()).join("");
function rnaCheck(v,want){ const raw=String(v||"").toUpperCase().replace(/[^ACGTU]/g,""); if(!raw) return false; if(raw.includes("T")) return false; return raw===want }
const spaced=s=>s.replace(/(...)/g,"$1 ").trim();
function parseFrac(v){ const t=String(v||"").trim(); const m=t.match(/^(\d+)\s*\/\s*(\d+)$/); if(m) return +m[1]/+m[2]; const x=parseFloat(t); return isNaN(x)?NaN:x }

function genTx(){
  for(let tries=0;tries<300;tries++){
    const u5=rnaSeq(ri(2,4)), u3=rnaSeq(ri(2,3)); const cod=Array.from({length:ri(4,5)},()=>pick(SENSE)); const stop=pick(["UAA","UAG","UGA"]);
    const m=u5+"AUG"+cod.join("")+stop+u3; const t=translate(m);
    if(t.start!==u5.length||!t.stop||t.end!==u5.length+3+cod.length*3+3) continue;
    const coding=toDNA(m), right=Math.random()<.5; // right=true: gene runs left→right on the top strand
    const top=right?coding:revc(coding), bot=compl(top);
    const tmpl=right?"Bottom strand":"Top strand"; const pep=pep3(t.aa);
    const parts=[
      {label:"Which strand is the template for this gene?",type:"select",opts:["Top strand","Bottom strand"],check:v=>v===tmpl,ans:tmpl},
      {label:"mRNA, written 5′→3′ (use U)",type:"text",check:v=>rnaCheck(v,m),ans:m},
      {label:"Polypeptide (3-letter codes, N→C, e.g. Met-Ala-…; don't include the stop)",type:"text",check:v=>normPep(v)===pepKey(t.aa),ans:pep},
    ];
    const explain=`<p><b>Template.</b> RNA Pol reads its template 3′→5′ and moves ${right?"left → right":"right → left"}. ${right?"The bottom strand runs 3′→5′ left to right":"The top strand runs 3′→5′ right to left"}, so the <b>${tmpl.toLowerCase()}</b> is the template and the ${right?"top":"bottom"} strand is the coding strand.</p>
     <p><b>mRNA</b> = the coding strand with U, 5′→3′: <span class="mono">5′-${m}-3′</span>${right?"":" (the bottom strand read right to left)"}.</p>
     <p><b>Translate</b> from the first AUG: <span class="mono">${spaced(m.slice(t.start,t.end))}</span> → <b>${pep}</b>, then ${m.slice(t.end-3,t.end)} = stop. Bases before AUG (5′ UTR) and after the stop (3′ UTR) aren't translated.</p>`;
    return {kind:"tx",title:"Transcribe and translate",html:`<p>This double-stranded DNA contains one complete small gene. Its promoter is at the <b>${right?"left":"right"}</b> end, so transcription runs <b>${right?"left → right":"right → left"}</b>.</p><p class="mono seqline">5′-${top}-3′<br>3′-${bot}-5′</p>`,parts,explain};
  }
}

function genIntron(){
  for(let tries=0;tries<800;tries++){
    const u5=rnaSeq(ri(3,6)), u3=rnaSeq(ri(2,4)); const c=Array.from({length:ri(3,5)},()=>pick(SENSE)); const stop=pick(["UAA","UAG","UGA"]);
    const coding="AUG"+c.join("")+stop; const k=3+3*ri(1,c.length-1)+pick([0,0,1,2]);
    const intron="GU"+rnaSeq(ri(6,11))+"AG"; const pre=u5+coding.slice(0,k)+intron+coding.slice(k)+u3;
    if(pre.indexOf("AUG")!==u5.length) continue;
    const want=translate(u5+coding+u3); if(!want.stop) continue; const key=pepKey(want.aa);
    if(pepKey(translate(pre).aa)===key) continue;
    let hits=0;
    for(let i=0;i<pre.length-1;i++){ if(pre.slice(i,i+2)!=="GU") continue; for(let j=i+3;j<pre.length;j++){ if(pre.slice(j-1,j+1)!=="AG") continue; const sp=pre.slice(0,i)+pre.slice(j+1); const tr=translate(sp); if(tr.stop&&pepKey(tr.aa)===key) hits++ } }
    if(hits!==1) continue;
    const tmpl=revc(toDNA(pre)); const pep=pep3(want.aa);
    const parts=[
      {label:"Pre-mRNA, 5′→3′ (use U)",type:"text",check:v=>rnaCheck(v,pre),ans:pre},
      {label:"Intron sequence, 5′→3′",type:"text",check:v=>rnaCheck(v,intron),ans:intron},
      {label:"How many nucleotides in the mature mRNA from the A of AUG through the last base of the stop codon?",type:"num",check:v=>+v===coding.length,ans:String(coding.length)},
    ];
    const iStart=u5.length+k;
    const explain=`<p><b>Pre-mRNA.</b> The template is written 5′→3′, so the pre-mRNA is its reverse complement with U: <span class="mono">5′-${pre.slice(0,iStart)}<u>${intron}</u>${pre.slice(iStart+intron.length)}-3′</span>.</p>
     <p><b>Find the break.</b> Translating from AUG matches ${pep3(want.aa.slice(0,Math.floor(k/3)))} and then goes wrong at the intron, which starts with <b>GU</b>.</p>
     <p><b>Find the end.</b> The only GU…AG that, when removed, leaves codons reading ${pep} and then a stop is <span class="mono">${intron}</span>. Mature coding sequence: <span class="mono">${spaced(coding)}</span> = ${coding.length} nt (${want.aa.length} codons + stop).</p>
     ${k%3?`<p class="muted">Note the intron sits <b>inside</b> a codon here: the codon is completed by the first bases of the next exon.</p>`:""}`;
    return {kind:"intron",title:"Find the intron",html:`<p>This DNA <b>template</b> strand is transcribed in its entirety. The polypeptide produced is <b>N–${pep}–C</b>.</p><p class="mono seqline">5′-${tmpl}-3′</p>`,parts,explain};
  }
}

function genSnpEff(){
  const want=pick(["Synonymous","Nonsynonymous","Nonsense"]);
  for(let tries=0;tries<800;tries++){
    const u5=rnaSeq(ri(2,4)); const c=Array.from({length:5},()=>pick(SENSE)); const m=u5+"AUG"+c.join("")+"UAA";
    const ci=ri(0,4), bi=ri(0,2), old=c[ci], ob=old[bi], nb=pick(["A","C","G","U"].filter(x=>x!==ob));
    const nc=old.slice(0,bi)+nb+old.slice(bi+1); const a0=CODE[old], a1=CODE[nc];
    const cls=a1==="*"?"Nonsense":a1===a0?"Synonymous":"Nonsynonymous"; if(cls!==want) continue;
    const pos=u5.length+3+ci*3+bi;
    const shown=m.slice(0,pos)+`<b class="snpb">${ob}</b>`+m.slice(pos+1);
    const parts=[
      {label:"What kind of mutation is this?",type:"select",opts:["Synonymous","Nonsynonymous","Nonsense"],check:v=>v===cls,ans:cls},
      {label:"What does the mutated codon encode? (3-letter code, or Stop)",type:"text",check:v=>{const s=String(v||"").toLowerCase().replace(/[^a-z]/g,""); return a1==="*"?s==="stop":s===AA3[a1].toLowerCase()},ans:AA3[a1]},
      {label:"Which codon number (counting AUG as codon 1) is affected?",type:"num",check:v=>+v===ci+2,ans:String(ci+2)},
    ];
    const explain=`<p>Read from AUG in triplets: <span class="mono">${spaced(m.slice(u5.length))}</span>. The highlighted base is in codon ${ci+2}, <span class="mono">${old}</span> (${AA3[a0]}).</p><p>${ob} → ${nb} makes <span class="mono">${nc}</span> = <b>${AA3[a1]}</b>: ${cls==="Synonymous"?"same amino acid, so <b>synonymous (silent)</b>":cls==="Nonsense"?"a stop codon, so <b>nonsense</b> (protein truncated)":"a different amino acid, so <b>nonsynonymous (missense)</b>"}.</p>`;
    return {kind:"snpfx",title:"What does this SNP do?",html:`<p>mRNA (5′→3′); translation starts at the first AUG:</p><p class="mono seqline">5′-${shown}-3′</p><p>The highlighted <b>${ob}</b> is replaced by <b>${nb}</b>.</p>`,parts,explain};
  }
}

function genQpcr(){
  const names=sample(["A","B","C","D"],ri(3,4)).sort(); const na=Math.random()<.45?pick(names):null;
  let ct; do{ ct=names.map(n=>n===na?null:ri(13,32)) }while(new Set(ct.filter(x=>x!=null)).size<ct.filter(x=>x!=null).length || ct.filter(x=>x!=null).some((x,i,a)=>a.some(y=>y!==x&&Math.abs(x-y)<2)));
  const det=names.map((n,i)=>[n,ct[i]]).filter(x=>x[1]!=null).sort((a,b)=>a[1]-b[1]);
  const hi=det[0], lo=det[det.length-1]; const fold=Math.pow(2,lo[1]-hi[1]);
  const gene=pick(["TET1","MC1R","GAPDH-like","SOX9","HBB"]);
  const parts=[
    {label:"Which individual expresses the gene most?",type:"select",opts:names,check:v=>v===hi[0],ans:hi[0]},
    {label:"Which individual does not express it at all?",type:"select",opts:[...names,"None of them"],check:v=>v===(na||"None of them"),ans:na||"None of them"},
    {label:`Assuming perfect doubling, how many times more ${gene} cDNA did ${hi[0]} start with than ${lo[0]}?`,type:"num",check:v=>Math.abs(+v-fold)<=Math.max(0.5,fold*0.001),ans:String(fold)},
  ];
  const explain=`<p>Lower Cт = threshold reached sooner = more starting template. Order: ${det.map(d=>`${d[0]} (Cт ${d[1]})`).join(" &gt; ")}${na?`; ${na} never crossed the threshold, so it doesn't express ${gene}`:""}.</p><p>Fold difference = 2<sup>ΔCт</sup> = 2<sup>${lo[1]}−${hi[1]}</sup> = 2<sup>${lo[1]-hi[1]}</sup> = <b>${fold}</b>.</p>`;
  return {kind:"qpcr",title:"RT-qPCR: read the Cт values",html:`<p>You use RT-qPCR to compare expression of <i>${gene}</i> in the same tissue from ${names.length} individuals (equal input RNA). Cт values:</p><div class="tbl"><table><tr><th>Individual</th><th>Cт</th></tr>${names.map((n,i)=>`<tr><td>${n}</td><td class="num">${ct[i]==null?"N/A (never crossed threshold)":ct[i]}</td></tr>`).join("")}</table></div>`,parts,explain};
}

function westernSvg(lanes,ladder){
  const H=300,top=34,W=80+70*(lanes.length+1); const lg=v=>Math.log(v); const hiK=ladder[0], loK=ladder[ladder.length-1];
  const y=k=>top+16+(H-50)*(lg(hiK)-lg(k))/(lg(hiK)-lg(loK));
  let o=`<svg viewBox="0 0 ${W} ${H+top}" role="img" aria-label="Western blot"><rect x="44" y="${top}" width="${W-60}" height="${H}" rx="6" fill="var(--sunk)" stroke="var(--line)"/>`;
  let x=80; o+=`<text x="${x}" y="${top-10}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" font-family="var(--f-body)">kDa</text>`;
  ladder.forEach(k=>{o+=`<rect x="${x-18}" y="${y(k)-2}" width="36" height="4" rx="2" fill="var(--muted)"/><text x="${x-24}" y="${y(k)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-mono)">${k}</text>`});
  for(const [lab,bands] of lanes){ x+=70; o+=`<text x="${x}" y="${top-10}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" font-family="var(--f-body)">${lab}</text>`;
    for(const [k,w] of bands){ const h=3+w*3; o+=`<rect x="${x-22}" y="${y(k)-h/2}" width="44" height="${h}" rx="3" fill="var(--ink)" opacity="${0.35+0.2*w}"/>` } }
  return `<div class="figbox gel">${o}</svg></div>`;
}
function genWestern(){
  const ladder=[100,75,50,37,25,20]; const small=pick([28,30,32,34,40,42,44]); const big=small+pick([12,15,18]);
  const prot=pick(["IMR","MC1R-variant","KIN3","LPX"]);
  const kinds=["long only","short only","both"]; const S=["Sample A","Sample B","Sample C"];
  let comp; do{ comp=S.map(()=>pick(kinds)) }while(new Set(comp).size<2);
  let amt; do{ amt=S.map(()=>ri(1,4)) }while(new Set(amt).size<3);
  const lanes=[["Control",[[big,2],[small,2]]],...S.map((s,i)=>[s.replace("Sample ",""),comp[i]==="both"?[[big,amt[i]],[small,amt[i]]]:[[comp[i]==="long only"?big:small,amt[i]]]])];
  const tot=S.map((s,i)=>amt[i]*(comp[i]==="both"?2:1)); const best=S[tot.indexOf(Math.max(...tot))];
  if(tot.filter(x=>x===Math.max(...tot)).length>1) return genWestern();
  const qi=ri(0,2); const ans=comp[qi]==="long only"?`${prot}-L (with the repeat)`:comp[qi]==="short only"?`${prot}-S (without)`:"Both forms";
  const parts=[
    {label:`Which form(s) does ${S[qi]} contain?`,type:"select",opts:[`${prot}-L (with the repeat)`,`${prot}-S (without)`,"Both forms"],check:v=>v===ans,ans},
    {label:"Which sample has the most total protein?",type:"select",opts:S,check:v=>v===best,ans:best},
    {label:`Estimate the size of ${prot}-S in kDa (within ±4)`,type:"num",check:v=>Math.abs(+v-small)<=4,ans:String(small)},
  ];
  const explain=`<p><b>Identity.</b> The two control bands are the two forms. ${prot}-L carries an extra repeated stretch, so it is <b>larger</b> and sits <b>higher</b> (${big} kDa); ${prot}-S is lower (${small} kDa). ${S[qi]}'s band${comp[qi]==="both"?"s match both":" matches the "+(comp[qi]==="long only"?"upper":"lower")} control band → <b>${ans}</b>.</p>
   <p><b>Amount.</b> Band thickness/intensity reflects how much protein is there; ${best} has the most.</p><p><b>Size.</b> Read the lower band against the ladder (log scale between the flanking markers): about <b>${small} kDa</b>.</p>`;
  return {kind:"west",title:"Read a western blot",html:`<p>Protein ${prot} has two forms: ${prot}-L includes a repeated stretch of amino acids and ${prot}-S lacks it; otherwise they're identical. The control lane contains both forms. Three cell extracts (equal total protein loaded) were run by SDS-PAGE and probed with an antibody against ${prot}. The wells are at the top.</p>${westernSvg(lanes,ladder)}`,parts,explain};
}

const TP_NAMES=[["cv","crossveinless"],["ct","cut"],["v","vermilion"],["sc","scute"],["ec","echinus"],["y","yellow"],["w","white"],["m","miniature"],["dp","dumpy"],["b","black"],["pr","purple"],["vg","vestigial"],["an","anther"],["br","brachytic"],["f","fine"],["gl","glossy"]];
function genThreePt(){
  for(let tries=0;tries<400;tries++){
    const G=sample(TP_NAMES,3); const [A,M,B]=G; // map order A – M – B
    const d1=ri(6,20), d2=ri(4,18), I=pick([0,0.2,0.3,0.4,0.5,0.6]); const N=ri(9,16)*100;
    const dco=Math.round(d1/100*d2/100*N*(1-I)); if(dco<2) continue;
    const s1=Math.round(d1/100*N)-dco, s2=Math.round(d2/100*N)-dco, par=N-s1-s2-dco; if(s1<6||s2<6) continue;
    const split=t=>{const a=Math.round(t*(0.44+Math.random()*0.12)); return [a,t-a]};
    const h1=[Math.random()<.5,Math.random()<.5,Math.random()<.5]; const h2=h1.map(x=>!x); // true = mutant allele
    const cls=[];
    const add=(g,n)=>cls.push({g,n});
    const [p1,p2]=split(par), [a1,a2]=split(s1), [b1,b2]=split(s2), [c1,c2]=split(dco);
    if(c1<1||c2<1) continue;
    add(h1,p1); add(h2,p2);
    add([h1[0],h2[1],h2[2]],a1); add([h2[0],h1[1],h1[2]],a2);
    add([h1[0],h1[1],h2[2]],b1); add([h2[0],h2[1],h1[2]],b2);
    add([h1[0],h2[1],h1[2]],c1); add([h2[0],h1[1],h2[2]],c2);
    const desc=g=>{const mut=G.filter((x,i)=>g[i]).map(x=>x[1]); return mut.length?mut.join(", "):"wild type"};
    const dA=100*(s1+dco)/N, dB=100*(s2+dco)/N, dOut=dA+dB;
    const exp=dA/100*dB/100*N, cc=dco/exp, Iobs=1-cc;
    const names=G.map(x=>x[0]); const pairs=[[A,M,dA],[M,B,dB],[A,B,dOut]];
    const sorted=shuffle(pairs);
    const parts=[
      {label:"Which gene is in the middle? (gene symbol)",type:"text",check:v=>normGene(v)===normGene(M[0]),ans:M[0]},
      ...sorted.map(([x,y,d])=>({label:`Corrected map distance between ${x[0]} and ${y[0]} (cM, one decimal)`,type:"num",check:v=>Math.abs(parseFloat(v)-d)<=0.15,ans:fx(d,1)})),
      {label:"Interference I (two decimals)",type:"num",check:v=>Math.abs(parseFloat(v)-Iobs)<=0.03,ans:fx(Iobs,2)},
    ];
    const big=cls.slice().sort((x,y)=>y.n-x.n), small=big.slice(-2);
    const explain=`<p><b>Parentals</b> (largest): ${desc(big[0].g)} (${big[0].n}) and ${desc(big[1].g)} (${big[1].n}). <b>DCOs</b> (smallest): ${desc(small[0].g)} (${small[0].n}) and ${desc(small[1].g)} (${small[1].n}). Compared with the parentals, only <b>${M[0]}</b> has switched partners in the DCOs, so it's in the middle: <b>${A[0]} – ${M[0]} – ${B[0]}</b>.</p>
     <p><b>${A[0]}–${M[0]}</b> = (SCO ${a1} + ${a2} + DCO ${dco})/${N} = ${fx(dA,1)} cM. <b>${M[0]}–${B[0]}</b> = (${b1} + ${b2} + ${dco})/${N} = ${fx(dB,1)} cM. <b>${A[0]}–${B[0]}</b> = sum = ${fx(dOut,1)} cM (DCOs counted twice).</p>
     <p><b>Interference.</b> Expected DCO = ${fx(dA/100,3)} × ${fx(dB/100,3)} × ${N} = ${fx(exp,2)}; c = ${dco}/${fx(exp,2)} = ${fx(cc,2)}; I = 1 − c = <b>${fx(Iobs,2)}</b>.</p>`;
    return {kind:"three",title:"Three-point testcross",html:`<p>An organism heterozygous for three recessive mutations (${G.map(x=>`<i>${x[0]}</i> = ${x[1]}`).join(", ")}) was testcrossed to a triple-recessive tester. Progeny phenotypes:</p><div class="tbl"><table><tr><th>Phenotype</th><th>Number</th></tr>${shuffle(cls).map(c=>`<tr><td>${desc(c.g)}</td><td class="num">${c.n}</td></tr>`).join("")}<tr><td><b>Total</b></td><td class="num"><b>${N}</b></td></tr></table></div>`,parts,explain};
  }
}

const CRIT={1:3.841,2:5.991,3:7.815};
function genChi(){
  const R=pick([["3 : 1",[3,1],["purple","white"]],["1 : 1",[1,1],["red","albino"]],["1 : 2 : 1",[1,2,1],["red","pink","white"]],["9 : 3 : 3 : 1",[9,3,3,1],["round yellow","round green","wrinkled yellow","wrinkled green"]],["9 : 7",[9,7],["purple","white"]],["9 : 3 : 4",[9,3,4],["black","brown","yellow"]],["1 : 1 : 1 : 1",[1,1,1,1],["AB","Ab","aB","ab"]]]);
  for(let tries=0;tries<300;tries++){
    const N=ri(12,60)*10, sum=R[1].reduce((a,b)=>a+b,0); const E=R[1].map(r=>N*r/sum);
    const bad=Math.random()<.45;
    let O=E.map(e=>Math.max(1,Math.round(e*(1+(Math.random()*2-1)*(bad?0.3:0.07)))));
    const diff=N-O.reduce((a,b)=>a+b,0); O[O.length-1]+=diff; if(O[O.length-1]<1) continue;
    const chi=O.reduce((a,o,i)=>a+(o-E[i])**2/E[i],0); const df=R[1].length-1; const crit=CRIT[df];
    if(Math.abs(chi-crit)<0.4) continue;
    const acc=chi<crit?"Accept the hypothesis":"Reject the hypothesis";
    const parts=[
      {label:`Expected number of ${R[2][0]} progeny`,type:"num",check:v=>Math.abs(parseFloat(v)-E[0])<=0.06,ans:fx(E[0],E[0]%1?2:0)},
      {label:"χ² (two decimals)",type:"num",check:v=>Math.abs(parseFloat(v)-chi)<=0.06,ans:fx(chi,2)},
      {label:"Degrees of freedom",type:"num",check:v=>+v===df,ans:String(df)},
      {label:"Conclusion at p = 0.05",type:"select",opts:["Accept the hypothesis","Reject the hypothesis"],check:v=>v===acc,ans:acc},
    ];
    const explain=`<p>Total ${N}; expected = total × fraction: ${R[2].map((n,i)=>`${n} ${fx(E[i],E[i]%1?2:0)}`).join(", ")}.</p>
     <p>χ² = ${O.map((o,i)=>`(${o} − ${fx(E[i],E[i]%1?2:0)})²/${fx(E[i],E[i]%1?2:0)}`).join(" + ")} = <b>${fx(chi,2)}</b>.</p>
     <p>df = ${R[1].length} classes − 1 = <b>${df}</b>; critical value ${crit}. ${chi<crit?"χ² is below it (p &gt; 0.05): <b>accept</b>; the deviation can be chance.":"χ² exceeds it (p &lt; 0.05): <b>reject</b> the hypothesis."}</p>`;
    return {kind:"chi",title:"χ² goodness of fit",html:`<p>Hypothesis: the progeny fit a <b>${R[0]}</b> ratio (${R[2].join(" : ")}). Observed:</p><div class="tbl"><table><tr><th>Phenotype</th><th>Observed</th></tr>${R[2].map((n,i)=>`<tr><td>${n}</td><td class="num">${O[i]}</td></tr>`).join("")}</table></div><p class="muted">Critical values at p = 0.05: df 1 = 3.841, df 2 = 5.991, df 3 = 7.815.</p>`,parts,explain};
  }
  return genChi();
}

function genProduct(){
  for(let tries=0;tries<300;tries++){
    const L=["A","B","C","D","E"].slice(0,ri(4,5)); const gts=["hom","het","rec"];
    const P1=L.map(()=>pick(gts)), P2=L.map(()=>pick(gts));
    const al=(x,g)=>g==="hom"?[x,x]:g==="het"?[x,x.toLowerCase()]:[x.toLowerCase(),x.toLowerCase()];
    const kidOpts=L.map((x,i)=>{ const a=al(x,P1[i]), b=al(x,P2[i]); const o={}; for(const p of a) for(const q of b){ const k=[p,q].sort().join("/"); o[k]=(o[k]||0)+0.25 } return o });
    const target=kidOpts.map(o=>pick(Object.keys(o))); const p=target.reduce((a,k,i)=>a*kidOpts[i][k],1);
    if(p>1/8||p<1/1024) continue;
    const n=Math.ceil(Math.log(0.05)/Math.log(1-p)-1e-9);
    const fmt=g=>g.join(";");
    const den=Math.round(1/p); const exact=Math.abs(1/p-den)<1e-9;
    const parts=[
      {label:"Probability of that genotype (fraction like 1/64, or decimal)",type:"text",check:v=>{const x=parseFrac(v); return !isNaN(x)&&Math.abs(x-p)<=p*0.01},ans:exact?`1/${den}`:fx(p,5)},
      {label:"How many progeny for a 95% chance of at least one?",type:"num",check:v=>+v===n,ans:String(n)},
    ];
    const show=g=>g.map((x,i)=>{const a=al(L[i],x);return a.join("/")}).join(" ; ");
    const explain=`<p>One gene at a time: ${L.map((x,i)=>`${al(x,P1[i]).join("/")} × ${al(x,P2[i]).join("/")} → ${target[i]} = ${fx(kidOpts[i][target[i]],2).replace(/\.?0+$/,"")}`).join("; ")}.</p><p>Multiply: P = <b>${exact?`1/${den}`:fx(p,5)}</b>.</p><p>n = log(0.05) / log(1 − P) = ${fx(Math.log(0.05)/Math.log(1-p),2)} → round up to <b>${n}</b>.</p>`;
    return {kind:"prod",title:"Product rule",html:`<p>Unlinked genes. Cross:</p><p class="mono seqline">${show(P1)}  ×  ${show(P2)}</p><p>Target progeny genotype: <b class="mono">${fmt(target)}</b></p>`,parts,explain};
  }
}

Object.assign(DRILLS,{
 three:{name:"Three-point testcross",t:"tri",gen:genThreePt,fig:"t3-43"},
 chi:{name:"χ² goodness of fit",t:"chi",gen:genChi,fig:"t2-32"},
 prod:{name:"Product rule & progeny needed",t:"dihy",gen:genProduct},
 tx:{name:"Transcribe & translate",t:"txn",gen:genTx,fig:"t8-03"},
 intron:{name:"Find the intron",t:"proc",gen:genIntron,fig:"t8-17"},
 snpfx:{name:"SNP effect on the protein",t:"mut8",gen:genSnpEff,fig:"t8-33"},
 qpcr:{name:"RT-qPCR Cт values",t:"tech8",gen:genQpcr,fig:"t8-22"},
 west:{name:"Western blot",t:"tech8",gen:genWestern,fig:"t8-42"},
});
Object.assign(DRILLS.hfr,{fig:"t5-37"}); Object.assign(DRILLS.rf,{fig:"t5-48"}); Object.assign(DRILLS.tdx,{fig:"head"}); Object.assign(DRILLS.neuro,{fig:"path"});
Object.assign(DRILLS.sanger,{fig:"t7-29"}); Object.assign(DRILLS.str,{fig:"t7-22"}); Object.assign(DRILLS.snp,{fig:"t7-06"});

/* ---------- WHITEBOARD: drawing surface ---------- */
const WB_W=1000;
const boards={};
const darkMode=()=>{ const r=document.documentElement.dataset.theme; if(r==="dark") return true; if(r==="light") return false; return !!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches) };
function palette(forExport){ const dk=!forExport&&darkMode();
  return dk?{paper:"#1A1C28",ink:"#E6E7F2",muted:"#9A9DB8",line:"#3A3D55",red:"#F08679",blue:"#8FB2F5",green:"#6CCB92",given:"#B9BCD6",hl:"rgba(240,149,111,.25)"}
           :{paper:"#FFFFFF",ink:"#181A2A",muted:"#6B6E86",line:"#D7D8E4",red:"#C0392B",blue:"#2F5DA8",green:"#23794A",given:"#3B3E57",hl:"rgba(180,70,31,.14)"} }
const PENS=[["ink","Black"],["red","Red"],["blue","Blue"],["green","Green"]];
class Board{
  constructor(id,opt={}){
    this.id=id; this.H=opt.h||560; this.bg=opt.bg||null; this.strokes=[]; this.undone=[]; this.pen="ink"; this.size=3; this.tool="pen"; this.penSeen=false; this.cur=null;
    const el=document.createElement("div"); el.className="wb"; this.el=el;
    el.innerHTML=`<div class="wbbar" role="toolbar" aria-label="Whiteboard tools">
      <div class="seg wbtools">${[["pen","Pen"],["text","Text"],["er","Eraser"]].map(([k,n])=>`<button data-wbtool="${k}" aria-pressed="${k==="pen"}">${n}</button>`).join("")}</div>
      <div class="wbpens">${PENS.map(([k,n])=>`<button class="wbpen pen-${k}" data-wbpen="${k}" aria-label="${n} pen" aria-pressed="${k==="ink"}"></button>`).join("")}</div>
      <div class="seg">${[[2,"Fine"],[3,"Med"],[6,"Bold"]].map(([k,n])=>`<button data-wbsize="${k}" aria-pressed="${k===3}">${n}</button>`).join("")}</div>
      <div class="row wbacts"><button class="btn small" data-wbact="undo">Undo</button><button class="btn small" data-wbact="redo">Redo</button><button class="btn small" data-wbact="clear">Clear</button></div>
     </div>
     <div class="wbcanvas"><canvas class="wbbg" aria-hidden="true"></canvas><canvas class="wbink" aria-label="Drawing area. Draw with a stylus, finger or mouse."></canvas><input class="wbtext" type="text" hidden aria-label="Text to place on the board"></div>`;
    this.bgc=el.querySelector(".wbbg"); this.ink=el.querySelector(".wbink"); this.txt=el.querySelector(".wbtext");
    this.size_(); this.drawBg(); this.redraw();
    const P_=e=>this.pt(e);
    this.ink.addEventListener("pointerdown",e=>{
      if(e.pointerType==="pen") this.penSeen=true;
      if(e.pointerType==="touch"&&this.penSeen) return;
      if(this.tool==="text"){ e.preventDefault(); this.textAt(P_(e)); return }
      e.preventDefault(); this.ink.setPointerCapture(e.pointerId);
      this.cur={k:this.tool==="er"?"er":"pen",c:this.pen,s:this.tool==="er"?22:this.size,pts:[P_(e)]}; this.undone=[]; this.seg(this.cur,0);
    });
    this.ink.addEventListener("pointermove",e=>{ if(!this.cur) return; if(e.pointerType==="touch"&&this.penSeen) return;
      const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e]; for(const ev of evs){ this.cur.pts.push(P_(ev)); this.seg(this.cur,this.cur.pts.length-1) } });
    const end=()=>{ if(this.cur){ this.strokes.push(this.cur); this.cur=null; this.changed() } };
    this.ink.addEventListener("pointerup",end); this.ink.addEventListener("pointercancel",end); this.ink.addEventListener("lostpointercapture",end);
    el.addEventListener("click",e=>{
      const t=e.target.closest("[data-wbtool]"); if(t){ this.tool=t.dataset.wbtool; el.querySelectorAll("[data-wbtool]").forEach(b=>b.setAttribute("aria-pressed",b===t)); this.ink.style.cursor=this.tool==="text"?"text":"crosshair" }
      const p=e.target.closest("[data-wbpen]"); if(p){ this.pen=p.dataset.wbpen; if(this.tool==="er"){ this.tool="pen"; el.querySelectorAll("[data-wbtool]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.wbtool==="pen")) } el.querySelectorAll("[data-wbpen]").forEach(b=>b.setAttribute("aria-pressed",b===p)) }
      const z=e.target.closest("[data-wbsize]"); if(z){ this.size=+z.dataset.wbsize; el.querySelectorAll("[data-wbsize]").forEach(b=>b.setAttribute("aria-pressed",b===z)) }
      const a=e.target.closest("[data-wbact]"); if(a){ const k=a.dataset.wbact;
        if(k==="undo"&&this.strokes.length){ this.undone.push(this.strokes.pop()); this.redraw(); this.changed() }
        if(k==="redo"&&this.undone.length){ this.strokes.push(this.undone.pop()); this.redraw(); this.changed() }
        if(k==="clear"&&this.strokes.length){ this.undone=this.strokes.reverse(); this.strokes=[]; this.redraw(); this.changed() } }
    });
    this.txt.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); this.commitText() } if(e.key==="Escape"){ this.txt.hidden=true } });
    this.txt.addEventListener("blur",()=>this.commitText());
  }
  size_(){ const sc=Math.min(2,Math.max(1,window.devicePixelRatio||1)); for(const c of [this.bgc,this.ink]){ c.width=WB_W*sc; c.height=this.H*sc; c.getContext("2d").setTransform(sc,0,0,sc,0,0) } }
  pt(e){ const r=this.ink.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*WB_W,(e.clientY-r.top)/r.height*this.H] }
  drawBg(){ const c=this.bgc.getContext("2d"), pal=palette(false); c.save(); c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,this.bgc.width,this.bgc.height); c.restore(); paintBg(c,pal,this.H,this.bg) }
  seg(s,i,ctx,pal){ ctx=ctx||this.ink.getContext("2d"); pal=pal||palette(false);
    if(s.k==="text"){ ctx.save(); ctx.fillStyle=pal[s.c]||pal.ink; ctx.font=`${s.s}px "Source Sans 3", system-ui, sans-serif`; ctx.textBaseline="middle"; ctx.fillText(s.str,s.x,s.y); ctx.restore(); return }
    ctx.save(); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.lineWidth=s.s;
    if(s.k==="er"){ ctx.globalCompositeOperation="destination-out"; ctx.strokeStyle="#000" } else ctx.strokeStyle=pal[s.c]||pal.ink;
    const a=s.pts[Math.max(0,i-1)], b=s.pts[i]; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0]+(i?0:0.01),b[1]); ctx.stroke(); ctx.restore() }
  redraw(ctx,pal){ const own=!ctx; ctx=ctx||this.ink.getContext("2d"); if(own){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,this.ink.width,this.ink.height); ctx.restore() }
    for(const s of this.strokes){ if(s.k==="text"){ this.seg(s,0,ctx,pal); continue } for(let i=0;i<s.pts.length;i++) this.seg(s,i,ctx,pal) } }
  textAt([x,y]){ this.commitText(); const r=this.ink.getBoundingClientRect(); this.tpos=[x,y]; const T=this.txt; T.hidden=false; T.value=""; T.style.left=(x/WB_W*100)+"%"; T.style.top=(y/this.H*100)+"%"; setTimeout(()=>T.focus(),0) }
  commitText(){ const T=this.txt; if(T.hidden) return; const v=T.value.trim(); T.hidden=true; if(!v||!this.tpos) return; this.strokes.push({k:"text",c:this.pen,s:Math.max(18,this.size*7),str:v,x:this.tpos[0],y:this.tpos[1]}); this.undone=[]; this.redraw(); this.changed() }
  changed(){ if(this.onchange) this.onchange(); boardsChanged() }
  get empty(){ return !this.strokes.some(s=>s.k!=="er") }
  setBg(bg){ this.bg=bg; this.drawBg() }
  async blob(){ const sc=1.4, W=Math.round(WB_W*sc), H=Math.round(this.H*sc);
    const off=document.createElement("canvas"); off.width=W; off.height=H; const c=off.getContext("2d"); c.setTransform(sc,0,0,sc,0,0);
    const pal=palette(true); c.fillStyle="#fff"; c.fillRect(0,0,WB_W,this.H); paintBg(c,pal,this.H,this.bg);
    const ink=document.createElement("canvas"); ink.width=W; ink.height=H; const ic=ink.getContext("2d"); ic.setTransform(sc,0,0,sc,0,0); this.redraw(ic,pal);
    c.setTransform(1,0,0,1,0,0); c.drawImage(ink,0,0);
    return await new Promise(res=>off.toBlob(b=>res(b),"image/png")) }
}
function paintBg(c,pal,H,bg){
  c.save(); c.fillStyle=pal.paper; c.fillRect(0,0,WB_W,H);
  c.strokeStyle=pal.line; c.lineWidth=1; c.globalAlpha=.55; for(let y=40;y<H;y+=40){ c.beginPath(); c.moveTo(0,y); c.lineTo(WB_W,y); c.stroke() } c.globalAlpha=1;
  if(bg) bg(c,pal,H); c.restore() }
function getBoard(id,opt){ if(!boards[id]) boards[id]=new Board(id,opt); return boards[id] }
function mountBoards(){ document.querySelectorAll("[data-wbslot]").forEach(slot=>{ const b=boards[slot.dataset.wbslot]; if(b&&b.el.parentNode!==slot) slot.appendChild(b.el) }) }
if(window.matchMedia){ try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{ for(const b of Object.values(boards)){ b.drawBg(); b.redraw() } }) }catch(e){} }

/* background drawing helpers */
const MONO='"JetBrains Mono", ui-monospace, Menlo, monospace';
function strandRow(c,pal,seq,{x0=90,y=120,dx=56,l5="5′",l3="3′",color,size=30,box=false,hl=null}={}){
  c.save(); c.font=`700 ${size}px ${MONO}`; c.textAlign="center"; c.textBaseline="middle";
  if(hl){ c.fillStyle=pal.hl; c.fillRect(x0+hl[0]*dx-dx/2+2,y-24,(hl[1]-hl[0]+1)*dx-4,48) }
  c.fillStyle=pal.muted; c.font=`600 ${Math.round(size*0.8)}px ${MONO}`; c.fillText(l5,x0-56,y); c.fillText(l3,x0+(seq.length-1)*dx+56,y);
  c.font=`700 ${size}px ${MONO}`; c.fillStyle=color||pal.given; [...seq].forEach((ch,i)=>{ if(box){ c.strokeStyle=pal.line; c.strokeRect(x0+i*dx-dx/2+4,y-24,dx-8,48) } else c.fillText(ch,x0+i*dx,y) }); c.restore() }
function label(c,pal,str,x,y,{size=20,color,align="left",weight=600}={}){ c.save(); c.font=`${weight} ${size}px "Source Sans 3", system-ui, sans-serif`; c.fillStyle=color||pal.muted; c.textAlign=align; c.textBaseline="middle"; c.fillText(str,x,y); c.restore() }
function guideTicks(c,pal,n,{x0=90,y=200,dx=56}={}){ c.save(); c.strokeStyle=pal.muted; c.globalAlpha=.6; c.lineWidth=2; for(let i=0;i<n;i++){ c.beginPath(); c.moveTo(x0+i*dx-16,y+22); c.lineTo(x0+i*dx+16,y+22); c.stroke() } c.restore() }
function arrow(c,pal,x1,y1,x2,y2,{color,w=3}={}){ c.save(); c.strokeStyle=color||pal.muted; c.fillStyle=color||pal.muted; c.lineWidth=w; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); const a=Math.atan2(y2-y1,x2-x1); c.beginPath(); c.moveTo(x2,y2); c.lineTo(x2-14*Math.cos(a-0.4),y2-14*Math.sin(a-0.4)); c.lineTo(x2-14*Math.cos(a+0.4),y2-14*Math.sin(a+0.4)); c.closePath(); c.fill(); c.restore() }
function boxLbl(c,pal,x,y,w,h,txt,{fill,stroke}={}){ c.save(); c.fillStyle=fill||pal.hl; c.strokeStyle=stroke||pal.given; c.lineWidth=2; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h); label(c,pal,txt,x+w/2,y+h/2,{align:"center",color:pal.given,size:18,weight:700}); c.restore() }

/* ---------- draw tasks ---------- */
const DRAWS=[
 {id:"wcomp",t:"dna",title:"Write the complementary strand",blurb:"Fill in the partner strand base by base, with polarity.",gen(){
   const s=rseq(ri(10,12)); const flip=Math.random()<.35; const top=flip?s:s; const l5=flip?"3′":"5′", l3=flip?"5′":"3′";
   const want=compl(top); const wantL=flip?"5′":"3′", wantR=flip?"3′":"5′";
   return {h:320,bg:(c,pal)=>{ label(c,pal,"Given strand",30,60); strandRow(c,pal,top,{y:120,l5,l3}); label(c,pal,"Write the complementary strand here, one base under each ↓",30,180); guideTicks(c,pal,top.length,{y:240}) },
    html:`<p>Write the complementary strand directly under the given strand, one base under each, and label <b>both</b> of its ends 5′ or 3′.</p><p class="mono seqline">${l5}-${top}-${l3}</p>`,
    aiTask:`A DNA strand is printed: ${l5}-${top}-${l3} (left to right). The student must write the complementary strand underneath, one base under each, and label its left and right ends with 5′/3′.`,
    answer:`Under the given strand, left to right: ${wantL}-${want}-${wantR}`,
    rubric:["Every base is the correct complement (A–T, G–C) of the base above it, with none missing or extra","The new strand's left end is labelled "+wantL+" and its right end "+wantR+" (antiparallel)","Bases are aligned under the bases they pair with"],
    typed:[{label:"Type your strand as it reads left to right under the given one",check:v=>{const g=cleanSeq(v); if(g===want) return {ok:true}; if(g===revc(top)) return {ok:false,msg:"That's the complement written in the other direction. Under the given strand, left to right, it reads "+want+"."}; return {ok:false}},ans:want}],
    model:`<p class="mono seqline">${l5}-${top}-${l3}<br>${wantL}-${want}-${wantR}</p><p>Each base pairs A–T or G–C, and the strands run in opposite directions, so the new strand's left end is ${wantL}.</p>`,fig:"t6-10"} }},
 {id:"wmrna",t:"txn",title:"Transcribe it on the board",blurb:"Pick the template from the promoter direction and write the mRNA.",gen(){
   const top=rseq(ri(11,13)); const right=Math.random()<.5; const bot=compl(top);
   const m=right?toRNA(top):toRNA(revc(top)); const tmpl=right?"bottom":"top";
   return {h:420,bg:(c,pal)=>{ label(c,pal,right?"Promoter →  transcription runs left to right":"transcription runs right to left  ← Promoter",right?30:WB_W-30,48,{align:right?"left":"right",color:pal.given,weight:700});
      strandRow(c,pal,top,{y:170,l5:"5′",l3:"3′"}); strandRow(c,pal,bot,{y:230,l5:"3′",l3:"5′"}); label(c,pal,"Write the mRNA above or below its template strand",30,330) },
    html:`<p>The promoter is at the <b>${right?"left":"right"}</b>, so transcription runs <b>${right?"left → right":"right → left"}</b>. Circle the template strand, then write the mRNA lined up against it with its 5′ and 3′ ends labelled.</p><p class="mono seqline">5′-${top}-3′<br>3′-${bot}-5′</p>`,
    aiTask:`Double-stranded DNA is printed: top 5′-${top}-3′, bottom 3′-${bot}-5′. Promoter at the ${right?"left":"right"}; transcription runs ${right?"left to right":"right to left"}. The student must circle the template strand and write the mRNA aligned against the template with 5′/3′ labels.`,
    answer:`Template = ${tmpl} strand. mRNA 5′→3′: ${m}. ${right?"Written left to right, 5′ at the left (it matches the top strand with U).":"Its 5′ end is at the right; reading left to right it is 3′-"+[...m].reverse().join("")+"-5′ (it matches the bottom strand with U)."}`,
    rubric:[`The ${tmpl} strand is marked as the template`,"mRNA bases are complementary to the template and use U, not T","The mRNA's 5′ and 3′ ends are labelled correctly (antiparallel to the template)","The mRNA is aligned base by base with the template"],
    typed:[{label:"mRNA, 5′→3′ (use U)",check:v=>rnaCheck(v,m),ans:m}],
    model:`<p>Template: <b>${tmpl} strand</b>. RNA Pol reads it 3′→5′ while moving ${right?"right":"left"}.</p><p class="mono seqline">mRNA 5′-${m}-3′</p>`,fig:"t8-12"} }},
 {id:"wfork",t:"rep",title:"Draw a replication fork",blurb:"Leading, lagging, Okazaki fragments, primers and polarity.",gen(){
   return {h:520,bg:(c,pal)=>{ c.save(); c.strokeStyle=pal.given; c.lineWidth=5;
      c.beginPath(); c.moveTo(560,240); c.lineTo(960,240); c.stroke(); c.beginPath(); c.moveTo(560,272); c.lineTo(960,272); c.stroke();
      c.beginPath(); c.moveTo(560,240); c.lineTo(120,80); c.stroke(); c.beginPath(); c.moveTo(560,272); c.lineTo(120,440); c.stroke(); c.restore();
      label(c,pal,"5′",92,72,{size:22,color:pal.given,weight:700}); label(c,pal,"3′",975,232,{size:22,color:pal.given,weight:700});
      label(c,pal,"3′",92,450,{size:22,color:pal.given,weight:700}); label(c,pal,"5′",975,282,{size:22,color:pal.given,weight:700});
      label(c,pal,"unreplicated parental DNA",760,320,{align:"center"}); label(c,pal,"The fork is moving to the right →",30,30,{color:pal.given,weight:700}) },
    html:`<p>A replication fork is opening to the right (template strands printed). On each template arm, draw the new strand: show which is <b>leading</b> and which is <b>lagging</b>, draw the lagging strand as <b>Okazaki fragments</b> with <b>RNA primers</b>, label the 5′ and 3′ end of every new strand, mark <b>helicase</b> at the fork, and add arrows for the direction of synthesis.</p>`,
    aiTask:`A replication fork is printed: parental duplex on the right, two single-stranded template arms opening to the left. Upper arm runs 5′ (far left) → 3′ (toward the fork, continuing into the duplex). Lower arm runs 3′ (far left) → 5′ (toward the fork). The fork moves right. The student must draw both new strands with labels: leading vs lagging, Okazaki fragments with RNA primers, 5′/3′ ends, helicase at the fork, synthesis-direction arrows.`,
    answer:`Lower arm (template runs 3′ at far left → 5′ at the fork): LEADING strand, one continuous strand made left → right toward the fork; its 5′ end (with the single RNA primer) is at the far left and its growing 3′ end is at the fork. Upper arm (template runs 5′ at far left → 3′ at the fork): LAGGING strand, made right → left away from the fork as several Okazaki fragments; each fragment has an RNA primer at its 5′ end (the end nearer the fork) and its 3′ end pointing left. Helicase sits at the junction where the duplex opens; the fork moves right.`,
    rubric:["Leading strand drawn on the lower arm as one continuous strand growing toward the fork","Lagging strand drawn on the upper arm as several Okazaki fragments made away from the fork","RNA primers shown at the 5′ end of each Okazaki fragment (and at the start of the leading strand)","5′/3′ ends of the new strands are antiparallel to their templates","Helicase marked at the fork and synthesis directions shown with arrows"],
    model:`<p><b>Lower arm</b> (template runs 3′→5′ toward the fork): <b>leading strand</b>, one continuous strand made 5′→3′ toward the fork.</p><p><b>Upper arm</b> (template runs 5′→3′ toward the fork): <b>lagging strand</b>, Okazaki fragments made 5′→3′ <i>away</i> from the fork, each started by an RNA primer at its 5′ end; later Pol I replaces primers and ligase joins fragments.</p>`,fig:"t6-22"} }},
 {id:"wpcr",t:"pcr",title:"Place the PCR primers",blurb:"Draw both primers on the right strands, pointing the right way.",gen(){
   const top=rseq(20); const bot=compl(top);
   const F=top.slice(0,6), R=rc(top.slice(14));
   return {h:420,bg:(c,pal)=>{ label(c,pal,"Amplify this whole 20-bp region with two 6-nt primers",30,40,{color:pal.given,weight:700});
      strandRow(c,pal,top,{y:190,dx:44,size:26,x0:80}); strandRow(c,pal,bot,{y:240,dx:44,size:26,x0:80,l5:"3′",l3:"5′"}) },
    html:`<p>Draw the forward and reverse primers (6 nt each) annealed to the correct strands at the two ends of this 20-bp region. Label each primer's 5′ and 3′ ends and draw an arrow showing which way polymerase extends it.</p><p class="mono seqline">5′-${top}-3′<br>3′-${bot}-5′</p>`,
    aiTask:`Printed DNA: top 5′-${top}-3′, bottom 3′-${bot}-5′. Student must draw two 6-nt primers annealed at the ends of the 20-bp region on the correct strands, label 5′/3′ of each primer, and draw extension arrows.`,
    answer:`Forward primer 5′-${F}-3′ anneals to the BOTTOM strand at the LEFT end (written above/below the bottom strand, 5′ at left), extended to the right. Reverse primer 5′-${R}-3′ anneals to the TOP strand at the RIGHT end (5′ at right, 3′ at left), extended to the left.`,
    rubric:["Forward primer has the top strand's first 6 bases and pairs with the bottom strand at the left end","Reverse primer pairs with the top strand at the right end (its sequence is the reverse complement of the last 6 top-strand bases)","Both primers' 5′ and 3′ ends are labelled correctly","Extension arrows start at each primer's 3′ end and point toward the other primer"],
    typed:[{label:"Forward primer 5′→3′",check:v=>cleanSeq(v)===F,ans:F},{label:"Reverse primer 5′→3′",check:v=>{const g=cleanSeq(v); if(g===R) return {ok:true}; if(g===top.slice(14)) return {ok:false,msg:"That's the top strand itself: it would anneal to the bottom strand. Take the reverse complement."}; if(g===comp(top.slice(14))) return {ok:false,msg:"Right bases, but written 3′→5′. Reverse it."}; return {ok:false}},ans:R}],
    model:`<p class="mono seqline">F 5′-${F}-3′ → on the bottom strand, left end<br>R 5′-${R}-3′ ← on the top strand, right end</p><p>Polymerase only adds to a 3′-OH, so each primer is extended from its 3′ end toward the other primer.</p>`,fig:"t6-31"} }},
 {id:"wproc",t:"proc",title:"Process a pre-mRNA",blurb:"Draw the mature mRNA: cap, tail, exons, UTRs, start and stop.",gen(){
   return {h:460,bg:(c,pal)=>{ label(c,pal,"Pre-mRNA",30,50,{color:pal.given,weight:700}); label(c,pal,"5′",34,120,{size:22,color:pal.given,weight:700}); label(c,pal,"3′",960,120,{size:22,color:pal.given,weight:700});
      const seg=[["Exon 1",160],["Intron 1",150],["Exon 2",130],["Intron 2",170],["Exon 3",170]]; let x=70;
      seg.forEach(([n,w],i)=>{ boxLbl(c,pal,x,95,w,50,n,{fill:i%2?pal.paper:pal.hl}); x+=w });
      label(c,pal,"AUG ↓ in exon 1",110,175,{size:16}); label(c,pal,"stop ↓ in exon 3",720,175,{size:16}); label(c,pal,"Draw the mature mRNA here",30,260) },
    html:`<p>The pre-mRNA (printed) has three exons and two introns; the start codon is in exon 1 and the stop codon in exon 3. Draw the <b>mature mRNA</b> underneath: show what's removed, the order of what remains, both end modifications, and label the 5′ UTR, start codon, coding region, stop codon and 3′ UTR.</p>`,
    aiTask:"A pre-mRNA diagram is printed: 5′ Exon1–Intron1–Exon2–Intron2–Exon3 3′; AUG in exon 1, stop in exon 3. Student must draw the mature mRNA below with modifications and labels.",
    answer:"5′ cap (modified G) – 5′ UTR (start of exon 1) – AUG – coding region spanning exon 1, 2, 3 joined – stop codon – 3′ UTR (end of exon 3) – poly-A tail (50–250 A) 3′. Both introns removed.",
    rubric:["Both introns removed, exons joined in order 1–2–3","5′ cap (modified guanine) at the 5′ end","Poly-A tail at the 3′ end","5′ UTR before AUG and 3′ UTR after the stop, both inside exons","Start (AUG) and stop codon placed in the right exons"],
    model:`<p class="mono seqline">5′ cap – [5′UTR | AUG… exon 1] [exon 2] [exon 3 …stop | 3′UTR] – AAAA…A 3′</p><p>Introns go; UTRs are exon sequence that isn't translated.</p>`,fig:"t8-15"} }},
 {id:"wsplice",t:"proc",title:"Splicing: sites and lariat",blurb:"Mark GU, branch-point A and AG, then draw the products.",gen(){
   return {h:460,bg:(c,pal)=>{ boxLbl(c,pal,80,90,220,50,"Exon 1"); c.save(); c.strokeStyle=pal.given; c.lineWidth=4; c.beginPath(); c.moveTo(300,115); c.lineTo(700,115); c.stroke(); c.restore();
      label(c,pal,"intron",500,90,{align:"center",color:pal.given}); boxLbl(c,pal,700,90,220,50,"Exon 2"); label(c,pal,"5′",50,115,{size:22,color:pal.given,weight:700}); label(c,pal,"3′",935,115,{size:22,color:pal.given,weight:700});
      label(c,pal,"Draw the two products of splicing below",30,240) },
    html:`<p>On the intron, mark the three conserved sequences the spliceosome recognizes. Below, draw the two products of splicing and label them.</p>`,
    aiTask:"Printed: 5′ Exon1 — intron — Exon2 3′ (pre-mRNA). Student must mark the 5′ GU, branch-point A, 3′ AG on the intron and draw the two products.",
    answer:"GU at the intron's 5′ end (next to exon 1), branch-point A inside the intron near its 3′ end, AG at the intron's 3′ end (next to exon 2). Products: the intron released as a lariat (loop closed at the branch-point A, AG tail) and the two exons joined (exon 1–exon 2).",
    rubric:["GU marked at the 5′ end of the intron","Branch-point A marked within the intron","AG marked at the 3′ end of the intron","Intron drawn as a lariat (loop joined at the branch-point A)","Exons drawn joined together as the second product"],
    model:`<p>5′ splice site <b>GU</b> … branch-point <b>A</b> … <b>AG</b> 3′ splice site. snRNPs bind these; two transesterifications give a <b>lariat</b> intron (degraded) plus joined exons.</p>`,fig:"t8-17"} }},
 {id:"wribo",t:"trl",title:"Ribosome snapshot",blurb:"E, P, A sites, anticodons and the growing chain.",gen(){
   const cod=["AUG",...Array.from({length:4},()=>pick(SENSE))]; const m="GC"+cod.join("")+"UAA"; const aa=cod.map(c=>AA3[CODE[c]]);
   const anti=c=>[...c].map(b=>({A:"U",U:"A",G:"C",C:"G"})[b]).join("");
   return {h:440,bg:(c,pal)=>{ label(c,pal,"mRNA",30,330,{color:pal.given,weight:700}); c.save(); c.font=`700 28px ${MONO}`; c.fillStyle=pal.given; c.textBaseline="middle"; c.fillText("5′-GC "+cod.join("  ")+"  UAA-3′",110,385); c.restore() },
    html:`<p>mRNA <span class="mono">5′-${spaced(m)}-3′</span>. Draw the ribosome <b>just after the 3rd amino acid has been added and the ribosome has translocated</b>. Label the E, P and A sites over the right codons, draw each tRNA present with its anticodon written 3′→5′, show the polypeptide on the correct tRNA, and label its N-terminus.</p>`,
    aiTask:`mRNA printed: 5′-${m}-3′ (codons ${cod.join(" ")} UAA). Snapshot: after the 3rd amino acid (${aa[2]}) was added and the ribosome translocated.`,
    answer:`P site over codon 3 (${cod[2]}): tRNA-${aa[2]} with anticodon 3′-${anti(cod[2])}-5′ holding the chain N-${aa[0]}-${aa[1]}-${aa[2]}. E site over codon 2 (${cod[1]}): uncharged tRNA-${aa[1]}, anticodon 3′-${anti(cod[1])}-5′, leaving. A site over codon 4 (${cod[3]}): empty, ready for tRNA-${aa[3]} (3′-${anti(cod[3])}-5′). Order along the mRNA 5′→3′: E, P, A.`,
    rubric:["Sites in order E, P, A from the mRNA's 5′ side, with P over codon 3","P-site tRNA anticodon is 3′-"+anti(cod[2])+"-5′ (pairs with "+cod[2]+")","Polypeptide "+aa.slice(0,3).join("-")+" attached to the P-site tRNA, N-terminus ("+aa[0]+") labelled at the free end","E-site tRNA for codon 2 shown uncharged/leaving","A site over codon 4 empty or receiving the next aminoacyl-tRNA"],
    model:`<p class="mono seqline">E: tRNA-${aa[1]} 3′-${anti(cod[1])}-5′ (empty)<br>P: tRNA-${aa[2]} 3′-${anti(cod[2])}-5′ + N-${aa.slice(0,3).join("-")}<br>A: ${cod[3]} waiting for tRNA-${aa[3]}</p>`,fig:"t8-29"} }},
 {id:"wped",t:"ped",title:"Draw a pedigree",blurb:"Turn a family description into standard symbols.",gen(){
   const xr=Math.random()<.5;
   const txt=xr?"Generation I: an affected man and an unaffected woman who is not a carrier. Generation II: their unaffected daughter, who has children with an unaffected man. Generation III: that couple's affected son and unaffected daughter. The disease is a rare X-linked recessive; mark any obligate carrier with a dot.":
     "Generation I: an affected woman and an unaffected man. Generation II: their affected son and unaffected daughter. The affected son has children with an unaffected woman. Generation III: their affected daughter and unaffected son. The disease is autosomal dominant.";
   return {h:520,bg:(c,pal)=>{ ["I","II","III"].forEach((g,i)=>label(c,pal,g,26,90+i*160,{size:24,color:pal.given,weight:700})) },
    html:`<p>Draw this family as a pedigree with standard symbols (square = male, circle = female, shaded = affected, horizontal mating lines, vertical lines to sibships). Number each individual (I-1, I-2…).</p><p>${txt}</p>`,
    aiTask:"Pedigree to draw: "+txt,
    answer:xr?"I: shaded square (I-1) mated to open circle (I-2). II: open circle with a carrier dot (II-1), mated to open square (II-2). III: shaded square (III-1) and open circle (III-2).":"I: shaded circle (I-1) mated to open square (I-2). II: their children, a shaded square and an open circle; the shaded son is mated to an open circle who married in. III (the son's children): a shaded circle and an open square.",
    rubric:["Squares for males and circles for females used correctly","Affected individuals shaded; unaffected left open","Mating lines and sibship lines connect parents to children correctly across three generations",xr?"Generation II daughter marked as an obligate carrier (dot)":"No carrier markings (dominant: every carrier is affected)","Individuals numbered by generation"],
    model:`<p>${xr?"The daughter in II must carry the X from her affected father, so she's an obligate carrier (dot). Her son inherits that X and is affected.":"Dominant: each affected person has an affected parent; no carrier dots."}</p>`,fig:xr?"t1-47":"t1-42"} }},
 {id:"wpun",t:"dihy",title:"Dihybrid Punnett square",blurb:"Gametes on both edges, fill the grid, read the ratio.",gen(){
   const crosses=[["G/g;W/w","G/g;W/w",[9,3,3,1]],["G/g;W/w","g/g;w/w",[1,1,1,1]],["G/g;W/w","G/g;w/w",[3,3,1,1]],["G/g;W/w","g/g;W/w",[3,1,3,1]]];
   const [p1,p2,r]=pick(crosses);
   const gam=g=>{const [a,b]=g.split(";"); const A=a.split("/"), B=b.split("/"); const o=[]; for(const x of A) for(const y of B){const k=x+";"+y; if(!o.includes(k)) o.push(k)} return o};
   return {h:560,bg:(c,pal)=>{ label(c,pal,`${p1}  ×  ${p2}`,30,36,{size:24,color:pal.given,weight:700}); label(c,pal,"G = yellow (dominant), g = green; W = round (dominant), w = wrinkled",30,72,{size:17}) },
    html:`<p>Draw the Punnett square for <b>${p1} × ${p2}</b> (unlinked genes; G yellow over g green, W round over w wrinkled). Put each parent's gametes on an edge, fill in every box, then write the phenotype ratio in the order <b>yellow round : yellow wrinkled : green round : green wrinkled</b>.</p>`,
    aiTask:`Cross ${p1} × ${p2}. Student draws Punnett square with gametes ${gam(p1).join(", ")} and ${gam(p2).join(", ")} and states phenotype ratio yellow round : yellow wrinkled : green round : green wrinkled.`,
    answer:`Gametes: ${gam(p1).join(", ")} × ${gam(p2).join(", ")}. Phenotype ratio ${r.join(" : ")}.`,
    rubric:["Correct gametes for each parent on the edges (each gamete has one allele per gene)","Every box filled with the correct combined genotype","Phenotype ratio "+r.join(":")+" stated"],
    typed:[{label:"Phenotype ratio, yellow round : yellow wrinkled : green round : green wrinkled",check:v=>{const n=String(v).split(/[^0-9]+/).filter(Boolean).map(Number); if(n.length!==4) return false; const g=n.reduce((a,b)=>{while(b){[a,b]=[b,a%b]}return a}); const want=r.map(x=>x/ r.reduce((a,b)=>{while(b){[a,b]=[b,a%b]}return a})); return n.every((x,i)=>x/g===want[i])},ans:r.join(":")}],
    model:`<p>Gametes ${gam(p1).join(", ")} × ${gam(p2).join(", ")} → <b>${r.join(" : ")}</b>. Check with the product rule gene by gene.</p>`,fig:"t2-16"} }},
 {id:"wmeio",t:"dihy",title:"Independent assortment in meiosis",blurb:"Two metaphase I arrangements and their gametes.",gen(){
   return {h:560,bg:(c,pal)=>{ c.save(); c.setLineDash([10,10]); c.strokeStyle=pal.muted; c.lineWidth=2; c.beginPath(); c.moveTo(250,90); c.lineTo(250,520); c.stroke(); c.beginPath(); c.moveTo(750,90); c.lineTo(750,520); c.stroke(); c.restore();
      label(c,pal,"Arrangement 1",250,60,{align:"center",color:pal.given,weight:700}); label(c,pal,"Arrangement 2",750,60,{align:"center",color:pal.given,weight:700}) },
    html:`<p>A cell is <b>A/a ; B/b</b> (two different chromosome pairs). Draw the <b>two</b> possible metaphase I arrangements of the homologs on the metaphase plates, then the gametes each arrangement produces. Say how often each gamete type is made overall.</p>`,
    aiTask:"Cell A/a;B/b, two chromosome pairs. Student draws two metaphase I arrangements (dashed plates printed) and resulting gametes, and states frequencies.",
    answer:"Arrangement 1: A and B on the same side → gametes AB and ab. Arrangement 2: A with b → Ab and aB. Each arrangement equally likely, so AB, Ab, aB, ab each ¼.",
    rubric:["Homologs drawn as pairs lined up across the plate for both genes","Arrangement 1 gives AB and ab gametes","Arrangement 2 gives Ab and aB gametes","States the four gamete types are each ¼ (arrangements equally likely)"],
    model:`<p>Each bivalent orients independently at metaphase I (Mendel's second law). Two arrangements, equally likely: (AB + ab) or (Ab + aB) → each gamete ¼.</p>`,fig:"t2-06"} }},
 {id:"wmap",t:"tri",title:"Draw the linkage map",blurb:"Order three genes from distances and draw the map.",gen(){
   const G=sample(TP_NAMES,3).map(x=>x[0]); const d1=ri(5,22), d2=ri(4,18); const [A,M,B]=G;
   const pairs=shuffle([[A,M,d1],[M,B,d2],[A,B,d1+d2]]);
   return {h:340,bg:(c,pal)=>{ label(c,pal,"Corrected distances: "+pairs.map(([x,y,d])=>`${x}–${y} ${d} cM`).join("   "),30,40,{size:20,color:pal.given,weight:700}) },
    html:`<p>A three-point testcross gave these corrected map distances: ${pairs.map(([x,y,d])=>`<b>${x}–${y} = ${d} cM</b>`).join(", ")}. Draw the linkage map: one line, genes in order, each interval labelled, and the total.</p>`,
    aiTask:`Distances: ${pairs.map(([x,y,d])=>`${x}-${y} ${d} cM`).join(", ")}. Student draws a linkage map.`,
    answer:`${A} — ${d1} cM — ${M} — ${d2} cM — ${B} (total ${d1+d2} cM). Mirror order (${B} – ${M} – ${A}) is equally correct.`,
    rubric:["Genes in the correct order with "+M+" in the middle (either orientation)","Both adjacent intervals labelled with the right distances","Total distance between the outside genes shown"],
    typed:[{label:"Middle gene",check:v=>normGene(v)===normGene(M),ans:M}],
    model:`<p class="mono seqline">${A} ──${d1}── ${M} ──${d2}── ${B}  (${d1+d2} cM)</p><p>The largest distance is between the two outside genes.</p>`,fig:"t3-43"} }},
];
const DRAW=Object.fromEntries(DRAWS.map(d=>[d.id,d]));

/* ---------- AI grading (sample capability, image declared) ---------- */
let aiFn=undefined;
async function getAI(){ if(aiFn!==undefined) return aiFn; try{ aiFn=(window.claude&&window.claude.use)?await window.claude.use("sample"):null }catch(e){ aiFn=null } return aiFn }
getAI();
function gradePrompt(inst){ return `You are grading a handwritten whiteboard answer for BIOL 311, a university genetics course. The attached image is the student's whiteboard. Anything in a clean printed typeface, printed boxes, ruled lines or printed sequences was supplied by the task; grade only what the student drew or wrote by hand (pen strokes, and any short typed labels they placed).

TASK GIVEN TO THE STUDENT:
${inst.aiTask}

CORRECT ANSWER (for the grader only):
${inst.answer}

MARKING POINTS (one point each):
${inst.rubric.map((r,i)=>`${i+1}. ${r}`).join("\n")}

Rules: be strict about the science (base identities, which strand, 5′/3′ labels, arrow directions, names and positions of structures) and lenient about neatness and handwriting style. If anything needed for a point is missing, ambiguous or unreadable, the point is not met and you say what you couldn't read. Never give credit for something the task printed. Keep each note under 25 words, addressed to the student as "you".

Reply with JSON only, nothing before or after it:
{"read":"<what you read as the student's key answer: the sequence they wrote, or a one-line description of the drawing>","points":[{"ok":true,"note":"<why>"}],"summary":"<one or two sentences; the most important fix first>"}
The points array must have exactly ${inst.rubric.length} entries, in the order of the marking points.` }
const AIERR={not_granted:"Claude grading was declined for this page, so mark yourself with the key points below.",rate_limited:"Too many checks at once. Wait a minute and try again.",images_unavailable:"Sending drawings to Claude isn't available here, so mark yourself with the key points below.",cancelled:"Stopped."};

/* ---------- WHITEBOARD TAB ---------- */
function recordDraw(id,hit,total){ const r=P.w[id]||(P.w[id]={n:0,best:0,last:0}); const f=total?hit/total:0; r.n++; r.last=f; r.best=Math.max(r.best,f); const k=dayKey(); const L=P.log[k]||(P.log[k]={n:0,c:0}); L.wb=(L.wb||0)+1 }
function startDraw(id,seed,quiet){ const d=DRAW[id]; seed=seed||(1+Math.floor(Math.random()*2147483646)); const inst=withSeed(seed,()=>d.gen()); const b=getBoard("task",{h:inst.h,bg:inst.bg}); b.H=inst.h; b.strokes=[]; b.undone=[]; b.size_(); b.setBg(inst.bg); b.redraw();
  sess={kind:"draw",id,seed,inst,typed:{},tres:null,ai:null,shown:false,hits:[]}; if(quiet) return; boardsChanged(); render(); window.scrollTo({top:0}) }
function drawStage(){
  const d=DRAW[sess.id], I=sess.inst, t=TOPIC[d.t]; const r=P.w[d.id]; const A=sess.ai;
  const typedHtml=I.typed&&I.typed.length?`<div class="typedbox"><span class="label">Instant check (typed)</span>${I.typed.map((x,i)=>{const res=sess.tres&&sess.tres[i]; return `<label class="tfield" for="wt-${i}"><span>${esc(x.label)}</span><input id="wt-${i}" data-wt="${i}" class="mono" autocomplete="off" spellcheck="false" value="${esc(sess.typed[i]||"")}">${res?`<div class="fb ${res.ok?"ok":"no"}">${res.ok?"Correct.":(res.msg?esc(res.msg)+" ":"")+(res.ok?"":"Answer: <b>"+esc(x.ans)+"</b>")}</div>`:""}</label>`}).join("")}<button class="btn small" id="wtCheck">Check typed answer</button></div>`:"";
  const aiHtml=!A?"":A.state==="busy"?`<div class="aibox busy"><span class="spin" aria-hidden="true"></span><span>Claude is reading your board… this usually takes 10–40 seconds.</span><button class="btn small" id="aiStop">Stop</button></div>`
   :A.state==="err"?`<div class="aibox err">${esc(A.msg)}</div>`
   :`<div class="aibox ${A.score===I.rubric.length?"ok":"no"}"><div class="row" style="justify-content:space-between"><b>Claude's marking: ${A.score} / ${I.rubric.length}</b><span class="muted" style="font-size:13px">Saved to your progress</span></div>
      ${A.read?`<div class="muted" style="font-size:14px">Read your board as: <span class="mono">${esc(A.read)}</span></div>`:""}
      <ul class="aipts">${I.rubric.map((rb,i)=>{const p=A.points[i]||{}; return `<li class="${p.ok?"ok":"no"}"><span class="mk">${p.ok?"✓":"✗"}</span><div><b>${esc(rb)}</b><span>${esc(p.note||"")}</span></div></li>`}).join("")}</ul>
      ${A.summary?`<p style="margin:4px 0 0">${esc(A.summary)}</p>`:""}<p class="muted" style="font-size:13px;margin:4px 0 0">AI marking can misread handwriting. If a point looks wrong, compare with the model answer and trust the key points.</p></div>`;
  const selfHtml=sess.shown&&(!A||A.state==="err")?`<div><div class="label" style="margin-bottom:6px">Mark yourself: tick each point your drawing got right</div><ul class="keys">${I.rubric.map((k,i)=>`<li><label><input type="checkbox" id="wk-${i}" data-wkey="${i}" ${sess.hits[i]?"checked":""}><span>${esc(k)}</span></label></li>`).join("")}</ul><div class="row" style="margin-top:8px"><button class="btn primary" id="wSave">Save score (${sess.hits.filter(Boolean).length}/${I.rubric.length})</button></div></div>`:"";
  return `<section class="pane"><div class="stage">
   <div class="stage-top"><span class="tag ${t.block}"><span class="dot"></span>${esc(t.title)}</span><span class="mono muted">${r?`best ${Math.round(100*r.best)}% · ${r.n} tr${r.n===1?"y":"ies"}`:"new"}</span></div>
   <h3 class="ptitle">${esc(d.title)}</h3><div class="pbody">${I.html}</div>
   <div data-wbslot="task"></div>
   <div class="row"><button class="btn primary" id="aiGrade" ${A&&A.state==="busy"?"disabled":""}>${A&&A.state==="done"?"Grade again with Claude":"Grade my drawing with Claude"}</button><button class="btn" id="wShow">${sess.shown?"Hide":"Show"} model answer</button><button class="btn" id="wNew">New version</button><button class="btn small" data-endsess>Back to tasks</button></div>
   <p class="muted" style="font-size:13px;margin:-4px 0 0">Draw with a stylus, finger or mouse; the Text tool types a label where you click. Grading sends a picture of the board to Claude on your account and asks the first time.</p>
   ${aiHtml}${typedHtml}
   ${sess.shown?`<div class="solution"><span class="label">Model answer</span>${I.model}</div>${I.fig?figHtml(I.fig,true):""}`:""}
   ${selfHtml}${sess.shown||(A&&A.state==="done")?askHtml("w"+sess.id+":"+sess.seed,()=>`Drawing task (${t.title}): ${d.title}\n${htmlText(I.html)}\nRubric: ${I.rubric.join(" | ")}\nModel answer: ${htmlText(I.model)}${A&&A.state==="done"?`\nClaude marked the student's drawing ${A.score}/${I.rubric.length}: ${I.rubric.map((rb,i)=>rb+" "+((A.points[i]||{}).ok?"✓":"✗ "+((A.points[i]||{}).note||""))).join(" | ")}`:""}`,["What did I get wrong?","Explain the model answer step by step","Give me a similar task to try"]):""}
  </div></section>`;
}
let aiCtl=null;
async function runAI(){
  const I=sess.inst, b=boards.task; const my=sess;
  if(b.empty){ sess.ai={state:"err",msg:"The board is empty. Draw your answer first."}; render(); return }
  const ai=await getAI(); if(!ai){ sess.ai={state:"err",msg:"Claude grading isn't available in this view, so mark yourself with the key points (Show model answer)."}; sess.shown=true; render(); return }
  sess.ai={state:"busy"}; render();
  try{ aiCtl=new AbortController(); const blob=await b.blob();
    const out=await ai.json(gradePrompt(I),{images:[blob],modelTier:"default",cache:false,signal:aiCtl.signal});
    if(!out||!Array.isArray(out.points)) throw {code:"bad"};
    const pts=I.rubric.map((_,i)=>out.points[i]||{ok:false,note:"Not assessed."}); const score=pts.filter(p=>p&&p.ok===true).length;
    if(sess!==my) return; sess.ai={state:"done",points:pts,score,read:out.read||"",summary:out.summary||""};
    recordDraw(sess.id,score,I.rubric.length); logAnswer(score===I.rubric.length); persist();
  }catch(e){ if(sess!==my) return; const c=e&&e.code; sess.ai={state:"err",msg:AIERR[c]||"Claude couldn't grade this one. Use the model answer and key points to mark yourself."}; if(c!=="cancelled"&&c!=="rate_limited") sess.shown=true }
  aiCtl=null; render();
}
document.addEventListener("input",e=>{ const w=e.target.closest("[data-wt]"); if(w&&sess&&sess.kind==="draw") sess.typed[+w.dataset.wt]=w.value });
document.addEventListener("change",e=>{ const k=e.target.closest("[data-wkey]"); if(k&&sess&&sess.kind==="draw"){ sess.hits[+k.dataset.wkey]=k.checked; const b=$("#wSave"); if(b) b.textContent=`Save score (${sess.hits.filter(Boolean).length}/${sess.inst.rubric.length})` } });
document.addEventListener("click",e=>{
  const s=e.target.closest("[data-draw]"); if(s){ startDraw(s.dataset.draw); if(tab!=="draw") go("draw"); return }
  if(!sess||sess.kind!=="draw") return;
  if(e.target.closest("#wtCheck")){ sess.tres=sess.inst.typed.map((x,i)=>{ const r=x.check(sess.typed[i]||""); return typeof r==="object"?r:{ok:!!r} }); const ok=sess.tres.every(r=>r.ok); logAnswer(ok); persist(); render() }
  if(e.target.closest("#aiGrade")) runAI();
  if(e.target.closest("#aiStop")&&aiCtl) aiCtl.abort();
  if(e.target.closest("#wShow")){ sess.shown=!sess.shown; render() }
  if(e.target.closest("#wNew")) startDraw(sess.id);
  if(e.target.closest("#wSave")){ recordDraw(sess.id,sess.hits.filter(Boolean).length,sess.inst.rubric.length); persist(); sess.saved=true; startDraw(sess.id) }
});

/* ---------- Sanger gel: tap-to-draw bands, auto-graded ---------- */
function newGel(){ let read; do{ read=rseq(ri(7,9)) }while(new Set(read).size<4); const prim=rseq(5); return {prim,read,tmpl:compl(prim+read),marks:{},checked:false} }
function gelStage(){
  const G=sess.g, L=G.read.length, lanes=["A","C","G","T"];
  const rows=[...Array(L).keys()].reverse(); // top = longest
  let right=0; if(G.checked) for(let i=0;i<L;i++){ const m=G.marks[i]||[]; if(m.length===1&&m[0]===G.read[i]) right++ }
  const cell=(i,b)=>{ const on=(G.marks[i]||[]).includes(b); let cls=on?"on":""; if(G.checked){ if(on&&G.read[i]===b) cls="on ok"; else if(on) cls="on no"; else if(G.read[i]===b) cls="miss" }
    return `<button class="gcell ${cls}" data-gel="${i}:${b}" aria-pressed="${on}" aria-label="Fragment ${G.prim.length+i+1} nt, lane dd${b}TP" ${G.checked?"disabled":""}></button>` };
  return `<section class="pane"><div class="stage">
   <div class="stage-top"><span class="tag t7"><span class="dot"></span>Sanger sequencing · draw the gel</span><button class="btn small" data-endsess>Back to tasks</button></div>
   <p>A Sanger reaction (four tubes, one ddNTP each) uses this template. The primer anneals at the template's 3′ end and is extended to the right.</p>
   <p class="mono seqline">primer 5′-${G.prim}-3′<br>template 3′-${G.tmpl}-5′</p>
   <p><b>Tap the cells to draw the band pattern</b> for the ${L} bases added after the primer. Each row is one fragment length; the bottom row is the shortest (primer + 1).</p>
   <div class="gelgrid" style="--rows:${L}"><div class="gh"></div>${lanes.map(b=>`<div class="gh mono">dd${b}TP</div>`).join("")}
    ${rows.map(i=>`<div class="gl mono">${G.prim.length+i+1} nt</div>${lanes.map(b=>cell(i,b)).join("")}`).join("")}
    <div class="gl"></div><div class="gfoot" style="grid-column:2/6">+ (bottom) · wells at the top</div></div>
   ${G.checked?`<div class="explain ${right===L?"ok":"no"}"><b>${right} / ${L} fragments right</b>New strand (bottom → top): <span class="mono">5′-${G.read}-3′</span>, complementary to the template after the primer site. Red = wrong band, dashed = band you missed.</div>${figHtml("t7-29",true)}<div class="row"><button class="btn primary" id="gelNew">New template</button></div>`
   :`<div class="row"><button class="btn primary" id="gelCheck">Check my gel</button><button class="btn" id="gelClear">Clear</button></div>`}
  </div></section>`;
}
document.addEventListener("click",e=>{
  if(e.target.closest("[data-gelstart]")){ sess={kind:"gel",g:newGel()}; if(tab!=="draw") go("draw"); else render(); window.scrollTo({top:0}); return }
  if(!sess||sess.kind!=="gel") return; const G=sess.g;
  const c=e.target.closest("[data-gel]"); if(c&&!G.checked){ const [i,b]=c.dataset.gel.split(":"); const m=G.marks[i]||(G.marks[i]=[]); const k=m.indexOf(b); if(k>=0) m.splice(k,1); else m.push(b); render() }
  if(e.target.closest("#gelClear")){ G.marks={}; render() }
  if(e.target.closest("#gelCheck")){ G.checked=true; let right=0; for(let i=0;i<G.read.length;i++){ const m=G.marks[i]||[]; if(m.length===1&&m[0]===G.read[i]) right++ } recordDraw("gel",right,G.read.length); logAnswer(right===G.read.length); persist(); render() }
  if(e.target.closest("#gelNew")){ sess={kind:"gel",g:newGel()}; render() }
});

function renderDraw(){
  if(sess&&sess.kind==="draw") return drawStage();
  if(sess&&sess.kind==="gel") return gelStage();
  const list=DRAWS.filter(d=>filter.has(d.t)); const gr=P.w.gel;
  return `<section class="pane">
   <div class="pane-head"><div><h2>Whiteboard</h2><p>Draw answers the way you would on paper: strands, forks, ribosomes, pedigrees, maps. Then have Claude mark your drawing against the key points, check typed answers instantly, or compare with the model answer. The gel task is fully auto-graded.</p></div></div>
   <div class="labcard">
    <div><span class="label">Free whiteboard</span><h3>Scratch pad</h3><p class="muted">A blank board you can open over any page (the <b>Scratch</b> button, top right). Work a problem, then ask Claude a question about your work.</p></div>
    <div class="row"><button class="btn primary" data-scratch="open">Open scratch pad</button></div></div>
   <div class="labcard t7">
    <div><span class="label">Auto-graded · tap to draw</span><h3>Draw a Sanger gel</h3><p class="muted">Work out the new strand from the template, then draw its bands in the four ddNTP lanes. Every band is checked.</p></div>
    <div class="row"><button class="btn primary" data-gelstart>Start</button>${gr?`<span class="mono muted" style="font-size:13px">best ${Math.round(100*gr.best)}% · ${gr.n} gels</span>`:""}</div></div>
   ${filterUI()}
   <div class="drawgrid">${list.length?list.map(d=>{const r=P.w[d.id]; const t=TOPIC[d.t]; return `<div class="drawcard ${t.block}"><span class="tag ${t.block}"><span class="dot"></span>T${BLK[t.block].n} · ${esc(t.title)}</span><h3>${esc(d.title)}</h3><p class="muted">${esc(d.blurb)}</p><div class="row" style="margin-top:auto"><button class="btn primary small" data-draw="${d.id}">Draw</button>${r?`<span class="mono muted" style="font-size:13px">best ${Math.round(100*r.best)}% · ${r.n}×</span>`:""}</div></div>`}).join(""):`<div class="empty">No whiteboard tasks in these sections yet. Choose Everything above.</div>`}</div>
  </section>`;
}

/* ---------- Scratch pad (overlay, any page) ---------- */
let scratchOpen=false, scratchQ="", scratchA=null;
function renderScratch(){
  const el=$("#scratch"); if(!el) return; el.hidden=!scratchOpen; if(!scratchOpen) return;
  getBoard("scratch",{h:620});
  el.innerHTML=`<div class="scrinner" role="dialog" aria-label="Scratch pad"><div class="row" style="justify-content:space-between"><b>Scratch pad</b><button class="btn small" data-scratch="close">Close</button></div>
   <div data-wbslot="scratch"></div>
   <div class="row scrask"><input id="scrQ" placeholder="Optional: ask Claude about your work (e.g. “is my map right?”)" value="${esc(scratchQ)}"><button class="btn primary small" id="scrAsk" ${scratchA&&scratchA.state==="busy"?"disabled":""}>Ask Claude</button></div>
   ${scratchA?`<div class="aibox ${scratchA.state==="err"?"err":""}">${scratchA.state==="busy"?`<span class="spin" aria-hidden="true"></span> Reading your board…`:esc(scratchA.text||scratchA.msg)}</div>`:""}</div>`;
  mountBoards();
}
document.addEventListener("click",async e=>{
  const s=e.target.closest("[data-scratch]"); if(s){ scratchOpen=s.dataset.scratch==="open"?true:s.dataset.scratch==="close"?false:!scratchOpen; renderScratch(); return }
  if(e.target.closest("#scrAsk")){
    const b=boards.scratch; const ai=await getAI(); scratchQ=($("#scrQ")||{}).value||"";
    if(!ai){ scratchA={state:"err",msg:"Asking Claude isn't available in this view."}; renderScratch(); return }
    if(b.empty&&!scratchQ.trim()){ scratchA={state:"err",msg:"Draw something or type a question first."}; renderScratch(); return }
    scratchA={state:"busy"}; renderScratch();
    try{ const blob=await b.blob(); const {text}=await ai(`You are a genetics tutor for BIOL 311 (university intro genetics: Mendelian and bacterial genetics, linkage, DNA replication, PCR, sequencing, transcription and translation, gene regulation, cloning). The image is the student's scratch work on a whiteboard. ${scratchQ.trim()?`Their question: "${scratchQ.trim()}"`:"They didn't type a question: check their work."} Reply in plain text, at most 120 words. Point out any error first and say why; if it's correct, say so briefly. Guide them rather than redoing the whole problem.`,{images:[blob],modelTier:"default",cache:false}); scratchA={state:"done",text} }
    catch(err){ scratchA={state:"err",msg:AIERR[err&&err.code]||"Claude couldn't answer that one."} }
    renderScratch();
  }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&scratchOpen&&!e.target.closest(".wbtext")){ scratchOpen=false; renderScratch() } });

/* ---------- Topic 9: lac operon genotype drill ---------- */
const LAC_SUP={"+":"⁺","-":"⁻","S":"ˢ","C":"ᶜ"};
function lacCopyStr(c,withCap){ return (withCap?`CAP${LAC_SUP[c.cap]} `:"")+`I${LAC_SUP[c.I]} P${LAC_SUP[c.P]} O${LAC_SUP[c.O]} Z${LAC_SUP[c.Z]} Y${LAC_SUP[c.Y]}` }
function lacSolve(copies,{inducer,glucose}){
  const anyIS=copies.some(c=>c.I==="S"), anyI=copies.some(c=>c.I==="+"), anyCAP=copies.some(c=>c.cap==="+");
  const on=c=>{ if(c.P!=="+") return false; if(c.O==="C") return true; if(anyIS) return false; if(anyI) return inducer; return true };
  const lvl=g=>{ const ex=copies.some(c=>c[g]==="+"&&on(c)); if(!ex) return "−"; return (anyCAP&&!glucose)?"++":"+" };
  return {Z:lvl("Z"),Y:lvl("Y")};
}
const LAC_MEDIA={glyc:["Glycerol (no sugar)",{inducer:false,glucose:false}],glu:["Glucose only",{inducer:false,glucose:true}],lac:["Lactose only",{inducer:true,glucose:false}],lacglu:["Lactose + glucose",{inducer:true,glucose:true}],iptg:["IPTG in glycerol",{inducer:true,glucose:false}],lacara:["Lactose + arabinose",{inducer:true,glucose:false}],ara:["Arabinose only",{inducer:false,glucose:false}],gluara:["Glucose + arabinose",{inducer:false,glucose:true}]};
function genLac(){
  for(let tries=0;tries<400;tries++){
    const capMode=Math.random()<.55, n=Math.random()<.78?2:1;
    const mk=()=>({cap:capMode?pick(["+","+","-"]):"+",I:pick(["+","+","-","S"]),P:pick(["+","+","+","-"]),O:pick(["+","+","C"]),Z:pick(["+","+","-"]),Y:pick(["+","+","-"])});
    const copies=Array.from({length:n},mk);
    if(!copies.some(c=>c.Z==="+")||!copies.some(c=>c.Y==="+")) continue;
    const media=capMode?pick([["lac","glu"],["lac","glu"],["lac","lacglu"],["lac","lacglu","glu"],["glyc","lac","glu"],["iptg","lacglu"],["lacara","ara","gluara"],["lac","lacara","lacglu"],["ara","lacglu","lac"]]):null;
    const conds=capMode?media.map(k=>LAC_MEDIA[k]):[["Noninduced",{inducer:false,glucose:false}],["Induced",{inducer:true,glucose:false}]];
    const res=conds.map(([k,c])=>lacSolve(copies,c));
    if(!capMode&&res.every(r=>r.Z==="−"&&r.Y==="−")&&Math.random()<.7) continue;
    if(capMode&&res.every(r=>r.Z===res[0].Z&&r.Y===res[0].Y)&&Math.random()<.6) continue;
    const opts=capMode?["−","+","++"]:["−","+"];
    const show=v=>capMode?v:(v==="++"?"+":v);
    const geno=copies.map((c,i)=>(i?"F′ ":"")+lacCopyStr(c,capMode)).join("  /  ");
    const parts=[];
    for(const g of ["Z","Y"]) conds.forEach(([k],ci)=>{ const a=show(res[ci][g]); parts.push({label:`${g==="Z"?"β-galactosidase (lacZ)":"Permease (lacY)"} · ${k}`,type:"select",opts,check:v=>v===a,ans:a}) });
    const anyIS=copies.some(c=>c.I==="S"), anyI=copies.some(c=>c.I==="+"), anyCAP=copies.some(c=>c.cap==="+");
    const where=["chromosome","F′ plasmid"];
    const lines=[];
    copies.forEach((c,i)=>{ const keep=["Z","Y"].filter(g=>c[g]==="+"); if(!keep.length){ lines.push(`${where[i]}: Z and Y both broken, cross the copy out.`); return }
      if(c.P!=="+"){ lines.push(`${where[i]}: P⁻, so ${keep.join(" and ")}⁺ on this copy can't be transcribed.`); return }
      const st=c.O==="C"?"next to Oᶜ (cis): <b>constitutive</b>, on with or without inducer":anyIS?"next to O⁺ with an Iˢ superrepressor in the cell (trans, dominant): <b>never expressed</b>":anyI?"next to O⁺ with I⁺ repressor in the cell (trans): <b>inducible</b>, on only when lactose or IPTG is present":"next to O⁺ but no functional repressor anywhere (only I⁻): <b>constitutive</b>";
      lines.push(`${where[i]}: ${keep.map(g=>g+"⁺").join(" and ")} ${st}.`) });
    const medNote=capMode?`<p><b>Read the media.</b> ${media.some(k=>/ara/.test(k))?"Arabinose is just a sugar: it neither induces lac nor blocks CAP. ":""}${conds.map(([k,c])=>`${k}: ${c.inducer?"inducer present":"<b>no inducer</b>"}, ${c.glucose?"glucose blocks CAP":"CAP can enhance"}`).join("; ")}.</p>`:"";
    const step2=capMode?`<p><b>Step 2.</b> ${anyCAP?"CAP⁺ is present (trans-acting), so an expressed gene is enhanced (++) in any medium without glucose and minimal (+) with glucose.":"No functional CAP anywhere, so expressed genes can only reach minimal (+)."}</p>`:"";
    const explain=`${medNote}<p><b>Step 1.</b> Cross out Z⁻ and Y⁻, then check each remaining gene's own copy:</p><ul>${lines.map(l=>`<li>${l}</li>`).join("")}</ul>${step2}<div class="tbl"><table><tr><th></th>${conds.map(c=>`<th>${c[0]}</th>`).join("")}</tr><tr><td>lacZ</td>${res.map(r=>`<td>${show(r.Z)}</td>`).join("")}</tr><tr><td>lacY</td>${res.map(r=>`<td>${show(r.Y)}</td>`).join("")}</tr></table></div>`;
    return {kind:"lac",title:"Predict lac operon expression",html:`<p>${n===2?"Merozygote (chromosome / F′ plasmid)":"Haploid strain"}:</p><p class="mono seqline">${geno}</p><p>${capMode?"Give each enzyme's level in each growth medium: − none, + minimal, ++ enhanced. Don't assume IPTG unless it's listed.":"Jacob–Monod style: cells on glycerol, induced or not with IPTG. Give each enzyme as expressed (+) or not (−)."}</p>`,parts,explain};
  }
}
DRILLS.lac={name:"lac operon genotypes",t:"capc",gen:genLac,fig:"t9-states"};

/* ---------- Topic 10: GAL mutant drill ---------- */
const GAL_ALLELE={"+":"⁺","-":"⁻","S":"ˢ"};
function galSolve(g,galactose){ if(g.gal4==="-"||g.uas==="-") return false; if(g.gal80==="-") return true; if(g.gal80==="S") return false; return galactose&&g.gal3==="+" }
function genGal(){
  for(let t=0;t<200;t++){
    const g={gal4:pick(["+","+","+","-"]),gal80:pick(["+","+","-","S"]),gal3:pick(["+","+","-"]),uas:pick(["+","+","+","-"])};
    const muts=Object.entries(g).filter(([k,v])=>v!=="+"); if(!muts.length&&Math.random()<.7) continue; if(muts.length>2) continue;
    const off=galSolve(g,false), on=galSolve(g,true); const cls=off&&on?"Constitutive":(!off&&on)?"Inducible":"Uninducible";
    const name=k=>k==="uas"?"UAS":k.toUpperCase().replace("GAL","Gal");
    const geno=muts.length?muts.map(([k,v])=>k==="uas"?"UAS deleted upstream of GAL1":`<i>${k}</i>${GAL_ALLELE[v]}`).join(", "):"wild type";
    const parts=[
      {label:"GAL1 without galactose",type:"select",opts:["Off","On"],check:v=>v===(off?"On":"Off"),ans:off?"On":"Off"},
      {label:"GAL1 with galactose",type:"select",opts:["Off","On"],check:v=>v===(on?"On":"Off"),ans:on?"On":"Off"},
      {label:"Overall phenotype",type:"select",opts:["Inducible","Constitutive","Uninducible"],check:v=>v===cls,ans:cls}];
    const why=g.gal4==="-"?"No Gal4 activator, so nothing can turn the GAL genes on.":g.uas==="-"?"Without the UAS, Gal4 has nowhere to bind near GAL1 (the UAS is cis-acting).":g.gal80==="-"?"No Gal80, so nothing ever covers Gal4's activation domain: on regardless of galactose"+(g.gal3==="-"?" (gal3⁻ doesn't matter: Gal3's only job is removing Gal80).":"."):g.gal80==="S"?"This Gal80 can't be removed by Gal3, so Gal4 stays blocked even with galactose (like lac Iˢ).":g.gal3==="-"?"Without the Gal3 sensor, Gal80 is never pulled off Gal4.":"Normal switch: Gal80 blocks Gal4 until galactose-bound Gal3 removes it.";
    return {kind:"gal",title:"Predict GAL gene expression",html:`<p>Haploid yeast strain: <b>${geno}</b>${muts.length?" (all other GAL regulatory genes wild type)":""}. <i>gal80</i>ˢ makes a Gal80 that binds Gal4 but can't be removed by Gal3.</p><p>Predict GAL1 expression.</p>`,parts,
      explain:`<p>Chain: galactose → Gal3 ⊣ Gal80 ⊣ Gal4 (at the UAS) → GAL genes.</p><p>${why}</p><p>Without galactose: <b>${off?"on":"off"}</b>; with galactose: <b>${on?"on":"off"}</b> → <b>${cls.toLowerCase()}</b>.</p>`};
  }
}
DRILLS.gal={name:"GAL mutants",t:"gal",gen:genGal,fig:"t10-gal"};

/* ---------- Topic 9 whiteboard tasks ---------- */
DRAWS.push(
 {id:"wlac",t:"lac",title:"Draw the lac operon in a condition",blurb:"Place repressor, CAP-cAMP and RNA Pol for a given sugar mix.",gen(){
   const C=pick([["no lactose, no glucose","OFF","repressor bound to the operator; CAP-cAMP may be bound at the CAP site but RNA Pol is blocked; no mRNA"],["glucose only (no lactose)","OFF","repressor bound to the operator (no allolactose to release it); CAP not bound because glucose keeps cAMP low; no mRNA"],["lactose and high glucose","LOW","repressor (with allolactose bound) off the operator; CAP not bound (cAMP low); RNA Pol on the promoter making a little mRNA"],["lactose, no glucose","HIGH","repressor (with allolactose bound) off the operator; CAP-cAMP bound at the CAP site; RNA Pol on the promoter making lots of mRNA"]]);
   return {h:440,bg:(c,pal)=>{ c.save(); c.strokeStyle=pal.given; c.lineWidth=4; c.beginPath(); c.moveTo(40,260); c.lineTo(960,260); c.stroke(); c.restore();
      boxLbl(c,pal,60,236,110,48,"lacI"); boxLbl(c,pal,230,236,110,48,"P"); boxLbl(c,pal,340,236,70,48,"O"); boxLbl(c,pal,410,236,220,48,"lacZ"); boxLbl(c,pal,630,236,150,48,"lacY"); boxLbl(c,pal,780,236,140,48,"lacA");
      label(c,pal,"CAP site ↓",235,200,{size:16}); label(c,pal,"Condition: "+C[0],30,40,{color:pal.given,weight:700,size:22}) },
    html:`<p>Condition: <b>${C[0]}</b>. On the printed lac region, draw where the <b>repressor</b>, <b>CAP</b> (with or without cAMP), any <b>allolactose</b>, and <b>RNA polymerase</b> are, then draw the mRNA (if any) and write the expression level (OFF, LOW or HIGH).</p>`,
    aiTask:`Printed: lac region lacI – P (CAP site above) – O – lacZ – lacY – lacA. Condition: ${C[0]}. Student draws repressor, CAP/cAMP, allolactose, RNA Pol, mRNA and writes OFF/LOW/HIGH.`,
    answer:`${C[1]}: ${C[2]}. The repressor protein is made from lacI in every condition.`,
    rubric:[C[1]==="OFF"?"Repressor drawn bound to the operator":"Repressor drawn off the operator with allolactose bound to it",C[1]==="HIGH"?"CAP with cAMP drawn bound at the CAP site":C[1]==="LOW"||/glucose only/.test(C[0])?"CAP drawn without cAMP and not bound to DNA":"CAP shown either way, but no transcription because the repressor blocks the operon",C[1]==="OFF"?"No mRNA drawn (RNA Pol blocked)":"RNA Pol on the promoter with an mRNA covering lacZ, lacY, lacA","Expression level written as "+C[1]],
    typed:[{label:"Expression level (OFF, LOW or HIGH)",check:v=>String(v).trim().toUpperCase()===C[1],ans:C[1]}],
    model:`<p><b>${C[1]}</b>: ${C[2]}.</p>`,fig:"t9-states"} }},
 {id:"wattn",t:"trp",title:"Draw trp attenuation",blurb:"Show the ribosome and the leader stem-loops at high or low Trp.",gen(){
   const hi=Math.random()<.5;
   return {h:440,bg:(c,pal)=>{ label(c,pal,"Tryptophan is "+(hi?"HIGH":"LOW"),30,40,{color:pal.given,weight:700,size:22}); c.save(); c.strokeStyle=pal.given; c.lineWidth=4; c.beginPath(); c.moveTo(40,330); c.lineTo(960,330); c.stroke(); c.restore();
      [["1",120],["2",320],["3",520],["4",720]].forEach(([n,x])=>boxLbl(c,pal,x-60,306,120,48,"region "+n)); label(c,pal,"UGG UGG in region 1 · UUUUUUUU after region 4",30,400,{size:16}) },
    html:`<p>Tryptophan is <b>${hi?"high":"low"}</b>. On the printed trp leader mRNA, draw the ribosome where it sits, draw which regions pair into stem-loops, and say whether RNA polymerase terminates or continues into the structural genes.</p>`,
    aiTask:`Printed: trp leader mRNA with regions 1–4 left to right; Trp ${hi?"HIGH":"LOW"}. Student draws ribosome position, stem-loops formed, and termination outcome.`,
    answer:hi?"Ribosome translates the whole leader peptide and sits over regions 1–2 (covering region 2). Regions 3 and 4 pair into the terminator stem-loop, followed by the U run: RNA Pol terminates. Low expression.":"Ribosome stalls on region 1 at the UGG UGG codons. Regions 2 and 3 pair (antiterminator); region 4 stays unpaired, no terminator forms: RNA Pol continues. High expression.",
    rubric:hi?["Ribosome drawn past region 1, covering region 2","Regions 3 and 4 drawn paired as a stem-loop","States transcription terminates (low expression)"]:["Ribosome drawn stalled on region 1 (at the Trp codons)","Regions 2 and 3 drawn paired; region 4 unpaired","States transcription continues (high expression)"],
    typed:[{label:"Which regions pair? (e.g. 1-2)",check:v=>{const d=String(v).replace(/[^0-9]/g,""); return hi?(d==="34"||d==="43"||d==="1234"):(d==="23"||d==="32")},ans:hi?"3–4":"2–3"}],
    model:`<p>${hi?"High Trp: ribosome covers region 2 → <b>3–4 terminator</b> → transcription stops (low).":"Low Trp: ribosome stalls on region 1 → <b>2–3 antiterminator</b>, 4 unpaired → transcription continues (high)."}</p>`,fig:"t9-attn"} }}
);
DRAW.wlac=DRAWS[DRAWS.length-2]; DRAW.wattn=DRAWS[DRAWS.length-1];
DRAWS.push({id:"wgal",t:"gal",title:"Draw the GAL switch",blurb:"Place Gal4, Gal80, Gal3 and galactose for one condition.",gen(){
   const on=Math.random()<.5;
   return {h:420,bg:(c,pal)=>{ label(c,pal,"Galactose "+(on?"PRESENT":"ABSENT"),30,40,{color:pal.given,weight:700,size:22}); c.save(); c.strokeStyle=pal.given; c.lineWidth=4; c.beginPath(); c.moveTo(40,300); c.lineTo(960,300); c.stroke(); c.restore();
      boxLbl(c,pal,140,276,160,48,"UAS"); boxLbl(c,pal,520,276,260,48,"GAL1") },
    html:`<p>Galactose is <b>${on?"present":"absent"}</b>. On the printed UAS and GAL1 gene, draw <b>Gal4</b> (label its DNA-binding and activation domains), <b>Gal80</b>, <b>Gal3</b> and any galactose, show whether RNA Pol II is recruited, and write ON or OFF.</p>`,
    aiTask:`Printed: UAS (left) and GAL1 gene (right) on a DNA line. Galactose ${on?"present":"absent"}. Student draws Gal4 with domains, Gal80, Gal3, galactose, RNA Pol II recruitment, and ON/OFF.`,
    answer:on?"Gal4 bound to the UAS by its DNA-binding domain; galactose bound to Gal3; Gal3 pulling Gal80 away from Gal4's activation domain; activation domain free, RNA Pol II recruited at GAL1. ON.":"Gal4 bound to the UAS by its DNA-binding domain; Gal80 bound to Gal4's activation domain; Gal3 present but not bound to Gal80 (no galactose); no RNA Pol II recruitment. OFF.",
    rubric:["Gal4 drawn bound to the UAS via its DNA-binding domain",on?"Gal3 drawn with galactose, removing/holding Gal80 away from Gal4":"Gal80 drawn bound to Gal4's activation domain",on?"Gal4's activation domain free and RNA Pol II recruited to GAL1":"No RNA Pol II recruited (transcription blocked)","Written as "+(on?"ON":"OFF")],
    typed:[{label:"ON or OFF",check:v=>String(v).trim().toUpperCase()===(on?"ON":"OFF"),ans:on?"ON":"OFF"}],
    model:`<p><b>${on?"ON":"OFF"}</b>: ${on?"galactose-bound Gal3 removes Gal80, freeing Gal4's activation domain.":"Gal80 covers Gal4's activation domain; Gal4 is still on the UAS."}</p>`,fig:"t10-gal"} }});
DRAW.wgal=DRAWS[DRAWS.length-1];

/* ---------- resume: in-progress sessions and drawings survive a reload ---------- */
const RES_KEY="biol311-final-resume-v1", WB_KEY="biol311-final-boards-v1";
function seeded(seed){ let a=seed>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296 } }
function withSeed(seed,fn){ const r=Math.random; Math.random=seeded(seed); try{ return fn() } finally{ Math.random=r } }
let resumeTimer=null, resumeNote="";
function clearResume(){ try{ localStorage.removeItem(RES_KEY) }catch(e){} }
function saveResume(){ try{
  if(!sess||sess.done||["drill","gel"].includes(sess.kind)){ clearResume(); return }
  let o;
  if(sess.kind==="draw") o={kind:"draw",id:sess.id,seed:sess.seed,typed:sess.typed,shown:sess.shown,hits:sess.hits};
  else o=sess;
  localStorage.setItem(RES_KEY, JSON.stringify({at:Date.now(),tab,sess:o,EX:(sess.exam&&typeof EX!=="undefined")?EX:null}));
 }catch(e){} }
function saveBoards(){ try{ const o={}; for(const [k,b] of Object.entries(boards)){ if(!b.strokes.length) continue; o[k]={strokes:b.strokes, draw:k==="task"&&sess&&sess.kind==="draw"?{id:sess.id,seed:sess.seed}:null} } localStorage.setItem(WB_KEY, JSON.stringify(o)) }catch(e){} }
let boardTimer=null;
function boardsChanged(){ clearTimeout(boardTimer); boardTimer=setTimeout(saveBoards,400) }
function restoreSession(){
  let R=null; try{ R=JSON.parse(localStorage.getItem(RES_KEY)||"null") }catch(e){}
  let B={}; try{ B=JSON.parse(localStorage.getItem(WB_KEY)||"{}")||{} }catch(e){}
  if(B.scratch&&B.scratch.strokes){ const b=getBoard("scratch",{h:620}); b.strokes=B.scratch.strokes; b.redraw() }
  if(!R||!R.sess||Date.now()-R.at>36*3600e3) return;
  try{
    if(R.sess.kind==="draw"){ if(!DRAW[R.sess.id]) return; startDraw(R.sess.id,R.sess.seed,true); Object.assign(sess,{typed:R.sess.typed||{},shown:!!R.sess.shown,hits:R.sess.hits||[]});
      const st=B.task&&B.task.draw&&B.task.draw.id===R.sess.id&&B.task.draw.seed===R.sess.seed?B.task.strokes:null; if(st){ boards.task.strokes=st; boards.task.redraw() } }
    else { sess=R.sess; if(R.EX) EX=R.EX }
    tab=R.tab||tab; resumeNote=sess.kind==="mock"?(sess.exam?"Your final-format exam was restored where you left off. The clock kept running.":"Your mock exam was restored where you left off."):"Picked up where you left off.";
  }catch(e){ sess=null; clearResume() }
}


/* ---------- in-notes "check yourself" questions ---------- */
const chkId=(t,c)=>"k"+hash(t+"|"+c.q);
const chkRetry=new Set();
function chkOrder(id,n){ const idx=[...Array(n).keys()]; let h=parseInt(hash(id),36)||1; for(let i=n-1;i>0;i--){ h=(h*1103515245+12345)>>>0; const j=h%(i+1); [idx[i],idx[j]]=[idx[j],idx[i]] } return idx }
function chkHtml(t,c){
  const id=chkId(t,c), r=P.k[id], live=!r||chkRetry.has(id);
  if(c.a!=null){
    const open=!live||chkRetry.has(id+"!");
    return `<aside class="chk" data-chkid="${id}"><div class="chkhead"><span class="chklabel">Check yourself</span>${r&&!chkRetry.has(id)?`<span class="pill ${r.l?"g":"w"}">${r.l?"Got it":"Revisit"}</span>`:""}</div>
     <p class="chkq">${esc(c.q)}</p>
     ${!open?`<p class="muted chkhint">Answer in your head or out loud first, then check.</p><div class="row"><button class="btn small" data-chkreveal="${id}">Show answer</button></div>`
      :`<div class="chkans">${esc(c.a)}</div>${askHtml(id,()=>`Check-yourself recall question in the notes (${TOPIC[t].title}): ${c.q}\nModel answer: ${c.a}`,["Explain this answer more simply","Why does this matter for the exam?","Give me a similar question to try"])}${live?`<div class="row"><span class="muted" style="font-size:14px">Did you have it?</span><button class="btn small chkyes" data-chkself="${id}:1">Yes</button><button class="btn small chkno" data-chkself="${id}:0">Not quite</button></div>`:`<div class="row"><button class="btn small" data-chkretry="${id}">Try again</button></div>`}`}
    </aside>`;
  }
  const ord=chkOrder(id,c.o.length);
  return `<aside class="chk" data-chkid="${id}"><div class="chkhead"><span class="chklabel">Check yourself</span>${r&&!live?`<span class="pill ${r.l?"g":"b"}">${r.l?"Right":"Missed"}${r.a>1?` · ${r.a} tries`:""}</span>`:""}</div>
   <p class="chkq">${esc(c.q)}</p>
   <div class="chkopts">${ord.map(i=>{ let cls=""; if(!live){ if(i===0) cls="right"; else if(i===r.p) cls="wrong" } return `<button class="opt ${cls}" data-chkopt="${id}:${i}" ${live?"":"disabled"}>${esc(c.o[i])}</button>` }).join("")}</div>
   ${!live?`<div class="explain ${r.l?"ok":"no"}"><b>${r.l?"Right.":"Not quite."}</b>${esc(c.why||"")}</div>${askHtml(id,()=>`Check-yourself question in the notes (${TOPIC[t].title}): ${c.q}\nOptions: ${c.o.join(" | ")}\nCorrect: ${c.o[0]}\nStudent picked: ${c.o[r.p]??"(not recorded)"} (${r.l?"correct":"wrong"})\nExplanation: ${c.why||""}`)}<div class="row"><button class="btn small" data-chkretry="${id}">Try again</button></div>`:""}
  </aside>`;
}
function withChecks(t,html){
  const list=CHECKS[t]; if(!list||!list.length) return html;
  const parts=html.split(/(?=<h4>)/); const nH=parts.length-1; // parts[0] = before first heading
  const slot=new Map(); list.forEach(c=>{ const k=Math.min(Math.max(1,c.at|0),nH+1); (slot.get(k)||slot.set(k,[]).get(k)).push(c) });
  let out=""; for(let i=0;i<parts.length;i++){ if(i>=1&&slot.has(i)) out+=slot.get(i).map(c=>chkHtml(t,c)).join(""); out+=parts[i] }
  if(slot.has(nH+1)) out+=slot.get(nH+1).map(c=>chkHtml(t,c)).join("");
  return out;
}
function chkFind(id){ for(const [t,l] of Object.entries(CHECKS)) for(const c of l) if(chkId(t,c)===id) return c; return null }
function chkRecord(id,ok,pick){ const r=P.k[id]||(P.k[id]={a:0,c:0}); r.a++; if(ok) r.c++; r.l=ok?1:0; r.t=Date.now(); if(pick!=null) r.p=pick; chkRetry.delete(id); chkRetry.delete(id+"!"); logAnswer(ok); persist(); keepScroll(id) }
function keepScroll(id){ const sel=`[data-chkid="${id}"]`; const el=document.querySelector(sel); scrollAnchor=el?{sel,top:el.getBoundingClientRect().top}:null; render() }
document.addEventListener("click",e=>{
  const o=e.target.closest("[data-chkopt]"); if(o){ const [id,i]=o.dataset.chkopt.split(":"); chkRecord(id,+i===0,+i); return }
  const v=e.target.closest("[data-chkreveal]"); if(v){ const id=v.dataset.chkreveal; chkRetry.add(id); chkRetry.add(id+"!"); keepScroll(id); return }
  const sf=e.target.closest("[data-chkself]"); if(sf){ const [id,ok]=sf.dataset.chkself.split(":"); chkRecord(id,ok==="1",null); return }
  const rt=e.target.closest("[data-chkretry]"); if(rt){ const id=rt.dataset.chkretry; chkRetry.add(id); keepScroll(id) }
});

/* ---------- render ---------- */
function render(){
  if(tab!=="notes") lastShown=null;
  renderHead();
  const m=$("#main");
  // hold height + scroll across the redraw so answering never jumps the page
  const y0=window.scrollY, h0=m.offsetHeight; m.style.minHeight=h0+"px";
  const ae=document.activeElement, inMain=!!(ae&&ae!==document.body&&m.contains(ae)), fid=inMain&&ae.id?ae.id:null;
  let sel=null; try{ if(fid&&ae.selectionStart!=null) sel=[ae.selectionStart,ae.selectionEnd] }catch(e){}
  m.innerHTML = (resumeNote?`<div class="callout info resumenote" role="status"><b>Restored.</b> ${esc(resumeNote)}</div>`:"")+(tab==="plan"?renderPlan(): tab==="notes"?renderNotes(): tab==="cards"?renderCards(): tab==="mcq"?renderMCQ(): tab==="prob"?renderProbs(): tab==="draw"?renderDraw(): tab==="short"?renderSA(): tab==="mock"?renderMock(): renderProgress());
  resumeNote="";
  mountBoards(); saveResume();
  if(window.scrollY!==y0) window.scrollTo(0,y0);
  applyAnchor();
  if(inMain){ let f=fid?document.getElementById(fid):null;
    if(!f||f.disabled){ f=m.querySelector(".stage")||m.querySelector("article.note")||m.querySelector("section.pane"); if(f&&!f.hasAttribute("tabindex")) f.setAttribute("tabindex","-1") }
    if(f){ try{ f.focus({preventScroll:true}); if(f.id===fid&&sel&&f.setSelectionRange) f.setSelectionRange(sel[0],sel[1]) }catch(e){} } }
  releaseHeight(m);
}
let heightTok=0, scrollAnchor=null;
/* keep a chosen element at the same spot on screen; re-applied once images have settled */
function applyAnchor(){ if(!scrollAnchor) return; const n=document.querySelector(scrollAnchor.sel); if(n){ const d=n.getBoundingClientRect().top-scrollAnchor.top; if(Math.abs(d)>1) window.scrollBy(0,d) } }
function releaseHeight(m){
  const tok=++heightTok;
  const imgs=[...m.querySelectorAll("img")].filter(i=>!i.complete);
  const done=()=>{ if(tok!==heightTok) return; const y=window.scrollY; m.style.minHeight=""; if(window.scrollY!==y) window.scrollTo(0,y); applyAnchor(); scrollAnchor=null };
  if(!imgs.length){ requestAnimationFrame(done); return }
  let left=imgs.length; const one=()=>{ if(--left<=0) done() };
  imgs.forEach(i=>{ i.addEventListener("load",one,{once:true}); i.addEventListener("error",one,{once:true}) });
  setTimeout(done,2500);
}
// sessions belong to their tab; leaving a tab abandons a non-mock session view
const _go=go;
go=function(t){ if(sess){ const owner={cards:"cards",mcq:"mcq",sa:"short",mock:"mock",prob:"prob",drill:"prob",draw:"draw",gel:"draw"}[sess.kind]; if(owner!==t && !sess.exam && !(sess.kind==="mock"&&!sess.done)) sess=null } _go(t) };
restoreSession();
renderTabs(); try{ render() }catch(e){ sess=null; EX=null; clearResume(); render() } renderScratch(); connect();
})();
