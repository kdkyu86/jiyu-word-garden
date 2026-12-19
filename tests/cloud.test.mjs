import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../dist/',import.meta.url);
const plain=v=>JSON.parse(JSON.stringify(v));
// In-memory stand-in for Supabase, following supabase/setup.sql (stale writes skipped, clocks clamped, rows per account).
const CODE='a'.repeat(40),OTHER='b'.repeat(40);
const cloud={rows:new Map(),families:{[CODE]:'family-a',[OTHER]:'family-b'},tick:Date.parse('2026-11-22T00:00:00Z'),offline:false,noTable:false,loseReply:false,pushes:0,beforePush:null};
let now=Date.parse('2026-11-22T00:00:00Z');
const reply=(status,body)=>({ok:status<300,status,json:async()=>plain(body)});
async function server(url,o={}){
 if(cloud.offline)throw TypeError('offline');
 const u=new URL(url);assert.equal(u.origin,'https://skoclulzzeankrtthrjm.supabase.co');assert(o.headers.apikey.startsWith('sb_publishable_'));
 assert.equal(o.method,'POST');assert.equal(u.search,'','The family code must never be in an address');
 const name=u.pathname.replace('/rest/v1/rpc/jiyu_word_garden_',''),b=JSON.parse(o.body);assert(['pull','push'].includes(name));
 if(cloud.noTable)return reply(404,{code:'PGRST202'});
 const family=cloud.families[b.p_code];if(!family)return reply(403,{code:'PT403'});
 if(name==='pull'){
  let rows=[...cloud.rows.values()].filter(r=>r.family===family&&(!b.p_since||Date.parse(r.updated_at)>=Date.parse(b.p_since)));
  rows.sort((a,c)=>(a.kind+'/'+a.item_id)<(c.kind+'/'+c.item_id)?-1:1);
  rows=rows.slice(b.p_skip,b.p_skip+500).map(({kind,item_id,changed_at,updated_at,data,deleted,device_id})=>b.p_heads?{kind,item_id,changed_at,updated_at}:{kind,item_id,changed_at,updated_at,data,deleted,device_id});
  return reply(200,{family,rows});
 }
 cloud.pushes++;if(cloud.beforePush){const f=cloud.beforePush;cloud.beforePush=null;f();}
 const out=[];assert(b.p_items.length<=500);
 for(const r of b.p_items){
  const k=family+'|'+r.kind+'/'+r.item_id,old=cloud.rows.get(k);const at=Math.min(r.changed_at,now);
  if(old&&at<old.changed_at)continue;
  const row={...plain(r),family,changed_at:at,updated_at:new Date(cloud.tick=Math.max(cloud.tick+1,now)).toISOString().replace('Z','123+00:00')};cloud.rows.set(k,row);out.push({kind:r.kind,item_id:r.item_id,changed_at:at});
 }
 if(cloud.loseReply){cloud.loseReply=false;throw TypeError('connection lost');}
 return reply(200,out);
}
function device(storage=new Map(),skew=0,open={}){
 const elements=new Map(),modals=new Map(),copied=[];
 const node=()=>({innerHTML:'',textContent:'',className:'',disabled:false,dataset:{},style:{},value:'',setAttribute(){},focus(){},blur(){},classList:{add(){},remove(){},toggle(){}},append(){},remove(){if(this.id)modals.delete(this.id)},querySelector(){return node()},querySelectorAll:()=>[],click(){},scrollIntoView(){}});
 const events={},location={origin:'https://kdkyu86.github.io',pathname:'/jiyu-word-garden/',search:'',hash:open.hash||''};
 const document={hidden:false,activeElement:null,
  querySelector:s=>{if(s==='.studyhead')return elements.get('#app')?.innerHTML.includes('studyhead')?node():null;if(s==='.result')return elements.get('#app')?.innerHTML.includes('class="result"')?node():null;if(s==='.modal')return modals.size?node():null;if(!elements.has(s))elements.set(s,node());return elements.get(s)},
  querySelectorAll:()=>[],getElementById:id=>modals.get(id)||null,createElement:()=>node(),body:{appendChild:n=>modals.set(n.id,n)},addEventListener(){}};
 class FakeDate extends Date{constructor(...a){a.length?super(...a):super(now+skew)}static now(){return now+skew}}
 const ctx=vm.createContext({console,Date:FakeDate,Intl,Math,JSON,Set,Map,Object,Array,Number,String,RegExp,Promise,URL,encodeURIComponent,setTimeout:()=>1,clearTimeout(){},setInterval(){},window:{addEventListener:(n,f)=>events[n]=f,scrollTo(){}},location,history:{replaceState:(a,c,to)=>{location.hash='';location.replaced=to}},navigator:{userAgent:open.agent||'Safari',clipboard:{writeText:async v=>{copied.push(v)}}},document,fetch:server,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>{if(storage.full&&k==='jiyu-word-garden-v1')throw Error('QuotaExceeded');storage.set(k,String(v))},removeItem:k=>storage.delete(k)}});
 for(const f of ['cloud-config.js','data.js','data-part2.js','data-owl.js','data-purple.js','data-red.js','data-mth.js','data-mth-extra.js','mth-scenes.js','data-looking.js','looking-pictures.js','motion.js','learning.js','app.js','cloud-sync.js'])vm.runInContext(fs.readFileSync(new URL(f,root),'utf8'),ctx);
 const run=s=>vm.runInContext(s,ctx);
 return {run,storage,modals,events,location,copied,toast:()=>elements.get('#toast')?.textContent||'',sync:()=>{now+=1000;return run('CloudSync.sync()')},json:s=>JSON.parse(run('JSON.stringify('+s+')')??'null'),html:()=>elements.get('#app')?.innerHTML||'',status:()=>run('CloudSync.peek().status'),
  async join(mode,code=CODE){now+=1000;await run(`CloudSync.join(${JSON.stringify(code)})`);if(run('!!CloudSync.peek().link')){assert(modals.has('cloudmodal'));await run(`CloudSync.finishLink(${JSON.stringify(mode)})`);}}};
}
const row=k=>cloud.rows.get('family-a|'+k);
const reset=()=>{cloud.rows.clear();cloud.offline=false;};
const step=d=>{now+=1000;d.run('actions.reveal();next()');};

