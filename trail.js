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
 return oldHabitat(count,{...c,art:animals[c.item]||c.art},interactive,offset)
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
const byIcon=new Map(WORDS.filter(w=>pictures[w.key]).map(w=>[w.icon.replaceAll('\ufe0f',''),w]));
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
