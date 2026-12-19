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
let t=load({progress:{},custom:[],edits:{},history:[{date:'2026-11-19',ids:['ivy-0'],correct:1,total:1}],settings:{size:6,rate:.8,auto:false},session:null});
assert.equal(t.run('state.settings.size'),35,'Existing six-word defaults must upgrade');
assert.equal(t.run('state.history.length'),1,'Existing records must survive migration');
assert.equal(t.run('Learning.sets(allWords(),30).filter(s=>!(s.collection.startsWith("mth")&&s.collection!=="mth1")).map(s=>s.ids.length).join(",")'),'32,31,39,39,38,13,7,10,24,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,25,25');
t.run('start()');
assert.equal(t.run('state.session.ids.length'),35);
let front=t.run('flashBody(getWord("ivy-0"),false)');
assert(!front.includes('sprite')&&!front.includes('She zipped')&&!front.includes('to move around'),'Front must not reveal any picture, definition, or example');
let back=t.run('flashBody(getWord("ivy-0"),true)');
assert(back.includes('sprite')&&back.includes('She zipped')&&back.includes('to move around'),'Back must contain picture, meaning, and sentence');
t.run('next()');assert.equal(t.run('state.session.index'),0,'Cannot skip an unseen back');
t.run('actions.reveal();next();launch(allWords().slice(30,60).map(w=>w.id),"set-1","Set 2")');
assert.equal(t.run('state.pausedSessions.adaptive.index'),1,'Switching sets must preserve unfinished work');
t.run('launch(planned().map(w=>w.id),"adaptive","Your next 35")');
assert.equal(t.run('state.session.index'),1,'Switching back must resume');
t=load();t.run('launch(WORDS.slice(0,35).map(w=>w.id),"test","35-word adventure")');
for(let i=0;i<105;i++){
 assert.equal(t.run('state.session.stage'),'cards');
 t.run('actions.reveal();next()');
}
assert.equal(t.run('state.session.stage'),'match');
assert.equal(t.run('prog("ivy-0").views'),3);
for(let group=0;group<7;group++){
 const ids=JSON.parse(t.run('JSON.stringify(batch(state.session))'));assert.equal(ids.length,5);
 for(const id of ids)t.run('pair('+JSON.stringify(id)+',"word",'+
  '({classList:{add(){},remove(){}},disabled:false}));pair('+JSON.stringify(id)+',"meaning",({classList:{add(){},remove(){}},disabled:false}))');
 t.run('actions.matchnext()');
}
assert.equal(t.run('state.session.stage'),'quiz');
assert.equal(t.run('state.session.matched.length'),35);
for(let i=0;i<35;i++){
 if(i===0)t.run('answer(state.session.ids[1],{classList:{add(){}},disabled:false})');
 t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
}
assert.equal(t.run('state.session.review'),true,'First wrong answer must trigger another round');
t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
assert.equal(t.run('state.session.stage'),'check','Quiz must lead to short checks');
assert.equal(t.run('state.session.checkIds.length'),5);
const checked=t.run('state.session.checkIds[0]');
t.run('checkAnswer(state.session.options.find(x=>x!==checkIds(state.session)[0]),{classList:{add(){}},disabled:false})');
for(let guard=0;t.run('!!state.session')&&guard<20;guard++)t.run('checkAnswer(checkIds(state.session)[state.session.checkIndex],{classList:{add(){}},disabled:false});checkNext()');
assert.equal(t.run('state.session'),null);
assert.equal(t.run('state.history[0].correct'),34,'Retries must not inflate first-answer accuracy');
assert.equal(t.run('state.history[0].checkCorrect'),4);
assert.equal(t.run('state.history[0].checkTotal'),5);
assert.equal(t.run('Learning.accuracy(state.history)'),97);
assert(t.run('Learning.tricky(prog("ivy-0"))'));
assert.equal(t.run('planned()[0].id'),'ivy-0','Tricky word must return to top of recalculated plan');
assert.equal(t.run('prog("ivy-0").due'),t.run('Learning.nextDate(day(),0,true)'));
assert.equal(t.run('prog("ivy-1").attempts'),1);
assert.equal(t.run('prog("ivy-1").correct'),1);
// New entries automatically join the next list when they have priority over future reviews.
t.run('state.custom.push({id:"custom-123",word:"glow",meaning:"to shine softly",example:"The stars glow.",addedAt:new Date().toISOString()})');
t.run("activeGroup='everyday'");assert(t.run('planned().some(w=>w.id==="custom-123")'));t.run("activeGroup='ivy'");
assert.equal(t.run('Learning.sets(allWords(),30).filter(s=>!(s.collection.startsWith("mth")&&s.collection!=="mth1")).map(s=>s.ids.length).join(",")'),'32,31,39,39,38,13,7,10,24,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,25,25,1');
assert.equal(t.run('CHECK_PROMPTS.length'),63);
assert.equal(t.run('WORDS.length'),209);
assert.equal(t.run('WORDS_PART2.length'),116);
assert.equal(t.run('new Set(WORDS.map(w=>w.id)).size'),209);
assert(t.run('Learning.sets(WORDS).filter(s=>!s.topic).every(s=>s.ids.length>=30&&s.ids.length<=40)'));
assert(t.run('art(getWord("ivy2-0")).includes("atlas-part2-a.png")'));
assert(t.run('art(getWord("ivy2-64")).includes("atlas-part2-b.png")'));
assert(t.run('flashBody(getWord("ivy2-85"),true).includes("Play motion")'));
assert(!t.run('flashBody(getWord("ivy2-85"),false).includes("motion-guide")'));
assert.equal(t.run('checkData(getWord("ivy2-96")).form'),'match');
t.run('state.edits["ivy2-96"]={word:"greeting",meaning:"a word you say when you meet someone"}');
assert.equal(t.run('checkData(getWord("ivy2-96")).reverse'),true,'Edited cards must not get an outdated sentence check');
assert.equal(t.run('getWord("ivy2-40").word'),'Fester');
assert(t.run('getWord("ivy2-40").meaning.includes("name of the dog")'));
assert.equal(t.run('getWord("ivy2-110").word'),'clobber');
assert.equal(t.run('getWord("ivy2-115").word'),'situation');
// Words finished before are shown once; only new words repeat.
t=load();t.run('for(const w of WORDS.slice(0,30))state.progress[w.id]={...prog(w.id),practices:1,level:1,lastPractice:"2026-11-21",due:day()};launch(WORDS.slice(0,30).map(w=>w.id),"known","Known")');
assert(t.run('cardRounds(state.session)')===1&&!t.elements.get('#app').innerHTML.includes('of 3'));
for(let i=0;i<30;i++){assert.equal(t.run('state.session.stage'),'cards');t.run('actions.reveal();next()');}
assert.equal(t.run('state.session.stage'),'match','Known words need one look only');assert.equal(t.run('prog("ivy-0").views'),1);
t.run('launch(WORDS.slice(28,38).map(w=>w.id),"mixed","Mixed")');let looks=0;
while(t.run('state.session.stage')==='cards'){t.run('actions.reveal();next()');assert(++looks<=26);}
assert.equal(looks,26,'10 words once, then 8 new words twice more');
assert.equal(t.run('prog("ivy-28").views'),2);assert.equal(t.run('prog("ivy-37").views'),3);
assert.equal(t.run('state.session.order.length'),10);assert(t.run('validImportedSession(state.session)'));
// A saved game from before this change keeps its place and never points past the last card.
t.run('state.session={...newSession(WORDS.slice(0,30).map(w=>w.id),"old","Old"),round:2,index:20};delete state.session.fresh;renderSession()');
assert.equal(t.run('state.session.stage'),'match');
t.run('state.session={...newSession(WORDS.slice(100,130).map(w=>w.id),"old2","Old"),round:2,index:20};delete state.session.fresh;renderSession()');
assert.equal(t.run('state.session.stage+state.session.round+state.session.index'),'cards220');
console.log('PASS: old-data migration; balanced 32/31/39/39/38 sets; front/back isolation; set resume; 105 card looks; 35 matches; first-try scoring; five checks with retries; review reprioritization; new-word planning.');

