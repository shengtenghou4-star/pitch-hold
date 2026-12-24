let view='home',current=0,panel='',q=null,detail='',job=null,epoch=0,mic=null,report=null;
const main=$('main'),dialog=$('dialog');
const button=(label,action,cls='',extra='')=>`<button type="button" class="${cls}" data-do="${action}" ${extra}>${label}</button>`;
const pct=s=>s.attempts?Math.round(100*s.hits/s.attempts)+'%':'—';
const run=()=>skills[current]?.run;
const block=(k,v)=>`<div><small>${t(k)}</small><strong>${v}</strong></div>`;
const sym=(d)=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;
function msg(v){const x=$('#toast');x.textContent=v;clearTimeout(msg.handle);msg.handle=setTimeout(()=>x.textContent='',3300)}
function nav(){
 document.documentElement.lang=codes[langs.indexOf(lang)];document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=t('name')+' · '+t('subtitle')
 $('#warn').textContent=t('nosave');$('#warn').hidden=saved
 $('#top').innerHTML=`<header>${button('<span class="mark">'+glyph(0)+'</span><span>'+t('name')+'</span>','home','brand')}
 <nav>${button(sym('M4 20V12M11 20V4M18 20V8')+'<span>'+t('stats')+'</span>','stats','tool','aria-label="'+t('stats')+'" title="'+t('stats')+'"')}
 ${button(sym('M3 6h9m4 0h5M3 17h5m4 0h9M12 3v6h4V3zM8 14v6h4v-6z'),'settings','tool','aria-label="'+t('settings')+'" title="'+t('settings')+'"')}
 <select aria-label="${t('lang')}" id="lang" dir="ltr">${langs.map((k,i)=>`<option value="${k}" ${k===lang?'selected':''}>${names[i]}</option>`).join('')}</select></nav></header>`
}
function home(){
 cleanup();report=null;nav()
 tuner()
}
function cleanup(){
 ++epoch;stopMic()
 if(job){job.terminate();job=null}
 if($('iframe'))$('iframe').remove()
 detail=''
}
function newRun(review){
 const s=skills[current]
 if(review&&!s.review.length)return
 if(s.run&&(s.run.idx||s.run.feedback!==null)&&!confirm(t('restart')+'?'))return
 cleanup();if(review)count(current,'replays')
 s.run={review,deck:review?s.review.slice(0,5):makeSet(9),idx:0,hits:0,feedback:null}
 report=null;save();course()
}
const explanation=q=>q.kind==='number'?q.eq+' = '+Number(q.ans.toFixed(6)):q.kind==='pick'?q.correct+'\n'+q.why:q.sample||q.solution;
function exercise(r){
 const answered=r.feedback!==null
 let html=`<div class="line"><b>${t(r.review?'review':'practice')} </b><b dir="ltr">${r.idx+1} / ${r.deck.length}</b></div><progress max="${r.deck.length}" value="${r.idx+Number(answered)}"></progress><h2>${E(q.prompt)}</h2>`
 html+=custom(q,answered)
 if(answered)return html+`<div class="feedback ${r.feedback?'yes':''}" role="status"><h3>${r.feedback?'✓ '+t('right'):'↻ '+t('retryHint')}</h3>${detail?'<p dir="auto">'+E(detail)+'</p>':''}<small>${t('answer')}</small><pre>${E(explanation(q))}</pre></div>${after(q)}
 <div class="flex">${button(t(r.idx+1===r.deck.length?'finish':'next')+' →','next','primary')}${!r.feedback?button(t('retry'),'retry'):''}</div>`
 if(q.kind==='pick')return html+q.opts.map((v,j)=>button('<b>'+(j+1)+'</b> '+E(v),'pick:'+j,'choice')).join('')+'<small>'+t('key')+'</small>'
 throw Error('Invalid task')
}
function course(){
 view='course';nav();const i=current,s=skills[i],r=run()
 if(r)q=generate(9,r.deck[r.idx])
 main.innerHTML=`${banner()}
 <div class="layout"><article>${r?exercise(r):`<h2>${t('result')}</h2><div class="score">${report.hits} / ${report.deck.length}</div><p>${t('review')} · ${s.review.length}</p>${button(t('replay'),'new','primary')}${usage?'<div class="flex votes">'+button('♡ '+t('like'),'like')+button('↻ '+t('improve'),'improve')+'</div>':''}`}
 ${r&&r.feedback===null&&!q.sets?button(t('giveup'),'skip','link'):''}</article>
 <aside>${widget(r)}
 <div class="numbers">${block('today',s.last===day()?s.daily:0)+block('accuracy',pct(s))+block('streak',s.streak)+block('rounds',s.rounds)}</div>
 ${button(t('review')+' · '+s.review.length,'review','wide',!s.review.length?'disabled':'')}
 ${r?.review?button(t('round'),'new','wide'):''}
 <h4>${t('history')}</h4>${s.history.map(([d,h,n])=>'<p class="line"><span>'+new Date(d*86400000).toISOString().slice(0,10)+'</span><b>'+h+'/'+n+'</b></p>').join('')||'<small>'+t('empty')+'</small>'}
 <hr><p>${t("ear")}</p></aside></div>`
 activate(r)
}
function mark(ok,info=''){
 const s=skills[current],r=run()
 if(!r||r.feedback!==null)return
 if(job){job.terminate();job=null;epoch++}
 const seed=r.deck[r.idx];r.feedback=ok;detail=info;s.attempts++;count(current,'attempts')
 s.daily=(s.last===day()?s.daily:0)+1;s.last=day()
 s.review=s.review.filter(x=>x!==seed)
 if(ok){r.hits++;s.hits++;s.streak++;count(current,'hits')}
 else{s.review.push(seed);s.review=s.review.slice(-60);s.streak=0}
 save();course()
}
function advance(){
 let s=skills[current],r=run()
 if(!r||r.feedback===null)return
 if(++r.idx===r.deck.length){
  s.rounds++;count(current,'sessions');s.history.unshift([day(),r.hits,r.deck.length]);s.history=s.history.slice(0,8)
  report=r;s.run=null
 }else r.feedback=null
 detail='';save();course()
}
function special(){cleanup();tuner()}
function back(){cleanup();if(run()||report)course();else newRun(false)}
function tuner(){
 if(view!=='tuner')count(0,'reads');view='tuner'
 main.innerHTML=`${banner()}<article class="tuner">
 <label>${t('target')} <select id="note">${Array.from({length:37},(_,i)=>`<option value="${i+40}" ${i===17?'selected':''}>${nname(i+40)} · ${m2f(i+40).toFixed(1)} Hz</option>`).join('')}</select></label>
 <div id="hz" dir="ltr">— Hz</div><div id="ticks" dir="ltr">−100 <span>−50</span><b>0 ¢</b><span>+50</span>+100</div><div class="gauge" dir="ltr"><i></i></div><h3 id="meter">${t('quiet')}</h3><p>±25 ¢ · ${t('hold')}</p><progress max="2000" value="0"></progress>
 ${button(t('mic'),'mic','primary')} <p>${t('ear')} ${t('autoStop')}</p></article>`
}
function stopMic(){
 if(!mic)return
 const m=mic;mic=null;clearInterval(m.loop);clearTimeout(m.timer)
 m.stream?.getTracks().forEach(t=>t.stop());m.ctx?.close()
 if($('#note')){$('#note').disabled=false;$('[data-do="mic"]').textContent=t('mic')}
}
async function listen(){
 if(mic){stopMic();return}
 const m=mic={},target=+$('#note').value
 $('#note').disabled=true;$('[data-do="mic"]').textContent=t('stop');$('progress').value=0
 m.timer=setTimeout(stopMic,60000)
 try{
  m.ctx=new AudioContext();await m.ctx.resume();if(mic!==m)return
  const stream=await navigator.mediaDevices.getUserMedia({audio:true})
  if(mic!==m){stream.getTracks().forEach(x=>x.stop());return}
  m.stream=stream;const a=m.ctx.createAnalyser();a.fftSize=4096;m.ctx.createMediaStreamSource(stream).connect(a)
  const samples=new Float32Array(a.fftSize),detect=createYin(a.fftSize)
  let start=0
  m.loop=setInterval(()=>{
   a.getFloatTimeDomainData(samples);const d=rmsOf(samples)>.008&&detect(samples,m.ctx.sampleRate,65,940,.12)
   const valid=d&&d.f&&d.conf>.78,c=valid?Math.round((f2m(d.f)-target)*100):0
   $('#hz').textContent=valid?nname(f2m(d.f))+' · '+d.f.toFixed(1)+' Hz':'— Hz'
   $('.gauge i').style.left=Math.max(0,Math.min(100,50+c/2))+'%'
   $('#meter').textContent=valid?c+' ¢ · '+t(c>25?'high':c< -25?'low':'inTune'):t('quiet')
   const now=performance.now()
   start=valid&&Math.abs(c)<=25?(start||now):0
   $('progress').value=start?now-start:0
   if($('progress').value>=2000){stopMic();$('#meter').textContent='✓ '+t('inTune');msg(t('finishMic'))}
  },75)
 }catch{if(m===mic){stopMic();msg(t('errmic'))}}
}
addEventListener('pagehide',stopMic);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMic()})