// 1. Without the family link, nothing leaves the device.
let pad=device();assert.equal(pad.status(),'off');
pad.run('start()');step(pad);await pad.sync();assert.equal(cloud.rows.size,0);assert.equal(cloud.pushes,0);

// 2. A wrong link keeps everything local.
await assert.rejects(pad.run('CloudSync.join("c".repeat(40))'),e=>e.cloud==='relink');assert.equal(cloud.rows.size,0);assert.equal(pad.status(),'off');
cloud.noTable=true;await assert.rejects(pad.run(`CloudSync.join("${CODE}")`),e=>e.cloud==='setup');cloud.noTable=false;

// 3. The pad starts the family record; a new phone continues the same game.
await pad.join('start');assert.equal(pad.status(),'ok');assert.equal(row('game/adaptive').data.index,1);
const phone=device();await phone.join();
assert.equal(phone.status(),'ok');assert.equal(phone.run('state.pausedSessions.adaptive.index'),1);
assert(phone.html().includes('Continue saved adventure'),'Phone must offer to continue');
phone.run('start()');assert.equal(phone.run('state.session.index'),1);
assert.deepEqual(phone.json('state.progress'),pad.json('state.progress'));
step(phone);step(phone);assert.equal(await phone.sync(),true);

// 4. The pad, left open on the study screen, follows along without losing anything.
pad.run('renderSession()');
await pad.sync();assert.equal(pad.run('state.session.index'),3);assert(pad.html().includes('Word 4 / 35'));

// 5. Idle polling writes nothing.
let pushes=cloud.pushes;await pad.sync();await phone.sync();await pad.sync();assert.equal(cloud.pushes,pushes);

// 6. Offline learning is kept through a restart and sent later.
cloud.offline=true;step(pad);step(pad);assert.equal(await pad.sync(),false);assert.equal(pad.status(),'offline');
pad=device(pad.storage);await pad.sync();assert.equal(pad.run('state.session.index'),5);
cloud.offline=false;assert.equal(await pad.sync(),true);await phone.sync();assert.equal(phone.run('state.session.index'),5);

