window.hybrid=(()=>{
  let ctx,active,source,finish;
  const status=t=>{const e=document.getElementById('aiStatus');if(e)e.textContent=t};
  function unlock(){
    if(!window.voiceEndpoint&&!Object.keys(window.voiceFiles).length)return;
    try{ctx??=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
    }catch{}
  }
  for(const event of ['pointerdown','touchend','keydown','click'])document.addEventListener(event,unlock,true);
  function stop(){
    active?.abort();active=null;
    try{source?.stop()}catch{}
    finish?.();finish=source=null;
  }
  function setup(){
    const mode=document.getElementById('aiMode'),pass=document.getElementById('aiPass');
    try{mode.checked=localStorage.getItem('lab-ai')!=='off';pass.value=sessionStorage.getItem('lab-pass')||''}catch{}
    pass.parentElement.hidden=!window.voiceEndpoint;
    const refresh=()=>status(!mode.checked?'기기 음성 사용 중':('미리 만든 음성 '+Object.keys(window.voiceFiles).length+'개 · '+(window.voiceEndpoint&&pass.value?'새 문장 생성 요청 가능':'새 문장은 기기 음성 사용')));
    mode.onchange=()=>{stopSpeech();refresh();try{localStorage.setItem('lab-ai',mode.checked?'on':'off')}catch{}};
    pass.oninput=()=>{stopSpeech();refresh();try{sessionStorage.setItem('lab-pass',pass.value)}catch{}};
    refresh();
  }
  async function audio(item,signal){
    const id=JSON.stringify([item.lang,item.role,item.text]),file=window.voiceFiles[id];
    let cache,link;
    try{
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));
      link=new URL('./_voice/v1/'+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join(''),location.href).href;
      cache=await caches.open('lab-speech-v1');
      const prior=await cache.match(link);
      if(prior)return await ctx.decodeAudioData(await prior.arrayBuffer());
    }catch{if(cache&&link)await cache.delete(link).catch(()=>{})}
    const pass=document.getElementById('aiPass').value;
    if(!file&&(!pass||!window.voiceEndpoint))throw Error('연결 설정 필요');
    const ctrl=new AbortController(),abort=()=>ctrl.abort();
    signal.throwIfAborted();signal.addEventListener('abort',abort);
    const timer=setTimeout(abort,15000);
    try{
      const response=file?await fetch(file,{signal:ctrl.signal}):await fetch(window.voiceEndpoint,{
        method:'POST',redirect:'error',signal:ctrl.signal,headers:{Authorization:'Bearer '+pass,'Content-Type':'application/json'},body:JSON.stringify(item)});
      if(!response.ok)throw Error('음성 요청 '+response.status);
      const bytes=await response.arrayBuffer(),decoded=await ctx.decodeAudioData(bytes.slice(0));
      if(cache&&!file)try{
        await cache.put(link,new Response(bytes,{headers:{'Content-Type':'audio/mpeg'}}));
        const keys=await cache.keys();for(const k of keys.slice(0,Math.max(0,keys.length-150)))await cache.delete(k);
      }catch{}
      return decoded;
    }finally{clearTimeout(timer);signal.removeEventListener('abort',abort)}
  }
  async function play(parts,doctor,fallback){
    stop();const job=active=new AbortController();
    unlock();
    for(let i=0;i<parts.length;i++){
      const {lang,text}=parts[i];
      try{
        if(!ctx||ctx.state!=='running')throw Error('소리 버튼을 눌러 주세요');
        status('AI 음성 준비 중…');
        const buffer=await audio({lang,text,role:doctor?'doctor':'guide'},job.signal);
        if(job.signal.aborted)return;
        if(ctx.state!=='running')throw Error('재생 중단');
        status('OpenAI 생성 음성 · '+(doctor?'Cedar':'Marin'));
        await new Promise(resolve=>{
          source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
          source.onended=finish=resolve;source.start();
        });
        if(job.signal.aborted)return;
        source=finish=null;
      }catch(e){
        if(job.signal.aborted)return;
        status('기기 음성 전환 · '+e.message);fallback(i);return;
      }
    }
  }
  return {setup,stop,play,enabled:()=>document.getElementById('aiMode').checked&&!!(window.voiceEndpoint||Object.keys(window.voiceFiles).length)};
})();
