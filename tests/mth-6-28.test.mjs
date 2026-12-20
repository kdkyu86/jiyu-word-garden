// Magic Tree House Books 6–28: data, recovered pictures, full lessons and saved progress.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const dist=new URL('../dist/',import.meta.url);
function makeElement(){return {innerHTML:'',textContent:'',disabled:false,dataset:{},classList:{add(){},remove(){}},focus(){},remove(){},scrollIntoView(){}};}
function load(saved){
 const elements=new Map(),storage=new Map(saved?[['jiyu-word-garden-v1',JSON.stringify(saved)]]:[]);
 const context=vm.createContext({console,Date,Intl,Math,JSON,Set,Map,Object,Array,Number,String,RegExp,setTimeout:()=>1,clearTimeout(){},window:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{createElement:()=>makeElement(),body:{appendChild:el=>elements.set('#'+el.id,el)},querySelector:s=>{if(!elements.has(s))elements.set(s,makeElement());return elements.get(s)},querySelectorAll:()=>[],addEventListener(){}}});
 for(const f of ['data.js','data-part2.js','data-owl.js','data-purple.js','data-red.js','data-mth.js','data-mth-extra.js','mth-scenes.js','data-looking.js','looking-pictures.js','motion.js','learning.js','app.js'])vm.runInContext(fs.readFileSync(new URL(f,dist),'utf8'),context);
 return {run:x=>vm.runInContext(x,context),json:x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',context)),elements};
}
let t=load();
const books=t.json('MTH_BOOKS'),more=t.json('MTH_MORE_WORDS'),first=t.json('MTH_WORDS'),scenes=t.json('MTH_SCENES');
assert.deepEqual(books.map(b=>b.number),Array.from({length:27},(_,i)=>i+2));
assert.equal(first.length+more.length,1400);
assert.equal(t.run('groupWords("mth").length'),1400);
const ids=new Set();
const replacementPictures=new Map([
 ['mth11-43','assets/pierce.webp'],
 ['mth16-48','assets/character.webp'],
 ['mth19-8','assets/flip.webp'],
]);
for(const b of books){
 const words=more.filter(w=>w.bookNumber===b.number);
 assert.equal(words.length,50,'Book '+b.number);
 assert.deepEqual([1,2].map(p=>words.filter(w=>w.part===p).length),[25,25]);
 words.forEach((w,i)=>{assert.equal(w.id,'mth'+b.number+'-'+i);assert.equal(w.collection,'mth'+b.number);assert.equal(w.part,i<25?1:2);});
}
for(const w of more){
 assert(!ids.has(w.id));ids.add(w.id);
 assert(w.word&&w.meaning&&w.example,w.id);
 assert(Array.isArray(w.synonyms)&&Array.isArray(w.antonyms),w.id);
 assert(w.check.prompt.includes('___')&&w.example.includes(w.check.form),w.id);
 if(w.bookNumber>5)assert(!new RegExp('(?<![A-Za-z])'+w.check.form+'(?![A-Za-z])','i').test(w.check.prompt),w.id+' gives its answer away');
 assert(fs.existsSync(new URL(w.pictureAtlas,dist)),w.id+' picture');
 const art=t.run('art(getWord('+JSON.stringify(w.id)+'))');
 const replacement=replacementPictures.get(w.id);
 if(replacement){
  assert.equal(w.image,replacement,w.id);
  assert(fs.existsSync(new URL(replacement,dist)),w.id+' replacement picture');
  assert(art.includes('src="'+replacement+'"'),w.id);
  assert(!art.includes('class="mth-picture'),w.id+' still renders its sheet');
 }else{
  assert(!w.image,w.id+' unexpectedly uses a standalone picture');
  assert(art.includes('class="mth-picture'),w.id);
 }
}
// Every crop is inside its sheet and never overlaps a neighbouring picture.
for(const [name,s] of Object.entries(scenes)){
 const n=s.boxes.length;assert(n===10||name==='mth/scenes-090.webp');
 s.boxes.forEach(([x,y,w,h],i)=>{assert(x>=0&&y>=0&&w>400&&h>250&&x+w<=s.width&&y+h<=s.height,name+' '+i);
  s.boxes.slice(i+1).forEach(([a,b,c,d])=>assert(x+w<=a||a+c<=x||y+h<=b||b+d<=y,name+' overlap'));});
}
// Recovered anchor: sheet 87 was recorded by the original work session.
const at=(sheet,i)=>more.filter(w=>w.pictureAtlas==='mth/scenes-'+sheet+'.webp'&&w.pictureIndex===i).map(w=>w.word);
['barefoot','gooey','hut','tapa','taro','chore','whack','paradise','surfboard','paddle'].forEach((w,i)=>assert(at('087',i).includes(w)));
assert(at('019',9).includes('beside'));
for(const [id,sheet,index] of [
 ['mth16-5','041',9],
 ['mth7-8','025',4],
 ['mth22-29','025',4],
 ['mth24-45','025',4],
 ['mth27-20','084',4],
]){
 const w=more.find(w=>w.id===id);
 assert.equal(w.pictureAtlas,'mth/scenes-'+sheet+'.webp',id);
 assert.equal(w.pictureIndex,index,id);
 assert(!w.image,id);
}
// Play every part of every new book from the first card to the final check.
const seed={schema:3,custom:[],edits:{},history:[{id:'old',date:'2026-12-01',ids:['ivy-0'],correct:1,total:1}],progress:Object.fromEntries(['ivy-0','owl3-0','vwp9-0','vwr12-9','mth1-0','mth3-7','mth5-49'].map(id=>[id,{level:3,practices:6,views:20,due:'2027-01-01'}])),settings:{size:35,rate:.8,auto:false},pausedSessions:{}};
for(const b of books.filter(b=>b.number>5))for(const part of [1,2]){
 t=load(seed);const before=t.json('Object.fromEntries('+JSON.stringify(Object.keys(seed.progress))+'.map(id=>[id,prog(id)]))');
 t.run(`launch(Learning.sets(allWords()).filter(s=>s.collection==="mth${b.number}")[${part-1}].ids,"deck-mth${b.number}-part${part}","Part ${part}")`);
 assert.equal(t.run('state.session.ids.length'),25);
 for(let i=0;i<75;i++)t.run('actions.reveal();next()');
 assert.equal(t.run('state.session.stage'),'match');
 for(let k=0;k<5;k++){for(const id of t.json('batch(state.session)'))t.run(`pair("${id}","word",{classList:{add(){},remove(){}},disabled:false});pair("${id}","meaning",{classList:{add(){},remove(){}},disabled:false})`);t.run('actions.matchnext()');}
 assert.equal(t.run('state.session.stage'),'quiz');
 for(let i=0;i<25;i++){
  const o=t.json('state.session.options.map(id=>({w:getWord(id).word.toLowerCase(),m:getWord(id).meaning}))');
  assert.equal(o.length,4);assert.equal(new Set(o.map(x=>x.w)).size,4,'repeated word in choices');assert.equal(new Set(o.map(x=>x.m)).size,4);
  t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
 }
 assert.equal(t.run('state.session.stage'),'check');
 for(let i=0;t.run('!!state.session')&&i<10;i++)t.run('checkAnswer(checkIds(state.session)[state.session.checkIndex],{classList:{add(){}},disabled:false});checkNext()');
 assert.equal(t.run('state.session'),null);assert.equal(t.run('state.history.at(-1).total'),25);assert.equal(t.run('state.history.length'),2);
 assert.deepEqual(t.json('Object.fromEntries('+JSON.stringify(Object.keys(seed.progress))+'.map(id=>[id,prog(id)]))'),before);
}
console.log('PASS: MTH Books 6–28, 46 complete lessons, 1,400 words in total, every picture inside its own crop, saved progress untouched.');