// 7. Different words learned on two offline devices are both kept.
cloud.offline=true;
now+=1000;pad.run('state.progress["ivy-60"]={...prog("ivy-60"),views:9};save()');
now+=1000;phone.run('state.progress["ivy2-60"]={...prog("ivy2-60"),views:4};save()');
cloud.offline=false;await pad.sync();await phone.sync();await pad.sync();
for(const d of [pad,phone]){assert.equal(d.run('prog("ivy-60").views'),9);assert.equal(d.run('prog("ivy2-60").views'),4);}

// 8. Same word on two devices: the latest change wins everywhere, whichever device connects first.
cloud.offline=true;
now+=1000;pad.run('state.progress["ivy-61"]={...prog("ivy-61"),views:1};save()');
now+=1000;phone.run('state.progress["ivy-61"]={...prog("ivy-61"),views:2};save()');
cloud.offline=false;await phone.sync();await pad.sync();await phone.sync();
assert.equal(pad.run('prog("ivy-61").views'),2);assert.equal(phone.run('prog("ivy-61").views'),2);
cloud.offline=true;
now+=1000;pad.run('state.progress["ivy-59"]={...prog("ivy-59"),views:1};save()');
now+=1000;phone.run('state.progress["ivy-59"]={...prog("ivy-59"),views:2};save()');
cloud.offline=false;await pad.sync();await phone.sync();await pad.sync();
assert.equal(pad.run('prog("ivy-59").views'),2);assert.equal(phone.run('prog("ivy-59").views'),2);
// A write that lands between our pull and push is not overwritten by an older change.
cloud.offline=true;now+=1000;pad.run('state.progress["ivy-62"]={...prog("ivy-62"),views:1};save()');cloud.offline=false;
cloud.beforePush=()=>{cloud.rows.set('family-a|progress/ivy-62',{family:'family-a',kind:'progress',item_id:'ivy-62',data:{level:0,due:'',misses:0,views:7},deleted:false,changed_at:now,device_id:'x',updated_at:new Date(cloud.tick=Math.max(cloud.tick+1,now)).toISOString()});};
await pad.sync();assert.equal(pad.run('prog("ivy-62").views'),7);assert.equal(row('progress/ivy-62').data.views,7);

// 9. A save whose reply is lost is not duplicated or undone.
cloud.loseReply=true;step(pad);const at=pad.run('state.session.index');assert.equal(await pad.sync(),false);assert.equal(await pad.sync(),true);
assert.equal(pad.run('state.session.index'),at);assert.equal(row('game/adaptive').data.index,at);await phone.sync();assert.equal(phone.run('state.session.index'),at);

// 10. Finishing on one device ends the game everywhere and shares the result once.
now+=1000;pad.run('state.session.stage="check";state.session.checkIds=[];finish()');assert.equal(await pad.sync(),true);
phone.run('renderSession()');await phone.sync();
assert.equal(phone.run('state.session'),null);assert.equal(phone.run('!!state.pausedSessions.adaptive'),false);assert.equal(phone.run('state.history.length'),1);
assert(!phone.html().includes('studyhead'));await phone.sync();await pad.sync();assert.equal(pad.run('state.history.length'),1);
assert.equal(row('game/adaptive').deleted,true);
// A new adventure under the same name works again.
now+=1000;phone.run('start()');await phone.sync();await pad.sync();assert.equal(row('game/adaptive').deleted,false);assert.equal(pad.run('state.pausedSessions.adaptive.index'),0);

// 11. Both devices move the same game: the later spot wins and the other child screen goes to Today.
pad.run('start()');await pad.sync();cloud.offline=true;step(phone);step(pad);step(pad);cloud.offline=false;
await pad.sync();phone.run('renderSession()');await phone.sync();assert.equal(phone.run('state.session.index'),2);assert(!phone.html().includes('studyhead'));

// 12. Added words (with pictures), edits and settings travel too.
now+=1000;pad.run('state.custom.push({id:"custom-5",word:"glow",meaning:"to shine softly",example:"Stars glow.",book:"",source:"x",note:"",image:"data:image/png;base64,AAAA",imageAlt:"a star",addedAt:new Date().toISOString()});state.edits["ivy-3"]={id:"ivy-3",word:"smash!",meaning:"m",example:"e"};state.settings.size=40;save()');
await pad.sync();await phone.sync();
assert.equal(phone.run('getWord("custom-5").image'),'data:image/png;base64,AAAA');assert.equal(phone.run('getWord("ivy-3").word'),'smash!');assert.equal(phone.run('state.settings.size'),40);

