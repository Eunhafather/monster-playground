// Ears first: hear a word with its meaning, then in English only, then say it. Pictures and English clips are the ones the lessons already use. Recordings stay in memory and are dropped after each word; nothing is saved, sent or scored.
(()=>{
const WORDS_PER_ROUND=5,SAY_COUNT=2;
const word=en=>WORDS.find(w=>w.key===en);
const KO={shirt:'셔츠',ship:'커다란 배'};
const meaning=en=>'이건 '+koJosa(KO[en]||word(en).ko,'이에요/예요')+'.';
const plain=keys=>keys.split(' ').map(k=>({key:k,en:k,ko:meaning(k),art:'w-'+k}));
const article=w=>/^[aeiou]/.test(w)?'an':'a';
const THEMES=[
 {id:'animals',name:'동물 친구',cover:'w-rabbit',items:plain('cat dog cow pig lion rabbit frog fish duck bird bear elephant')},
 {id:'food',name:'맛있는 음식',cover:'w-apple',items:plain('apple banana orange grape pear peach carrot corn broccoli potato bread egg')},
 {id:'ride',name:'탈것과 장난감',cover:'w-train',items:plain('car bus train bike plane rocket boat ship ball kite')},
 {id:'wear',name:'옷과 신발',cover:'w-umbrella',items:plain('hat shirt coat shoe boot sock umbrella')},
 {id:'home',name:'집과 학교',cover:'w-bag',items:plain('bag book pencil pen bed chair cup door clock')},
 {id:'feel',name:'내 기분 말하기',cover:'happy',items:[['happy','나는 기뻐요.'],['sad','나는 슬퍼요.'],['sleepy','나는 졸려요.'],['angry','나는 화났어요.'],['surprised','나는 놀랐어요.'],['excited','나는 신나요.']].map(([k,ko])=>({key:k,en:`I am ${k}.`,ko,art:k}))},
 {id:'sky',name:'오늘 날씨',cover:'sunny',items:[['sunny','날씨가 맑아요.'],['rainy','비가 와요.'],['cloudy','날씨가 흐려요.'],['snowy','눈이 와요.'],['windy','바람이 불어요.']].map(([k,ko])=>({key:k,en:`It is ${k}.`,ko,art:k}))},
 {id:'what',name:'문장으로 듣기',cover:'w-elephant',items:'cat dog cow pig lion rabbit frog fish duck bird bear apple banana orange pear peach book bag pencil'.split(' ').map(k=>({key:'s-'+k,en:`It is ${article(k)} ${k}.`,ko:meaning(k),art:'w-'+k}))}
];
const TOTAL=THEMES.reduce((n,t)=>n+t.items.length,0);
// Pictures that are too alike to tell apart by a small child are never shown together.
const ALIKE=[['boat','ship'],['pen','pencil'],['shoe','boot'],['shirt','coat'],['peach','apple']];
const alike=(a,b)=>ALIKE.some(p=>p.includes(a.key.replace('s-',''))&&p.includes(b.key.replace('s-','')));
const LINES={pick:'듣고 싶은 이야기를 골라 봐요!',one:'잘 듣고 그림을 골라요!',two:'이번에는 영어만 들어요!',three:'이제 따라 말해 봐요!',again:'다시 한번 들어 봐요!',end:'귀 쫑긋 영어를 끝까지 해냈어요!'};
window.listenVoices=()=>[...new Set([...Object.values(LINES),...THEMES.flatMap(t=>t.items.flatMap(i=>[i.en,i.ko]))])];

const count=v=>Math.max(0,Math.floor(Number(v)||0));
function saved(){
 const s=store.listen&&typeof store.listen==='object'&&!Array.isArray(store.listen)?store.listen:(store.listen={});
 if(!s.items||typeof s.items!=='object'||Array.isArray(s.items))s.items={};
 s.turn=count(s.turn);return s;
}
const known=key=>{const v=saved().items[key];return v&&typeof v==='object'?v:{};};
const mark=(key,change)=>{saved().items[key]={...known(key),...change};save();};
const solo=list=>list.filter(i=>known(i.key).solo).length;
const all=THEMES.flatMap(t=>t.items);
window.listenInfo={THEMES,saved,known,stats:()=>({solo:solo(all),said:all.filter(i=>known(i.key).said).length,total:TOTAL})};

const icon={
 ear:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 21a10 10 0 1 1 20 0c0 8-8 8-8 15a6 6 0 0 1-11 3" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/><path d="M20.500 21a4.600 4.600 0 1 1 9 1c-1 4-5 4-5 8" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/><path d="M8 13q-4 8 0 16" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg>',
 sound:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l11-9v28l-11-9H8Z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M33 18q5 6 0 12M38 12q10 12 0 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
 mic:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="5" width="14" height="24" rx="7" fill="currentColor"/><path d="M10 23a14 14 0 0 0 28 0M24 37v6M16 43h16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
 play:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 9L39 24L15 39Z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>'
};
// Clips are read at a natural pace; a single word is said twice instead of being slowed down.
const speak=(en,ko='')=>window.storyVoice.say(en.includes(' ')?en:[en,en],'listen',ko);
const guide=line=>store.settings.autoVoice===false?Promise.resolve():window.storyVoice.say(line);
const mix=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};

// ---- choosing what to hear ----
window.showListen=function(){
 window.storyVoice.stop();dropVoice();cancelDrag();page='listen';session=null;round=null;warning();
 app.innerHTML=`<div class="listen-page"><div class="playtop"><button class="quiet" onclick="showHome()">‹ 처음으로</button><button type="button" class="quest-say" onclick="listenGuide()" aria-label="안내 듣기">${icon.sound}</button></div><section class="listen-title"><span aria-hidden="true">${icon.ear}</span><div><h1>귀 쫑긋 영어</h1><p>무엇을 들어 볼까?</p></div></section><div class="listen-themes">${THEMES.map(t=>{const n=solo(t.items);return `<button type="button" class="listen-theme" onclick="startListen('${t.id}')"><span class="listen-cover">${storyScenes[t.cover]}</span><b>${t.name}</b><small>${n?`알아들은 말 ${n} / ${t.items.length}`:`새로운 말 ${t.items.length}개`}</small></button>`;}).join('')}</div></div>`;
 window.scrollTo(0,0);
};
window.listenGuide=()=>window.storyVoice.say(LINES.pick);

// ---- one round: meaning, English only, then speaking ----
let round=null;
window.startListen=function(id){
 const theme=THEMES.find(t=>t.id===id);if(!theme)return;
 const s=saved();s.turn++;
 // Words heard longest ago come first, with at most three brand-new ones while older words are waiting.
 const order=mix(theme.items).sort((a,b)=>count(known(a.key).turn)-count(known(b.key).turn));
 const fresh=order.filter(i=>!known(i.key).turn),old=order.filter(i=>known(i.key).turn);
 const picked=[...fresh.slice(0,old.length>=2?3:WORDS_PER_ROUND),...old].slice(0,WORDS_PER_ROUND);
 const steps=[...picked.filter(i=>!known(i.key).solo).map(item=>({kind:'one',item})),...mix(picked).map(item=>({kind:'two',item})),...mix(picked).slice(0,SAY_COUNT).map(item=>({kind:'three',item}))];
 for(const i of picked)mark(i.key,{turn:s.turn});
 round={theme,steps,at:0,wrong:0,understood:0,started:Date.now(),shown:null};
 page='listen';session=null;show(true);
};
function choices(step){
 if(step.options)return step.options;
 const others=mix(round.theme.items.filter(i=>i!==step.item&&!alike(i,step.item))),list=[step.item];
 for(const i of others)if(list.length<(step.kind==='one'?2:3)&&!list.some(x=>alike(x,i)))list.push(i);
 return step.options=mix(list);
}
const HEAD={one:['1','뜻까지 듣기','잘 듣고 그림을 골라 봐!'],two:['2','영어만 듣기','이번에는 영어만 들어 봐!'],three:['3','따라 말하기','큰 소리로 따라 말해 봐!']};
function show(first=false){
 const step=round.steps[round.at],{item,kind}=step,h=HEAD[kind],changed=first||round.steps[round.at-1]?.kind!==kind;
 dropVoice();
 app.innerHTML=`<div class="listen-page listen-play ${kind}"><div class="playtop"><button class="quiet" onclick="showListen()">‹ 쉬기</button><div class="listen-dots" role="img" aria-label="전체 ${round.steps.length}번 중 ${round.at+1}번째">${round.steps.map((x,i)=>`<i class="${i<round.at?'past':i===round.at?'here':''}"></i>`).join('')}</div><span class="trail-stars">★ ${evoStars()}</span></div>
 <section class="listen-stage"><ol class="listen-levels" aria-label="지금 단계">${Object.entries(HEAD).map(([k,v])=>`<li class="${k===kind?'now':''}" ${k===kind?'aria-current="step"':''}><b>${v[0]}</b>${v[1]}</li>`).join('')}</ol>
 <div class="listen-ask"><span class="listen-friend" aria-hidden="true">${img(store.friend)}</span><div class="listen-bubble"><h1>${h[2]}</h1><p class="listen-text" id="listenText" aria-live="polite">${kind==='two'?'':textLine(item,kind==='one')}</p></div><button type="button" class="listen-hear" onclick="listenHear()" aria-label="다시 듣기">${icon.sound}<span>듣기</span></button></div>
 ${kind==='three'?speaking(item):`<div class="listen-options n${choices(step).length}">${choices(step).map(o=>`<button type="button" class="listen-card" data-key="${o.key}" onclick="listenPick('${o.key}')" aria-label="그림 ${choices(step).indexOf(o)+1}">${storyScenes[o.art]}</button>`).join('')}</div>`}
 <p class="listen-note" id="listenNote" role="status"></p><button type="button" class="primary listen-next" id="listenNext" onclick="listenNext()" hidden>다음 →</button></section></div>`;
 window.scrollTo(0,0);
 const mine=round,at=round.at,still=()=>round===mine&&mine.at===at&&page==='listen';
 if(store.settings.autoVoice!==false&&store.settings.voice!==false)(changed?guide(LINES[kind]):Promise.resolve()).then(ok=>{if(still()&&ok!==false&&!mine.busy)hear(step);});
}
const textLine=(item,ko)=>`<b lang="en">${esc(item.en)}</b>${ko?`<span>${esc(item.ko)}</span>`:''}`;
const hear=step=>speak(step.item.en,step.kind==='one'||step.missed?step.item.ko:'');
window.listenHear=()=>{if(round){stopTalking();hear(round.steps[round.at]);}};
window.listenPick=function(key){
 const step=round?.steps[round.at];if(!step||step.done||step.kind==='three')return;
 const card=app.querySelector(`[data-key="${key}"]`),note=document.getElementById('listenNote'),text=document.getElementById('listenText');
 if(key!==step.item.key){
  step.missed=true;round.wrong++;card.classList.add('not');card.disabled=true;
  // A miss brings the meaning back, and the word returns to the first step next time.
  mark(step.item.key,{solo:false});text.innerHTML=textLine(step.item,true);note.textContent='괜찮아! 뜻도 함께 들어 봐.';
  const mine=round,at=round.at;window.storyVoice.say(LINES.again).then(()=>{if(round===mine&&mine.at===at&&!step.done)hear(step);});return;
 }
 step.done=true;card.classList.add('yes');app.querySelectorAll('.listen-card').forEach(c=>c.disabled=true);
 text.innerHTML=textLine(step.item,true);
 if(step.kind==='two'&&!step.missed){round.understood++;mark(step.item.key,{solo:true});}
 note.textContent=step.missed?'이제 찾았다!':step.kind==='two'?'와, 영어만 듣고 알아들었어!':'맞아! 잘 들었어!';
 window.storyVoice.say(step.item.en,'listen');ready();
};
function ready(){const b=document.getElementById('listenNext');b.hidden=false;b.textContent=round.at===round.steps.length-1?'다 했어! →':'다음 →';}
window.listenNext=function(){
 if(!round?.steps[round.at]?.done)return;
 window.storyVoice.stop();dropVoice();
 if(round.at<round.steps.length-1){round.at++;show();}else finish();
};

// ---- saying it ----
const canRecord=()=>store.settings.recordVoice!==false&&!!navigator.mediaDevices?.getUserMedia&&typeof MediaRecorder==='function';
const speaking=item=>`<div class="listen-say"><div class="listen-picture">${storyScenes[item.art]}</div><div class="listen-tools" id="listenTools">${tools('start')}</div></div>`;
function tools(state){
 if(!canRecord()||state==='nomic')return `<button type="button" class="listen-big" onclick="listenSaid()">${icon.mic}<b>말했어!</b></button>`;
 if(state==='wait')return `<button type="button" class="listen-big" disabled>${icon.mic}<b>준비 중…</b></button>`;
 if(state==='on')return `<button type="button" class="listen-big recording" onclick="listenStop()">${icon.mic}<b>지금 말해 봐!</b><i aria-hidden="true"></i></button>`;
 if(state==='got')return `<button type="button" class="listen-big mine" onclick="listenMine()">${icon.play}<b>내 목소리</b></button><button type="button" class="quiet" onclick="listenRecord()">다시 말하기</button>`;
 return `<button type="button" class="listen-big" onclick="listenRecord()">${icon.mic}<b>눌러서 말하기</b></button>`;
}
const setTools=s=>{const t=document.getElementById('listenTools');if(t)t.innerHTML=tools(s);};
let take=0,recorder=null,stream=null,timer=0,mineUrl='';
const mine=new Audio();
function closeMic(){clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;}
function stopTalking(){mine.pause();}
function dropVoice(){
 take++;mine.pause();if(recorder?.state==='recording')recorder.stop();recorder=null;closeMic();
 if(mineUrl){URL.revokeObjectURL(mineUrl);mineUrl='';mine.removeAttribute('src');}
 if(round)round.busy=false;
}
window.listenRecord=async function(){
 const step=round?.steps[round.at];if(!step||step.kind!=='three')return;
 window.storyVoice.stop();dropVoice();round.busy=true;const id=take,note=document.getElementById('listenNote');note.textContent='';setTools('wait');
 let s;
 try{s=await navigator.mediaDevices.getUserMedia({audio:true});}
 catch(e){if(id!==take)return;round.busy=false;setTools('nomic');note.textContent='마이크 없이 큰 소리로 말해도 좋아!';return;}
 if(id!==take){s.getTracks().forEach(t=>t.stop());return;}
 stream=s;const parts=[];
 try{
  const rec=recorder=new MediaRecorder(s);
  rec.ondataavailable=e=>{if(e.data?.size)parts.push(e.data);};
  rec.onstop=()=>{
   if(id!==take)return;closeMic();recorder=null;round.busy=false;
   if(!parts.length){setTools('start');note.textContent='한 번 더 말해 볼까?';return;}
   mineUrl=URL.createObjectURL(new Blob(parts,{type:rec.mimeType||parts[0].type}));mine.src=mineUrl;
   setTools('got');note.textContent='내 목소리를 들어 봐!';said(step);listenMine();
  };
  rec.start();setTools('on');timer=setTimeout(()=>{if(id===take)listenStop();},step.item.en.includes(' ')?4500:3200);
 }catch(e){if(id!==take)return;closeMic();recorder=null;round.busy=false;setTools('nomic');note.textContent='마이크 없이 큰 소리로 말해도 좋아!';}
};
window.listenStop=()=>{clearTimeout(timer);if(recorder?.state==='recording')recorder.stop();};
window.listenMine=()=>{if(!mineUrl)return;window.storyVoice.stop();mine.currentTime=0;mine.play().catch(()=>{});};
window.listenSaid=()=>{const step=round?.steps[round.at];if(!step)return;said(step);document.getElementById('listenNote').textContent='좋아! 멋진 목소리야!';};
function said(step){if(!step.done){step.done=true;mark(step.item.key,{said:count(known(step.item.key).said)+1});}ready();}

// ---- finishing ----
function finish(){
 const r=round;round=null;
 const id=store.friend,before=evoIndex();store.stickers[id]=evoStars(id)+1;
 store.history.push({date:new Date().toISOString(),mode:'english',level:ageFor('english'),helps:0,retries:r.wrong,minutes:Math.max(1,Math.round((Date.now()-r.started)/60000)),friend:id,types:['listen']});store.history=store.history.slice(-100);save();
 const evolved=evoIndex()>before,line=EVOLUTION_LINES[id];page='reward';
 app.innerHTML=`<section class="panel celebrate">${evolved?`<div class="evo-transition">${evoImage(before)}<span aria-hidden="true">→</span>${img(id)}</div>`:img(id,'rewardimg')}<h1>${evolved?`${koJosa(friend().name,'으로/로')} 진화했어요!`:'귀 쫑긋 영어, 잘 마쳤어요!'}</h1><p class="sub">${line.baseName} 계열의 별 한 개를 받았어요.</p>${evoProgress()}<div class="actions"><button class="primary" onclick="showListen()">다른 이야기 듣기</button><button class="quiet" onclick="showHome()">오늘은 여기까지</button></div></section>`;
 const praise=r.understood?`영어만 듣고 ${r.understood}개를 알아들었구나!`:r.wrong?'다시 들으면서 끝까지 해냈구나!':'귀를 쫑긋하고 끝까지 들었구나!';
 const fresh=window.questFinish?.('english',praise);
 if(!fresh)guide(LINES.end);
 window.scrollTo(0,0);
}

// ---- entrance, settings and leaving ----
const home=showHome;
showHome=function(){
 dropVoice();round=null;home();
 app.querySelector('.quest-card')?.insertAdjacentHTML('afterend',`<button type="button" class="listen-door" onclick="showListen()"><span class="listen-door-ear" aria-hidden="true">${icon.ear}</span><span><b>귀 쫑긋 영어</b><small>${questInfo.quest().days[questInfo.dayKey()]?.english?'듣고, 고르고, 따라 말해 봐!':'이걸 해도 오늘의 영어 끝!'}</small></span><i aria-hidden="true">▶</i></button>`);
};
const leaving=f=>function(...args){dropVoice();round=null;return f.apply(this,args);};
showBook=leaving(showBook);showCatalog=leaving(showCatalog);startGame=leaving(startGame);showQuest=leaving(showQuest);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&round?.steps[round.at]?.kind==='three'){dropVoice();if(page==='listen')setTools('start');}});
window.addEventListener('pagehide',()=>dropVoice());
document.getElementById('voiceMeaning').closest('.setting').insertAdjacentHTML('afterend','<div class="setting"><h3>귀 쫑긋 영어</h3><p id="listenStats"></p><label class="togglelabel"><input id="recordVoice" type="checkbox">따라 말하기에서 내 목소리 들어 보기</label><p>처음 녹음할 때 마이크 사용을 물어봐요. 녹음은 저장하거나 보내지 않고, 다음으로 넘어가면 바로 지워져요. 발음을 채점하지 않아요.</p></div>');
const recordBox=document.getElementById('recordVoice');
recordBox.checked=store.settings.recordVoice!==false;
recordBox.onchange=()=>{store.settings.recordVoice=recordBox.checked;save();};
const open=openParents;
openParents=function(){open();const s=listenInfo.stats();document.getElementById('listenStats').textContent=`전체 ${s.total}개 중 뜻 없이 영어만 듣고 알아들은 말 ${s.solo}개, 따라 말해 본 말 ${s.said}개예요.`;};
document.getElementById('parentBtn').onclick=openParents;
document.getElementById('reallyReset').addEventListener('click',()=>{store.listen={};save();});
if(page==='home')showHome();
})();
