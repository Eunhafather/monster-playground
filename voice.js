// Recorded narration: English lessons in English, math lessons in Korean. Each sentence is one file in voice/, named by a hash of its text.
(()=>{
const norm=t=>String(t).replace(/’/g,"'").trim();
const pieces=t=>norm(t).split(/(?<=[.!?])\s+/).filter(Boolean);
const file=t=>'./voice/'+bankHash(t).toString(16).padStart(8,'0')+'.mp3';
// In the reading lesson the word itself stays silent until it has been answered.
const questionText=q=>q.catalogId==='e32'?q.phrase.replace(/Read the word: \w+\./,'Read the word.'):q.phrase;
// The articles are read "uh" and "un"; the letter A keeps its own name, so they use separate clips.
const optionText=(q,o)=>q.catalogId==='e32'?'':q.catalogId==='e34'?'article '+o.en:o.en;
// Math reads the sentence on screen, then the story or the equation that goes with it.
const mathText=q=>{
 if(q.kind==='drag'){
  const shown=app.querySelector('.task-head .prompt')?.textContent.trim()||q.prompt;
  return session.phase==='action'?[shown,`처음에는 ${q.a}개예요.`]:[shown];
 }
 return [q.prompt,['story','equation'].includes(q.scene?.kind)?q.scene.text:''].filter(Boolean);
};
// The Korean voice cannot say English words, and the reading lesson keeps its word silent, so those lines are shortened.
const SPOKEN={e07:'이 소리를 내는 동물을 찾아봐요.',e26:'끝소리가 비슷한 말을 골라요.',e32:'단어에 맞는 그림을 찾아봐요.'};
const meaningText=q=>{
 if(SPOKEN[q.catalogId])return SPOKEN[q.catalogId];
 return q.catalogId==='e34'?q.translation.replace(/[a-z]+의 첫소리/i,'첫소리'):q.translation;
};
const withMeaning=()=>store.settings.meaningVoice!==false;
const answerText=q=>q.catalogId==='e48'?q.explanation:q.catalogId==='e32'?q.options.find(o=>o.id===q.correct).en:'';
const enabled=()=>store.settings.voice!==false;
const SILENCE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const player=new Audio();player.preload='auto';
const loaded=new Map();
let turn=0,wake=null;
function clip(text){
 if(!loaded.has(text)){
  loaded.set(text,fetch(file(text)).then(r=>{if(!r.ok)throw Error('voice '+r.status);return r.blob();}).then(b=>URL.createObjectURL(b)).catch(e=>{loaded.delete(text);throw e;}));
  if(loaded.size>40){const [old,url]=loaded.entries().next().value;loaded.delete(old);url.then(URL.revokeObjectURL).catch(()=>{});}
 }
 return loaded.get(text);
}
const button=()=>app.querySelector('.say-question');
function show(state){const b=button();if(b){b.classList.toggle('saying',state==='question');b.setAttribute('aria-pressed',String(state==='question'));}}
function problem(text){const line=app.querySelector('.say-problem');if(line)line.textContent=text;}
function stop(){turn++;player.pause();wake?.();wake=null;show('');}
async function say(text,from,meaning=''){
 stop();
 if(!text||!enabled())return false;
 const rate=from!=='guide'&&from!=='listen'&&current()?.mode==='english'?1.025:1,mine=turn,first=[].concat(text).flatMap(pieces),list=first.concat(meaning?pieces(meaning):[]);
 problem('');show(from);
 // Starting inside the tap lets iPad Safari keep playing once the file arrives.
 player.src=SILENCE;player.play().catch(()=>{});
 try{
  const clips=list.map(clip);clips.forEach(c=>c.catch(()=>{}));
  for(let i=0;i<clips.length;i++){
   const url=await clips[i];if(mine!==turn)return false;
   await new Promise((done,fail)=>{wake=done;player.onended=done;player.onerror=()=>fail(Error('playback'));player.src=url;player.defaultPlaybackRate=player.playbackRate=i<first.length?rate:1;player.play().catch(fail);});
   if(mine!==turn)return false;
   if(i<clips.length-1)await new Promise(done=>setTimeout(done,i===first.length-1||from==='listen'?650:320));
   if(mine!==turn)return false;
  }
 }catch(e){
  if(mine!==turn)return false;
  problem(e.name==='NotAllowedError'?'스피커 버튼을 눌러 주세요.':'소리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.');
 }
 if(mine===turn){wake=null;show('');}
}
const current=()=>session?.deck?.[session.index];
window.sayQuestion=()=>{const q=current();if(q)say(q.mode==='english'?questionText(q):mathText(q),'question',q.mode==='english'&&withMeaning()?meaningText(q):'');};
window.storyVoice={stop,say:(text,from='guide',meaning='')=>say(text,from,meaning),meaningText,pieces,file,mathText,questionText,optionText,answerText};

const decorate=decorateQuestion;
decorateQuestion=function(){
 decorate();
 const q=current(),bubble=app.querySelector('.trail .task-head>div');
 if(!enabled()||!q||!bubble||bubble.querySelector('.say-question'))return;
 bubble.classList.add('has-voice');
 bubble.insertAdjacentHTML('beforeend','<button type="button" class="say-question" onclick="sayQuestion()" aria-label="문제 듣기" aria-pressed="false"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l11-9v28l-11-9H8Z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path class="wave" d="M33 18q5 6 0 12"/><path class="wave" d="M38 12q10 12 0 24"/></svg></button><p class="say-problem" role="status"></p>');
};
const choose=answerChoice;
answerChoice=function(id){
 const q=current(),o=q?.options?.find(x=>x.id===id);choose(id);
 if(q?.mode==='english'&&o&&q.kind!=='order')say(optionText(q,o),'option');
};
const place=bankOrderTap;
bankOrderTap=function(id){
 const q=current(),o=q?.options?.find(x=>x.id===id);place(id);
 if(q?.mode==='english'&&o)say(optionText(q,o),'option');
};
const advance=nextRound;
nextRound=function(){
 stop();advance();
 const q=current();
 if(q?.mode==='english'&&answerResult?.correct)say(answerText(q),'answer');
};
// Leaving a question always ends its narration.
const quietly=f=>function(...args){stop();return f.apply(this,args);};
loadQuestion=quietly(loadQuestion);confirmAnswerResult=quietly(confirmAnswerResult);
showHome=quietly(showHome);showBook=quietly(showBook);showCatalog=quietly(showCatalog);
openParents=quietly(openParents);requestDestination=quietly(requestDestination);finishGame=quietly(finishGame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
window.addEventListener('pagehide',stop);

// A new question is read as soon as it appears; one that is already solved stays quiet.
const auto=()=>store.settings.autoVoice!==false;
function announce(){if(auto()&&page==='play'&&session&&!session.solved&&!session.finished&&session.pendingId==null&&session.pendingValue==null)sayQuestion();}
const load=loadQuestion;
loadQuestion=function(...args){const r=load.apply(this,args);announce();return r;};
const begin=startGame;
startGame=function(...args){stop();const r=begin.apply(this,args);announce();return r;};
// Dragging the last berry brings up a second question.
const move=legacyCommitMove;
legacyCommitMove=function(...args){const before=session?.phase,r=move.apply(this,args);if(before==='action'&&session?.phase==='answer')announce();return r;};

const autoBox=document.getElementById('voiceAuto');
autoBox.checked=auto();
autoBox.onchange=()=>{store.settings.autoVoice=autoBox.checked;save();};
const meaningBox=document.getElementById('voiceMeaning');
meaningBox.checked=withMeaning();
meaningBox.onchange=()=>{store.settings.meaningVoice=meaningBox.checked;save();};
const box=document.getElementById('voiceOn');
box.checked=enabled();
box.onchange=()=>{store.settings.voice=box.checked;save();stop();if(page==='play'&&session)renderRound();};
})();