// 13. Unexpected rows never reach the screen or wipe good data.
const evil=(kind,id,data)=>cloud.rows.set('family-a|'+kind+'/'+id,{family:'family-a',kind,item_id:id,data,deleted:false,changed_at:now+500,device_id:'x',updated_at:new Date(cloud.tick=Math.max(cloud.tick+1,now)).toISOString()});
const before=phone.json('state');now+=1000;
evil('progress','ivy-60',{level:'<img>',due:''});evil('custom','custom-9"><b>',{id:'custom-9"><b>',word:'a',meaning:'b',example:'c'});evil('history','session-9',{id:'session-9',date:'2026-11-22',ids:[],total:'<b>',correct:0});evil('game','adaptive',{key:'adaptive',stage:'cards',ids:['nope'],order:['nope'],round:1,index:0});evil('settings','main',{size:1,rate:1,auto:false});
await phone.sync();assert.deepEqual(phone.json('state'),before);assert.equal(phone.status(),'ok');
now+=2000;phone.run('state.progress["ivy-60"]={...prog("ivy-60"),views:10};save()');assert.equal(await phone.sync(),true);assert.equal(row('progress/ivy-60').data.views,10);
phone.run('state.progress["ivy-60"]={...prog("ivy-60"),views:11};save()');evil('progress','ivy-60',{level:99});now+=1000;await phone.sync();assert.equal(row('progress/ivy-60').data.views,11,'Good data replaces a broken row');

// 14. Connecting a device that already has its own records.
reset();let a=device();now+=1000;a.run('state.progress["ivy-0"]={...prog("ivy-0"),views:3,practices:2,lastPractice:"2026-11-20",level:2,due:"2026-11-25"};state.history.push({date:"2026-11-20",id:"session-1",ids:["ivy-0"],total:1,correct:1});save()');await a.join('start');
const mk=()=>{const d=device();now+=1000;d.run('state.progress["ivy-0"]={...prog("ivy-0"),views:1,practices:1,lastPractice:"2026-11-18"};state.progress["ivy-1"]={...prog("ivy-1"),views:5,practices:1,lastPractice:"2026-11-19"};state.history.push({date:"2026-11-18",id:"session-0",ids:["ivy-0","ivy-1"],total:2,correct:1});save()');return d;};
const snapshot=JSON.stringify([...cloud.rows]);
let c=mk();now+=1000;await c.run(`CloudSync.join("${CODE}")`);c.run('actions.cloudcancel()');assert.equal(c.status(),'off');assert.equal(JSON.stringify([...cloud.rows]),snapshot,'Cancel changes nothing');assert.equal(c.run('prog("ivy-1").views'),5);
let load=mk();await load.join('load');
assert.equal(load.run('prog("ivy-1").views'),0);assert.equal(load.run('prog("ivy-0").practices'),2);assert.equal(load.run('state.history.length'),1);
assert.equal(JSON.parse(load.storage.get('jiyu-word-garden-before-link')).state.progress['ivy-1'].views,5,'Previous records stay recoverable');
await a.sync();assert.equal(a.run('prog("ivy-1").views'),0,'Loading must not change the family record');
let merge=mk();await merge.join('merge');await a.sync();
for(const d of [a,merge]){assert.equal(d.run('prog("ivy-0").practices'),2);assert.equal(d.run('prog("ivy-1").views'),5);assert.equal(d.run('state.history.map(h=>h.id).join()'),'session-0,session-1');}
await merge.sync();assert.equal(merge.status(),'ok');

// 15. A replaced link stops this device without losing work; the new link picks up where it left off.
function step2(d){now+=1000;d.run('state.progress["ivy-2"]={...prog("ivy-2"),views:prog("ivy-2").views+1};save()');}
step2(a);assert.equal(await a.sync(),true);
const NEW='d'.repeat(40);delete cloud.families[CODE];cloud.families[NEW]='family-a';
step2(a);assert.equal(await a.sync(),false);assert.equal(a.status(),'relink');assert(!a.storage.has('jiyu-word-garden-family'));
a=device(a.storage);assert.equal(a.status(),'left');step2(a);await a.join('',NEW);assert.equal(a.status(),'ok');assert.equal(row('progress/ivy-2').data.views,3);
delete cloud.families[NEW];cloud.families[CODE]='family-a';await a.sync();await a.join();assert.equal(a.status(),'ok');
cloud.offline=true;step2(a);await a.run('CloudSync.leave()');assert(a.storage.has('jiyu-word-garden-family'),'Unsaved learning is not disconnected');
cloud.offline=false;await a.run('CloudSync.leave()');assert.equal(a.status(),'left');assert.equal(a.run('prog("ivy-2").views'),4,'Disconnecting keeps this device’s records');assert(!a.storage.has('jiyu-word-garden-family'));

