import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
function makeElement(){return {innerHTML:'',textContent:'',disabled:false,dataset:{},classList:{add(){},remove(){}},focus(){},remove(){},scrollIntoView(){}};}
function load(saved){
 const elements=new Map();const storage=new Map(saved?[['jiyu-word-garden-v1',JSON.stringify(saved)]]:[]);
 const context=vm.createContext({console,Date,Intl,Math,JSON,Set,Map,Object,Array,Number,String,RegExp,setTimeout:()=>1,clearTimeout(){},window:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{createElement:()=>makeElement(),body:{appendChild:el=>elements.set('#'+el.id,el)},querySelector:s=>{if(!elements.has(s))elements.set(s,makeElement());return elements.get(s)},querySelectorAll:()=>[],addEventListener(){}}});
 for(const f of ['data.js','data-part2.js','data-owl.js','data-purple.js','data-red.js','data-mth.js','data-mth-extra.js','mth-scenes.js','data-looking.js','looking-pictures.js','motion.js','learning.js','app.js'])vm.runInContext(fs.readFileSync(new URL('../dist/'+f,import.meta.url),'utf8'),context);
 return {run:x=>vm.runInContext(x,context),elements};
}

const seed={schema:3,custom:[],edits:{},history:[{id:'old-adventure',date:'2026-12-01',ids:['ivy-0'],correct:1,total:1}],progress:{'ivy-0':{level:3,practices:8,views:24,due:'2027-01-01'},'owl3-0':{level:3,practices:6,views:12,due:'2027-01-01'},'vwp9-0':{level:3,practices:4,views:12,due:'2027-01-01'},'vwr12-9':{level:3,practices:4,views:12,due:'2027-01-01'}},settings:{size:35,rate:.8,auto:false},pausedSessions:{}};
let t=load(seed);
assert.equal(t.run('MTH_WORDS.length'),50);
assert.equal(t.run('groupWords("mth").length'),t.run('MTH_WORDS.length+MTH_MORE_WORDS.length'));
assert.equal(t.run('Learning.sets(MTH_WORDS).length'),2);
assert.equal(t.run('groupWords("ivy").length'),179);
assert.equal(t.run('groupWords("owl").length'),24);
assert.equal(t.run('groupWords("workshop").length'),140);
assert.equal(t.run('groupWords("workshop-red").length'),120);
t.run('actions.opengroup({dataset:{group:"mth"}})');
assert(t.elements.get('#app').innerHTML.includes('Open Book 1'));
t.run('actions.opencollection({dataset:{collection:"mth1"}})');
let book=t.elements.get('#app').innerHTML;
assert(book.includes('Dinosaurs Before Dark'));
assert(book.includes('Part 1')&&book.includes('Part 2'));assert(!book.includes('Play Chapter'));
assert(!book.includes('Play Unit'));
t.run('start()');assert.equal(t.run('state.session.ids.length'),25);assert(t.run('state.session.ids.every(id=>Number(id.split("-")[1])<25)'));
for(const collection of ["mth1","mth2"])for(let part=1;part<=2;part++){
 t=load(seed);const old=t.run('JSON.stringify(state.progress)');
 t.run(`launch(Learning.sets(allWords()).filter(s=>s.collection==="${collection}")[${part-1}].ids,"deck-${collection}-part${part}","Part ${part}")`);
 assert.equal(t.run('cardRounds(state.session)'),3);
 assert.equal(t.run('state.session.ids.length'),25);
 const front=t.run('flashBody(getWord(state.session.ids[0]),false)');assert(!front.includes('mth-picture')&&!front.includes('Synonyms'));
 const back=t.run('flashBody(getWord(state.session.ids[0]),true)');assert(back.includes('mth-picture')&&back.includes('Synonyms')&&back.includes('Antonyms'));
 t.run('next()');assert.equal(t.run('state.session.index'),0);
 t.run('actions.reveal();next();previousCard()');assert.equal(t.run('state.session.index'),0);
 t.run('restartCards()');for(let i=0;i<75;i++)t.run('actions.reveal();next()');
 assert.equal(t.run('state.session.stage'),'match');
 for(let b=0;b<5;b++){const ids=JSON.parse(t.run('JSON.stringify(batch(state.session))'));
 for(const id of ids)t.run(`pair("${id}","word",{classList:{add(){},remove(){}},disabled:false});pair("${id}","meaning",{classList:{add(){},remove(){}},disabled:false})`);
 t.run('actions.matchnext()');}assert.equal(t.run('state.session.stage'),'quiz');
 const first=t.run('state.session.ids[0]');
 // One mistake must produce tricky-word review as well as the normal first-try result.
 t.run('answer(state.session.ids[1],{classList:{add(){}},disabled:false})');
 assert(t.run(`Learning.tricky(prog("${first}"))`));
 for(let i=0;i<25;i++)t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
 assert(t.run('state.session.review'));
 assert.equal(t.run('state.session.stage'),'quiz');
 t.run('answer(quizIds(state.session)[0],{classList:{add(){}},disabled:false});quizNext()');
 assert.equal(t.run('state.session.stage'),'check');
 assert(t.run('checkData(getWord(checkIds(state.session)[0])).prompt.includes("___")'));
 for(let i=0;t.run('!!state.session')&&i<10;i++)t.run('checkAnswer(checkIds(state.session)[state.session.checkIndex],{classList:{add(){}},disabled:false});checkNext()');
 assert.equal(t.run('state.session'),null);assert.equal(t.run('state.history.at(-1).total'),25);assert.equal(t.run('state.history.at(-1).correct'),24);
 for(const id of Object.keys(seed.progress))assert.equal(t.run(`JSON.stringify(prog("${id}"))`),load(seed).run(`JSON.stringify(prog("${id}"))`));
 assert.equal(t.run('state.history[0].id'),'old-adventure');
 t.run(`launch(["${first}"],"mth-tricky","Tricky words")`);assert.equal(t.run('cardRounds(state.session)'),3);
 t.run('state.session.stage="quiz";state.session.quizIndex=0;renderSession()');assert.equal(t.run('state.session.options.length'),4);
}
t=load(seed);t.run('state.progress["mth1-0"]={...prog("mth1-0"),practices:1};');
assert.equal(t.run('groupOf(getWord("mth1-49"))'),'mth');
assert(t.run('MTH_WORDS.every(w=>w.check.prompt.includes("___")&&Array.isArray(w.synonyms)&&Array.isArray(w.antonyms))'));
for(let i=1;i<=5;i++)assert(fs.existsSync(new URL('../dist/mth/book1-sheet'+i+'.webp',import.meta.url)));
console.log('PASS: Magic Tree House Books 1 and 2, both with two 25-word parts, three card rounds, previous/restart, matching, meaning quizzes, story checks, tricky review and all legacy progress preserved.');

