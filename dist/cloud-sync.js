'use strict';
/* Family sync. This device's localStorage stays the working copy, so learning never waits for the network.
   Supabase keeps the shared copy as one row per word, finished adventure, or saved game.
   There is no login: a device joins by opening the private family link once. The code in that link is
   checked by the database, is kept only on family devices, and must never be written in this repository. */
const CloudSync=(()=>{
  const AUTH='jiyu-word-garden-family',WAIT='jiyu-word-garden-family-waiting',META='jiyu-word-garden-cloud-meta',BEFORE='jiyu-word-garden-before-link';
  const KINDS=['custom','edit','progress','history','settings','game'];
  const PAGE=500,OVERLAP=10000;
  let auth=null,meta=null,status='off',detail='',running=null,again=false,timer=null,leaving=false,link=null,lastSync=null,joining=false;

  // ---- storage ----
  function read(key){try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}}
  function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
  function drop(key){try{localStorage.removeItem(key);}catch{}}
  const localSave=save;

  // ---- one row per item ----
  function stable(v){
    if(Array.isArray(v))return '['+v.map(x=>stable(x===undefined?null:x)).join(',')+']';
    if(v&&typeof v==='object')return '{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}';
    return JSON.stringify(v);
  }
  function hash(v){
    const s=stable(v);let a=0xdeadbeef,b=0x41c6ce57;
    for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}
    a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
    return (4294967296*(2097151&b)+(a>>>0)).toString(36);
  }
  function historyId(h){return typeof h.id==='string'&&/^[\w.-]{1,100}$/.test(h.id)?h.id:'old-'+hash([h.date,h.ids,h.correct,h.total]);}
  function items(){
    const out=new Map();
    for(const w of state.custom)out.set('custom/'+w.id,w);
    for(const [id,w]of Object.entries(state.edits))out.set('edit/'+id,w);
    for(const [id,p]of Object.entries(state.progress))out.set('progress/'+id,p);
    for(const h of state.history)out.set('history/'+historyId(h),h);
    out.set('settings/main',state.settings);
    for(const [key,s]of Object.entries(state.pausedSessions||{}))out.set('game/'+key,s);
    if(state.session)out.set('game/'+(state.session.key||'legacy'),state.session);
    return out;
  }
  const kindOf=k=>k.slice(0,k.indexOf('/')),idOf=k=>k.slice(k.indexOf('/')+1);

  // ---- never let an unexpected row reach the screen ----
  const DATE=/^\d{4}-\d{2}-\d{2}$/,text=v=>v===undefined||v===null||typeof v==='string'&&v.length<=20000,count=v=>v===undefined||Number.isInteger(v)&&v>=0&&v<=1e9;
  const dated=v=>v===undefined||v===''||typeof v==='string'&&DATE.test(v);
  const validators={
    custom:(w,id)=>/^custom-\d+$/.test(id)&&w.id===id&&validWord(w),
    edit:(w,id)=>/^(?:ivy2?|look[123]|owl3|vwp(?:[1-9]|1[0-4])|vwr(?:[1-9]|1[0-2])|mth(?:[1-9]|1\d|2[0-8]))-\d+$/.test(id)&&(w.id===undefined||w.id===id)&&validWord(w),
    progress:(p,id)=>/^(ivy2?|look[123]|owl3|vwp(?:[1-9]|1[0-4])|vwr(?:[1-9]|1[0-2])|mth(?:[1-9]|1\d|2[0-8])|custom)-\d+$/.test(id)&&Number.isInteger(p.level)&&p.level>=0&&p.level<=5&&typeof p.due==='string'&&dated(p.due)&&dated(p.lastPractice)&&dated(p.lastSuccess)&&['misses','views','practices','attempts','correct','checkAttempts','checkCorrect'].every(k=>count(p[k])),
    history:(h,id)=>historyId(h)===id&&typeof h.date==='string'&&DATE.test(h.date)&&Array.isArray(h.ids)&&h.ids.every(x=>typeof x==='string')&&Number.isInteger(h.total)&&h.total>0&&Number.isInteger(h.correct)&&h.correct>=0&&h.correct<=h.total&&count(h.checkTotal)&&count(h.checkCorrect),
    settings:(s,id)=>id==='main'&&[30,35,40].includes(s.size)&&[.65,.8,1].includes(s.rate)&&typeof s.auto==='boolean'&&(s.owlWordplay===undefined||s.owlWordplay&&Number.isInteger(s.owlWordplay.index)&&s.owlWordplay.index>=0&&s.owlWordplay.index<10&&typeof s.owlWordplay.complete==='boolean'),
    game:(s,id)=>{
      if(!/^[a-zA-Z0-9._-]{1,100}$/.test(id)||s.key!==id||!validImportedSession(s)||!text(s.label))return false;
      const known=new Set(allWords().map(w=>w.id)),list=v=>v===undefined||v===null||Array.isArray(v)&&v.every(x=>known.has(x));
      return ['fresh','matched','meaningOrder','matchOrder','wrong','matchWrong','options','checkIds','checkWrong','markedErrors'].every(k=>list(s[k]))&&Array.isArray(s.matched)&&Array.isArray(s.wrong)&&Array.isArray(s.matchWrong)&&(s.stage!=='check'||Array.isArray(s.checkIds)&&Array.isArray(s.checkWrong))
        &&['matchBatch','batchSize','quizIndex','checkIndex','firstCorrect','checkCorrect'].every(k=>count(s[k]))&&['quizAnswers','checkAnswers'].every(k=>s[k]===undefined||s[k]&&typeof s[k]==='object');
    }
  };
  function validWord(w){return ['word','meaning','example'].every(k=>typeof w[k]==='string'&&w[k].length<=20000)&&['book','note','source','imageAlt','addedAt','collection'].every(k=>text(w[k]))&&['synonyms','antonyms'].every(k=>w[k]===undefined||Array.isArray(w[k])&&w[k].length<=20&&w[k].every(v=>typeof v==='string'&&v.length<=200))&&(!w.image||typeof w.image==='string'&&(/^data:image\/(png|jpeg|webp);base64,/.test(w.image)||/^assets\/[a-z]+\.(jpg|jpeg|png|webp|svg)$/.test(w.image)));}
  function valid(kind,id,data){try{return !!(data&&typeof data==='object'&&!Array.isArray(data)&&validators[kind](data,id));}catch{return false;}}

  function put(kind,id,data){
    if(kind==='custom'){const i=state.custom.findIndex(w=>w.id===id);if(i>=0)state.custom[i]=data;else{state.custom.push(data);state.custom.sort((a,b)=>Number(a.id.slice(7))-Number(b.id.slice(7)));}}
    else if(kind==='edit')state.edits[id]=data;
    else if(kind==='progress')state.progress[id]=data;
    else if(kind==='settings')state.settings={size:data.size,rate:data.rate,auto:data.auto,...(data.owlWordplay?{owlWordplay:data.owlWordplay}:{})};
    else if(kind==='history'){const i=state.history.findIndex(h=>historyId(h)===id);if(i>=0)state.history[i]=data;else{state.history.push(data);const order=h=>h.date+'|'+historyId(h);state.history.sort((a,b)=>order(a)<order(b)?-1:order(a)>order(b)?1:0);}}
    else if(kind==='game'){if(state.session?.key===id)state.session=data;else state.pausedSessions[id]=data;}
  }
  function removeGame(id){if(state.session?.key===id)state.session=null;delete state.pausedSessions[id];}

  // ---- what changed on this device ----
  function newMeta(family){return {family,device:meta?.device||Math.random().toString(36).slice(2)+Date.now().toString(36),cursor:'',synced:{},pending:{}};}
  function track(){
    if(!meta)return;
    const current=items(),now=Date.now(),at=k=>Math.max(now,(meta.synced[k]?.at||0)+1);
    for(const [k,data]of current){
      const h=hash(data),wait=meta.pending[k];
      if(wait?wait.hash===h:meta.synced[k]?.hash===h)continue;
      meta.pending[k]={hash:h,at:at(k)};
    }
    // Only a saved game can end. Words, progress, and finished adventures are never removed by sync.
    for(const k of Object.keys(meta.synced))if(kindOf(k)==='game'&&meta.synced[k].hash&&!current.has(k)&&meta.pending[k]?.hash!=='')meta.pending[k]={hash:'',at:at(k)};
    for(const k of Object.keys(meta.pending))if(!current.has(k)&&!(kindOf(k)==='game'&&meta.synced[k]?.hash))delete meta.pending[k];
  }
  function waiting(){return meta?Object.keys(meta.pending).length:0;}
  save=function(){const ok=localSave();if(meta){track();if(ok)write(META,meta);if(auth){show(waiting()?'busy':status);schedule(1500);}}return ok;};

  // ---- network ----
  function failure(code,info){return Object.assign(Error(code),{cloud:code,info});}
  // Calls one of the two database functions. The family code travels in the request body, never in an address.
  async function call(name,body){
    const payload=JSON.stringify(body);let r;
    try{r=await fetch(CLOUD_CONFIG.url+'/rest/v1/rpc/'+name,{method:'POST',cache:'no-store',headers:{apikey:CLOUD_CONFIG.key,'Content-Type':'application/json'},body:payload,...(leaving&&payload.length<50000?{keepalive:true}:{}),...(typeof AbortSignal!=='undefined'&&AbortSignal.timeout?{signal:AbortSignal.timeout(20000)}:{})});}
    catch{throw failure('offline');}
    if(r.ok){try{return await r.json();}catch{throw failure('offline');}}
    let d={};try{d=await r.json();}catch{}
    if(r.status===403||d.code==='PT403')throw failure('relink');
    if(d.code==='PGRST202')throw failure('setup');
    throw failure(r.status>=500||r.status===429?'offline':'error',d.message||String(r.status));
  }
  async function pages(code,since,heads){
    const rows=[];let family='';
    for(;;){
      const got=await call('jiyu_word_garden_pull',{p_code:code,p_since:since||null,p_heads:!!heads,p_skip:rows.length});
      family=got.family;rows.push(...got.rows);if(got.rows.length<PAGE)return {family,rows};
    }
  }
  const second=s=>Date.parse(String(s).replace(/\.\d+/,'')),keyOf=r=>r.kind+'/'+r.item_id;
  const ahead=rows=>rows.reduce((m,r)=>!m||second(r.updated_at)>second(m)?r.updated_at:m,meta.cursor);
  const unseen=r=>!meta.synced[keyOf(r)]||Number(r.changed_at)>meta.synced[keyOf(r)].at;

  function codeNow(){if(!auth)throw failure('stopped');return auth.code;}
  async function pull(){
    const current=meta;
    if(!meta.cursor){const {rows}=await pages(codeNow());if(meta!==current)throw failure('stopped');apply(rows.filter(unseen),ahead(rows));return;}
    const since=new Date(second(meta.cursor)-OVERLAP).toISOString();
    const head=(await pages(codeNow(),since,true)).rows;
    if(meta!==current)throw failure('stopped');
    const fresh=head.filter(unseen);if(!fresh.length){meta.cursor=ahead(head);return;}
    const from=new Date(Math.min(...fresh.map(r=>second(r.updated_at)))-1000).toISOString();
    const {rows}=await pages(codeNow(),from);
    if(meta!==current)throw failure('stopped');
    apply(rows.filter(unseen),ahead(head));
  }
  function apply(rows,cursor){
    const before=state.session,hadChanges=!!before&&!!meta.pending['game/'+before.key];let changed=false,gone=false,moved=false;
    for(const r of [...rows].sort((a,b)=>KINDS.indexOf(a.kind)-KINDS.indexOf(b.kind))){
      const k=keyOf(r),at=Number(r.changed_at),wait=meta.pending[k];
      if(wait&&(wait.at>at||wait.at===at&&r.device_id===meta.device))continue;
      if(r.deleted){
        if(r.kind!=='game')continue;
        if(before?.key===r.item_id)gone=true;
        removeGame(r.item_id);meta.synced[k]={hash:'',at};delete meta.pending[k];changed=true;continue;
      }
      if(!valid(r.kind,r.item_id,r.data)){if(wait)wait.at=at+1;else meta.synced[k]={hash:null,at};continue;}
      const h=hash(r.data),mine=items().get(k);
      if(mine===undefined||hash(mine)!==h){put(r.kind,r.item_id,r.data);changed=true;if(r.kind==='game'&&before?.key===r.item_id)moved=true;}
      meta.synced[k]={hash:hash(items().get(k)),at};delete meta.pending[k];
    }
    meta.cursor=cursor;
    if(!changed||localSave())write(META,meta);
    if(changed)refreshView(gone,moved,hadChanges);
  }
  async function push(){
    const current=items(),list=[];let rejected=false;const started=meta;
    for(const k of Object.keys(meta.pending).sort((a,b)=>KINDS.indexOf(kindOf(a))-KINDS.indexOf(kindOf(b)))){
      const wait=meta.pending[k],data=current.get(k);
      if(wait.hash!==''){if(data===undefined){delete meta.pending[k];continue;}wait.hash=hash(data);}
      list.push({k,hash:wait.hash,at:wait.at,size:data&&wait.hash?JSON.stringify(data).length:50,row:{kind:kindOf(k),item_id:idOf(k),data:wait.hash===''?null:data,deleted:wait.hash==='',changed_at:wait.at,device_id:meta.device}});
    }
    while(list.length){
      const part=[];let size=0;
      while(list.length&&part.length<200&&(!part.length||size+list[0].size<500000)){size+=list[0].size;part.push(list.shift());}
      // The request text is built right here, so later taps cannot change what was sent.
      const back=await call('jiyu_word_garden_push',{p_code:codeNow(),p_items:part.map(x=>x.row)});
      if(meta!==started)throw failure('stopped');
      const stored=new Map(back.map(r=>[keyOf(r),Number(r.changed_at)]));
      for(const x of part){
        if(!stored.has(x.k)){rejected=true;continue;}
        const at=stored.get(x.k),wait=meta.pending[x.k];
        meta.synced[x.k]={hash:x.hash,at};
        if(wait&&wait.hash===x.hash)delete meta.pending[x.k];else if(wait)wait.at=Math.max(wait.at,at+1);
      }
      write(META,meta);
    }
    return rejected;
  }
  function sync(){
    clearTimeout(timer);
    if(!auth||!meta||auth.family!==meta.family)return Promise.resolve(false);
    if(running){again=true;return running;}
    const used=auth;
    running=(async()=>{
      try{
        do{again=false;for(let pass=0;pass<3;pass++){await pull();if(!await push())break;}}while(again);
        lastSync=new Date();show(waiting()?'busy':'ok');if(waiting())schedule(1500);return !waiting();
      }catch(e){
        if(e.cloud!=='stopped'){if(e.cloud==='relink'&&auth===used){auth=null;drop(AUTH);}show(e.cloud||'error',e.info||e.message);if(e.cloud!=='relink'&&e.cloud!=='setup')schedule(30000);}
        return false;
      }finally{running=null;}
    })();
    return running;
  }
  function schedule(ms){clearTimeout(timer);timer=setTimeout(sync,ms);}

  // ---- connecting a device ----
  function hasLocal(){return !!(Object.keys(state.progress).length||state.history.length||state.custom.length||Object.keys(state.edits).length||state.session);}
  const codeIn=value=>(/(?:^|[#&]family=)([0-9a-f]{40})\s*$/.exec(String(value||'').trim())||[])[1]||'';
  const linkFor=code=>location.origin+location.pathname+'#family='+code;
  async function join(code){
    if(running)await running;
    if(auth?.code===code){sync();return;}
    let got;
    try{got=await pages(code);}catch(e){if(e.cloud==='offline')write(WAIT,code);else drop(WAIT);throw e;}
    drop(WAIT);auth={code,family:got.family};
    if(meta?.family===got.family){write(AUTH,auth);show('busy');if(await sync())toast('다시 연결했어요.');return;}
    link={rows:got.rows};
    const shared=got.rows.filter(x=>!x.deleted&&x.kind!=='settings').length;
    if(hasLocal())return askLink(shared>0);
    await finishLink(shared?'load':'start');
  }
  async function tryJoin(code){
    if(joining)return;joining=true;
    try{await join(code);}
    catch(e){toast({relink:'가족 링크가 맞지 않아요. 링크를 다시 확인해 주세요.',offline:'지금은 연결할 수 없어요. 인터넷이 되면 다시 연결할게요.',setup:'아직 준비가 끝나지 않았어요. setup.sql을 먼저 실행해 주세요.'}[e.cloud]||'연결하지 못했어요. 잠시 후 다시 해 주세요.');}
    finally{joining=false;show(status,detail);}
  }
  // Links opened inside a chat app would join that app's own hidden browser instead of Safari or Chrome.
  const insideApp=()=>/KAKAOTALK|NAVER\(inapp|Line\/|FBAN|FBAV|Instagram|DaumApps/i.test(navigator.userAgent||'');
  function askBrowser(code){
    const m=document.createElement('div');m.className='modal';m.id='cloudmodal';
    m.innerHTML='<div class="modalbox" role="dialog" aria-modal="true" aria-label="Safari에서 열어 주세요"><h2>Safari나 Chrome에서 열어 주세요</h2><p>지금은 앱 안의 브라우저라서 여기서 연결하면 기록이 이어지지 않아요.</p><p class="bookhint">메뉴에서 ‘다른 브라우저로 열기’를 누르거나, 링크를 복사해 Safari 주소창에 붙여넣어 주세요.</p><div class="row" style="flex-wrap:wrap">'+btn('가족 링크 복사','cloudcopy','primary','data-code="'+code+'"')+btn('닫기','cloudclose','smallbtn')+'</div></div>';
    document.body.appendChild(m);
  }
  async function copyLink(code){
    try{await navigator.clipboard.writeText(linkFor(code));toast('가족 링크를 복사했어요. 가족에게만 보내 주세요.');}
    catch{toast('복사하지 못했어요. Safari나 Chrome에서 다시 해 주세요.');}
  }
  async function finishLink(mode){
    const chosen=link;if(!chosen||!auth)return;link=null;document.getElementById('cloudmodal')?.remove();
    if(hasLocal()&&mode!=='start'&&!write(BEFORE,{savedAt:new Date().toISOString(),state})){auth=null;show(meta?'relink':'off');toast('안전 복사본을 저장할 공간이 없어요. 백업을 내려받은 뒤 다시 시도해 주세요.');return;}
    if(mode==='load')state={progress:{},custom:[],edits:{},history:[],session:null,settings:{...state.settings},schema:3,pausedSessions:{}};
    meta=newMeta(auth.family);drop(AUTH);
    if(mode==='merge'){
      // Keep whichever device knows a word better; keep every finished adventure and added word.
      for(const r of chosen.rows){
        if(r.kind!=='progress'||r.deleted||!valid(r.kind,r.item_id,r.data))continue;
        const mine=state.progress[r.item_id];
        if(mine&&Learning.further(mine,r.data)===mine)meta.synced[keyOf(r)]={hash:hash(r.data),at:Number(r.changed_at)};
      }
    }
    page='today';apply(chosen.rows.filter(unseen),ahead(chosen.rows));
    track();localSave();write(META,meta);write(AUTH,auth);
    show('busy');today();
    const ok=await sync();
    toast(ok?'가족 기기와 연결했어요. 이제 자동으로 이어져요.':'연결했어요. 저장되지 않은 기록은 다시 시도할게요.');
  }
  function askLink(shared){
    document.getElementById('cloudmodal')?.remove();
    const m=document.createElement('div');m.className='modal';m.id='cloudmodal';
    const learned=Object.keys(state.progress).length;
    const mine='<p>이 기기의 기록: 만난 단어 <b>'+learned+'개</b> · 완료한 학습 <b>'+state.history.length+'회</b></p>';
    const theirs=shared?'<p>가족 기록: 만난 단어 <b>'+link.rows.filter(r=>r.kind==='progress'&&!r.deleted).length+'개</b> · 완료한 학습 <b>'+link.rows.filter(r=>r.kind==='history'&&!r.deleted).length+'회</b></p>':'';
    m.innerHTML='<div class="modalbox" role="dialog" aria-modal="true" aria-label="가족 기기 연결"><h2>'+(shared?'어떤 기록을 사용할까요?':'이 기기의 기록으로 시작할까요?')+'</h2>'+mine+theirs+
      '<p class="bookhint">'+(shared?'합치면 단어마다 더 많이 학습한 쪽을 남기고, 완료 기록과 추가 단어는 모두 남깁니다. 어느 쪽을 골라도 이 기기의 지금 기록은 복구용으로 보관합니다.':'아직 저장된 가족 기록이 없어요. 아이가 주로 쓰는 패드에서 시작해 주세요. 지금 기기의 기록이 가족 기록이 됩니다.')+'</p>'+
      '<div class="row" style="flex-wrap:wrap">'+(shared?btn('가족 기록 불러오기','cloudload','primary')+btn('두 기록 합치기','cloudmerge','secondary'):btn('이 기기 기록으로 시작','cloudstart','primary'))+btn('백업 다운로드','export','secondary')+btn('취소','cloudcancel','smallbtn')+'</div></div>';
    document.body.appendChild(m);m.querySelector('button').focus();
  }
  async function leave(){
    await sync();
    if(waiting()&&auth){toast('아직 저장되지 않은 기록이 있어요. 인터넷에 연결한 뒤 다시 눌러 주세요.');return;}
    auth=null;drop(AUTH);clearTimeout(timer);show('left');
    toast('이 기기의 연결을 끊었어요. 이 기기의 기록은 그대로 있어요.');
  }

  // ---- screen ----
  const pills={off:'This device only',left:'This device only',relink:'Ask a grown-up',busy:'Saving…',ok:'Saved for every device',offline:'Saved here · will share later',setup:'Ask a grown-up',error:'Ask a grown-up'};
  function show(next,info=''){status=next;detail=info;decorate();const panel=document.getElementById('cloudpanel');if(panel&&!joining&&!panel.querySelector('input:focus')&&![...panel.querySelectorAll('input')].some(i=>i.value))panel.innerHTML=panelBody();}
  const originalShell=shell;
  shell=function(content){originalShell(content);decorate();};
  function decorate(){
    const bar=$('.topbar');if(!bar)return;
    let b=bar.querySelector('.cloud-pill');
    if(!b){const box=document.createElement('div');box.className='family-controls';b=document.createElement('button');b.dataset.a='cloudopen';box.append(b);bar.append(box);}
    b.className='smallbtn cloud-pill '+status;const label='☁ '+pills[status];if(b.textContent!==label)b.textContent=label;
  }
  function panelBody(){
    const connected=!!auth&&!!meta&&auth.family===meta.family;
    const problem={offline:'지금은 연결할 수 없어요. 학습은 계속할 수 있고 나중에 자동으로 저장합니다. 며칠 동안 쓰지 않았다면 Supabase 대시보드에서 프로젝트가 멈춰 있는지(Paused) 확인해 주세요.',setup:'Supabase 준비가 끝나지 않았어요. setup.sql을 SQL Editor에서 실행해 주세요.',error:'저장하지 못했어요. '+(detail||''),relink:'가족 링크가 바뀌었어요. 새 링크를 열면 이어서 저장합니다. 이 기기의 기록은 안전해요.'}[status];
    return '<h2>가족 기기 연결</h2>'+(problem?'<p class="error">'+esc(problem)+'</p>':'')+(connected
      ?'<p>연결되어 있어요. 학습 기록이 가족 기기에서 자동으로 이어집니다.</p><p class="bookhint">'+(lastSync?'마지막 확인 '+lastSync.toLocaleTimeString('ko-KR')+' · ':'')+(waiting()?'저장 대기 '+waiting()+'개':'모두 저장됨')+'</p><div class="row">'+btn('지금 동기화','cloudnow','primary')+btn('다른 기기 연결하기','cloudshare','secondary')+btn('이 기기 연결 끊기','cloudleave','secondary')+(read(BEFORE)?btn('연결 전 기록 내려받기','cloudbefore','secondary'):'')+'</div><p class="bookhint">‘다른 기기 연결하기’로 가족 링크를 보내고, 받은 기기의 Safari나 Chrome에서 한 번 열면 됩니다. 링크를 가진 사람은 학습 기록을 볼 수 있으니 가족에게만 보내 주세요.</p>'
      :'<p>가족 링크를 한 번 열거나 아래에 붙여넣으면 학습 기록이 다른 기기에서도 이어집니다. 로그인은 필요 없습니다.</p><form id="cloudjoin" class="form"><label class="wide">가족 링크<input id="cloudlink" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" required></label><div class="wide row"><button class="primary" type="submit">연결하기</button></div></form>');
  }
  parentExtras=()=>'<section class="panel" id="cloudpanel">'+panelBody()+'</section>';
  function downloadBefore(){
    const kept=read(BEFORE);if(!kept)return;
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(kept.state,null,2)],{type:'application/json'}));a.download='jiyu-before-connect-'+kept.savedAt.slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  function typing(){
    const el=document.activeElement;if(el&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))return true;
    if(page==='parent'&&editing)return true;
    return [...document.querySelectorAll('#wordform input,#wordform textarea,#cloudjoin input')].some(f=>f.type==='file'?f.files.length>0:f.value!==f.defaultValue);
  }
  function refreshView(gone,moved,hadChanges){
    if($('.studyhead')){
      if(gone||moved&&hadChanges){page='today';today();toast(gone?'This adventure was finished on another device. 🌼':'Your adventure moved ahead on another device. Tap Continue to join it.');}
      else if(moved)renderSession();
      return;
    }
    if($('.result')||$('.modal')||typing())return;
    const y=window.scrollY||0;render();window.scrollTo?.(0,y);
  }
  Object.assign(actions,{
    cloudopen:()=>{if($('.studyhead'))save();page='parent';parentPage();document.getElementById('cloudpanel')?.scrollIntoView({block:'start'});},
    cloudnow:()=>{show('busy');sync();},cloudleave:leave,cloudbefore:downloadBefore,
    cloudshare:()=>{if(!auth)return;if(navigator.share)navigator.share({title:'Jiyu’s Word Garden',url:linkFor(auth.code)}).catch(e=>{if(e?.name!=='AbortError')copyLink(auth.code);});else copyLink(auth.code);},
    cloudcopy:e=>copyLink(e.dataset.code),cloudclose:()=>document.getElementById('cloudmodal')?.remove(),
    cloudload:()=>finishLink('load'),cloudmerge:()=>finishLink('merge'),cloudstart:()=>finishLink('start'),
    cloudcancel:()=>{link=null;const kept=read(AUTH);auth=kept&&meta&&kept.family===meta.family?kept:null;document.getElementById('cloudmodal')?.remove();show(auth?'busy':meta?'left':'off');sync();}
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='cloudjoin')return;e.preventDefault();
    const field=$('#cloudlink'),code=codeIn(field.value);
    if(!code)return toast('가족 링크 전체를 붙여넣어 주세요.');
    field.value='';field.blur?.();tryJoin(code);
  });
  // A family link opened in a tab that already shows the garden.
  function takeLink(){
    const code=codeIn(location.hash);if(!/family=/.test(location.hash||''))return '';
    if(code&&insideApp()){askBrowser(code);return '';}
    history.replaceState(null,'',location.pathname+location.search);
    if(!code)toast('가족 링크가 잘렸어요. 링크 전체를 다시 열어 주세요.');
    return code;
  }
  function boot(){
    const saved=read(META);
    if(saved&&typeof saved.family==='string'&&saved.synced&&saved.pending)meta=saved;
    const stored=read(AUTH);if(stored&&meta&&stored.family===meta.family)auth=stored;
    if(meta){
      // If this browser lost part of its copy, fetch everything again instead of trusting the old position.
      const current=items();
      for(const k of Object.keys(meta.synced))if(kindOf(k)!=='game'&&meta.synced[k].hash&&!current.has(k)){delete meta.synced[k];meta.cursor='';}
      track();write(META,meta);
    }
    show(!meta?'off':auth?'busy':'left');
    const code=takeLink()||(auth?'':codeIn(read(WAIT)));
    return code?tryJoin(code):sync();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(waiting()){leaving=true;sync().finally(()=>{leaving=false;});}}else{leaving=false;sync();}});
  window.addEventListener('online',()=>{const code=auth?'':codeIn(read(WAIT));code?tryJoin(code):sync();});
  window.addEventListener('hashchange',()=>{const code=takeLink();if(code)tryJoin(code);});
  window.addEventListener('pageshow',e=>{if(e.persisted)sync();});
  setInterval(()=>{if(!document.hidden)sync();},30000);
  return {boot,sync,join,leave,finishLink,peek:()=>({status,detail,meta,auth,link})};
})();
CloudSync.boot();
