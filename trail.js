// The guide stays outside all answer illustrations, including zero-count tasks.
(()=>{
 const art=(id,cls)=>'<span class="'+cls+'" aria-hidden="true">'+img(id)+'</span>';
 const others=()=>['char','bulb','squirt'].filter(id=>id!==store.friend);
 progress=function(){
   const n=session.index, total=session.deck.length;
   return `<div class="trail-top" data-mode="${session.mode}"><button class="quiet" onclick="requestDestination('home')">‹ 쉬기</button><div class="trail-path" aria-label="전체 ${total}문제 중 ${n+1}번째">${session.deck.map((_,i)=>`<i class="${i===n?'here':session.questionStates?.[i]?.solved?'past':''}"></i>`).join('')}<b>${n+1} / ${total}</b></div><span class="trail-stars">★ ${evoStars()}</span></div>`;
 };
 const originalDecorate=decorateQuestion;
 decorateQuestion=function(){
   originalDecorate();
   const head=app.querySelector('.task-head');
   if(!head||head.closest('.trail'))return;
   const panel=head.closest('.panel'),q=session.deck[session.index];
   panel.classList.add('trail',session.mode,store.friend);
   panel.dataset.lesson=q.catalogId;
   head.querySelector('img')?.remove();
   head.insertAdjacentHTML('afterbegin',art(store.friend,'guide'));
   const label=head.querySelector('.eyebrow');
   label.textContent=friend().name+'  ·  '+typeName(session.mode,q.catalogId);
   if(q.kind!=='drag')head.querySelector('.helper')?.remove();
   const hint=panel.querySelector('#hintBtn');
   if(hint)hint.innerHTML=art(others()[0],'tip-friend')+'힌트';
   const note=panel.querySelector('#speechLine');
   if(note)note.textContent='';
   const msg=panel.querySelector('#feedbackText');
   if(msg?.textContent==='보기를 골라요.')msg.textContent='';
   if(q.scene?.kind==='measure')panel.querySelector('.bank-scene')?.remove();
   if(['m01','m02','m03'].includes(q.catalogId)&&panel.querySelector('.bank-scene [data-count]')){
     panel.classList.add('counting');
     for(const card of panel.querySelectorAll('.option-card')){
       const opt=q.options.find(o=>o.id===card.dataset.option);
       if(opt?.visual==='number'&&Number.isInteger(opt.value))
          card.querySelector('.bank-choice-art').innerHTML='<strong class="bank-value">'+opt.value+'</strong>';
     }
   }
 };
 const oldAdvice=professorAdvice;
 professorAdvice=function(text,kind='hint'){
   const template=document.createElement('template');template.innerHTML=oldAdvice(text,kind);
   const portrait=template.content.querySelector('.professor-portrait');
   const id=others()[kind==='hint'?0:1];
   portrait.src=EVOLUTION_LINES[id].images[0];portrait.alt=EVOLUTION_LINES[id].baseName;
   template.content.querySelector('.professor-label').textContent=portrait.alt+(kind==='hint'?'의 힌트':'와 함께 다시 보기');
   return template.innerHTML;
 };
 const oldHint=giveHint;
 giveHint=function(){oldHint();app.querySelector('.professor-hint')?.setAttribute('aria-label','친구의 힌트')};
 const grade=nextRound;
 nextRound=function(){grade();if(answerResult?.correct&&document.getElementById('answerDialog').open)
   document.getElementById('answerIcon').innerHTML=art(store.friend,'win-friend')};
 const clock=clockSvg;
 clockSvg=function(q){
   const ticks=Array.from({length:60},(_,i)=>`<path transform="rotate(${i*6} 120 120)" d="M120 16v${i%5?3:7}" stroke="${i%5?'#a3c5c3':'#295668'}" stroke-width="${i%5?1.4:3}" stroke-linecap="round"/>`).join('');
   return clock(q).replace('r="115" fill="#fff" stroke="#9bb9af" stroke-width="4"/>','r="112" fill="#fffef7" stroke="#3b9d97" stroke-width="12"/>'+ticks).replace('stroke="#24644f"','stroke="#dc5e42"').replace('r="6" fill="#203f45"','r="7" fill="#ffcf58" stroke="#28495a" stroke-width="3"');
 };
})();