// Every new topic deck completes the existing cards -> match -> quiz -> story-check path.
for(const collection of ['look1','look2','look3']){
 t=load();
 const set=JSON.parse(t.run('JSON.stringify(Learning.sets(WORDS).find(s=>s.collection==='+JSON.stringify(collection)+'))'));
 t.run('launch('+JSON.stringify(set.ids)+','+JSON.stringify(set.key)+','+JSON.stringify(set.label)+')');
 for(const id of set.ids){
  const front=t.run('flashBody(getWord('+JSON.stringify(id)+'),false)');
  const back=t.run('flashBody(getWord('+JSON.stringify(id)+'),true)');
  assert(!front.includes('looking-picture')&&!front.includes('MEANING'));
  assert(back.includes('looking-picture')&&!back.includes('motion-guide')&&!back.includes('Play motion'));
  assert(!/[가-힣]/.test(t.run('getWord('+JSON.stringify(id)+').meaning')));
  assert(t.run('checkData(getWord('+JSON.stringify(id)+')).prompt.includes("___")'));
 }
 for(let i=0;i<set.ids.length*3;i++)t.run('actions.reveal();next()');
 assert.equal(t.run('state.session.stage'),'match');
 while(t.run('state.session.stage')==='match'){
  const ids=JSON.parse(t.run('JSON.stringify(batch(state.session))'));
  for(const id of ids)t.run('pair('+JSON.stringify(id)+',"word",({classList:{add(){},remove(){}}}));pair('+JSON.stringify(id)+',"meaning",({classList:{add(){},remove(){}}}))');
  t.run('actions.matchnext()');
 }
 for(let i=0;i<set.ids.length;i++)t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
 assert.equal(t.run('state.session.stage'),'check');
 for(let i=0;i<5;i++)t.run('checkAnswer(checkIds(state.session)[state.session.checkIndex],{classList:{add(){}},disabled:false});checkNext()');
 assert.equal(t.run('state.session'),null);
 assert.equal(t.run('state.history[0].correct'),set.ids.length);
 assert.equal(t.run('state.history[0].checkCorrect'),5);
 assert.equal(t.run('prog('+JSON.stringify(set.ids[0])+').views'),3);
 t.run('launch('+JSON.stringify(set.ids)+','+JSON.stringify(set.key)+','+JSON.stringify(set.label)+')');
 assert.equal(t.run('cardRounds(state.session)'),1);
}
t=load();
assert(t.run('tooSimilar(getWord("look1-4"),getWord("look1-5"))'),'Peek and peep must not be competing quiz answers');
assert(t.run('tooSimilar(getWord("look1-7"),getWord("look3-1"))'),'Repeated words must not compete');
t.run('state.edits["look1-0"]={word:"hear",meaning:"to get sounds with your ears"}');
assert.equal(t.run('checkData(getWord("look1-0")).reverse'),true);
console.log('PASS: three looking decks; all 30 English cards; main-picture animation only; full 13/7/10 learning journeys; repeat review; equivalent-answer filtering; edited-card checks.');