// 16. A partly lost browser copy is repaired from the family record, not deleted from it.
now+=3600e3;await merge.join();step2(merge);assert.equal(await merge.sync(),true);merge.storage.delete('jiyu-word-garden-v1');const total=cloud.rows.size;
let healed=device(merge.storage);assert.equal(healed.run('Object.keys(state.progress).length'),0);await healed.sync();
assert.equal(healed.run('prog("ivy-1").views'),5);assert.equal(healed.run('state.history.length'),2);assert.equal(cloud.rows.size,total);assert([...cloud.rows.values()].every(r=>!r.deleted||r.kind==='game'));

// 17. A full device keeps working in memory and never records a false position.
const full=device();await full.join();await a.join();step2(a);await a.sync();full.storage.full=true;const cursor=full.storage.get('jiyu-word-garden-cloud-meta');await full.sync();
assert.equal(full.run('prog("ivy-2").views'),a.run('prog("ivy-2").views'));assert.equal(full.storage.get('jiyu-word-garden-cloud-meta'),cursor);

// 18. A device with a fast clock cannot block the others.
const fast=device(new Map(),86400e3);await fast.join();fast.run('state.progress["ivy-5"]={...prog("ivy-5"),views:1};save()');await fast.sync();
await a.sync();now+=5000;a.run('state.progress["ivy-5"]={...prog("ivy-5"),views:2};save()');await a.sync();await fast.sync();assert.equal(fast.run('prog("ivy-5").views'),2);

// 19. More than one page of records.
for(let i=0;i<1200;i++)evil('history','session-9'+i,{id:'session-9'+i,date:'2026-11-21',ids:['ivy-0'],total:1,correct:1});
const many=device();await many.join();assert.equal(many.run('state.history.length'),1202);

// 20. Another family link sees nothing of this family.
const other=device();await other.join('start',OTHER);assert.equal(other.run('state.history.length'),0);

// 21. Importing an old backup no longer lowers a word's progress.
assert.equal(a.run('Learning.further({practices:3,lastPractice:"2026-11-20"},{practices:1,lastPractice:"2026-11-01"}).practices'),3);
// 22. Opening the link connects once, hides the code, and the device reopens by itself, even offline.
reset();let seed=device();now+=1000;step2(seed);await seed.join('start');
const settled=async d=>{for(let i=0;i<20;i++)await new Promise(r=>setImmediate(r));await d.sync();};
let tab=device(new Map(),0,{hash:'#family='+CODE});await settled(tab);
assert.equal(tab.status(),'ok');assert.equal(tab.run('prog("ivy-2").views'),1);assert.equal(tab.location.hash,'');assert.equal(tab.location.replaced,'/jiyu-word-garden/');
assert(!JSON.stringify(tab.json('state')).includes(CODE),'Backups must not contain the family code');assert(!tab.html().includes(CODE));tab.run('page="parent";render()');assert(!tab.html().includes(CODE),'The code is never shown on screen');
cloud.offline=true;tab=device(tab.storage);await tab.sync();assert.equal(tab.status(),'offline');assert(tab.html().includes('class="shell"'));assert.equal(tab.run('prog("ivy-2").views'),1);cloud.offline=false;
// Sharing from a connected device gives a working link.
tab.run('actions.cloudshare()');await settled(tab);assert.equal(tab.copied[0],'https://kdkyu86.github.io/jiyu-word-garden/#family='+CODE);
// Opening the same link again changes nothing; an open tab also accepts a link.
let writes=cloud.pushes;tab=device(tab.storage,0,{hash:'#family='+CODE});await settled(tab);assert.equal(cloud.pushes,writes);assert.equal(tab.status(),'ok');
let late=device();late.location.hash='#family='+CODE;late.events.hashchange();await settled(late);assert.equal(late.status(),'ok');
// A cut link and a link opened inside a chat app do not connect.
let cutLink=device(new Map(),0,{hash:'#family='+CODE.slice(0,30)});await settled(cutLink);assert.equal(cutLink.status(),'off');assert(cutLink.toast().includes('잘렸어요'));
let chat=device(new Map(),0,{hash:'#family='+CODE,agent:'Mozilla KAKAOTALK 10'});await settled(chat);assert.equal(chat.status(),'off');assert(chat.modals.has('cloudmodal'));assert(chat.location.hash,'Link stays so another browser can open it');
// Opened without internet: it connects later by itself.
cloud.offline=true;let later=device(new Map(),0,{hash:'#family='+CODE});await settled(later);assert.equal(later.status(),'off');cloud.offline=false;
later=device(later.storage);await settled(later);assert.equal(later.status(),'ok');assert(!later.storage.has('jiyu-word-garden-family-waiting'));
// A device with its own records can step back without losing them.
let prior=device();now+=1000;prior.run('state.progress["ivy-7"]={...prog("ivy-7"),views:2};save()');
await prior.run(`CloudSync.join("${CODE}")`);assert(prior.modals.has('cloudmodal'));prior.run('actions.cloudcancel()');assert.equal(prior.status(),'off');assert.equal(prior.run('prog("ivy-7").views'),2);
await prior.join('merge');assert.equal(prior.run('prog("ivy-7").views'),2);assert.equal(prior.run('prog("ivy-2").views'),1);
console.log('PASS: family link; opt-in sync; cross-device resume; live follow; offline recovery; per-word conflicts; lost replies; finished games; pictures and settings; hostile rows; load/merge/cancel; replaced link; self-repair; full storage; clock skew; paging; family isolation.');

