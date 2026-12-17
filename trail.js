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