// Book groups stay separate, and Owl Diaries has exactly two card rounds.
t=load();
assert.equal(t.run('OWL_WORDS.length'),24);
assert.equal(t.run('OWL_WORDPLAY.length'),10);
assert(t.run('groupWords("ivy").every(w=>w.id.startsWith("ivy"))'));
t.run('activeGroup="owl";start()');
assert(t.run('state.session.ids.every(id=>id.startsWith("owl3-"))'));
assert.equal(t.run('cardRounds(state.session)'),2);
for(let i=0;i<48;i++)t.run('actions.reveal();next()');
assert.equal(t.run('state.session.stage'),'match');
assert.equal(t.run('prog("owl3-0").views'),2);
for(const id of ['owl3-16','owl3-20','owl3-23']){
 assert(t.run('getWord('+JSON.stringify(id)+').pictureQuiz'));
 const html=t.run('matchButton('+JSON.stringify(id)+',"meaning",state.session)');
 assert(html.includes('<img'));
 assert(!html.includes(t.run('getWord('+JSON.stringify(id)+').meaning')));
 t.run('state.session.stage="quiz";state.session.ids=['+JSON.stringify(id)+'];state.session.quizIndex=0;state.session.options=null;renderQuiz(state.session)');
 const quiz=t.elements.get('#app').innerHTML;
 assert.equal((quiz.match(/class="answer"/g)||[]).length,4);
 assert.equal((quiz.match(/<img/g)||[]).length,3);assert(quiz.includes('assets/owlatlas.webp'));
 assert(t.run('checkData(getWord('+JSON.stringify(id)+')).picture'));
}
const oldHistory=t.run('state.history.length');
t.run('wordplay()');
for(let i=0;i<10;i++)t.run('actions.wordplaynext()');
assert(t.run('state.settings.owlWordplay.complete'));
assert.equal(t.run('state.history.length'),oldHistory);
assert(t.elements.get('#app').innerHTML.includes('No quiz. Come back anytime.'));
assert(t.elements.get('#app').innerHTML.includes('data-a="wordplaynext"'));assert.equal(t.run('wordplayIndex'),0);
console.log('PASS: separate book/topic groups; Owl 24 words, 48 card views; image matching/quiz/check; 10 replayable wordplay discoveries without test or scoring.');

// Loading the new catalog must preserve previously blooming Ivy and looking words.
const saved={schema:3,progress:{'ivy-0':{level:3,due:'2026-12-10',practices:3,views:9},'look1-0':{level:4,due:'2026-12-20',practices:4,views:10}},custom:[],edits:{},history:[{date:'2026-12-01',ids:['ivy-0'],total:1,correct:1}],settings:{size:35,rate:.8,auto:false}};
t=load(saved);assert.equal(t.run('mastered()'),2);assert.deepEqual(JSON.parse(t.run('JSON.stringify(state.progress)')),saved.progress);assert.equal(t.run('groupWords("everyday").length'),30);assert.equal(t.run('groupWords("ivy").length'),179);console.log('PASS: saved Blooming levels and completed records stay unchanged with the expanded catalog.');

