// Adding and taking away by hand. The highlighted place on the left is the group the question starts from; pictures are dragged into it or out of it and then counted. Practice never changes a question or its answer.
(()=>{
const ADD=['m05','m15','m18','m20'],TAKE=['m06','m16','m21'];
const states=new WeakMap();
let endDrag=()=>{};
const locked=()=>!session||page!=='play'||session.finished||session.checking||session.solved;
// Things start on a wooden table and are given away onto a picnic mat; animals move to a second place of their own.
const TABLE='<svg class="habitat-background" viewBox="0 0 280 190" aria-hidden="true"><rect width="280" height="190" fill="#fff0d2"/><path d="M0 0h280v34H0z" fill="#ffe3b3"/><rect y="34" width="280" height="156" fill="#eab97c"/><path d="M0 34h280v5H0z" fill="#f7d3a0"/><path d="M0 74h280M0 113h280M0 152h280" stroke="#d9a263" stroke-width="2"/><path d="M34 55q24-7 48 0m94 0q30 7 62 0M18 94q32 8 66 0m76 2q28-8 58 0M52 133q34-8 70 0m84 0q22 6 44 0M22 172q28 7 58 0m92 1q30-8 60 0" stroke="#dcaa6e" stroke-width="2.500" fill="none" stroke-linecap="round"/></svg>';
const flower=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="${c}"><circle cy="-5" r="4"/><circle cx="5" r="4"/><circle cy="5" r="4"/><circle cx="-5" r="4"/><circle r="3" fill="#f4a53a"/></g>`;
const MAT=`<svg class="habitat-background" viewBox="0 0 280 190" aria-hidden="true"><rect width="280" height="190" fill="#a6da82"/><path d="M0 30Q70 8 140 26T280 20V0H0Z" fill="#c4e8f5"/><path d="M22 44H258L272 180H8Z" fill="#fffaf0"/><path d="M22 44H258L261 71H19ZM17 98H263L266 126H14ZM11 153H269L272 180H8Z" fill="#ff9d8f" opacity=".45"/><path d="M61 44H100L97 180H52ZM140 44H179L184 180H140ZM219 44H258L272 180H228Z" fill="#ff9d8f" opacity=".45"/><path d="M22 44H258L272 180H8Z" fill="none" stroke="#f0806f" stroke-width="3" stroke-linejoin="round"/>${flower(12,36,'#fff')}${flower(268,40,'#ffb9cd')}${flower(9,120,'#ffe07a')}</svg>`;
function stateFor(){
 if(!states.has(session))states.set(session,{});
 const all=states.get(session);
 return all[session.index]||={moved:[],counted:[],open:false};
}
function board(q,state){
 const add=ADD.includes(q.catalogId),{a,b}=q.meaning,all=add?a+b:a,c=quantityContext(q),name=WORDS.find(w=>w.key===q.meaning.item)?.ko||'그림',unit=c.animal?'마리':'개';
 const art=c.animal&&window.storyAnimal?.(q.meaning.item)||c.art,place=c.animal?c.kind:'things';
 const across=n=>n<=1?1:n<=4?2:n<=6?3:n<=12?4:5;
 const scenery=side=>(c.animal?habitatBackground(c.kind):side==='other'?MAT:TABLE).replace('<svg ',`<svg preserveAspectRatio="xMidYMax slice" data-side="${side}" `);
 const helper=['char','bulb','squirt'].find(id=>id!==store.friend);
 const slots=(plain,rings,extra=0)=>'<span class="take-slot"></span>'.repeat(plain)+'<span class="take-slot ring"></span>'.repeat(rings)+'<span class="take-slot extra"></span>'.repeat(extra);
 const root=document.createElement('div');
 root.className='take-board '+(add?'adding':'taking');
 root.innerHTML=`<div class="take-zones"><section class="take-zone take-base ${place}" style="--cols:${across(all)}"><h3><b>처음 ${a}${unit}</b>${add?'여기에 모아요':'여기서 덜어내요'}</h3>${scenery('base')}<div class="take-grid">${add?slots(a,b):slots(a,0)}</div></section><span class="take-arrow" aria-hidden="true">${add?'⬅':'➜'}</span><section class="take-zone take-other ${place}" style="--cols:${across(b)}"><h3><span aria-hidden="true">${img(helper)}</span>${add?`더 가져올 ${b}${unit}`:'덜어낸 곳'}</h3>${scenery('other')}<div class="take-grid">${add?slots(b,0):slots(0,b,a-b)}</div></section></div><p class="take-note" role="status"></p><div class="take-tools"><button type="button" class="take-one">하나씩 옮기기</button><button type="button" class="take-reset">처음으로</button></div>`;
 const [base,other]=root.querySelectorAll('.take-zone'),baseSlots=base.querySelectorAll('.take-slot'),otherSlots=other.querySelectorAll('.take-slot');
 const fixed=i=>add&&i<a,inBase=i=>fixed(i)||state.moved.includes(i)===add,goal=i=>inBase(i)?other:base;
 const slotOf=i=>{const at=state.moved.indexOf(i);return fixed(i)?baseSlots[i]:add?at<0?otherSlots[i-a]:baseSlots[a+at]:at<0?baseSlots[i]:otherSlots[at];};
 const items=Array.from({length:all},(_,i)=>{
  const el=document.createElement('button');
  el.type='button';el.className='take-item'+(fixed(i)?' starter':'');el.innerHTML=`<span class="take-art" aria-hidden="true">${art}</span><small></small>`;
  let drag=null;
  const over=e=>{const r=goal(i).getBoundingClientRect();return e.clientX>=r.left-10&&e.clientX<=r.right+10&&e.clientY>=r.top-10&&e.clientY<=r.bottom+10;};
  const stop=()=>{if(!drag)return;drag.ghost?.remove();drag=null;el.classList.remove('lifted');base.classList.remove('ready');other.classList.remove('ready');};
  el.addEventListener('pointerdown',e=>{
   if(locked()||e.pointerType==='mouse'&&e.button)return;
   endDrag();endDrag=stop;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,ghost:null};
   try{el.setPointerCapture(e.pointerId);}catch(err){}
  });
  el.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId||fixed(i))return;
   if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<=7)return;
    const size=el.getBoundingClientRect().width;
    drag.ghost=document.createElement('div');drag.ghost.className='take-ghost';drag.ghost.setAttribute('aria-hidden','true');
    drag.ghost.style.width=drag.ghost.style.height=size*1.15+'px';drag.ghost.style.fontSize=size*.8+'px';
    drag.ghost.append(el.querySelector('.take-art').cloneNode(true));document.body.append(drag.ghost);
    el.classList.add('lifted');
   }
   drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
   goal(i).classList.toggle('ready',over(e));
  });
  el.addEventListener('pointerup',e=>{
   if(drag?.id!==e.pointerId)return;
   const still=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<=20,pulled=drag.ghost,drop=pulled&&over(e);stop();
   if(!pulled){if(still)count();}else if(drop&&!locked())shift(i);
  });
  el.addEventListener('pointercancel',stop);
  el.addEventListener('lostpointercapture',stop);
  // A tap counts the pictures in the highlighted place. It is taken on pointerup because a touch screen may send no click after a drag; clicks without a pointer come from the keyboard.
  const count=()=>{
   if(locked()||!inBase(i)||state.counted.includes(i))return;
   state.counted.push(i);paint();
  };
  el.addEventListener('click',e=>{if(e.detail===0)count();});
  return el;
 });
 function shift(i){
  state.moved=state.moved.includes(i)?state.moved.filter(x=>x!==i):[...state.moved,i];
  state.counted=[];paint();
 }
 function paint(){
  const n=state.moved.length,seen=state.counted.length;
  items.forEach((el,i)=>{
   const slot=slotOf(i),count=state.counted.indexOf(i)+1;
   if(el.parentNode!==slot)slot.append(el);
   el.querySelector('small').textContent=count||'';
   el.classList.toggle('counted',count>0);
   el.setAttribute('aria-label',inBase(i)?`${name}${count?`, ${count}번째로 셌어요`:' 세기'}`:`${add?'더 가져올':'덜어낸'} ${name}`);
  });
  const them=koJosa(name,'을/를');
  root.querySelector('.take-note').textContent=
   !add&&n>b?`앗, 너무 많이 옮겼어! ${n-b}${unit}는 다시 돌려놓아 봐!`:
   seen?`지금까지 ${seen}${unit} 셌어!`:
   b===0?`0${unit}니까 옮기지 않아도 돼! ${them} 콕콕 눌러 세어 봐!`:
   n===b?(add?`모두 모았어! ${them} 콕콕 눌러 세어 봐!`:a===b?`${b}${unit}를 모두 덜어냈어! 몇 ${unit} 남았을까?`:`${b}${unit}를 덜어냈어! 남은 ${them} 콕콕 눌러 세어 봐!`):
   n?`${n}${unit} 옮겼어! ${b-n}${unit} 더 옮겨 봐!`:add?`${name} ${b}${unit}를 노란 테두리 안으로 끌어와 봐!`:`${name} ${b}${unit}를 빈칸으로 끌어서 옮겨 봐!`;
  root.querySelector('.take-one').disabled=locked()||n>=b;
  root.querySelector('.take-reset').disabled=locked()||!n&&!seen;
 }
 root.querySelector('.take-one').onclick=()=>{if(locked())return;const i=items.findIndex((_,k)=>!fixed(k)&&!state.moved.includes(k));if(i>=0&&state.moved.length<b)shift(i);};
 root.querySelector('.take-reset').onclick=()=>{if(locked())return;state.moved=[];state.counted=[];paint();};
 paint();
 return root;
}
const decorate=decorateQuestion;
decorateQuestion=function(){
 endDrag();decorate();
 const panel=app.querySelector('.trail.math'),q=session?.deck?.[session.index];
 if(!panel||!q||![...ADD,...TAKE].includes(q.catalogId)||panel.querySelector('.take-board'))return;
 const {a,b}=q.meaning,add=ADD.includes(q.catalogId),options=panel.querySelector('.bank-options');
 if(!options||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||(add?a+b:a)>20||!add&&b>a)return;
 // The answer pictures look like the question picture, so they get a heading of their own.
 options.insertAdjacentHTML('beforebegin','<p class="answer-title">답을 골라요</p>');
 const state=stateFor(),view=board(q,state);
 // Picture questions become the board itself; number sentences and stories keep it folded.
 const scene=[...panel.querySelectorAll('.bank-scene')].find(el=>!el.closest('.professor-hint'));
 if(scene&&['count','arithmetic'].includes(q.scene?.kind)){
  if(scene.nextElementSibling?.classList.contains('tally'))scene.nextElementSibling.remove();
  scene.replaceWith(view);return;
 }
 const kit=document.createElement('details');
 kit.className='math-kit take-kit';kit.innerHTML='<summary>끌어서 '+(add?'합쳐':'덜어')+' 볼까?</summary>';
 kit.append(view);kit.open=state.open;kit.ontoggle=()=>state.open=kit.open;
 panel.querySelector('.answer-title').before(kit);
};
window.addEventListener('blur',()=>endDrag());
window.addEventListener('resize',()=>endDrag());
})();