// New looking-card progress, edits, and unfinished decks survive a device change.
reset();const lookPad=device();
lookPad.run('launch(WORDS_LOOKING.filter(w=>w.collection==="look3").map(w=>w.id),"deck-look3-0","From our reading");actions.reveal();next();state.edits["look2-0"]={id:"look2-0",word:"scan",meaning:"to search an area with your eyes",example:"I scan the crowd."};save()');
await lookPad.join('start');
const lookPhone=device();await lookPhone.join('load');
assert.equal(lookPhone.run('prog("look3-0").views'),1);
assert.equal(lookPhone.run('state.edits["look2-0"].meaning'),'to search an area with your eyes');
assert.equal(lookPhone.run('state.pausedSessions["deck-look3-0"].index'),1);
lookPhone.run('launch(WORDS_LOOKING.filter(w=>w.collection==="look3").map(w=>w.id),"deck-look3-0","From our reading")');
assert.equal(lookPhone.run('state.session.index'),1);
console.log('PASS: looking-card progress, edited meanings and partial topic decks sync across family devices.');

reset();const owlPad=device();
owlPad.run('launch(OWL_WORDS.map(w=>w.id),"deck-owl3-0","A Woodland Wedding");actions.reveal();next();state.edits["owl3-20"]={...getWord("owl3-20"),example:"A shiny sequin."};state.settings.owlWordplay={index:9,complete:true};save()');
await owlPad.join('start');const owlPhone=device();await owlPhone.join('load');
assert.equal(owlPhone.run('prog("owl3-0").views'),1);assert.equal(owlPhone.run('state.edits["owl3-20"].example'),'A shiny sequin.');assert.equal(owlPhone.run('state.pausedSessions["deck-owl3-0"].index'),1);assert.equal(owlPhone.run('state.settings.owlWordplay.complete'),true);
owlPhone.run('launch(OWL_WORDS.map(w=>w.id),"deck-owl3-0","A Woodland Wedding")');assert.equal(owlPhone.run('cardRounds(state.session)'),2);console.log('PASS: Owl progress, photo edits, partial decks and one-pass wordplay completion sync to a second device.');

reset();const navPad=device();navPad.run('launch(OWL_WORDS.map(w=>w.id),"deck-owl3-0","Owl");state.session.stage="quiz";state.session.quizIndex=3;restartCards();actions.reveal();next()');await navPad.join('start');const navPhone=device();await navPhone.join('load');navPhone.run('launch(OWL_WORDS.map(w=>w.id),"deck-owl3-0","Owl")');assert.equal(navPhone.run('state.session.index'),1);assert.equal(navPhone.run('state.session.cardReturnStage'),'quiz');assert.equal(navPhone.run('state.session.quizIndex'),3);assert.equal(navPhone.run('state.session.cardOrders[1].length'),24);console.log('PASS: restarted cards, saved round orders and quiz return position resume on another family device.');