// Garden growth uses completed adventures, independently of calendar-based review scheduling.
const gardenSaved={schema:3,progress:{'ivy-0':{level:1,practices:8,views:16,misses:0,due:'2026-12-10',lastSuccess:'2026-12-06'},'ivy-1':{level:0,practices:6,views:12,misses:1,needsReview:true,due:'2026-12-07'},'ivy-2':{level:0,practices:3,views:6},'ivy-3':{level:1,practices:2,views:4},'look1-0':{level:0,practices:0,views:0}},custom:[],edits:{},history:[],settings:{size:35,rate:.8,auto:false}};
t=load(gardenSaved);
assert.equal(t.run('mastered()'),3);
assert.equal(t.run('Learning.growth(prog("ivy-0"))'),5);
assert.equal(t.run('Learning.growth(prog("ivy-1"))'),5);
assert.equal(t.run('Learning.growth(prog("ivy-2"))'),3);
assert.equal(t.run('Learning.growth(prog("ivy-3"))'),2);
assert.equal(t.run('Learning.growth(prog("look1-0"))'),0);
t.run('gardenPage()');
let html=t.elements.get('#app').innerHTML;
assert(html.includes('Blooming after 3 completed adventures'));
assert(html.includes('data-id="ivy-0"><b>🌻</b>'));
assert(html.includes('data-id="ivy-1"><b>🌻</b>'));
assert(html.includes('data-id="ivy-2"><b>🌼</b>'));
assert(html.includes('data-id="look1-0"><b>○</b>'));
t.run('filter="blooming";wordsPage()');html=t.elements.get('#app').innerHTML;
assert(html.includes('data-id="ivy-0"')&&html.includes('data-id="ivy-1"')&&html.includes('data-id="ivy-2"'));
assert(!html.includes('data-id="ivy-3"')&&!html.includes('data-id="look1-0"'));
assert(t.run('parentProgress()').includes('Blooming · 복습 필요'));
assert.deepEqual(JSON.parse(t.run('JSON.stringify(state.progress)')),gardenSaved.progress,'Displaying flowers must not rewrite review levels, due dates, or saved learning records');
console.log('PASS: 3/6/8 completed adventures bloom, unstarted words stay new, all screens agree, and review records remain unchanged.');

// Every Owl card uses a story scene or one of the supplied reference images, never emoji art.
t=load();
for(const w of JSON.parse(t.run('JSON.stringify(OWL_WORDS)'))){
 const back=t.run('flashBody(getWord('+JSON.stringify(w.id)+'),true)');
 assert(!back.includes('owl-visual'));
 if(w.pictureQuiz){
  const filename={sequin:'sequin.webp',banner:'banner.jpg',garlands:'garlands.jpg'}[w.word];
  assert.equal(w.image,'assets/'+filename);
  assert(back.includes(w.image));
  const match=t.run('matchButton('+JSON.stringify(w.id)+',"meaning",{matched:[]})');
  assert(match.includes(w.image),'Matching must reuse the supplied image for '+w.word);
  t.run('state.session=newSession(['+JSON.stringify(w.id)+'],"picture-test","Picture test");state.session.stage="quiz";renderQuiz(state.session)');
  assert(t.elements.get('#app').innerHTML.includes(w.image),'Quiz must include the same supplied image');
 }else{
  assert(back.includes('assets/owlatlas.webp'));
  assert(back.includes('background-size:500% 500%'));
 }
}
console.log('PASS: all 24 Owl cards have scene artwork or family-supplied photos; flashcards, matching and quizzes use the same three reference images.');

t=load();t.run('state.edits["owl3-20"]={image:"assets/sequin.jpg"}');assert(t.run('flashBody(getWord("owl3-20"),true)').includes('assets/sequin.webp'));console.log('PASS: saved references to the old bundled pictures also resolve to the replacement artwork.');