// Illustrated teaching materials. Counts and dimensions come from the original question.
(()=>{
const svg=(body,box='0 0 100 100')=>`<svg class="field-art" viewBox="${box}" aria-hidden="true">${body}</svg>`;
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const dot=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
const ink='#383044',pink='#f38b78',cream='#fff4da';
const pair=f=>f(-1)+f(1);
function animal(k){
 const fur=({duck:'#ffcd45',frog:'#89ce54',cow:'#fff8e6',cat:'#ffa647',dog:'#ffdb94',pig:'#ffb0ae',rabbit:'#fffdf6',lion:'#ffca5a',bear:'#bf8050',elephant:'#9bbcd7',bird:'#65c5ed',fish:'#ff8b55'})[k];
 if(!fur)return '';
 const shadow=dot(50,90,34,'#204e5526',5);
 if(k==='fish')return svg(shadow+path('M30 52Q-4 18 7 55Q-4 91 31 62M38 34Q59 5 66 38','#ef6049')+dot(56,55,38,fur,28)+path('M42 29Q24 54 42 81L53 83Q38 57 54 27',cream)+dot(74,50,5,ink)+dot(76,48,1.7,'white')+dot(72,62,7,pink,3)+path('M81 57q5 5 10 0q-5 11-10 0',ink));
 let back='',front='',eyes=52;
 if(k==='rabbit')back=pair(i=>dot(50+i*19,27,11,fur,26)+dot(50+i*19,24,5,'#ffc1bd',17));
 if(k==='frog'){eyes=39;back=pair(i=>dot(50+i*22,36,19,fur)+dot(50+i*22,36,12,cream))}
 if(k==='elephant')back=pair(i=>dot(50+i*32,52,18,fur,27)+dot(50+i*33,53,13,'#e0b8c6',19));
 if(k==='lion')back=Array.from({length:10},(_,j)=>dot(50+32*Math.sin(j*.628),52+31*Math.cos(j*.628),16,'#bc603a')).join('');
 if(k==='bear'||k==='pig'||k==='lion')back+=pair(i=>dot(50+i*26,29,14,fur)+dot(50+i*26,29,8,k==='pig'?pink:'#884d36'));
 if(k==='cat')back=path('M13 49L15 10L46 30H56L85 10L88 51',fur)+path('M21 37L21 20L35 31M65 31L79 20V37',pink);
 if(k==='cow')back=pair(i=>dot(50+i*21,22,6,'#cf9557',11)+dot(50+i*34,35,15,ink,9));
 if(k==='duck'||k==='bird')back=path('M42 30Q28 0 51 19Q70 1 58 32',fur);
 if(k==='dog')front=pair(i=>dot(50+i*35,47,13,'#985939',26));
 if(k==='cow'||k==='dog')front+=dot(68,43,15,k==='cow'?ink:'#c6874a',17)+dot(68,50,10,cream);
 if(k==='cat')front+=path('M34 25l6 11 3-14 7 16 5-16 6 13 5-10','#c66a3b');
 const body=dot(50,55,39,fur,33)+path('M12 58Q49 102 88 58Q85 89 50 89Q15 88 12 58','#983c1717');
 let face=pair(i=>dot(50+i*25,63,7,pink,4)+dot(50+i*17,eyes,4.8,ink,6)+dot(51+i*17,eyes-2,1.8,'white'));
 if(k==='duck'||k==='bird')face+=dot(50,64,16,'#d76b21',7)+dot(50,61,15,'#ff9636',6);
 else if(k==='cow'||k==='pig')face+=dot(50,68,18,'#f29191',12)+pair(i=>dot(50+i*7,67,3,'#9e555f',4));
 else if(k==='elephant')face+=path('M41 57Q34 101 67 89Q76 82 65 78Q55 82 59 57','#779ab8');
 else if(k==='frog')face+=path('M33 57Q50 70 67 57Q50 80 33 57',ink);
 else face+=dot(50,68,16,cream,12)+dot(50,63,6,ink,4)+previewSmile();
 return svg(shadow+back+body+front+face);
}
function previewSmile(){return '<path d="M50 65v4q-4 6-8 1m8-1q4 6 8 1" fill="none" stroke="#443449" stroke-width="2.6" stroke-linecap="round"/>'}
const animals=Object.fromEntries(Object.keys(ANIMAL_PLACES).map(k=>[k,animal(k)]));
const oldHabitat=choiceHabitat;
choiceHabitat=function(count,c,interactive=false,offset=0){
 const cols=count<=3?Math.max(1,count):count<=6?3:count<=8?4:5;
 const rows=Math.max(1,Math.ceil(count/cols));
 return oldHabitat(count,{...c,art:window.storyAnimal?.(c.item)||animals[c.item]||c.art},interactive,offset)
 .replace(/--columns:\d+/,`--columns:${cols};--rows:${rows}`);
};
const baseHabitat=habitatBackground;
habitatBackground=function(kind){
 const trees=[8,257].map((x,i)=>dot(x+6,65,4,'#ad7554',22)+dot(x+6,44,19,'#529d78',22)+dot(x+4,36,16,'#7ab96b',17)+dot(x,31,7,'#a9d777',5)).join('');
 const cloud=path('M49 25Q51 16 63 17Q76 -4 90 17Q103 16 105 25Z M146 37Q148 30 156 31Q165 17 176 31Q187 30 190 37Z','#fffffff0');
 const hills=path('M0 60Q54 25 125 60T280 40V190H0','#a3d9ac')+path('M0 77Q85 45 165 65T280 60V190H0','#d6eb98');
 const sky=dot(219,22,17,'#fff5bd')+dot(219,22,13,'#ffcf59')+cloud+hills;
 const shore=kind==='pond'?path('M5 94Q8 68 66 71Q132 77 184 66Q275 55 275 99L275 167Q270 186 222 185H42Q5 190 5 157Z','#54b1c5')+path('M7 95Q8 73 66 75Q132 81 184 70Q274 60 273 98V165Q264 184 221 182H42Q7 186 7 158Z','#95deeb')+pair(i=>dot(140+i*121,130,7,'#59ad82',4)+dot(140+i*115,139,6,'#80c46a',3)):'';
 const props=['yard','farm','forest'].includes(kind)?'<g transform="translate(78 4) scale(.56)">'+baseHabitat(kind).split('V190H0Z"/>').pop().replace('</svg>','')+'</g>':'';
 return `<svg class="habitat-background" viewBox="0 0 280 190" aria-hidden="true"><rect width="280" height="190" fill="#bfebff"/>${sky+props+trees+shore}<path d="M15 105h9m225 56h10M90 176h18m22-97h12" stroke="#fff9" stroke-width="2" stroke-linecap="round"/></svg>`;
};

// The berry, drag preview and received fruit use the same silhouette.
const berry=svg(dot(50,92,31,'#7f43202b',5)+path('M49 27C5 11 5 64 39 88Q50 97 61 88C97 61 94 11 49 27','#c53d45')+path('M48 27Q13 16 16 49Q25 76 45 83Q67 84 80 53Q91 17 48 27','#ff6251')+dot(36,43,13,'#ff8a73',9)+dot(31,40,6,'#ffe1bd',4)+path('M48 24Q43 11 54 5L59 9Q51 12 54 22Q72 9 85 22L61 27Q73 28 77 41Q58 38 51 31Q45 46 40 45L40 32Q27 37 18 30L35 24Q18 18 23 13Q37 11 48 24','#358453')+path('M24 16L48 26L43 40L57 25L79 21Q66 14 52 23Q43 15 24 16','#8dc743')+[[26,54],[45,49],[65,46],[36,66],[56,60],[50,76],[71,56]].map(([x,y])=>dot(x,y,2.3,'#ffea9d',3)).join(''));
const oldFood=foodSvg;
foodSvg=id=>id==='red'?berry:oldFood(id);
const priorMath=renderMath;
renderMath=function(q){
 const result=priorMath(q),source=document.getElementById('sourceZone'),target=document.getElementById('dropZone');
 if(!source||!target)return result;
 const adding=q.op==='add';
 (adding?source:target).classList.add(adding?'orchard':'picnic');
 (adding?target:source).classList.add('woven');
 if(adding)source.querySelector('.zone-title').textContent='열매 나무';
 const title=document.querySelector('.math-caption');
 if(title){
   const meter=document.createElement('span');meter.className='harvest-track';
   meter.setAttribute('aria-hidden','true');
   meter.style.setProperty('--done',100*session.moves/Math.max(1,q.b)+'%');title.append(meter);
 }
 return result;
};
const oldMeasure=bankMeasure;
bankMeasure=function(kind,n,label){
 if(kind!=='height')return oldMeasure(kind,n,label);
 const h=n*11;
 return `<div class="tower-board"><span class="toy-tower" style="height:${h}%">${Array.from({length:n},(_,i)=>`<i style="--tile:${['#30988e','#ffbd53','#629ed1'][i%3]}"></i>`).join('')}</span></div>`;
};
const balance=numberedBalanceScene;
numberedBalanceScene=function(q){
 const key='metal-'+(q.scene.values[0]>q.scene.values[1]?'a':'b')+(quantityHintRendering?'h':'');
 const template=document.createElement('template');template.innerHTML=balance(q);
 const el=template.content.querySelector('.numbered-balance');
 el.insertAdjacentHTML('afterbegin',`<defs><linearGradient id="${key}"><stop stop-color="#247e7b"/><stop offset=".34" stop-color="#7cd3b6"/><stop offset=".72" stop-color="#359888"/><stop offset="1" stop-color="#13615e"/></linearGradient></defs>`);
 el.querySelectorAll(':scope > path').forEach((part,i)=>{
   if([0,2].includes(i))part.setAttribute('fill','url(#'+key+')');
   if(i===1)part.setAttribute('fill','#ffc350');
 });
 el.querySelectorAll('.scale-pan').forEach(pan=>{
   const y=Number(pan.dataset.panY),x=pan.dataset.side==='0'?132:508;
   pan.insertAdjacentHTML('beforeend',`<path d="M${x-66} ${y+10}q66 14 132 0q-66 35-132 0" fill="#ffbe4e"/><path d="M${x-41} ${y+17}l23 4" stroke="#fff3cb" stroke-width="4" stroke-linecap="round"/>`);
 });
 el.insertAdjacentHTML('beforeend','<circle cx="320" cy="120" r="19" fill="#fff4d0" stroke="#235e5d" stroke-width="4"/><path d="M320 105l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#f39b26"/>');
 return template.innerHTML;
};
// Opposites share identical framing and object scale.
const vocab=vocabularySvg;
vocabularySvg=function(key,item){
 const original=vocab(key,item);
 const open=key==='open',high=key==='up',happy=key==='happy',full=key==='full';
 let a='';
 if(open||key==='closed'){
   a=dot(100,133,76,'#35435121',7);
   if(open)a+=path('M36 67L28 16Q100 -1 172 16L164 67Z','#a45635')+path('M46 57L40 23Q100 11 160 23L154 57Z','#6b3941')+path('M28 65L53 50H147L172 65L158 80H42','#f6b846')+path('M40 65L59 54H141L160 65L150 71H50','#542f42');
   else a+=path('M28 70V52Q29 33 48 33H152Q172 33 172 52V70Z','#c36b34')+path('M32 58Q29 38 49 38H150Q165 38 168 58Z','#f29c52')+path('M46 64V35H59V64M141 64V35H154V64','#ffda70');
   a+=path('M28 67H172L165 126Q100 136 35 126Z','#95422e')+path('M33 74H167L162 119Q100 126 38 119Z','#d6773d')+path('M35 92H165V97H35M37 111H163V114H37','#b7562b')+path('M27 66H173V75H27ZM46 71H59V127H46ZM141 71H154V127H141Z','#ffca53')+dot(100,79,15,'#ffe086')+dot(100,78,6,'#824631');
 }else if(high||key==='down'){
   const y=high?40:95;
   a=dot(74,y,29,'#dd5266',34)+dot(70,y-5,24,'#fc8590',27)+dot(61,y-15,6,'#fff9ee',9)+path(`M74 ${y+31}l-6 8h12Z`,'#ba425a')+`<path d="M74 ${y+39}q10 7 0 14" stroke="#7d6461" stroke-width="3" fill="none"/>`+`<g transform="rotate(${high?0:180} 140 75)"><path d="M140 120V30m-22 22 22-22 22 22" fill="none" stroke="#297d95" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 }else if(happy||key==='sad'){
   a=pair(i=>dot(100+i*42,40,23,'#a66342')+dot(100+i*42,40,14,'#f7b091'))+dot(100,80,62,'#dc914e',55)+dot(100,98,34,'#fff1cd',26)+dot(100,86,10,ink,7)+pair(i=>dot(100+i*25,70,6,ink,8)+dot(102+i*25,67,2,'white')+dot(100+i*40,87,9,'#f47f70',5))+path(happy?'M83 99Q100 107 117 99Q100 134 83 99':'M83 114Q100 89 117 114Q100 105 83 114',ink);
   if(!happy)a+=path('M128 78Q148 102 128 103Q114 100 128 78','#65c4fa');
 }else if(full||key==='empty'){
   a=dot(100,132,57,'#35435121',6)+path('M48 21H152L141 127Q100 139 59 127Z','#97c8da')+path('M53 24H147L136 123Q100 132 64 123Z','#f6fcff');
   if(full)a+=path('M54 29H146L136 123Q100 132 64 123Z','#f79926')+dot(100,29,46,'#ffd560',8)+dot(115,66,6,'#ffd979')+dot(108,82,3,'#ffd979');
   a+=`<ellipse cx="100" cy="21" rx="51" ry="9" fill="none" stroke="#7eb8ca" stroke-width="4"/><path d="M66 41L72 102" stroke="white" opacity=".8" stroke-width="7" stroke-linecap="round"/>`;
 }
 return a?original.slice(0,original.indexOf('>')+1)+a+'</svg>':original;
};
})();

// Shared illustrations for the question, choices and visual hint.
(()=>{
const oval=(x,y,w,h,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}"/>`;
const shape=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const line=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const leaf=shape('M50 24Q52 0 83 9Q74 29 50 24','#30865e')+shape('M51 23Q62 10 83 9Q64 5 55 13','#95c75c');
const stem=line('M50 33Q50 16 40 10','#78412c',6);
const shine=line('M24 51Q25 42 33 39','#fff9',6);
const navy='#244d69',sun='#ffce47',paper='#fff8dd',green='#439964';
const pictures={
 apple:shape('M50 29C8 6 -7 63 27 90Q36 96 50 91Q70 98 82 80C108 28 72 15 50 29','#c7333f')+shape('M50 30C16 9 1 52 20 77Q58 100 80 58Q91 12 50 30','#f55548')+stem+leaf+shine,
 banana:shape('M13 67Q66 82 73 14L83 15C99 70 48 112 10 75Z','#d99027')+shape('M12 67Q69 80 74 14L81 14Q84 95 15 78Z',sun)+line('M24 72Q60 75 74 37','#fff1a0')+line('M75 14L82 15M11 68L10 74','#68472d',6),
 orange:oval(50,57,40,38,'#ed7d1d')+oval(47,54,36,34,'#ffad24')+leaf+shine+oval(65,71,2,2,'#ec8525')+oval(70,64,2,2,'#ec8525'),
 pear:shape('M35 31C38 12 64 16 66 34C70 51 90 57 82 79C71 101 21 100 16 76Q12 61 29 46Z','#9abe39')+oval(45,67,27,23,'#c9db51')+stem+leaf+line('M28 66L34 57',paper,5),
 peach:leaf+shape('M50 30C19 8 -12 56 28 83L51 95Q92 77 92 48C93 24 69 15 50 30','#ff9582')+shape('M50 30Q86 38 51 95Q73 48 50 30','#dc5159')+shine,
 grape:stem+leaf+[[50,82],[37,66],[63,66],[23,45],[50,43],[77,45],[38,33],[63,33],[50,57]].map(([x,y],i)=>oval(x,y,14,14,'#613e97')+oval(x,y-2,13,12,i%2?'#9364cc':'#8056bc')+oval(x-4,y-6,4,3,'#ffffff70')).join(''),
 carrot:line('M65 32L68 9M67 32L87 13M68 34L92 31',green,11)+shape('M9 90Q32 16 58 23Q83 31 75 50Q65 70 9 90','#f78827')+shape('M9 90Q38 47 61 25Q38 11 9 90','#ffbe49')+line('M36 40l9 7M24 60l9 6M51 69l-7-5','#d45d22'),
 corn:oval(52,49,25,43,'#ed9826')+Array.from({length:7},(_,j)=>[0,1,2].map(i=>rect(32+i*14,14+j*10,12,9,4,sun)).join('')).join('')+shape('M55 94Q14 87 11 35Q47 54 55 94',green)+shape('M39 94Q49 54 90 23Q90 90 39 94','#7bbb53'),
 broccoli:line('M49 84L49 45M49 68L22 39M49 68L79 42','#77b94d',17)+[[24,40],[76,40],[50,27],[44,48],[63,48]].map(([x,y])=>oval(x,y,21,19,'#23744f')+oval(x-2,y-5,18,15,green)+oval(x-8,y-12,6,4,'#8cc953')).join(''),
 potato:shape('M9 59C13 33 48 7 74 16Q101 28 87 61C72 93 2 103 9 59','#b6773c')+oval(46,48,37,30,'#e9b76e')+[[34,42],[62,33],[57,63],[26,57]].map(([x,y])=>oval(x,y,4,3,'#bb8044')).join(''),
 egg:oval(50,51,33,44,'#d29360')+oval(48,48,31,41,'#ffe1af')+line('M30 44Q30 33 40 24',paper,7),
 bread:shape('M17 52C-15 -6 115 -6 83 52V82Q83 91 74 91H26Q17 91 17 82Z','#b76626')+shape('M24 48C-6 2 106 2 76 48V81H24Z','#ffce82')+rect(30,33,40,42,7,paper)+oval(50,36,29,15,paper)+oval(39,41,4,3,'#efc78c')+oval(59,63,3,3,'#efc78c'),
 book:rect(14,12,74,82,8,navy)+rect(18,73,66,16,5,paper)+line('M27 82H81','#d9cba3',2)+rect(14,7,74,70,7,'#488fda')+rect(22,7,5,70,2,'#3169a8')+rect(36,22,40,21,3,paper)+line('M44 32H68',navy,3)+shape('M57 77V97L65 91L73 97V77','#fa6a4c'),
 bag:rect(33,7,34,22,10,navy)+rect(39,13,22,14,7,paper)+rect(7,51,86,36,10,navy)+rect(14,18,72,76,20,'#c64246')+rect(16,18,67,70,21,'#f46e5a')+rect(24,50,52,35,9,'#275777')+rect(24,54,52,28,8,'#4886ab')+line('M29 62H71',paper,3)+rect(61,60,6,11,2,sun)+rect(39,30,22,10,3,paper),
 pencil:'<g transform="rotate(42 50 50)">'+rect(37,4,26,73,4,sun)+rect(37,4,26,14,4,'#f0827c')+rect(37,17,26,8,1,'#aec3ce')+rect(54,25,9,52,0,'#ef9929')+shape('M37 77L50 98L63 77','#e4ad76')+shape('M45 90L50 98L55 90',navy)+'</g>',
 pen:'<g transform="rotate(42 50 50)">'+rect(39,5,22,78,6,'#367fc2')+rect(37,3,26,36,6,navy)+rect(41,9,5,34,2,'#a1ddef')+line('M40 40H60',sun,5)+shape('M39 78H61L50 98','#93a7b7')+line('M50 92V97',navy,3)+'</g>'
};
const red='#e95d51',blue='#408dc9',glass='#bdeaf1',brown='#a96438',mint='#3bb89e';
const wheels=(a,b,y)=>[a,b].map(x=>oval(x,y,12,12,navy)+oval(x,y,6,6,'#f9f6eb')+oval(x,y,3,3,'#7197ae')).join('');
const wake=shape('M6 59H96L78 83H25Z',navy)+shape('M11 66H91L87 72H16Z',red)+line('M6 85q8 7 15 0t15 0t15 0t15 0t15 0t15 0',blue,5);
const cloud=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${oval(19,29,19,17,c)+oval(40,21,21,21,c)+oval(61,30,16,15,c)+rect(17,25,44,21,7,c)}</g>`;
const ray=Array.from({length:8},(_,i)=>`<path d="M50 8V16" transform="rotate(${45*i} 50 50)" stroke="#f39724" stroke-width="6" stroke-linecap="round"/>`).join('');
const flake=Array.from({length:6},(_,i)=>`<path d="M50 50V14M41 21L50 30L59 21" transform="rotate(${60*i} 50 50)" stroke="#478bc0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
Object.assign(pictures,{
 car:shape('M8 52L17 49L31 27Q34 22 44 22H62Q69 22 84 48L94 54V72H6Z',red)+rect(4,57,92,17,7,'#ca4444')+shape('M25 47L37 29H48V47ZM54 29H63L76 47H54Z',glass)+rect(80,52,13,7,3,paper)+wheels(25,76,73),
 bus:rect(5,17,90,60,9,'#efa838')+rect(5,21,90,39,7,sun)+[11,30,49,68].map(x=>rect(x,26,16,22,3,navy)+rect(x+2,28,12,17,2,glass)).join('')+line('M7 58H93',brown,4)+rect(81,63,12,6,2,paper)+wheels(24,74,75),
 train:rect(7,15,47,9,4,red)+rect(12,23,37,41,3,blue)+rect(19,29,22,21,3,glass)+rect(65,28,13,28,3,navy)+rect(60,24,23,8,3,red)+rect(46,43,42,24,6,mint)+rect(6,62,87,10,4,'#f4ad32')+wheels(22,52,74)+oval(78,76,10,10,navy)+oval(78,76,5,5,paper)+oval(67,13,7,6,'#95aec7')+oval(52,8,5,4,'#aac6db'),
 bike:[23,78].map(x=>oval(x,67,19,19,navy)+oval(x,67,14,14,'#f6fbfd')).join('')+line('M23 67L38 39L49 67H23M49 67L68 38H38M78 67L65 23H76',red,5)+line('M36 37L32 28M25 28H41M66 23H77',navy,5)+oval(49,67,5,5,sun),
 plane:'<g transform="rotate(-28 50 50)">'+shape('M33 49L23 11H35L63 48M35 53L23 89H35L65 53',blue)+shape('M4 23H14L29 41H78Q92 41 98 53Q88 64 19 60L9 55Z','#88cbea')+shape('M4 23H14L25 38H7Z',red)+[36,48,60,72].map(x=>oval(x,49,3,3,navy)).join('')+line('M21 58H84',blue,3)+'</g>',
 rocket:'<g transform="rotate(33 50 50)">'+shape('M50 98Q27 68 50 64Q73 68 50 98',sun)+shape('M40 44Q15 58 22 79L51 64L78 79Q85 58 60 44',red)+shape('M35 72Q26 29 50 4Q74 29 65 72Z','#91cbe1')+shape('M35 27Q42 8 50 4Q60 11 65 27Z',red)+oval(50,43,12,12,navy)+oval(50,43,8,8,glass)+'</g>',
 boat:line('M48 10V60',brown)+shape('M43 14L9 54H43Z',red)+shape('M53 17V54H88Z',sun)+wake,
 ship:rect(29,10,13,30,2,red)+rect(49,10,13,30,2,red)+rect(17,29,54,20,4,blue)+rect(12,43,73,17,3,mint)+[20,35,50,65].map(x=>rect(x,48,9,7,2,paper)).join('')+wake,
 hat:shape('M8 63Q8 21 44 21Q76 21 80 63Z',blue)+shape('M40 21Q70 23 80 63H49Q52 35 40 21','#285a9d')+oval(43,21,6,4,navy)+shape('M9 63H80L98 74Q86 85 48 71H10Z',navy)+oval(30,45,10,10,sun),
 shirt:shape('M5 31L34 12Q49 27 66 12L95 31L81 52L72 46V89H28V46L19 52Z',mint)+line('M34 14Q50 39 66 14M31 79H69',paper,5)+rect(51,39,15,14,3,'#217b71'),
 coat:shape('M33 22Q30 4 50 4Q70 4 67 22L88 32L97 77L80 82L73 54V94H27V54L20 82L3 77L12 32Z',red)+shape('M32 21L50 42L68 21L59 13H41Z',navy)+line('M50 41V92M31 72L41 65M59 65L69 72',paper,4)+line('M14 47L23 49M77 49L86 47M30 51H70', '#b53943',4),
 shoe:shape('M7 39Q19 49 34 32L69 54Q94 53 96 69V78H5Z',blue)+line('M8 76H93',navy,7)+line('M39 40L33 49M50 46L44 55M60 52L54 61',paper,5)+shape('M10 53L29 65H10Z',sun),
 boot:shape('M17 16H62L59 59Q91 56 91 83H16Z',sun)+rect(13,10,53,12,4,'#e89b24')+rect(13,80,81,10,4,navy)+line('M29 31V60',paper,5),
 sock:shape('M23 9H65V55C105 62 88 100 56 87L24 74Z',red)+rect(19,9,50,17,4,'#ffc745')+line('M25 35H63M25 47H63',paper,6)+oval(76,74,12,14,sun),
 bed:rect(5,46,90,26,5,brown)+rect(9,42,81,20,4,glass)+rect(16,32,29,14,6,paper)+rect(43,36,47,28,5,blue)+rect(4,18,10,65,4,brown)+rect(87,41,10,42,4,brown),
 chair:rect(18,8,59,41,10,brown)+rect(25,14,45,26,6,'#e4a86c')+rect(16,50,10,43,3,brown)+rect(73,50,10,43,3,brown)+rect(10,46,80,17,6,mint)+line('M25 76H74',brown,5),
 cup:rect(48,36,47,40,12,blue)+rect(63,43,24,25,7,'#e8f5ff')+shape('M9 26H75V71Q75 89 42 89Q9 89 9 71Z',blue)+oval(42,26,33,9,glass)+oval(42,26,28,6,navy)+line('M20 43V65',glass,5),
 door:rect(15,6,70,89,3,brown)+rect(22,12,56,83,2,'#e6ac6d')+rect(29,19,41,33,3,'#bb7944')+rect(29,68,41,18,3,'#bb7944')+oval(65,59,5,5,sun),
 umbrella:line('M50 10V80Q50 99 35 89L32 84',navy,5)+shape('M4 56Q8 14 50 14Q92 14 96 56Q79 44 65 56Q50 44 35 56Q20 44 4 56',red)+shape('M35 56Q36 20 50 14Q64 20 65 56Q50 44 35 56',sun),
 clock:oval(50,50,44,44,mint)+oval(50,50,36,36,paper)+line('M50 21V50L68 60',navy,6)+oval(50,50,5,5,red),
 sunny:ray+oval(50,50,25,25,'#ffad26')+oval(48,47,21,21,sun),
 cloudy:cloud(5,14,.85,'#7993b2')+cloud(19,33,1,'#aec4d7'),
 rainy:cloud(11,9,1,'#7795b4')+[29,51,73].map(x=>line(`M${x} 63l-6 14M${x+10} 72l-5 13`,blue,5)).join(''),
 snowy:flake,
 windy:line('M7 37H63C89 37 79 9 63 20M15 51H84M8 65H55Q78 68 58 84','#5499ae',6)+shape('M9 17Q29 9 38 28Q20 32 9 17M71 63Q89 58 95 80Q74 80 71 63',green)
});
const oldWeather=weatherSituation;
weatherSituation=function(s){
 const winter=s.weather==='snowy',autumn=s.weather==='windy',wet=s.weather==='rainy';
 const sky=winter?'#cfe4f5':autumn?'#ffedcb':wet?'#c2d7e8':'#bdeaff';
 const lawn=winter?'#faffff':autumn?'#efc273':wet?'#90c7b6':'#b9df83';
 const crown=winter?'#5e968c':autumn?'#ed9349':wet?'#589d87':'#88bd57';
 const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${rect(-6,-76,12,80,4,brown)+oval(0,-79,36,47,crown)+oval(-16,-61,27,29,crown)+oval(14,-67,31,32,crown)+line('M0 -31V-83M0 -51L-17 -64M0 -60L17 -74','#355c5555',5)+(winter?shape('M-36 -81Q-29 -132 0 -129Q33 -129 36 -81Q16 -104 7 -87Q-5 -104 -15 -82Q-22 -96 -36 -81','white'):'')}</g>`;
 const backdrop=rect(0,0,480,280,20,sky)+shape('M0 180Q60 120 170 174T480 142V280H0Z',winter?'#e6f5ff':autumn?'#e8ab64':'#85bda1')+shape('M0 202Q126 174 246 196T480 183V280H0Z',lawn)+tree(54,213,.82)+tree(435,208,.73)+tree(387,222,.53)+oval(240,247,104,12,'#35615521');
 const flakes=Array.from({length:11},(_,i)=>`<g transform="translate(${i*43} ${15+(i%3)*38}) scale(.3)">${flake}</g>`).join('');
 return oldWeather(s).replace(/<rect width="480" height="280"[^>]*\/>/,backdrop).replace(/<g fill="#82acc8"[^>]*>.*?<\/g>/,flakes);
};
const oldLocation=bankLocation;
bankLocation=function(loc,actor,anchor){
 const distance=loc==='near'||loc==='far',side=loc==='left'||loc==='right';
 let content=oldLocation(loc,actor,anchor);
 if(distance){
   const template=document.createElement('template');template.innerHTML=content;
   const picture=template.content.querySelector('image');
   template.content.querySelector('svg > g').setAttribute('transform',loc==='near'?'translate(139 143) scale(.59)':'translate(172 143) scale(.59)');
   if(picture){
     const near=loc==='near';
     for(const [k,v] of Object.entries({width:85,height:98,x:near?45:0,y:100}))picture.setAttribute(k,v);
   }
   content=template.innerHTML;
 }
 const scene=rect(0,0,268,252,22,'#e7f5fd')+shape('M0 176Q110 164 268 176V252H0Z','#fcebc6')+line('M3 177H265','#ecce95',3);
 let guides='';
 if(distance||side){
  const [x1,x2]=loc==='near'?[130,139]:loc==='far'?[85,172]:side?(loc==='left'?[105,121]:[134,153]):[0,0];
  guides=`<path d="M${x1} 212v15m0 -7H${x2}m0 -8v15" fill="none" stroke="#977142" stroke-width="4" stroke-linecap="round"/>`;
 }
 return content.replace('</defs>','</defs>'+scene+guides);
};


window.storyPictures=pictures;
const byIcon=new Map([...WORDS,...WEATHER].filter(w=>pictures[w.key]).map(w=>[w.icon.replaceAll('\ufe0f',''),w]));
function illustrate(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const edits=[];
 while(walker.nextNode()){
   const n=walker.currentNode,w=byIcon.get(n.data.trim().replaceAll('\ufe0f',''));
   if(w&&!n.parentElement.closest('.study-art,button#nextBtn'))edits.push([n,w]);
 }
 for(const [n,w] of edits){
   const host=n.parentElement,inside=host instanceof SVGTextElement;
   const size=inside?Number(host.getAttribute('font-size')):0;
   const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
   node.setAttribute('viewBox','0 0 100 100');node.setAttribute('class','study-art');node.dataset.item=w.key;node.setAttribute('role','img');node.setAttribute('aria-label',w.ko);
   node.innerHTML=pictures[w.key];
   if(inside){
     if(!size)continue;
     for(const attr of ['x','y'])node.setAttribute(attr,Number(host.getAttribute(attr))-size/2);
     node.setAttribute('width',size);node.setAttribute('height',size);host.replaceWith(node);
   }else n.replaceWith(node);
 }
}
const oldGraphScene=bankScene;
bankScene=function(q){
 if(q.scene?.kind!=='graph')return oldGraphScene(q);
 const rows=q.scene.rows,cols=Math.max(...rows.map(r=>r.count),5);
 return `<div class="lesson-scene bank-scene"><div class="fruit-chart" role="table" aria-label="과일 그림표" style="--columns:${cols}">${rows.map(r=>`<div role="row"><strong role="rowheader">${esc(r.label)}</strong>${Array.from({length:cols},(_,i)=>`<span role="cell">${i<r.count?r.icon:''}</span>`).join('')}</div>`).join('')}</div>${q.scene.caption?`<p class="scene-caption">${esc(q.scene.caption)}</p>`:''}</div>`;
};
const oldShape=bankShape;
bankShape=(...args)=>oldShape(...args).replace('<svg ','<svg class="shape-piece" ').replace('rx="4"','rx="1"');
const before=decorateQuestion;
decorateQuestion=function(){
 before();illustrate(app.querySelector('.trail'));
};
const hint=giveHint;
giveHint=function(){hint();illustrate(app.querySelector('.professor-hint'))};
const next=nextRound;
nextRound=function(){
 next();
 const dialog=document.getElementById('answerDialog');
 if(!dialog.open||!answerResult)return;
 const win=answerResult.correct;
 if(!win)document.getElementById('answerIcon').innerHTML='<span class="try-mark" aria-hidden="true">?</span>';
 dialog.querySelector('.buddy-line')?.remove();
 document.getElementById('answerTitle').insertAdjacentHTML('afterend',`<p class="buddy-line">${win?esc(koJosa(friend().name,'이랑/랑'))+' 한 걸음 더 갔어!':'힌트를 보고 한 번 더 해 보자!'}</p>`);
 illustrate(dialog);
};
})();

// Hands-on activities reuse the existing selection and grading state.
(()=>{
 const current=()=>session?.deck[session.index];
 const locked=()=>!session||page!=='play'||session.finished||session.checking||session.solved;
 const select=(root,selector)=>root.querySelector(selector);
 function counter(panel){
   const items=[...panel.querySelectorAll('.bank-scene [data-count]')].filter(el=>!el.closest('.professor-hint'));
   if(!items.length)return;
   const scene=items[0].closest('.bank-scene');
   scene.insertAdjacentHTML('afterend','<div class="tally"><output></output><button class="quiet">다시 세기</button></div>');
   const bar=scene.nextElementSibling;
   function update(){
     const n=session.counted.length;
     bar.querySelector('output').textContent=n?'지금까지 '+n+'개 셌어!':'그림을 하나씩 콕 눌러 봐!';
     bar.querySelector('button').disabled=locked()||!n;
     for(const item of items){
       item.setAttribute('aria-pressed',String(item.classList.contains('counted')));
       item.disabled=locked();
     }
   }
   for(const item of items)item.addEventListener('click',update);
   bar.querySelector('button').onclick=()=>{
     if(locked())return;
     stopSpeech();session.counted=[];
     for(const item of items){item.classList.remove('counted');item.querySelector('small').textContent=''}
     update();
   };
   update();
 }
 let cancel=()=>{};
 window.addEventListener('blur',()=>cancel());
 window.addEventListener('pagehide',()=>cancel());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 function attachPieces(panel,q){
   const blank=select(panel,'.bank-pattern .blank');
   const choices=select(panel,'.bank-options');
   if(!choices)return;
   choices.insertAdjacentHTML('beforebegin',`<div class="piece-guide"><span>${blank?'빈칸':'점선 칸'}에 끌어 놓거나 보기를 눌러 봐!</span>${blank?'':'<div class="piece-slot">?</div>'}</div>`);
   const target=blank||select(panel,'.piece-slot');
   target.classList.add('drop-piece');
   target.setAttribute('aria-live','polite');
   const cards=[...choices.querySelectorAll('[data-option]')];
   function draw(){
     const card=cards.find(e=>e.dataset.option===session.pendingId);
     const o=q.options.find(v=>v.id===session.pendingId);
     target.classList.toggle('filled',!!card);
     target.textContent=card?'':'?';
     if(card)target.append(select(card,'.bank-choice-art').cloneNode(true));
     target.setAttribute('aria-label',o?'선택한 보기 '+(o.ko||o.en):'보기 놓는 곳');
   }
   panel.refreshPieces=draw;draw();
   if(locked())return;
   for(const card of cards){
     const btn=select(card,'.choice');
     btn.classList.add('grabbable');
     let block=false;
     btn.addEventListener('click',e=>{if(block&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}},true);
     btn.onpointerdown=e=>{
       if(locked()||!e.isPrimary||e.button!==0)return;
       cancel();block=false;
       const id=e.pointerId,initialX=e.clientX,initialY=e.clientY;
       let ghost=null;
       btn.setPointerCapture(id);
       const over=ev=>{
         const r=target.getBoundingClientRect(),pad=blank?14:10;
         return ev.clientX>=r.left-pad&&ev.clientX<=r.right+pad&&ev.clientY>=r.top-pad&&ev.clientY<=r.bottom+pad;
       };
       function clear(){
         ghost?.remove();card.classList.remove('in-hand');target.classList.remove('aim','ready');
         btn.onpointermove=btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=null;
         if(btn.hasPointerCapture(id))btn.releasePointerCapture(id);
         cancel=()=>{};
       }
       cancel=clear;
       btn.onpointercancel=btn.onlostpointercapture=clear;
       btn.onpointermove=ev=>{
         if(ev.pointerId!==id)return;
         if(!ghost&&Math.hypot(ev.clientX-initialX,ev.clientY-initialY)<7)return;
         if(!ghost){
           block=true;ghost=select(btn,'.bank-choice-art').cloneNode(true);
           ghost.className='carry-piece';ghost.setAttribute('aria-hidden','true');document.body.append(ghost);
           target.classList.add('ready');card.classList.add('in-hand');
         }
         ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';
         target.classList.toggle('aim',over(ev));
       };
       btn.onpointerup=ev=>{
         if(ev.pointerId!==id)return;
         const drop=(ghost?over(ev):document.elementFromPoint(ev.clientX,ev.clientY)===btn)&&!locked()&&current()===q;
         clear();
         if(drop){block=true;answerChoice(card.dataset.option)}
       };
     };
   }
 }
 function practice(panel){
   const ref=select(panel,'.bank-scene .grade-clock');
   if(!ref)return;
   const scene=ref.closest('.bank-scene');
   scene.classList.add('clock-lab');
   const fixed=document.createElement('div');fixed.className='clock-fixed';
   ref.before(fixed);fixed.append(ref);
   fixed.insertAdjacentHTML('afterbegin','<strong>문제 시계</strong>');
   fixed.insertAdjacentHTML('afterend',`<div hidden class="clock-work"><strong>연습 시계</strong>${clockSvg({hour:3,half:false})}<output></output></div>`);
   scene.insertAdjacentHTML('afterend','<div class="practice-tools"><button class="quiet opener" aria-expanded="false">시곗바늘 움직여 보기</button><div hidden class="adjust"><p>바늘 끝을 끌거나 버튼을 눌러 봐. 답은 문제 시계를 보고 골라 줘!</p><button class="quiet">한 시간 뒤</button><button class="quiet">30분 뒤</button><button class="quiet">처음으로</button></div></div>');
   const tools=scene.nextElementSibling,work=scene.querySelector('.clock-work'),dial=work.querySelector('svg');
   const [hour,minute]=dial.querySelectorAll('line');
   const opener=tools.querySelector('.opener'),controls=tools.querySelector('.adjust');
   dial.setAttribute('aria-label','바늘을 움직여 보는 연습 시계');
   let ticks=6;
   function show(v){
     ticks=(v+24)%24;
     for(const [hand,angle,r] of [[hour,ticks*15,54],[minute,ticks%2*180,78]]){
       hand.setAttribute('x2',120+r*Math.sin(angle*Math.PI/180));
       hand.setAttribute('y2',120-r*Math.cos(angle*Math.PI/180));
     }
     work.querySelector('output').textContent=(Math.floor(ticks/2)||12)+'시'+(ticks%2?' 30분':' 정각');
   }
   show(6);
   opener.onclick=()=>{
     work.hidden=!work.hidden;controls.hidden=work.hidden;
     opener.textContent=work.hidden?'시곗바늘 움직여 보기':'연습 시계 접기';
     opener.setAttribute('aria-expanded',String(!work.hidden));
   };
   controls.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>show(i===0?ticks+2:i===1?ticks+1:6));
   const local=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(dial.getScreenCTM().inverse());
   dial.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return;
     const p=local(e),dist=h=>Math.hypot(p.x-h.getAttribute('x2'),p.y-h.getAttribute('y2'));
     const useHour=dist(hour)<=dist(minute);
     if(Math.min(dist(hour),dist(minute))>36)return;
     dial.setPointerCapture(e.pointerId);
     const angle=p=>Math.atan2(p.x-120,120-p.y)/Math.PI;
     let prev=angle(p),value=ticks;
     const move=ev=>{
       if(ev.pointerId!==e.pointerId)return;
       const xy=local(ev);
       if(Math.hypot(xy.x-120,xy.y-120)<15)return;
       const a=angle(xy),delta=a-prev;
       value+=(delta>1?delta-2:delta< -1?delta+2:delta)*(useHour?12:1);
       prev=a;show(Math.round(value));
     };
     dial.onpointermove=move;
     dial.onpointerup=ev=>{move(ev);dial.onpointermove=null};
     dial.onlostpointercapture=dial.onpointercancel=()=>{dial.onpointermove=null;dial.onpointerup=null};
   };
 }
 const ui=pendingUI;
 pendingUI=function(){const result=ui();app.querySelector('.trail')?.refreshPieces?.();return result};
 const decorate=decorateQuestion;
 decorateQuestion=function(){
   cancel();decorate();
   const panel=app.querySelector('.trail'),q=current();
   if(!panel||panel.dataset.hands)return;
   panel.dataset.hands='1';
   if(['m01','m02','m05','m06','m09'].includes(q.catalogId))counter(panel);
   if(['m31','m32','m33','m50','e13','e14','e15'].includes(q.catalogId))attachPieces(panel,q);
   if(['m46','m47'].includes(q.catalogId))practice(panel);
 };
 const grade=nextRound;
 nextRound=function(){
   grade();
   const win=document.querySelector('#answerDialog[open] .win-friend');
   if(!win||!answerResult?.correct)return;
   const i=session.index%3;
   win.dataset.cheer=String(i);
   document.querySelector('#answerDialog .buddy-line').textContent=[
     koJosa(friend().name,'이랑/랑')+' 한 걸음 더 갔어!',
     '짝짝짝! 우리 손바닥 마주칠까?',
     '야호! 우리 힘으로 풀었어!'
   ][i];
 };
})();

// Geometry tools keep the original question coordinates and answer state.
(()=>{
 const draw=bankShape;
 bankShape=(...args)=>draw(...args).replace(/(<(?:circle|rect|path) [^>]+\/>)/,piece=>
   piece+'<g fill="none" pointer-events="none" stroke="white" stroke-opacity=".56" stroke-width="3" transform="translate(5 5) scale(.9)">'+piece+'</g>');
 const decorate=decorateQuestion;
 decorateQuestion=function(){
   decorate();
   const svg=app.querySelector('.trail .bank-scene svg:has(> polygon)');
   if(!svg||svg.classList.contains('edge-board'))return;
   const polygon=svg.querySelector('polygon'), points=Array.from(polygon.points);
   svg.classList.add('edge-board');
   svg.removeAttribute('aria-hidden');
   svg.setAttribute('role','group');
   svg.setAttribute('aria-label','변을 눌러 표시해 봐!');
   const reset=document.createElement('button');
   reset.type='button';
   reset.className='edge-reset';
   reset.textContent='표시 지우기';
   svg.after(reset);
   const ns=svg.namespaceURI;
   const layer=document.createElementNS(ns,'g');
   layer.setAttribute('transform',polygon.getAttribute('transform'));
   svg.append(layer);
   points.forEach(({x,y},i)=>{
     const b=points[(i+1)%points.length];
     const edge=document.createElementNS(ns,'g');
     edge.setAttribute('role','button');
     edge.setAttribute('tabindex','0');
     edge.setAttribute('aria-label',(i+1)+'번째 변');
     edge.setAttribute('aria-pressed','false');
     const path='M'+x+' '+y+'L'+b.x+' '+b.y;
     edge.innerHTML='<path d="'+path+'" stroke="transparent" stroke-width="22"/><path class="edge-ink" d="'+path+'"/><circle cx="'+x+'" cy="'+y+'" r="2.5" fill="white" stroke="#234864"/>';
     const toggle=()=>edge.setAttribute('aria-pressed',String(edge.getAttribute('aria-pressed')!=='true'));
     edge.onclick=toggle;
     edge.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)toggle()}};
     layer.append(edge);
   });
   reset.onclick=()=>Array.from(layer.children).forEach(el=>el.setAttribute('aria-pressed','false'));
 };
})();

// Optional manipulatives. Practice never changes a question or its answer.
(()=>{
 const decorate=decorateQuestion, progressByQuestion=new WeakMap();
 decorateQuestion=function(){
   decorate();
   const panel=app.querySelector('.trail.math'),q=session?.deck[session.index];
   if(!panel||panel.querySelector('.math-kit')||!q)return;
   const id=q.catalogId,compare=['m08','m29','m30'].includes(id);
   if(!compare&&!['m05','m06','m15','m16','m18','m20','m21'].includes(id))return;
   const options=panel.querySelector('.bank-options');
   if(!options)return;
   const {a,b,vals}=q.meaning,sub=['m06','m16','m21'].includes(id);
   const values=id==='m29'?q.options.map(o=>o.count):id==='m08'?vals:[a,b];
   if(!values?.every(n=>Number.isInteger(n)&&n>=0))return;
   const limit=compare?Math.min(...values):b;
   const state=progressByQuestion.get(q)||{step:0,open:false};
   progressByQuestion.set(q,state);
   const kit=document.createElement('details');
   kit.className='math-kit';
   const action=id==='m29'?'묶기':compare?'짝짓기':sub?'빼기':'더하기';
   kit.innerHTML='<summary>'+ (compare?'나란히 놓고 비교해 볼까?':sub?'하나씩 덜어 볼까?':'하나씩 합쳐 볼까?')+'</summary><div class="kit-work"></div><p role="status"></p><div class="kit-tools"><button type="button">하나씩 '+action+'</button><button type="button">한 번에 '+action+'</button><button type="button">처음으로</button></div>';
   options.before(kit);
   kit.open=state.open;
   kit.ontoggle=()=>state.open=kit.open;
   const work=kit.querySelector('.kit-work'),buttons=kit.querySelectorAll('button');
   const cols=compare&&Math.max(...values)>20?10:5;
   work.style.setProperty('--across',cols);
   const row=(name,n,kind)=>{
     const dots=Array.from({length:n},(_,i)=>{
       const tone=compare?(i<state.step?'paired':''):kind==='away'||(!sub&&i>=a)?'gold':'';
       return '<i class="'+tone+'"></i>';
     }).join('');
     return '<div class="kit-row"><strong>'+name+'</strong><div class="kit-slots" aria-hidden="true">'+(dots||'<small>0개</small>')+'</div></div>';
   };
   function paint(step){
     state.step=step;
     work.innerHTML=compare?values.map((v,i)=>row(id==='m29'?(i+1)+'번':i?'오른쪽':'왼쪽',v)).join(''):
       row('내 것',sub?a-step:a+step)+row(sub?'준 것':'더할 것',sub?step:b-step,'away');
     kit.querySelector('p').textContent=compare?
       (step===limit?'남은 구슬이 있는지 살펴봐!':step?(step+(id==='m29'?'묶음':'짝')+'을 찾았어!'):'같은 자리끼리 살펴봐!'):
       (step===limit?'내 것에 구슬이 몇 개 있는지 세어 봐!':b+'개 중 '+step+'개를 '+(sub?'덜었어!':'옮겼어!'));
     buttons[0].disabled=buttons[1].disabled=step>=limit;
     buttons[2].disabled=!step;
     if(!limit)kit.querySelector('.kit-tools').hidden=true;
   }
   buttons[0].onclick=()=>paint(state.step+1);
   buttons[1].onclick=()=>paint(limit);
   buttons[2].onclick=()=>paint(0);
   paint(state.step);
 };
})();

// English picture and word cards
(()=>{
 const decorate=decorateQuestion;
 decorateQuestion=function(){
   decorate();
   const panel=app.querySelector('.trail.english'),q=session?.deck[session.index];
   if(!panel||!q||q.kind!=='choice')return;
   const cards=[...panel.querySelectorAll('.bank-options .option-card')];
   if(!cards.length||!q.options.every(o=>['icon','text','coloredShape','color'].includes(o.visual)))return;
   panel.classList.add('word-deck');
   if(q.options.some(o=>o.en?.length>8))panel.classList.add('wide-words');
   cards.forEach(card=>{
     const label=card.querySelector('.foodname,.bank-text');
     if(label)label.lang='en';
     if(!card.querySelector('.choice-tick'))card.querySelector('.choice').insertAdjacentHTML('beforeend','<span class="choice-tick" aria-hidden="true">✓</span>');
   });
 };
})();

// Per-question encouragement without adding speech.
(()=>{
 const hint=giveHint,grade=nextRound,retries=new WeakSet(),helped=new WeakSet();
 giveHint=function(){
   hint();
   const q=session?.deck[session.index],label=app.querySelector('.professor-hint .professor-label');
   if(!q||session.solved)return;
   helped.add(q);
   if(label)label.textContent=label.textContent.split(' · ')[0]+' · '+(q.kind==='order'?'순서대로 가 보자!':q.mode==='math'?'같이 생각해 볼까?':'단서를 찾아보자!');
 };
 nextRound=function(){
   const prev=answerResult;
   grade();
   const line=document.querySelector('#answerDialog[open] .buddy-line');
   if(!line||!answerResult||answerResult===prev)return;
   const q=session.deck[session.index],win=answerResult.correct;
   if(!win){
     line.textContent=q.kind==='order'?'어디서 순서가 바뀌었을까?':q.kind==='drag'?'옮긴 개수를 같이 세어 보자!':q.mode==='math'?'천천히 다시 살펴보자. 나도 같이 할게!':'헷갈려도 괜찮아. 단서를 같이 찾아보자!';
     retries.add(q);
   }else if(retries.has(q))line.textContent='다시 도전해서 해냈구나!';
   else if(helped.has(q))line.textContent='힌트를 잘 써서 답을 찾았네!';
   else if(session.index===session.deck.length-1)line.textContent='마지막 문제까지 해냈어!';
   const face=document.createElement('span');
   face.className='buddy-face';face.ariaHidden='true';
   face.textContent=win?(retries.has(q)?'🤩':'😄'):'🧐';
   line.prepend(face);
 };
})();

// Collection stamps are derived from saved stars, including older saves.
(()=>{
 const book=showBook,finish=finishGame;
 function stamps(id){
   const stars=evoStars(id),line=EVOLUTION_LINES[id];
   const goals=[[1,'첫 발걸음'],[5,'다섯 걸음'],[10,'탐험가'],...line.stages.slice(1).map(s=>[s.stars,s.name])];
   const next=goals.find(([n])=>n>stars);
   return '<section class="stamp-page"><h3>'+line.baseName+'의 모험 도장 · '+goals.filter(([n])=>n<=stars).length+'/'+goals.length+'</h3><div>'+goals.map(([n,title])=>'<span class="'+(stars>=n?'earned':'')+'"><b>'+(stars>=n?'★':'☆')+'</b>'+title+'<small>별 '+n+'개</small></span>').join('')+'</div><p>'+(next?'별 '+(next[0]-stars)+'개를 더 모으면 ‘'+next[1]+'’ 도장을 받아!':'모든 도장을 모았어!')+'</p></section>';
 }
 showBook=function(id=store.friend){
   book(id);
   app.querySelector('.evolution-grid')?.insertAdjacentHTML('afterend',stamps(EVOLUTION_LINES[id]?id:store.friend));
 };
 finishGame=function(){
   const old=evoStars();
   finish();
   if(evoStars()!==old+1)return;
   const panel=app.querySelector('.celebrate');
   if(!panel)return;
   panel.querySelector('.actions').insertAdjacentHTML('beforebegin',stamps(store.friend));
   if([1,5,10].includes(old+1)||EVOLUTION_LINES[store.friend].stages.some(s=>s.stars===old+1))
     panel.querySelector('.stamp-page h3').textContent='새 도장을 받았어! '+panel.querySelector('.stamp-page h3').textContent;
 };
})();

// Track independent first attempts by age, subject and topic.
(()=>{
 const choose=chooseTypes,grade=nextRound,attempted=new WeakSet(),assisted=new WeakSet(),hint=giveHint;
 giveHint=function(){
   if(session&&!session.solved)assisted.add(session.deck[session.index]);
   hint();
 };
 nextRound=function(){
   const previous=answerResult;
   grade();
   if(!answerResult||previous===answerResult)return;
   const q=session.deck[session.index];
   if(attempted.has(q)||!q.catalogId)return;
   attempted.add(q);
   const data=store.settings.practice??={};
   const key=[session.level,session.mode,q.catalogId].join(':');
   const need=data[key]?.need||0;
   if(!answerResult.correct)data[key]={need:2,at:Date.now()};
   else if(need&&!assisted.has(q)){
     if(need===1)delete data[key];
     else data[key]={need:need-1,at:data[key].at};
   }
   save();
 };
 chooseTypes=function(mode){
   const ids=choose(mode),age=ageFor(mode),data=store.settings.practice||{};
   const free=roundFields(mode).findIndex(k=>store.settings[k]==='mixed'||!store.settings[k]);
   if(free<0)return ids;
   const info=id=>data[age+':'+mode+':'+id];
   const review=BANK_CATALOG[age][mode].map(o=>o.id).filter(id=>info(id)?.need>0)
     .sort((a,b)=>info(a).at-info(b).at)[0];
   if(review&&!ids.includes(review))ids[free]=review;
   return ids;
 };
})();

// Use the same topic list on the start screen, map and family settings.
(()=>{
 const home=showHome,map=showCatalog,log=renderLog,fields=populateTypeSelects;
 function reviews(mode){
   const age=ageFor(mode);
   return BANK_CATALOG[age][mode].filter(x=>store.settings.practice?.[age+':'+mode+':'+x.id]?.need);
 }
 showHome=function(){
   home();
   for(const mode of ['math','english']){
     const card=app.querySelector('.lab-study-card.'+mode);
     if(!card)continue;
     const n=reviews(mode).length;
     card.querySelector('.lab-desc').textContent=n?'다시 연습할 유형이 '+n+'개 있어!':mode==='math'?'그림을 보며 수를 세어 볼까?':'그림과 소리로 단어를 찾아보자!';
   }
 };
 showCatalog=function(mode){
   map(mode);
   const ids=new Set(reviews(mode).map(x=>x.id));
   const cards=[...app.querySelectorAll('.catalog-card')];
   cards.forEach(card=>{
     const id=mode[0]+card.querySelector('span').textContent;
     if(ids.has(id)){
       card.classList.add('review-topic');
       card.querySelector('small').textContent='다시 연습하기 · 첫 2문제 →';
     }
   });
   if(!ids.size)return;
   const filter=document.createElement('button');
   filter.className='quiet review-filter';filter.textContent='복습할 유형만 보기 · '+ids.size;
   filter.setAttribute('aria-pressed','false');
   filter.onclick=()=>{
     const only=filter.getAttribute('aria-pressed')==='false';
     filter.setAttribute('aria-pressed',String(only));
     filter.textContent=only?'전체 50개 보기':'복습할 유형만 보기 · '+ids.size;
     cards.forEach(card=>card.hidden=only&&!card.classList.contains('review-topic'));
     app.querySelectorAll('.catalog-group').forEach(g=>g.hidden=only&&!g.querySelector('.review-topic'));
   };
   app.querySelector('.catalog-ages').after(filter);
 };
 function summary(){
   const parent=document.getElementById('parents');
   parent.querySelector('.review-list')?.remove();
   const block=document.createElement('section');
   block.className='review-list';
   block.innerHTML='<h3>현재 단계 복습 목록</h3>'+['english','math'].map(mode=>{
     const topics=reviews(mode);
     return '<p><b>'+(mode==='math'?'수학':'영어')+'</b> '+(topics.map(x=>esc(x.name)).join(' · ')||'복습할 유형이 없어요.')+'</p>';
   }).join('')+'<small>자동 선택 칸이 있으면 복습 유형을 우선 배정해요. 힌트 없이 첫 시도에 두 번 맞히면 목록에서 빠져요.</small>';
   parent.querySelector('.notice').after(block);
 }
 populateTypeSelects=function(){
   fields();
   document.querySelectorAll('#parents option[value="mixed"]').forEach(o=>o.textContent='자동 선택 · 복습과 새 유형');
   summary();
 };
 renderLog=function(){log();summary()};
 if(page==='home')showHome();
})();
