// Today's adventure: one English and one math round a day earn a calendar stamp and a wish star. Wish stars are separate from the evolution stars and only an adult can approve good deeds or spend them.
(()=>{
const GOALS=[5,10,15,20,30],pad=n=>String(n).padStart(2,'0');
const dayKey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const isDay=k=>/^\d{4}-\d{2}-\d{2}$/.test(k),count=v=>Math.max(0,Math.floor(Number(v)||0));

// ---- pictures (100 x 100), original artwork ----
const INK='#43302b';
const o=(x,y,w,h,f,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" ${x2}/>`;
const r=(x,y,w,h,q,f,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${x2}/>`;
const p=(d,f,x2='')=>`<path d="${d}" fill="${f}" ${x2}/>`;
const l=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const face=(y,g=11)=>o(50-g,y,3,4,INK)+o(50+g,y,3,4,INK)+o(50-g+1,y-1.5,1,1.3,'#fff')+o(50+g+1,y-1.5,1,1.3,'#fff')+o(50-g-7,y+7,4,2.6,'#ff8f86','opacity=".6"')+o(50+g+7,y+7,4,2.6,'#ff8f86','opacity=".6"')+l(`M45 ${y+6}Q50 ${y+11} 55 ${y+6}`,INK,2.4);
const STAR='M50 14L60.600 36.500L85 39.800L67 56.800L71.500 81L50 69L28.500 81L33 56.800L15 39.800L39.400 36.500Z';
const STAMPS={
 star:['별','#fff1bd',p(STAR,'#ffc845','stroke="#eda92c" stroke-width="5" stroke-linejoin="round"')+face(50)],
 flower:['꽃','#ffe3ea',Array.from({length:6},(_,i)=>o(50+22*Math.cos(i*1.0472),50+22*Math.sin(i*1.0472),15,15,i%2?'#ff9fb6':'#ffb3c5')).join('')+o(50,50,18,18,'#ffd75e')+face(48,7)],
 rainbow:['무지개','#dff3ff',['#ff8a7a','#ffc14f','#8fd17c','#6db8ea'].map((c,i)=>l(`M${18+i*7} 66A${32-i*7} ${32-i*7} 0 0 1 ${82-i*7} 66`,c,7.5)).join('')+[[24,70],[76,70]].map(([x,y])=>o(x-7,y,9,8,'#fff')+o(x+7,y,9,8,'#fff')+o(x,y-5,10,9,'#fff')).join('')],
 berry:['딸기','#ffe6df',p('M50 86Q18 66 22 42Q28 26 50 32Q72 26 78 42Q82 66 50 86Z','#f4594f')+p('M50 36L30 30L40 24L38 14L50 22L62 14L60 24L70 30Z','#6cb65c')+[[33,46],[67,46],[40,70],[60,70],[50,78]].map(([x,y])=>o(x,y,1.8,2.6,'#ffe19a')).join('')+face(54,10)],
 butterfly:['나비','#ece5ff',[-1,1].map(i=>o(50+i*20,38,17,17,'#a58be6')+o(50+i*16,65,13,14,'#c7b4f5')+o(50+i*20,38,8,8,'#ffd75e')+o(50+i*16,65,5,6,'#ff9fb6')).join('')+l('M46 24Q42 14 36 14M54 24Q58 14 64 14',INK,2.6)+r(45,24,10,54,5,'#6d5aa8')],
 heart:['하트','#ffe1e6',p('M50 84Q12 58 16 36Q22 16 40 22Q48 26 50 34Q52 26 60 22Q78 16 84 36Q88 58 50 84Z','#ff7f8f')+o(32,34,6,4,'#ffc3ca','transform="rotate(-35 32 34)"')+face(46)],
 moon:['달','#e0e6ff',p('M62 14A36 36 0 1 0 86 62A29 29 0 0 1 62 14Z','#ffd75e')+o(38,52,3,4,INK)+o(56,58,3,4,INK)+l('M42 64Q46 69 51 66',INK,2.4)+[[74,26],[84,44]].map(([x,y])=>o(x,y,3,3,'#ffc845')).join('')],
 crown:['왕관','#fff0b0',p('M16 34L32 52L50 20L68 52L84 34L78 76H22Z','#ffc21f','stroke="#e2992a" stroke-width="4" stroke-linejoin="round"')+r(21,72,58,11,4,'#f2a52c')+[[16,33,'#ff7f8f'],[50,19,'#6db8ea'],[84,33,'#8fd17c']].map(([x,y,c])=>o(x,y,6,6,c)).join('')+face(58,10)]
};
const DEEDS={
 toys:['장난감 정리',p('M20 48H80L74 88H26Z','#ffb14e')+r(16,42,68,12,5,'#f2953a')+o(36,34,14,14,'#ff7f6e')+l('M24 30Q36 38 48 30','#fff',3)+r(52,18,24,24,5,'#5fb0de','transform="rotate(12 64 30)"')+p('M50 60L53 67L60 68L55 73L56 80L50 76L44 80L45 73L40 68L47 67Z','#fff1bd')],
 laundry:['빨래 넣기',r(20,10,60,80,10,'#eaf3f8','stroke="#a9c8d8" stroke-width="3"')+r(28,17,20,7,3,'#a9c8d8')+o(66,21,4,4,'#ff9f8f')+o(50,56,24,24,'#a9c8d8')+o(50,56,18,18,'#dff4ff')+p('M34 60Q42 50 50 58T66 57Q64 74 50 74Q36 74 34 60Z','#7cc4ec')+p('M44 48l8-4 6 6-6 7-9-2Z','#ffb3c5')],
 table:['식탁 돕기',o(50,54,34,34,'#fff','stroke="#ffc9d3" stroke-width="5"')+o(50,54,20,20,'#fff4e2')+o(44,52,8,8,'#8fd17c')+o(56,50,7,7,'#ff8a7a')+o(52,61,7,6,'#ffc845')+l('M9 30V46Q9 52 9 84M5 30V42M13 30V42','#9fb1bb',3)+o(91,38,5,9,'#9fb1bb')+l('M91 46V84','#9fb1bb',4)],
 teeth:['스스로 양치',p('M28 30Q30 18 42 22Q50 26 58 22Q70 18 72 30Q74 48 66 58Q64 74 58 74Q54 72 54 62Q50 56 46 62Q46 72 42 74Q36 74 34 58Q26 48 28 30Z','#fff','stroke="#b9dcec" stroke-width="3"')+face(38,8)+`<g transform="rotate(-24 50 84)">${r(18,80,66,8,4,'#5fb0de')}${r(66,70,18,11,3,'#e8f7ff')}</g>`+o(80,58,5,5,'#cdeefc')+o(20,62,4,4,'#cdeefc')],
 book:['책 읽기',p('M50 30Q34 18 12 24V78Q34 72 50 84Q66 72 88 78V24Q66 18 50 30Z','#ff8a7a')+p('M50 34Q36 24 18 28V71Q36 67 50 77Z','#fffaf0')+p('M50 34Q64 24 82 28V71Q64 67 50 77Z','#fff3dc')+l('M26 40Q34 39 42 43M26 50Q34 49 42 53','#d9bf98',3)+p('M66 40l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z','#ffc845')],
 help:['친구 돕기',o(32,32,13,13,'#ffdcc0')+p('M19 30Q20 14 34 16Q46 18 45 30Q34 24 19 30Z','#5b3a2e')+o(68,32,13,13,'#ffdcc0')+p('M55 30Q54 16 68 16Q82 16 81 30Q70 22 55 30Z','#2f3a4d')+p('M14 86Q14 50 32 50Q50 50 50 86Z','#ffc845')+p('M50 86Q50 50 68 50Q86 50 86 86Z','#7cc4ec')+p('M50 72Q38 63 41 55Q46 50 50 57Q54 50 59 55Q62 63 50 72Z','#ff7f8f')]
};
const svg=(body,cls='')=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
const stampArt=id=>{const s=STAMPS[id]||STAMPS.star;return svg(o(50,50,48,48,'#fff')+o(50,50,45,45,s[1])+`<g transform="translate(9 9) scale(.82)">${s[2]}</g>`,'quest-stamp');};
const starArt=on=>svg(p(STAR,on?'#ffc845':'#fff',`stroke="${on?'#eda92c':'#dccfb0'}" stroke-width="6" stroke-linejoin="round" ${on?'':'stroke-dasharray="7 6"'}`)+(on?face(50,9):''),'wish-star '+(on?'on':''));

// ---- saved progress ----
function quest(){
 const q=store.quest&&typeof store.quest==='object'&&!Array.isArray(store.quest)?store.quest:(store.quest={});
 q.wish=typeof q.wish==='string'?q.wish.slice(0,30):'';
 if(!GOALS.includes(q.goal))q.goal=10;
 if(!q.days||typeof q.days!=='object'||Array.isArray(q.days))q.days={};
 q.deeds=Array.isArray(q.deeds)?q.deeds.filter(d=>d&&DEEDS[d.kind]&&isDay(d.day)):[];
 q.wins=Array.isArray(q.wins)?q.wins.slice(-30):[];
 q.earned=count(q.earned);q.used=Math.min(count(q.used),q.earned);
 return q;
}
const stars=()=>{const q=quest();return q.earned-q.used;};
const today=()=>quest().days[dayKey()]||{};
const pending=()=>quest().deeds.filter(d=>!d.ok);
function recordRound(mode){
 const q=quest(),key=dayKey(),day=q.days[key]||={},before=!!day.stamp;
 day[mode]=true;
 if(day.english&&day.math&&!before){
  const last=Object.keys(q.days).filter(k=>k<key&&q.days[k].stamp).sort().at(-1),avoid=last&&q.days[last].stamp;
  // The crown is a surprise: it is never announced beforehand and gives nothing extra.
  const plain=Object.keys(STAMPS).filter(k=>k!=='crown'&&k!==avoid);
  day.stamp=avoid!=='crown'&&Math.random()<.15?'crown':plain[Math.floor(Math.random()*plain.length)];
  q.earned++;
 }
 const old=Object.keys(q.days).sort();for(const k of old.slice(0,Math.max(0,old.length-400)))delete q.days[k];
 save();
 return !before&&!!day.stamp;
}

// ---- narration ----
const LINES={
 start:'영어와 수학을 한 번씩 하면 오늘의 도장을 받아요!',math:'이제 수학 탐험을 하면 오늘의 도장을 받아요!',english:'이제 영어 모험을 하면 오늘의 도장을 받아요!',
 done:'오늘의 모험을 모두 마쳤어요! 도장과 소원별을 받았어요!',rest:'오늘의 모험은 끝났어요. 내일 또 만나요!',
 asked:'엄마 아빠에게 보여 주세요! 확인하면 소원별을 받아요.',ready:'소원별을 다 모았어요! 엄마 아빠와 함께 소원을 이뤄요!'
};
window.questLines=LINES;
const speak=(key,auto=false)=>{if(auto&&store.settings.autoVoice===false)return;window.storyVoice?.say?.(LINES[key]);};
const status=()=>stars()>=quest().goal&&quest().wish?'ready':today().stamp?'rest':today().english?'math':today().math?'english':'start';
window.questSpeak=()=>speak(status());
const speaker=()=>store.settings.voice===false?'':'<button type="button" class="quest-say" onclick="questSpeak()" aria-label="안내 듣기"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l11-9v28l-11-9H8Z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M33 18q5 6 0 12M38 12q10 12 0 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button>';

// ---- shared pieces ----
const helper=mode=>['char','bulb','squirt'].filter(x=>x!==store.friend)[mode==='english'?0:1];
const NAMES={english:'영어 모험',math:'수학 탐험'};
const step=mode=>{const done=!!today()[mode];return `<button type="button" class="quest-step ${mode} ${done?'done':''}" onclick="startGame('${mode}')" aria-label="${NAMES[mode]} ${done?'마쳤어요. 한 번 더 하기':'시작하기'}"><span class="quest-face" aria-hidden="true">${img(helper(mode))}</span><b>${NAMES[mode]}</b><i aria-hidden="true">${done?'✓':'▶'}</i></button>`;};
const slot=()=>{const s=today().stamp;return `<div class="quest-slot ${s?'got':''}" role="img" aria-label="${s?'오늘의 도장 '+STAMPS[s]?.[0]:'오늘의 도장 자리'}">${s?stampArt(s):'<span>도장</span>'}</div>`;};
const message=()=>({start:'둘 다 하면 오늘의 도장!',math:'수학 탐험만 하면 도장!',english:'영어 모험만 하면 도장!',rest:'오늘의 모험 끝! 내일 또 만나!',ready:'소원별을 다 모았어!'})[status()];
function wishRow(){
 const q=quest(),n=stars(),shown=Math.min(n,q.goal);
 return `<div class="wish-stars" style="--wish-columns:${q.goal<=5?5:q.goal<=20?5:10}" role="img" aria-label="소원별 ${q.goal}개 중 ${shown}개">${Array.from({length:q.goal},(_,i)=>starArt(i<shown)).join('')}</div>`;
}

// ---- home card ----
const home=showHome;
showHome=function(){
 home();
 const intro=app.querySelector('.lab-intro');if(!intro)return;
 const q=quest();
 intro.insertAdjacentHTML('afterend',`<section class="quest-card" aria-label="오늘의 모험"><div class="quest-head"><h2>오늘의 모험</h2><p>${message()}</p>${speaker()}</div><div class="quest-path">${step('english')}<span class="quest-plus" aria-hidden="true">+</span>${step('math')}<span class="quest-plus" aria-hidden="true">=</span>${slot()}</div><button type="button" class="quest-open" onclick="showQuest()">${starArt(true)}<span>소원별 <b>${Math.min(stars(),q.goal)}</b> / ${q.goal}</span><em>달력과 소원 보기 →</em></button></section>`);
 badge();
};
function badge(){
 const b=document.getElementById('parentBtn'),n=pending().length;
 b.textContent='보호자';b.classList.toggle('has-pending',n>0);
 if(n)b.insertAdjacentHTML('beforeend',`<span class="pending-count" aria-label="확인할 착한 일 ${n}개">${n}</span>`);
}

// ---- calendar page ----
let month=0;
function calendar(){
 const now=new Date(),first=new Date(now.getFullYear(),now.getMonth()+month,1),y=first.getFullYear(),m=first.getMonth(),q=quest();
 const total=new Date(y,m+1,0).getDate(),got=Array.from({length:total},(_,i)=>`${y}-${pad(m+1)}-${pad(i+1)}`);
 const cells=got.map((k,i)=>{const d=q.days[k]||{},half=!d.stamp&&(d.english||d.math);return `<div class="cal-day ${k===dayKey()?'now':''} ${half?'half':''}" aria-label="${m+1}월 ${i+1}일${d.stamp?', '+(STAMPS[d.stamp]?.[0]||'')+' 도장':half?', 한 가지 완료':''}"><span>${i+1}</span>${d.stamp?stampArt(d.stamp):half?'<i></i>':''}</div>`;}).join('');
 return `<div class="cal-head"><button type="button" class="quiet" onclick="questMonth(-1)" aria-label="지난달">‹</button><h2>${y===now.getFullYear()?'':y+'년 '}${m+1}월 도장 <b>${got.filter(k=>q.days[k]?.stamp).length}개</b></h2><button type="button" class="quiet" onclick="questMonth(1)" aria-label="다음 달" ${month>=0?'disabled':''}>›</button></div><div class="cal-grid"><strong>일</strong><strong>월</strong><strong>화</strong><strong>수</strong><strong>목</strong><strong>금</strong><strong>토</strong>${'<div></div>'.repeat(first.getDay())}${cells}</div>`;
}
window.questMonth=n=>{month=Math.max(-24,Math.min(0,month+n));document.getElementById('questCalendar').innerHTML=calendar();};
const deedButton=k=>{const asked=quest().deeds.find(d=>d.kind===k&&d.day===dayKey());return `<button type="button" class="deed ${asked?asked.ok?'ok':'asked':''}" onclick="questDeed('${k}')" ${asked?'disabled':''}>${svg(DEEDS[k][1])}<b>${DEEDS[k][0]}</b><small>${asked?asked.ok?'별을 받았어!':'확인 기다리는 중':'했어요!'}</small></button>`;};
window.showQuest=function(){
 window.storyVoice?.stop();cancelDrag();page='quest';session=null;month=0;warning();
 const q=quest(),n=stars(),ready=n>=q.goal&&q.wish;
 app.innerHTML=`<div class="quest-page"><div class="playtop"><button class="quiet" onclick="showHome()">‹ 처음으로</button>${speaker()}</div><section class="quest-box quest-today"><div class="quest-head"><h1>오늘의 모험</h1><p>${message()}</p></div><div class="quest-path">${step('english')}<span class="quest-plus" aria-hidden="true">+</span>${step('math')}<span class="quest-plus" aria-hidden="true">=</span>${slot()}</div></section>
 <div class="quest-columns"><section class="quest-box wish-box ${ready?'ready':''}"><h2>내 소원</h2>${q.wish?`<p class="wish-name">${esc(q.wish)}</p>`:'<p class="wish-name empty">무엇을 하고 싶어?</p>'}${wishRow()}<p class="wish-left">${ready?'소원별을 다 모았어!':n>=q.goal?'별을 다 모았어! 소원을 정해 봐!':`${q.goal-n}개 더 모으면 소원이 이루어져!`}</p>${ready?'<button class="primary" onclick="questGrant()">소원 이루기</button>':q.wish?'':'<button class="quiet" onclick="questSettings()">엄마 아빠와 소원 정하기</button>'}${q.wins.length?`<p class="wish-wins">이룬 소원 ${q.wins.length}개 · ${q.wins.slice(-3).reverse().map(w=>esc(w.wish)).join(', ')}</p>`:''}</section>
 <section class="quest-box" id="questCalendar">${calendar()}</section></div>
 <section class="quest-box"><h2>착한 일을 했어요</h2><p class="deed-note" id="deedNote" role="status">한 일을 눌러 봐! 엄마 아빠가 확인하면 소원별을 받아.</p><div class="deed-grid">${Object.keys(DEEDS).map(deedButton).join('')}</div>${pending().length?`<button class="quiet deed-check" onclick="questApprove()">엄마 아빠 확인하기 · ${pending().length}개</button>`:''}</section></div>`;
 badge();window.scrollTo(0,0);
};
window.questDeed=function(kind){
 const q=quest(),day=dayKey();
 if(!DEEDS[kind]||q.deeds.some(d=>d.kind===kind&&d.day===day))return;
 q.deeds.push({kind,day,ok:false});q.deeds=q.deeds.slice(-200);save();
 const y=window.scrollY;showQuest();window.scrollTo(0,y);
 document.getElementById('deedNote').textContent=`${DEEDS[kind][0]}, 정말 멋지다! 엄마 아빠에게 보여 줘!`;
 speak('asked',true);
};

// ---- adults only ----
document.body.insertAdjacentHTML('beforeend','<dialog id="questGate" aria-labelledby="gateTitle"><h2 id="gateTitle">어른 확인</h2><p>엄마 아빠가 답을 적어 주세요.</p><form id="gateForm"><label for="gateAnswer" id="gateQuestion"></label><input id="gateAnswer" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="4"><p id="gateProblem" role="status"></p><div class="dialog-actions"><button type="submit" class="primary">확인</button><button type="button" class="quiet" id="gateClose">닫기</button></div></form></dialog><dialog id="questAdult" aria-labelledby="adultTitle"></dialog>');
const gate=document.getElementById('questGate'),adult=document.getElementById('questAdult');
let wanted=null,answer=0,openUntil=0;
function newSum(){const a=6+Math.floor(Math.random()*4),b=12+Math.floor(Math.random()*8);answer=a*b;document.getElementById('gateQuestion').textContent=`${b} × ${a} = ?`;document.getElementById('gateAnswer').value='';}
function adultOnly(next){
 if(Date.now()<openUntil){next();return;}
 wanted=next;newSum();document.getElementById('gateProblem').textContent='';gate.showModal();document.getElementById('gateAnswer').focus();
}
document.getElementById('gateForm').onsubmit=e=>{
 e.preventDefault();
 if(Number(document.getElementById('gateAnswer').value.trim())!==answer||!document.getElementById('gateAnswer').value.trim()){newSum();document.getElementById('gateProblem').textContent='답이 달라요. 새 문제를 풀어 주세요.';return;}
 openUntil=Date.now()+120000;gate.close();const next=wanted;wanted=null;next?.();
};
document.getElementById('gateClose').onclick=()=>gate.close();
document.addEventListener('visibilitychange',()=>{if(document.hidden)openUntil=0;});
const refresh=()=>{if(page==='quest'){const y=window.scrollY;showQuest();window.scrollTo(0,y);}else if(page==='home')showHome();badge();};
adult.addEventListener('close',()=>{openUntil=0;refresh();});
const adultHead=t=>`<div class="dialogtop"><h2 id="adultTitle">${t}</h2><button type="button" class="quiet" onclick="closeDialog('questAdult')">닫기</button></div>`;
const showAdult=html=>{adult.innerHTML=html;if(!adult.open)adult.showModal();};
const deedList=()=>{const list=pending();return list.length?`<ul class="adult-deeds">${list.map(d=>`<li>${svg(DEEDS[d.kind][1])}<span><b>${DEEDS[d.kind][0]}</b><small>${Number(d.day.slice(5,7))}월 ${Number(d.day.slice(8))}일</small></span><button type="button" class="primary" data-yes="${d.kind}|${d.day}">별 주기</button><button type="button" class="quiet" data-no="${d.kind}|${d.day}">지우기</button></li>`).join('')}</ul><p class="adult-tip">별을 주기 전에 무엇을 잘했는지 말로 먼저 칭찬해 주세요.</p>`:'<p>확인할 착한 일이 없어요.</p>';};
function bindDeeds(again){
 const find=v=>{const [kind,day]=v.split('|');return quest().deeds.findIndex(d=>!d.ok&&d.kind===kind&&d.day===day);};
 adult.querySelectorAll('[data-yes]').forEach(b=>b.onclick=()=>{const i=find(b.dataset.yes);if(i<0)return;const q=quest();q.deeds[i].ok=true;q.earned++;save();again();});
 adult.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>{const i=find(b.dataset.no);if(i<0)return;quest().deeds.splice(i,1);save();again();});
}
function approve(){showAdult(adultHead('착한 일 확인')+deedList());bindDeeds(approve);}
window.questApprove=()=>adultOnly(approve);
function settings(){
 const q=quest();
 showAdult(adultHead('소원권과 착한 일')+`<div class="setting"><label for="wishName">아이의 소원</label><input id="wishName" type="text" maxlength="30" autocomplete="off" placeholder="예: 가족과 공원에서 소풍" value="${esc(q.wish)}"><p>물건보다 함께하는 소원을 추천해요. 소원은 이 기기에만 저장돼요.</p><label for="wishGoal">필요한 소원별</label><select id="wishGoal">${GOALS.map(n=>`<option value="${n}" ${n===q.goal?'selected':''}>${n}개</option>`).join('')}</select><p>오늘의 모험을 마치면 하루에 1개, 착한 일은 확인할 때마다 1개예요. 진화에 쓰는 별은 줄지 않아요.</p></div><div class="setting"><h3>착한 일 확인</h3>${deedList()}</div><div class="setting"><h3>지금 소원별 ${stars()}개</h3><div class="dialog-actions"><button type="button" class="quiet" id="wishPlus">1개 주기</button><button type="button" class="quiet" id="wishMinus" ${stars()?'':'disabled'}>1개 빼기</button></div><p>미리 약속하지 않은 깜짝 선물이나 잘못 준 별을 고칠 때 써요.</p></div>`);
 const name=adult.querySelector('#wishName');
 name.oninput=()=>{quest().wish=name.value.trim().slice(0,30);save();};
 adult.querySelector('#wishGoal').onchange=e=>{quest().goal=Number(e.target.value);save();};
 adult.querySelector('#wishPlus').onclick=()=>{quest().earned++;save();settings();};
 adult.querySelector('#wishMinus').onclick=()=>{if(stars()>0){quest().earned--;save();settings();}};
 bindDeeds(settings);
}
window.questSettings=()=>adultOnly(settings);
window.questGrant=()=>adultOnly(()=>{
 const q=quest();if(!q.wish||stars()<q.goal)return;
 showAdult(adultHead('소원 이루기')+`<div class="wish-ticket"><small>소원권</small><strong>${esc(q.wish)}</strong><span>소원별 ${q.goal}개</span></div><p>소원권을 쓰면 별 ${q.goal}개가 줄고, 새 소원을 정할 수 있어요. 소원을 이룬 날에 눌러 주세요.</p><div class="dialog-actions"><button type="button" class="primary" id="grantYes">소원권 쓰기</button></div>`);
 adult.querySelector('#grantYes').onclick=()=>{const now=quest();if(!now.wish||stars()<now.goal)return;now.wins.push({wish:now.wish,day:dayKey(),goal:now.goal});now.used+=now.goal;now.wish='';save();adult.close();};
});

// ---- after a round ----
const finish=finishGame;
finishGame=function(){
 const playing=session,was=playing?.finished;finish();
 if(!playing||was||!playing.finished)return;
 result(playing.mode,playing.retries?'틀려도 다시 생각해서 끝까지 풀었구나!':playing.helps?'힌트를 보고 스스로 답을 찾았구나!':'열 문제를 차근차근 끝까지 풀었구나!');
};
// The listening round counts as the English half of the day. Returns true when it brings the stamp.
window.questFinish=result;
function result(mode,praise){
 const fresh=recordRound(mode),panel=app.querySelector('.celebrate');if(!panel)return fresh;
 const other=mode==='english'?'math':'english',done=today();
 const html=fresh?`<section class="quest-result new"><div class="stamp-drop">${stampArt(done.stamp)}</div><h2>${done.stamp==='crown'?'깜짝 왕관 도장이야!':'오늘의 도장을 받았어!'}</h2><p>소원별도 하나 받았어. 지금 ${stars()}개야!</p><button class="quiet" onclick="showQuest()">달력에서 보기</button></section>`
  :done.stamp?'<section class="quest-result"><p>오늘의 도장은 이미 받았어. 더 해 보다니 멋져!</p></section>'
  :`<section class="quest-result"><h2>오늘의 모험 절반 끝!</h2><p>${NAMES[other]}까지 하면 오늘의 도장을 받아. 쉬었다가 해도 괜찮아!</p>${`<button class="primary" onclick="startGame('${other}')">${NAMES[other]} 하기 →</button>`}</section>`;
 const title=panel.querySelector('h1');if(title?.textContent==='오늘의 모험, 잘 마쳤어요!'&&!fresh)title.textContent=NAMES[mode]+', 잘 마쳤어요!';
 panel.querySelector('.sub')?.insertAdjacentHTML('afterend',`<p class="quest-praise">${praise}</p>${html}`);
 if(page!=='reward'||fresh||session)speak(fresh?'done':done.stamp?'rest':other,true);
 return fresh;
}

// ---- parent settings, reset and a new day ----
const open=openParents;
openParents=function(){open();document.getElementById('questOpen').textContent=pending().length?`소원과 착한 일 관리 · 확인할 일 ${pending().length}개`:'소원과 착한 일 관리';};
document.getElementById('parentBtn').onclick=openParents;
document.querySelector('#parents .notice').insertAdjacentHTML('afterend','<div class="setting"><h3>오늘의 모험과 소원권</h3><button type="button" class="primary" id="questOpen">소원과 착한 일 관리</button><p>영어와 수학을 한 판씩 하면 도장과 소원별을 하루에 한 번 받아요. 쉬는 날이 있어도 모은 것은 줄지 않아요.</p></div>');
document.getElementById('questOpen').onclick=()=>{closeDialog('parents');questSettings();};
document.querySelector('#resetConfirm p').textContent='스티커와 놀이 기록, 도장 달력, 소원별을 모두 지워요. 되돌릴 수 없어요.';
document.getElementById('reallyReset').addEventListener('click',()=>{store.quest={};save();if(page==='home')showHome();badge();});
let shownDay=dayKey();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&shownDay!==dayKey()){shownDay=dayKey();if(!adult.open&&!gate.open)refresh();}});
window.questInfo={dayKey,quest,stars,STAMPS,DEEDS};
if(page==='home')showHome();
})();