// Parents can browse without consuming study cards, and children can move back across rounds.
t=load();t.run('launch(OWL_WORDS.map(w=>w.id),"deck-owl3-0","Owl")');
for(let i=0;i<24;i++)t.run('actions.reveal();next()');
assert.equal(t.run('state.session.round'),2);const firstInRoundTwo=t.run('state.session.order[0]');
t.run('actions.prev()');assert.equal(t.run('state.session.round'),1);assert.equal(t.run('state.session.index'),23);
t.run('actions.reveal();next()');assert.equal(t.run('state.session.round'),2);assert.equal(t.run('state.session.order[0]'),firstInRoundTwo,'Going back must not reshuffle round two');
t.run('actions.reveal();next();actions.prev()');assert.equal(t.run('state.session.index'),0);
const beforePreview=t.run('JSON.stringify(state)');
t.run('openWord(state.session.ids[0],state.session.ids);actions.reveal();actions.browsenext();actions.reveal();actions.flipfront();actions.browseprev();actions.closemodal()');
assert.equal(t.run('JSON.stringify(state)'),beforePreview,'Preview must not change views, study position, results or Blooming');
t.run('state.session.stage="match";state.session.matched=[state.session.ids[0]];restartCards()');
assert.equal(t.run('state.session.stage'),'cards');assert.equal(t.run('state.session.round'),1);assert.equal(t.run('state.session.index'),0);assert.equal(t.run('state.session.matched.length'),1);
for(let i=0;i<48;i++)t.run('actions.reveal();next()');
assert.equal(t.run('state.session.stage'),'match');assert.equal(t.run('state.history.length'),0);assert.equal(t.run('prog("owl3-0").practices'),0);
t.run('state.session.stage="quiz";state.session.quizIndex=3;state.session.quizAnswers={"owl3-0":true};restartCards()');
for(let i=0;i<48;i++)t.run('actions.reveal();next()');
assert.equal(t.run('state.session.stage'),'quiz');assert.equal(t.run('state.session.quizIndex'),3);assert(t.run('state.session.quizAnswers["owl3-0"]'));
console.log('PASS: Previous crosses rounds without reshuffling; preview changes no progress; cards restart from matching or quiz and preserve test results.');

// Already completed wordplay remains open for unrestricted browsing and replay.
t=load({schema:3,progress:{'ivy-0':{level:3,practices:4}},custom:[],edits:{},history:[],settings:{size:35,rate:.8,auto:false,owlWordplay:{index:9,complete:true}}});
const learned=t.run('JSON.stringify({progress:state.progress,history:state.history,session:state.session})');
t.run('wordplay()');assert.equal(t.run('wordplayIndex'),0);assert(t.elements.get('#app').innerHTML.includes('owlifornia'));
t.run('actions.wordplaynext()');assert.equal(t.run('wordplayIndex'),1);
t.run('actions.wordplayprev()');assert.equal(t.run('wordplayIndex'),0);
t.run('actions.wordplayjump({dataset:{index:"8"}})');assert.equal(t.run('wordplayIndex'),8);assert(t.elements.get('#app').innerHTML.includes('wing-credible'));
t.run('actions.wordplaynext()');assert.equal(t.run('wordplayIndex'),9);assert(t.elements.get('#app').innerHTML.includes('Back to the first word'));
t.run('actions.wordplaynext()');assert.equal(t.run('wordplayIndex'),0);assert(t.run('state.settings.owlWordplay.complete'));
t.run('actions.wordplaynext();actions.wordplayfirst()');assert.equal(t.run('wordplayIndex'),0);
assert.equal(t.run('JSON.stringify({progress:state.progress,history:state.history,session:state.session})'),learned);
console.log('PASS: completed wordplay reopens; previous/next, direct word selection and unlimited replay work without quizzes or learning-record changes.');

// Tricky review is accessible from the dashboard and still tests a single target with real distractors.
t=load({schema:3,progress:{'owl3-9':{level:0,due:'2026-12-06',practices:1,misses:1,needsReview:true}},custom:[],edits:{},history:[],settings:{size:35,rate:.8,auto:false}});
assert.equal(t.run('getWord("owl3-9").word'),'suggestion');
assert(t.elements.get('#app').innerHTML.includes('data-page="tricky"'));
assert(t.elements.get('#app').innerHTML.includes('Practice tricky words'));
t.run('trickyPage()');let trickyHTML=t.elements.get('#app').innerHTML;assert(trickyHTML.includes('suggestion'));assert(trickyHTML.includes('Owl Diaries #3'));
t.run('actions.reviewlist()');assert.equal(t.run('state.session.ids.join(",")'),'owl3-9');
for(let i=0;i<2;i++)t.run('actions.reveal();next()');
t.run('pair("owl3-9","word",{classList:{add(){},remove(){}},disabled:false});pair("owl3-9","meaning",{classList:{add(){},remove(){}},disabled:false});actions.matchnext()');
assert.equal(t.run('state.session.stage'),'quiz');assert.equal(t.run('state.session.options.length'),4);assert.equal(t.run('state.session.ids.length'),1,'Distractors are not added as learning targets');
t.run('answer("owl3-9",{classList:{add(){}},disabled:false});quizNext()');assert.equal(t.run('state.session.options.length'),4);
t.run('checkAnswer("owl3-9",{classList:{add(){}},disabled:false});checkNext()');
assert.equal(t.run('trickyWords().length'),0);assert.equal(t.run('state.history.at(-1).ids.join(",")'),'owl3-9');assert.equal(t.run('prog("owl3-8").practices'),0);
t.run('trickyPage()');assert(t.elements.get('#app').innerHTML.includes('No tricky words waiting!'));
console.log('PASS: dashboard tricky list shows source books; single-word review has four quiz/check choices and clears the corrected word without practicing distractors.');