reset();const purplePad=device();purplePad.run('launch(PURPLE_WORDS.filter(w=>w.unit===9).map(w=>w.id),"deck-vwp-unit9-0","Unit 9");actions.reveal();next();state.edits["vwp9-0"]={...getWord("vwp9-0"),synonyms:["quiet","peaceful"]};save()');await purplePad.join('start');const purplePhone=device();await purplePhone.join('load');assert.equal(purplePhone.run('prog("vwp9-0").views'),1);assert.equal(purplePhone.run('getWord("vwp9-0").synonyms.join(",")'),'quiet,peaceful');purplePhone.run('launch(PURPLE_WORDS.filter(w=>w.unit===9).map(w=>w.id),"deck-vwp-unit9-0","Unit 9")');assert.equal(purplePhone.run('state.session.index'),1);assert.equal(purplePhone.run('cardRounds(state.session)'),3);
console.log('PASS: Purple per-word progress, related words and partial unit resume survive cross-device synchronization.');

reset();const redPad=device();redPad.run('launch(RED_WORDS.filter(w=>w.unit===1).map(w=>w.id),"deck-vwr-unit1-0","Red Unit 1");actions.reveal();next();state.edits["vwr12-0"]={...getWord("vwr12-0"),example:"We argue about the game."};state.progress["vwr12-9"]={...prog("vwr12-9"),level:3,practices:4,misses:1,needsReview:true};save()');await redPad.join('start');const redPhone=device();await redPhone.join('load');assert.equal(redPhone.run('prog("vwr1-0").views'),1);assert.equal(redPhone.run('getWord("vwr12-0").example'),'We argue about the game.');assert.equal(redPhone.run('prog("vwr12-9").practices'),4);assert(redPhone.run('Learning.tricky(prog("vwr12-9"))'));redPhone.run('launch(RED_WORDS.filter(w=>w.unit===1).map(w=>w.id),"deck-vwr-unit1-0","Red Unit 1")');assert.equal(redPhone.run('state.session.index'),1);assert.equal(redPhone.run('cardRounds(state.session)'),3);
console.log('PASS: Red edited cards, first/last unit progress, tricky flags and partial lesson resume sync across family devices.');


reset();const mthPad=device();mthPad.run('launch(MTH_WORDS.filter(w=>w.chapter===1).map(w=>w.id),"deck-mth1-ch1","MTH Chapter 1");actions.reveal();next();state.edits["mth1-0"]={...getWord("mth1-0"),example:"We pretend to fly."};state.progress["mth1-49"]={...prog("mth1-49"),practices:4,level:3,misses:1,needsReview:true};save()');await mthPad.join('start');const mthPhone=device();await mthPhone.join('load');assert.equal(mthPhone.run('prog("mth1-0").views'),1);assert.equal(mthPhone.run('getWord("mth1-0").example'),'We pretend to fly.');assert.equal(mthPhone.run('prog("mth1-49").practices'),4);assert(mthPhone.run('Learning.tricky(prog("mth1-49"))'));mthPhone.run('launch(MTH_WORDS.filter(w=>w.chapter===1).map(w=>w.id),"deck-mth1-ch1","MTH Chapter 1")');assert.equal(mthPhone.run('state.session.index'),1);assert.equal(mthPhone.run('cardRounds(state.session)'),3);
console.log('PASS: MTH first/last word records, edits, tricky flags and partial chapter card position sync across family devices.');

reset();const partPad=device();partPad.run('actions.opencollection({dataset:{collection:"mth1"}});start();actions.reveal();next()');await partPad.join('start');const partPhone=device();await partPhone.join('load');partPhone.run('actions.opencollection({dataset:{collection:"mth1"}});start()');assert.equal(partPhone.run('state.session.key'),'deck-mth1-part1');assert.equal(partPhone.run('state.session.ids.length'),25);assert.equal(partPhone.run('state.session.index'),1);assert.equal(partPhone.run('cardRounds(state.session)'),3);
console.log('PASS: MTH 25-word Part 1 saves and resumes across devices.');
