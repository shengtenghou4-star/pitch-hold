function topics(pool){
 if(!skills[0].attempts)return [0,...pool.filter(n=>n!==0)]
 return pool
}
function banner(){return `<div class="mast"><div><small>${"LIVE PITCH   /   ±25 CENTS"}</small><h1>${lang==='cn'?"一个音，你能唱稳两秒吗？":t('subtitle')}</h1></div>${button(view==='tuner'?t('practice')+' · Hz →':t('mic')+' →',view==='tuner'?'return':'special','dark')}</div>`}
function custom(v){return v.extra||v.ask?'<pre dir="auto">'+E(v.extra||v.ask)+'</pre>':''}
function widget(){return '<h3>'+t('progress')+'</h3>'}
function after(){return ''}
function activate(){}