// Series folders do not rename word IDs, alter records or mix books in a study session.
t=load();t.run('state.progress["owl3-9"]={...prog("owl3-9"),level:3,practices:5};activeGroup="owl";launch(OWL_WORDS.map(w=>w.id),"adaptive-owl","Owl Diaries");actions.reveal();next();showGroup=false;today()');
const folderRecords=t.run('JSON.stringify(state)');
let home=t.elements.get('#app').innerHTML;assert(home.includes('Vocabulary Workshop · Purple'));assert(home.includes('BOOK SERIES'));assert(!home.includes('#3 · A Woodland Wedding'));assert(!home.includes('A woodland wedding, new words'));
t.run('actions.opengroup({dataset:{group:"owl"}})');let bookshelf=t.elements.get('#app').innerHTML;assert(bookshelf.includes('Book 3'));assert(bookshelf.includes('A Woodland Wedding'));assert(bookshelf.includes('data-collection="owl3"'));assert(!bookshelf.includes('data-a="start"'));
assert.equal(t.run('JSON.stringify(state)'),folderRecords,'Moving folders must preserve the existing saved learning position and progress');
t.run('actions.opencollection({dataset:{collection:"owl3"}})');assert(t.elements.get('#app').innerHTML.includes('Explore 10 playful words'));assert(t.run('planned().every(w=>w.collection==="owl3")'));
t.run('start()');assert.equal(t.run('state.session.key'),'adaptive-owl');assert.equal(t.run('state.session.index'),1);assert.equal(t.run('prog("owl3-9").practices'),5);
t.run('actions.opengroup({dataset:{group:"workshop"}})');let purple=t.elements.get('#app').innerHTML;assert(purple.includes('Open Unit 9'));assert(!purple.includes('Coming soon'));assert(!purple.includes('data-a="start"'));assert.equal(t.run('state.session.index'),1);
// Future books and Purple units can be added to the same folder without changing the navigation code.
t.run('state.custom.push({id:"custom-400",collection:"owl4",word:"bridge",meaning:"a way across a river",example:"We cross a bridge.",book:"Owl Diaries #4"},{id:"custom-500",collection:"vwp-unit15",word:"testword",meaning:"a practice word",example:"Here is a practice word.",book:"Purple Unit 15"})');
assert.equal(t.run('groupOf(getWord("custom-400"))'),'owl');assert.equal(t.run('groupOf(getWord("custom-500"))'),'workshop');
t.run('actions.opengroup({dataset:{group:"owl"}})');assert(t.elements.get('#app').innerHTML.includes('Book 4'));
t.run('actions.opencollection({dataset:{collection:"owl4"}})');assert.equal(t.run('planned().map(w=>w.id).join(",")'),'custom-400');
t.run('openWord("custom-400")');assert.equal(t.run('modalList.join(",")'),'custom-400');t.run('actions.closemodal()');
t.run('actions.opencollection({dataset:{collection:"vwp-unit15"}})');assert.equal(t.run('planned().map(w=>w.id).join(",")'),'custom-500');
console.log('PASS: Owl series bookshelf, Book 3 lessons and preserved resume; Purple unit folder; future books/units stay separated in study and card browsing.');

// Book 1 keeps both original parts and all saved deck keys beneath the Ivy + Bean bookshelf.
t=load();t.run('state.progress["ivy-0"]={...prog("ivy-0"),level:3,practices:8};launch(WORDS.filter(w=>w.collection==="part1").slice(0,32).map(w=>w.id),"deck-part1-0","Part 1 · Set 1");actions.reveal();next();showGroup=false;today()');
const ivyRecords=t.run('JSON.stringify(state)');let ivyHome=t.elements.get('#app').innerHTML;
assert(ivyHome.includes('Open Ivy + Bean'));assert(!ivyHome.includes('Open Ivy + Bean 1'));assert(ivyHome.includes('1 book · 179 words'));
t.run('actions.opengroup({dataset:{group:"ivy"}})');let ivyShelf=t.elements.get('#app').innerHTML;assert(ivyShelf.includes('Open Book 1'));assert(ivyShelf.includes('179 words'));assert(!ivyShelf.includes('Open Unit'));
assert.equal(t.run('JSON.stringify(state)'),ivyRecords);
t.run('actions.opencollection({dataset:{collection:"ivybook1"}})');assert.equal(t.run('currentWords().length'),179);assert(t.elements.get('#app').innerHTML.includes('Continue Part 1 · Set 1'));assert(t.elements.get('#app').innerHTML.includes('Play Part 2 · Set 1'));assert.equal(t.run('prog("ivy-0").practices'),8);
t.run('openWord("ivy-0")');assert.equal(t.run('modalList.length'),179);t.run('actions.closemodal()');
t.run('actions.playset({dataset:{set:"0"}})');assert.equal(t.run('state.session.index'),1);assert.equal(t.run('state.session.key'),'deck-part1-0');
t.run('actions.opencollection({dataset:{collection:"ivybook1"}});start()');assert.equal(t.run('state.session.key'),'adaptive');
t.run('state.custom.push({id:"custom-600",collection:"ivybook2",word:"lamp",meaning:"a light",example:"Turn on a lamp.",book:"Ivy + Bean 2"});actions.opengroup({dataset:{group:"ivy"}})');assert(t.elements.get('#app').innerHTML.includes('Open Book 2'));
t.run('actions.opencollection({dataset:{collection:"ivybook1"}})');assert.equal(t.run('currentWords().length'),179);
t.run('actions.opencollection({dataset:{collection:"ivybook2"}});start()');assert.equal(t.run('state.session.ids.join(",")'),'custom-600');assert.equal(t.run('state.session.key'),'adaptive-ivybook2');
console.log('PASS: Ivy series folder combines both Book 1 parts, keeps Blooming and deck resume, and isolates future Book 2.');

