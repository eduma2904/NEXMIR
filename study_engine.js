/* NEXMIR V6 · motor compartido de validación, dominio, XP y racha */
(() => {
  const R=window.NexmirFocusRules;
  window.NEXMIR_FOCUS_BACKEND_READY=false;
  const $f=s=>document.querySelector(s);
  const $$f=s=>[...document.querySelectorAll(s)];
  const F={
    ready:false,session:null,pool:[],index:0,selected:null,result:null,processing:false,
    activeSeconds:0,questionActiveSeconds:0,skipped:0,lastInteraction:Date.now(),lastHeartbeat:0,
    reachedTime:false,tick:null,subject:'',topic:'',initialMastery:0,clientSessionId:null,
    bankLastKey:null,bankLastInteraction:Date.now(),bankTimings:{},bankEvents:{},simTimings:{},diagnosticTimings:{},draftDuration:15,answerEventId:null,startClientId:null,
    eliminations:{},highlights:{}
  };
  const uuid=()=>crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
  const qKey=q=>q?`${q._source||'questions'}:${q.id}`:'';
  const now=()=>Date.now();
  const safeText=s=>typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
  const fmtSec=s=>{s=Math.max(0,Math.floor(Number(s)||0));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
  const localDate=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
  const timezone=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch{return'UTC'}};
  const visibleActive=()=>!document.hidden&&document.hasFocus()&&(now()-F.lastInteraction)<90000;
  const focusSourceId=q=>String(q?.id||'');
  let learningCache=null,learningRows=null;
  const learningMap=()=>{if(learningRows!==state.focusLearning){learningRows=state.focusLearning;learningCache=new Map((learningRows||[]).map(x=>[`${x.source_type}:${x.source_id}`,x]))}return learningCache};
  const learningFor=q=>learningMap().get(qKey(q))||null;
  const bankActiveFor=q=>Math.max(0,Math.round(F.bankTimings[qKey(q)]||0));
  window.nexmirQuestionActiveSeconds=(q,mode)=>Math.max(0,Math.round((mode==='simulation'?F.simTimings:F.diagnosticTimings)[qKey(q)]||0));
  window.nexmirBankCheckpoint=()=>({events:{...F.bankEvents},timings:{...F.bankTimings}});
  window.nexmirRestoreBankCheckpoint=data=>{F.bankEvents=data?.events||{};F.bankTimings=data?.timings||{}};

  async function fetchPages(make,page=1000){const out=[];for(let i=0;;i+=page){const {data,error}=await make().range(i,i+page-1);if(error)throw error;out.push(...(data||[]));if((data||[]).length<page)break}return out}
  async function opt(label,fn,fallback){try{return await fn()}catch(e){console.warn('Focus:',label,e);return fallback}}

  function ensureDom(){
    if($f('#paceWarningDialog'))return;
    document.body.insertAdjacentHTML('beforeend',`<dialog id="paceWarningDialog" class="dialog pace-warning-dialog" aria-labelledby="paceWarningTitle"><div id="paceWarningBody"></div></dialog><dialog id="freezeNoticeDialog" class="dialog" aria-labelledby="freezeNoticeTitle"><div id="freezeNoticeBody"></div></dialog>`);
  }
  async function ensurePreferences(){
    const z=timezone();
    const {data,error}=await state.sb.from('user_study_preferences').select('*').eq('user_id',state.user.id).maybeSingle();
    if(error)throw error;
    if(!data){
      const res=await state.sb.from('user_study_preferences').insert({user_id:state.user.id,timezone:z,reward_sounds:true}).select().single();
      if(res.error)throw res.error;state.focusPreferences=res.data;
    }else{
      state.focusPreferences=data;
      if((!data.timezone||data.timezone==='UTC')&&z!=='UTC'){
        const res=await state.sb.from('user_study_preferences').update({timezone:z,updated_at:new Date().toISOString()}).eq('user_id',state.user.id).select().single();
        if(!res.error)state.focusPreferences=res.data;
      }
    }
    applyPreferences();
  }

  async function loadFocusData(){
    if(!state.user||!state.sb)return;
    const userId=state.user.id;
    try{
      await ensurePreferences();
      const [learning]=await Promise.all([
        opt('estado de aprendizaje',()=>fetchPages(()=>state.sb.from('user_question_learning_state').select('*').eq('user_id',userId)),[])
      ]);
      if(state.user?.id!==userId)return;
      state.focusLearning=learning||[];state.focusActiveSession=null;
      F.ready=true;window.NEXMIR_FOCUS_BACKEND_READY=true;
      // Las estadísticas no condicionan la reanudación de una sesión pendiente.
      void (async()=>{
        const [xp,freeze]=await Promise.all([
          opt('eventos XP',()=>fetchPages(()=>state.sb.from('xp_events').select('id,event_type,xp_amount,created_at,source_type,source_id,focus_session_id').eq('user_id',userId).order('created_at',{ascending:false})),[]),
          opt('congeladores',()=>state.sb.from('streak_freezes').select('*').eq('user_id',userId).order('protected_date',{ascending:false}).limit(12).then(r=>{if(r.error)throw r.error;return r.data||[]}),[])
        ]);
        if(state.user?.id!==userId)return;
        state.xpEvents=xp||[];state.focusXp=(xp||[]).reduce((s,x)=>s+(Number(x.xp_amount)||0),0);state.streakFreezes=freeze||[];
        const streak=await opt('racha',()=>state.sb.rpc('nexmir_refresh_streak').then(r=>{if(r.error)throw r.error;return r.data}),null);
        if(streak)state.studyStreak=streak;
        const missions=await opt('misiones',()=>state.sb.rpc('nexmir_sync_daily_missions').then(r=>{if(r.error)throw r.error;return r.data||[]}),[]);
        if(state.user?.id!==userId)return;
        state.focusMissions=missions||[];showFreezeNoticeIfNeeded();
        
      })().catch(e=>console.warn('Estadísticas Focus diferidas',e));
    }catch(e){F.ready=false;window.NEXMIR_FOCUS_BACKEND_READY=false;state.focusLoadError=e;console.warn('NexMIR Focus requiere NEXMIR_FOCUS_V1.sql',e)}
  }
  let focusLoadUser=null,focusLoadPromise=null,focusLoadPending=false;
  function requestFocusData(){
    const userId=state.user?.id;
    if(!userId)return Promise.resolve();
    if(focusLoadUser===userId&&focusLoadPromise)return focusLoadPromise;
    startTicker();
    focusLoadUser=userId;
    focusLoadPending=true;
    focusLoadPromise=loadFocusData().then(()=>{
      if(state.user?.id!==userId)return;
      focusLoadPending=false;
      
      if(state.view==='dashboard'&&typeof window.renderDashboard==='function')window.renderDashboard();
    }).finally(()=>{if(state.user?.id===userId)focusLoadPending=false});
    window.nexmirFocusReadyPromise=focusLoadPromise;
    return focusLoadPromise;
  }
  window.addEventListener('nexmir:signout',()=>{clearInterval(F.tick);F.tick=null;F.session=null;F.pool=[];state.focusActiveSession=null;focusLoadUser=null;focusLoadPromise=null;focusLoadPending=false;F.ready=false;window.NEXMIR_FOCUS_BACKEND_READY=false;window.nexmirFocusReadyPromise=null});
  function focusFeatureFlags(){
    const pro=window.NexmirPlanRules?NexmirPlanRules.hasUnlimitedAccess(state.profile):(['admin','moderator'].includes(state.profile?.role)||String(state.profile?.plan||'free').toLowerCase()==='pro');
    return {focus_basic:true,advanced_statistics:pro,advanced_adaptation:pro,intelligent_recommendations:pro,advanced_history:pro,advanced_personalization:pro};
  }
  window.nexmirFocusFeatureFlags=focusFeatureFlags;

  function applyPreferences(){
    const p=state.focusPreferences||{};
    document.documentElement.dataset.focusReduceMotion=p.reduce_animations?'true':'false';
    document.documentElement.dataset.focusShowProgress=p.show_progress===false?'false':'true';
  }

  function personalMedian(){
    const vals=(state.attempts||[]).filter(a=>a.is_valid!==false&&Number.isFinite(Number(a.question_active_time_seconds))).slice(0,30).map(a=>Number(a.question_active_time_seconds)).filter(n=>n>=0).sort((a,b)=>a-b);
    if(!vals.length)return {median:null,count:0};const m=vals.length%2?vals[(vals.length-1)/2]:(vals[vals.length/2-1]+vals[vals.length/2])/2;return{median:m,count:vals.length};
  }

  function effectiveFor(q){const l=learningFor(q);return l?R.effectiveMastery(l.mastery_score,l.last_valid_answered_at||l.last_answered_at):0}
  function masteryForFilter(subject='',topic=''){
    const all=questionPool().filter(q=>(!subject||displaySpecialty(q.specialty)===subject)&&(!topic||(q.topic||'General')===topic));
    if(!all.length)return 0;
    const indexed=learningMap();
    if(topic)return R.topicMastery(all.map(q=>indexed.get(qKey(q))).filter(Boolean),all.length);
    const topics=new Map();for(const q of all){const t=`${displaySpecialty(q.specialty)}||${q.topic||'General'}`,group=topics.get(t)||{count:0,rows:[]};group.count++;const row=indexed.get(qKey(q));if(row)group.rows.push(row);topics.set(t,group)}
    let weighted=0,total=0;for(const group of topics.values()){weighted+=R.topicMastery(group.rows,group.count)*group.count;total+=group.count}
    return total?Math.round(weighted/total):0;
  }

  const oldTopicMastery=window.topicMastery;
  window.topicMastery=function(sp,t){if(F.ready)return masteryForFilter(sp,t);return typeof oldTopicMastery==='function'?oldTopicMastery(sp,t):0};
  function reviewContext(q){const l=learningFor(q);if(!l)return'new';if(l.last_result===false)return'error_retry';if(l.next_review_at&&new Date(l.next_review_at).getTime()<=now())return'due';return'manual'}
  async function focusRpc(name,args){const controller=new AbortController();let timer;try{const request=state.sb.rpc(name,args);return await Promise.race([Promise.resolve(typeof request.abortSignal==='function'?request.abortSignal(controller.signal):request),new Promise(resolve=>{timer=setTimeout(()=>{controller.abort();resolve({error:{message:'La conexión está tardando. Reintenta; tu respuesta se conserva.'}})},15000)})])}catch(error){return {error}}finally{clearTimeout(timer)}}
  function startTicker(){if(F.tick)return;F.tick=setInterval(()=>{tickBankTiming();tickOtherQuestionTiming()},1000)}
  function replaceLearning(row){const k=`${row.source_type}:${row.source_id}`,arr=state.focusLearning||[],i=arr.findIndex(x=>`${x.source_type}:${x.source_id}`===k);state.focusLearning=i>=0?arr.map((x,n)=>n===i?row:x):[row,...arr]}
  let rewardAudio=null;
  function unlockRewardAudio(){
    if(!state.focusPreferences?.reward_sounds&&!$f('#prefRewardSounds')?.checked)return;
    try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;rewardAudio??=new C();if(rewardAudio.state==='suspended')rewardAudio.resume().catch(()=>{});}catch{}
  }
  function playRewardSound(kind='correct',preview=false){
    if(!preview&&!state.focusPreferences?.reward_sounds)return;
    try{
      unlockRewardAudio();const c=rewardAudio;if(!c||c.state==='closed')return;
      const notes=kind==='complete'?[523,659,784]:kind==='recovered'?[587,784,988]:[523,659];
      const start=c.currentTime+.015;
      notes.forEach((frequency,i)=>{const oscillator=c.createOscillator(),gain=c.createGain(),at=start+i*.105;oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,at);gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.055,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+.19);oscillator.connect(gain);gain.connect(c.destination);oscillator.start(at);oscillator.stop(at+.2);oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()}});
    }catch(e){console.warn('Sonido Focus no disponible',e)}
  }
  window.previewFocusRewardSound=()=>{if(!$f('#prefRewardSounds')?.checked)return toast('Activa primero los sonidos de recompensa');unlockRewardAudio();playRewardSound('complete',true)};
  function showPaceWarning(persistent){ensureDom();const d=$f('#paceWarningDialog');$f('#paceWarningBody').innerHTML=persistent?`<div class="dialog-head"><div><span class="chip">Ritmo de estudio</span><h3 id="paceWarningTitle">${NxIcon('warning')} Ritmo de estudio demasiado rápido</h3></div></div><p>Algunas respuestas no se contabilizarán como actividad válida mientras continúen respondiéndose en muy pocos segundos.</p><p class="muted">Puedes seguir estudiando normalmente.</p><div class="dialog-actions"><button class="btn primary" onclick="closePaceWarning()">Seguir estudiando</button></div>`:`<div class="dialog-head"><div><span class="chip">Ritmo de estudio</span><h3 id="paceWarningTitle">${NxIcon('warning')} Vas bastante rápido</h3></div></div><p>Algunas respuestas se están registrando en muy pocos segundos.</p><p class="muted">Para que tus preguntas cuenten correctamente para tu progreso y racha, asegúrate de leer y responder cada una con calma.</p><div class="dialog-actions"><button class="btn primary" onclick="closePaceWarning()">Seguir estudiando</button></div>`;d.showModal()}
  window.closePaceWarning=()=>{$f('#paceWarningDialog')?.close();F.lastInteraction=now()};

  let missionTimer=null;
  function syncMissionsSoon(){clearTimeout(missionTimer);missionTimer=setTimeout(async()=>{if(F.processing)return syncMissionsSoon();const {data,error}=await focusRpc('nexmir_sync_daily_missions');if(!error)state.focusMissions=data||[]},5000)}

  function showFreezeNoticeIfNeeded(){
    const latest=(state.streakFreezes||[])[0];if(!latest)return;const yesterday=new Date(Date.now()-86400000),yd=new Date(yesterday.getTime()-yesterday.getTimezoneOffset()*60000).toISOString().slice(0,10);if(latest.protected_date!==yd)return;
    const k=`nexmir-freeze-notice-${latest.protected_date}`;if(localStorage.getItem(k))return;localStorage.setItem(k,'1');ensureDom();const left=state.studyStreak?.freezes_available??Math.max(0,3-(state.streakFreezes||[]).filter(x=>x.month_key===latest.month_key).length);
    $f('#freezeNoticeBody').innerHTML=`<div class="dialog-head"><div><span class="chip">Racha</span><h3 id="freezeNoticeTitle">${NxIcon('snow')} Tu racha fue protegida</h3></div></div><p>Ayer no completaste tu objetivo diario. Se utilizó 1 congelador de racha.</p><p class="muted">Te quedan <strong>${left}/3</strong> este mes.</p><div class="dialog-actions"><button class="btn primary" onclick="document.getElementById('freezeNoticeDialog').close()">Entendido</button></div>`;$f('#freezeNoticeDialog').showModal();
  }

  async function saveFocusPreferences(){
    const row={user_id:state.user.id,timezone:state.focusPreferences?.timezone||timezone(),reduce_animations:!!$f('#prefReduceAnimations')?.checked,hide_ranking_during_study:!!$f('#prefHideRanking')?.checked,one_task_at_a_time:!!$f('#prefOneTask')?.checked,show_timer:!!$f('#prefShowTimer')?.checked,reward_sounds:!!$f('#prefRewardSounds')?.checked,auto_focus:false,show_progress:!!$f('#prefShowProgress')?.checked,split_large_goals:!!$f('#prefSplitGoals')?.checked,updated_at:new Date().toISOString()};
    unlockRewardAudio();const {data,error}=await state.sb.from('user_study_preferences').upsert(row,{onConflict:'user_id'}).select().single();if(error)return toast('No se guardaron las preferencias: '+error.message);state.focusPreferences=data;applyPreferences();if(data.reward_sounds)playRewardSound('correct');toast('Preferencias de estudio guardadas')
  }
  window.saveFocusPreferences=saveFocusPreferences;
  function preferencesHtml(){const p=state.focusPreferences||{};const ck=(v,d=false)=>(v??d)?'checked':'';return `<div class="card focus-preferences-card"><div class="section-head"><div><h3>Preferencias de estudio</h3></div></div><div class="focus-pref-grid"><label><input id="prefReduceAnimations" type="checkbox" ${ck(p.reduce_animations)}> Reducir animaciones</label><label><input id="prefHideRanking" type="checkbox" ${ck(p.hide_ranking_during_study,true)}> Ocultar ranking durante estudio</label><label><input id="prefOneTask" type="checkbox" ${ck(p.one_task_at_a_time,true)}> Mostrar una tarea a la vez</label><label><input id="prefShowTimer" type="checkbox" ${ck(p.show_timer,true)}> Mostrar temporizador</label><label><input id="prefRewardSounds" type="checkbox" ${ck(p.reward_sounds)}> Sonidos de recompensa</label><label><input id="prefShowProgress" type="checkbox" ${ck(p.show_progress,true)}> Mostrar progreso</label><label><input id="prefSplitGoals" type="checkbox" ${ck(p.split_large_goals,true)}> Dividir objetivos grandes</label></div><div class="focus-sound-actions"><button class="btn" type="button" onclick="previewFocusRewardSound()">${NxIcon('music')} Probar sonido</button><button class="btn primary" type="button" onclick="saveFocusPreferences()">Guardar preferencias</button></div></div>`}
  function patchRendering(){const oldProfile=window.renderProfile;window.renderProfile=function(){oldProfile();const root=$f('#view-profile');if(root&&!$f('.focus-preferences-card'))root.insertAdjacentHTML('beforeend',preferencesHtml())}};
  function tickBankTiming(){
    const d=$f('#questionDialog');if(!d?.open||document.hidden||!document.hasFocus()||(now()-F.bankLastInteraction)>=90000)return;
    const q=state.bank?.pool?.[state.bank?.index];if(!q)return;const k=qKey(q);F.bankLastKey=k;F.bankTimings[k]=(F.bankTimings[k]||0)+1;
  }
  function tickOtherQuestionTiming(){
    if(document.hidden||!document.hasFocus()||(now()-F.lastInteraction)>=90000)return;
    const sim=$f('#simDialog');if(sim?.open&&state.simulation?.active){const q=state.simulation.pool?.[state.simulation.index],k=qKey(q);if(q&&state.simulation.answers?.[typeof simQKey==='function'?simQKey(q):k]===undefined)F.simTimings[k]=(F.simTimings[k]||0)+1}
    const qd=$f('#questionDialog');if(qd?.open&&state.diagnostic?.active){const q=state.diagnostic.pool?.[state.diagnostic.index],k=qKey(q);if(q&&state.diagnostic.answers?.[k]===undefined)F.diagnosticTimings[k]=(F.diagnosticTimings[k]||0)+1}
  }
  function patchBankAttempts(){
    const oldShow=window.showQuestion,oldPersist=window.persistQuestionAttempt;window.showQuestion=function(){const q=state.bank?.pool?.[state.bank?.index],k=qKey(q);if(k&&F.bankLastKey!==k){F.bankLastKey=k;F.bankLastInteraction=now();F.bankTimings[k]??=0}return oldShow()};
    window.persistQuestionAttempt=async function(q,selectedIndex,_isCorrect,mode){
      if(!F.ready||window.NEXMIR_FOCUS_BACKEND_READY!==true)return oldPersist(q,selectedIndex,_isCorrect,mode);
      if(!q)return null;const k=qKey(q),event=F.bankEvents[k]||uuid();F.bankEvents[k]=event;
      const {data,error}=await focusRpc('nexmir_submit_answer',{p_source_type:q._source||'questions',p_source_id:q.id,p_selected_index:selectedIndex,p_mode:mode||'bank',p_active_seconds:bankActiveFor(q),p_focus_session_id:null,p_client_event_id:event,p_review_context:reviewContext(q)});
      if(error){console.error('attempt save',error);toast('No se pudo guardar el intento: '+error.message);return null}
      delete F.bankEvents[k];const a=data?.attempt,l=data?.learning;if(a)state.attempts=[a,...state.attempts.filter(x=>x.client_event_id!==a.client_event_id)];if(l)replaceLearning(l);if(data?.streak)state.studyStreak={...(state.studyStreak||{}),...data.streak};
      if(a?.pace_warning_triggered)showPaceWarning(false);else if(a?.is_valid===false&&a.invalid_reason==='pace')showPaceWarning(true);syncMissionsSoon();return a;
    };
  }
  function hookActivity(){
    ['pointerdown','scroll','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{F.lastInteraction=now();F.bankLastInteraction=now()},{passive:true}));
    document.addEventListener('keydown',e=>{if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target?.matches('input:not([type=radio]):not([type=checkbox]),textarea,select')||e.target?.isContentEditable||$f('#planLoadingDialog')?.open)return;F.lastInteraction=now();F.bankLastInteraction=now()},true);
  }
  function patchLoad(){const oldLoad=window.loadAll;window.loadAll=async function(){await oldLoad();requestFocusData()}}
  function init(){ensureDom();patchRendering();patchBankAttempts();hookActivity();startTicker();if(state.user)requestFocusData()}
  patchLoad();setTimeout(init,0);
})();