// Old chapter sessions and learned words stay available; new starts use a complete part.
t=load({...seed,session:{key:'adaptive-mth1',label:'Old chapter',ids:['mth1-0'],order:['mth1-0'],stage:'cards',round:1,index:0,revealed:false},progress:{...seed.progress,'mth1-0':{level:3,practices:6,views:18}}});
t.run('actions.opencollection({dataset:{collection:"mth1"}});start()');assert.equal(t.run('state.session.ids.length'),25);assert.equal(t.run('state.session.key'),'deck-mth1-part1');assert.equal(t.run('prog("mth1-0").practices'),6);assert(t.run('!!state.pausedSessions["adaptive-mth1"]'));
t.run('state.session=null;MTH_WORDS.slice(0,25).forEach(w=>state.progress[w.id]={...prog(w.id),practices:1});start()');assert.equal(t.run('state.session.key'),'deck-mth1-part2');assert.equal(t.run('state.session.ids[0]'),'mth1-25');
console.log('PASS: old chapter saves and per-word records are preserved; new starts use Part 1/2 and advance to Part 2 after Part 1.');

// Sheet 3 has a shorter fourth row: isolate colony and preserve the next girl's head.
t=load();const colonyArt=t.run('art(getWord("mth1-27"))');assert(colonyArt.includes('viewBox="514 923 508 271"'));assert(colonyArt.includes('clip-path="url(#mth-picture-crop-mth1-27)"'));const danglingArt=t.run('art(getWord("mth1-29"))');assert(danglingArt.includes('viewBox="514 1198 508 336"'));assert(!colonyArt.includes('background-size'));
console.log('PASS: colony excludes the next picture; dangling retains its complete top edge and all MTH pictures use clipped source rectangles.');

t=load(seed);
assert(t.run('new Set(allWords().map(w=>w.id)).size === allWords().length'));
assert(t.run('MTH_BOOKS.every(b=>Learning.sets(MTH_MORE_WORDS.filter(w=>w.bookNumber===b.number)).map(s=>s.ids.length).join()===b.parts.join())'));
assert(t.run('MTH_MORE_WORDS.every(w=>w.check.prompt.includes("___") && w.cardRounds===3)'));
assert(t.run('MTH_MORE_WORDS.filter(w=>w.bookNumber===2).every(w=>art(w).includes("mth-scene-crop-"))'));
console.log('PASS: every expanded book has two balanced parts, unique IDs, three picture-card rounds and sentence checks.');