// Purple units keep ten words together and always repeat cards three times.
t=load();assert.equal(t.run('PURPLE_WORDS.length'),140);assert.equal(t.run('folderCollections("workshop").length'),14);
t.run('actions.opengroup({dataset:{group:"workshop"}})');const unitsHTML=t.elements.get('#app').innerHTML;
assert.match(unitsHTML,/Open Unit 1/);assert(!unitsHTML.includes("disabled data-collection"));assert.match(unitsHTML,/Open Unit 14/);
for(let unit=1;unit<=14;unit++){
 t=load({schema:3,custom:[],edits:{},history:[],progress:{'ivy-0':{level:3,practices:8,due:'2027-01-01'},['vwp'+unit+'-0']:{practices:3,level:3}},settings:{size:35,rate:.8,auto:false}});
 t.run(`actions.opencollection({dataset:{collection:"vwp-unit${unit}"}});start()`);
 assert.equal(t.run('state.session.ids.length'),10);assert.equal(t.run('cardRounds(state.session)'),3);
 const before=t.run('JSON.stringify(prog("ivy-0"))');
 let html=t.run('flashBody(getWord(state.session.ids[0]),true)');assert(html.includes('workbook-crop'));assert(html.includes('Synonyms'));assert(html.includes('Antonyms'));assert(!html.includes('Family-supplied'));assert(!html.includes('bookhint'));
 assert(!t.run('flashBody(getWord(state.session.ids[0]),false)').includes('Synonyms'));
 t.run('actions.reveal();next();previousCard()');assert.equal(t.run('state.session.index'),0);
 t.run('restartCards()');for(let i=0;i<30;i++)t.run('actions.reveal();next()');
 assert.equal(t.run('state.session.stage'),'match');
 for(let batch=0;batch<2;batch++){
  const ids=JSON.parse(t.run('JSON.stringify(batch(state.session))'));
  for(const id of ids)t.run(`pair("${id}","word",{classList:{add(){},remove(){}},disabled:false});pair("${id}","meaning",{classList:{add(){},remove(){}},disabled:false})`);
  t.run('actions.matchnext()');
 }
 assert.equal(t.run('state.session.stage'),'quiz');
 for(let i=0;i<10;i++)t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
 assert.equal(t.run('state.session.stage'),'check');assert(t.run('checkData(getWord(checkIds(state.session)[0])).prompt.includes("___")'));
 for(let guard=0;t.run('!!state.session')&&guard<10;guard++)t.run('checkAnswer(checkIds(state.session)[state.session.checkIndex],{classList:{add(){}},disabled:false});checkNext()');
 assert.equal(t.run('state.session'),null);assert.equal(t.run('state.history.at(-1).total'),10);assert.equal(t.run('JSON.stringify(prog("ivy-0"))'),before);
 t.run(`launch(["vwp${unit}-0"],"tricky-test","Tricky");markTricky("vwp${unit}-0")`);assert.equal(t.run('trickyWords().length'),1);assert.equal(t.run('cardRounds(state.session)'),3);
}
console.log('PASS: Purple fourteen ten-word units complete 3 rounds, matching, quiz and sentence checks; previous/restart, synonyms/antonyms, tricky words and Ivy record preservation.');

