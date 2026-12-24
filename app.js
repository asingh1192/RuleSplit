'use strict'
const $ = s => document.querySelector(s)
const app = $('#app')
const rounds = [
  {a:'0.4',start:6,last:2,mode:'long',word:'more'},
  {a:'0.7',start:3,last:5,mode:'short',word:'fewer'}
]
const checks = [
  {a:'0.53',b:'0.6',reasons:['53 beats 6 because it has more digits.','Six tenths make 60 hundredths.','Tenths always beat hundredths.'],key:1},
  {a:'0.2',b:'0.24',reasons:['Two tenths make 20 hundredths.','More digits always means more.','The tenths match, so stop there.'],key:0},
  {a:'0.8',b:'0.80',reasons:['The extra zero multiplies the value by ten.','Fewer digits always means more.','Eight tenths fill 80 hundredths.'],key:2}
]
let stage, digit, sample, index, pick, firstPass, retried
const heading = text => '<h1 tabindex="-1" id="title">'+text+'</h1>'
const action = (id,label,cls='primary') => '<button id="'+id+'" class="'+cls+'">'+label+'</button>'
const message = '<div class="feedback" role="status" id="feedback"></div>'
const say = text => {$('#feedback').textContent=text}
function focusTitle(){
  document.querySelectorAll('li').forEach((li,i)=>{
    li.className=i<stage?'done':''
    if(i===stage) li.setAttribute('aria-current','step')
    else li.removeAttribute('aria-current')
  })
  $('#title').focus({preventScroll:true})
  window.scrollTo(0,0)
}
function bot(zip,choice,initial){
  const color=zip?'#ffd249':'#5de3d1'
  const face=zip?'<path d="M36 58l10 6-10 6M75 58l10 6-10 6"/>':'<path d="M39 58v11M81 58v11"/>'
  return `<div class="robot"><svg viewBox="0 0 120 116" aria-hidden="true">
    <g stroke="#172655" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="${color}">
    <path d="M60 35V15"/>${zip?'<path d="M60 3l10 10-10 10-10-10z"/>':'<circle cx="60" cy="13" r="10"/>'}
    <rect x="3" y="52" width="114" height="26" rx="9"/>
    <rect x="12" y="27" width="96" height="72" rx="${zip?18:35}"/>
    <rect x="22" y="44" width="76" height="39" rx="18" fill="#172655"/>
    <g stroke="#fff" fill="none">${face}<path d="M54 69q6 6 12 0"/></g>
    <path d="M30 37h18" stroke="white" opacity=".75"/>
    <rect x="25" y="95" width="22" height="14" rx="7"/><rect x="73" y="95" width="22" height="14" rx="7"/>
    </g></svg><div class="speech"><b>${zip?'Zip':'Pip'} ${initial?'picked':'picks'} ${choice}</b>${zip?'I pick the decimal with '+rounds[stage].word+' digits after the point.':'I compare tenths, then hundredths.'}</div></div>`
}
const right=()=> '0.'+digit+rounds[stage].last
function panel(b,body,initial=false){
  const {a,mode}=rounds[stage], t=Rules.trial(a,b,mode)
  return '<div class="board"><div class="duo">'+bot(true,t.guess===1?a:b,initial)+bot(false,t.actual===1?a:b,initial)+'</div><div class="work">'+body+'</div></div>'
}
function start(i=0,demo=false){
  stage=i
  sample=demo
  const r=rounds[i]
  digit=demo?3:r.start
  const original='0.'+r.start+r.last
  app.innerHTML=heading('Make the bots disagree.')+
    '<p>'+(demo?'Sample round · The digit 3 is selected. Test it and build your own proof.':
    i===0?'Both picked the bigger decimal. Can you expose a bad rule by changing one digit?':'Zip switched shortcuts. Can you break the new rule too?')+'</p>'+
    panel(original,`<h2>Change the yellow digit</h2>
    <div class="row"><div class="number">${r.a}</div><span class="vs">vs</span><div class="number" aria-label="${right()}" id="edited">0.<span class="mark">${digit}</span>${r.last}</div></div>
    <div class="digits" role="group" aria-label="Choose a tenths digit">${Array.from({length:10},(_,n)=>'<button aria-pressed="'+(digit===n)+'">'+n+'</button>').join('')}</div>
    ${action('test','Test the rules')}${message}`,true)
  const buttons=document.querySelectorAll('.digits button')
  buttons.forEach((btn,n)=>btn.onclick=()=>{
    digit=n
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
    $('.mark').textContent=n
    $('#edited').setAttribute('aria-label',right())
    say('')
  })
  $('#test').onclick=()=>{
    const b=right(), t=Rules.trial(r.a,b,r.mode)
    if(!t.split) return say('Both still pick '+(t.actual===1?r.a:b)+'. Try '+(i?'more':'fewer')+' tenths in the second number.')
    prove()
  }
  focusTitle()
}
function prove(){
  const a=rounds[stage].a,b=right()
  const field=(n,id)=>'<label><b>'+n+' =</b> <input id="'+id+'" required inputmode="numeric" maxlength="2" autocomplete="off"> hundredths</label>'
  app.innerHTML=heading('Now prove it.')+'<p>They disagree. Count both amounts in pieces of the same size.</p>'+
  panel(b,'<form><h2>How many hundredths?</h2><div class="units">'+field(a,'x')+field(b,'y')+'</div><div class="actions">'+action('check','Check proof')+'<button type="button" id="hint">Give me a hint</button></div>'+message+'</form>')
  $('#hint').onclick=()=>say('One tenth is ten hundredths. How many groups of ten do you have?')
  $('form').onsubmit=e=>{
    e.preventDefault()
    if(!Rules.proof(a,b,$('#x').value,$('#y').value))return say('Check the units again. Count ten hundredths for every tenth, then add any extra hundredths.')
    explain()
  }
  focusTitle()
}
function explain(){
  const a=rounds[stage].a,b=right(), u=Rules.units(a),v=Rules.units(b)
  const bar=(n,val,cls)=>'<b>'+n+' = '+val+' hundredths</b><div class="bar '+cls+'" aria-hidden="true"><i style="width:'+val+'%"></i></div>'
  app.innerHTML=heading('You broke the rule.')+'<p>Zip counted digits. You counted hundredths.</p><div class="board work"><h2>'+
    (u>v?a+' is greater than '+b:b+' is greater than '+a)+'</h2><div class="bars">'+bar(a,u,'first')+bar(b,v,'')+'</div>'+
    '<p class="note">Each strip is one whole. Every large section holds ten hundredths.</p><p>'+a+' is '+u/10+' tenths, or '+u+' hundredths. The '+(stage?'shorter':'longer')+' decimal has '+Math.abs(u-v)+' fewer hundredths here.</p>'+
    action('next',stage?'Try without the bots':'Try the shorter rule')+'</div>'
  $('#next').onclick=()=>{
    if(stage===0)return start(1)
    stage=2; index=0; firstPass=0; question()
  }
  focusTitle()
}
function question(){
  const {a,b}=checks[index]
  pick=null;retried=false
  app.innerHTML=heading('Which is greater?')+'<p>On your own · '+(index+1)+' of 3</p><div class="board work"><div class="readout">'+a+' &nbsp; or &nbsp; '+b+'</div><div class="actions" id="choices">'+
    [a,'Equal',b].map((n,i)=>'<button aria-pressed="false" data-pick="'+(1-i)+'">'+n+'</button>').join('')+'</div><section id="reason"></section>'+message+'</div>'
  const choices=document.querySelectorAll('#choices button')
  choices.forEach(btn=>btn.onclick=()=>{
    pick=Number(btn.dataset.pick)
    choices.forEach(b=>b.setAttribute('aria-pressed',btn===b))
    say('')
    reasons()
  })
  focusTitle()
}
function reasons(){
  const q=checks[index]
  $('#reason').innerHTML='<p>Say why first. Then choose the best reason.</p><div class="answers">'+q.reasons.map(r=>'<button>'+r+'</button>').join('')+'</div>'
  document.querySelectorAll('.answers button').forEach((btn,i)=>btn.onclick=()=>{
    if(pick!==Rules.value(q.a,q.b)||i!==q.key){
      retried=true
      return say('Check both your choice and your reason. Imagine renaming each number in hundredths. You can change either choice.')
    }
    if(!retried)firstPass++
    app.innerHTML=heading('Same units, clear comparison.')+'<div class="board work"><h2>'+q.a+' and '+q.b+'</h2><p>'+Rules.units(q.a)+' hundredths '+(pick===0?'equals':pick===1?'is greater than':'is less than')+' '+Rules.units(q.b)+' hundredths.</p>'+action('continue',index===2?'Finish':'Next comparison')+'</div>'
    $('#continue').onclick=()=>{index++;if(index<checks.length)question();else finish()}
    focusTitle()
  })
}
function finish(){
  app.innerHTML=heading('Can you teach Zip?')+'<div class="board work"><h2>Invent your own example</h2><p>Find two decimals where the shorter one is greater. Explain why using the same unit. Then add a zero at the end of one decimal. What changed?</p><p class="note">You matched the comparison and reason on the first try for '+firstPass+' of 3 pairs. Explain a new pair to someone to check your understanding.</p>'+action('again','Start again')+'</div>'
  $('#again').onclick=()=>start()
  focusTitle()
}
$('#sample').onclick=()=>start(0,true)
$('#reset').onclick=()=>start()
start()