// Extending the catalog leaves an existing Unit 9 adventure and its progress intact.
t=load({schema:3,custom:[],edits:{},history:[],progress:{"vwp9-0":{level:3,practices:4,views:12,due:"2027-01-01"}},settings:{size:35,rate:.8,auto:false},session:{key:"deck-vwp-unit9-0",label:"Unit 9",ids:Array.from({length:10},(_,i)=>"vwp9-"+i),order:Array.from({length:10},(_,i)=>"vwp9-"+i),round:2,index:4,stage:"cards",revealed:false,matched:[],wrong:[],matchWrong:[],quizAnswers:{},checkAnswers:{}}});
assert.equal(t.run('PURPLE_WORDS.length'),140);assert.equal(t.run('prog("vwp9-0").practices'),4);assert.equal(t.run('state.session.round'),2);assert.equal(t.run('state.session.index'),4);
for(let unit=1;unit<=14;unit++){
 assert.equal(t.run(`PURPLE_WORDS.filter(w=>w.unit===${unit}).length`),10);
 assert(t.run(`PURPLE_WORDS.filter(w=>w.unit===${unit}).every((w,i)=>w.id==="vwp${unit}-"+i&&w.pictureIndex===i&&w.check.prompt.includes("___"))`));
 assert(fs.existsSync(new URL('../dist/purple/unit'+unit+'.webp',import.meta.url)));
}
console.log('PASS: all 140 words have source pictures and sentence checks; expanding the catalog preserves Unit 9 progress and saved card position.');

// Red is a separate twelve-unit collection, using the same three-round lesson flow.
t=load();assert.equal(t.run('RED_WORDS.length'),120);assert.equal(t.run('groupWords("workshop-red").length'),120);assert.equal(t.run('groupWords("workshop").length'),140);
t.run('actions.opengroup({dataset:{group:"workshop-red"}})');let redShelf=t.elements.get('#app').innerHTML;assert(redShelf.includes('Vocabulary Workshop · Red'));assert(redShelf.includes('Open Unit 1'));assert(redShelf.includes('Open Unit 12'));assert(!redShelf.includes('Open Unit 13'));assert(!redShelf.includes('Coming soon'));
for(let unit=1;unit<=12;unit++){
 t=load({schema:3,custom:[],edits:{},history:[],progress:{'vwp1-0':{level:3,practices:8,views:24,due:'2027-01-01'}},settings:{size:35,rate:.8,auto:false}});
 const preserved=t.run('JSON.stringify(prog("vwp1-0"))');
 t.run(`actions.opencollection({dataset:{collection:"vwr-unit${unit}"}});start()`);
 assert.equal(t.run('state.session.ids.length'),10);assert.equal(t.run('cardRounds(state.session)'),3);assert(t.run('state.session.ids.every(id=>id.startsWith("vwr"))'));
 const first=t.run('state.session.ids[0]');const back=t.run('flashBody(getWord(state.session.ids[0]),true)');assert(back.includes('href="red/unit'));assert(back.includes('Synonyms'));assert(back.includes('Antonyms'));assert(!back.includes('bookhint'));
 t.run('actions.reveal();next();previousCard()');assert.equal(t.run('state.session.index'),0);t.run('restartCards()');
 for(let i=0;i<30;i++)t.run('actions.reveal();next()');assert.equal(t.run('state.session.stage'),'match');
 for(let b=0;b<2;b++){const ids=JSON.parse(t.run('JSON.stringify(batch(state.session))'));for(const id of ids)t.run(`pair("${id}","word",{classList:{add(){},remove(){}},disabled:false});pair("${id}","meaning",{classList:{add(){},remove(){}},disabled:false})`);t.run('actions.matchnext()');}
 assert.equal(t.run('state.session.stage'),'quiz');for(let i=0;i<10;i++)t.run('answer(quizIds(state.session)[state.session.quizIndex],{classList:{add(){}},disabled:false});quizNext()');
 assert.equal(t.run('state.session.stage'),'check');for(let guard=0;t.run('!!state.session')&&guard<10;guard++)t.run('checkAnswer(checkIds(state.session)[state.session.checkIndex],{classList:{add(){}},disabled:false});checkNext()');
 assert.equal(t.run('state.session'),null);assert.equal(t.run('state.history.at(-1).total'),10);assert.equal(t.run('JSON.stringify(prog("vwp1-0"))'),preserved);
 t.run(`launch(["${first}"],"red-tricky","Tricky Red");markTricky("${first}")`);assert.equal(t.run('trickyWords().length'),1);assert.equal(t.run('groupOf(trickyWords()[0])'),'workshop-red');
 assert(fs.existsSync(new URL('../dist/red/unit'+unit+'.webp',import.meta.url)));
}
assert(t.run('RED_WORDS.every(w=>w.check.prompt.includes("___")&&w.synonyms&&w.antonyms)'));
console.log('PASS: Red twelve ten-word units, original pictures, three card rounds, navigation/restart, matching, quizzes, sentence checks, tricky review and Purple record preservation.');
