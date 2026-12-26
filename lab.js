'use strict'
const E=Lab,$=s=>document.querySelector(s),app=$('#app')
const pick=n=>Math.floor(Math.random()*n)
function shuffle(values){
  const a=values.slice()
  for(let i=a.length-1;i>0;i--){const j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}
  return a
}
const uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(3))).join('-')
let events=[],session=uid(),run=0,mode='',sample=false,started=performance.now(),itemTime=started
let set=pick(2),attempts,hints,repairTries
const feedback='<div role="status" class="feedback" id="feedback"></div>'
const say=s=>{$('#feedback').textContent=s}
function record(type,data={}){
  const now=performance.now()
  events.push({id:events.length+1,type,mode,run,sample,ms:Math.round(now-started),itemMs:Math.round(now-itemTime),...data})
}
function enter(name,demo=false){
  mode=name;run++;sample=demo;itemTime=performance.now()
  document.querySelectorAll('nav button').forEach(el=>{
    if(el.id===name)el.setAttribute('aria-current','page')
    else el.removeAttribute('aria-current')
  })
  record('start')
}
function page(title,description,body,step=-1){
  $('#track').innerHTML=(sample?'<p>Sample only · excluded from summaries</p>':'')+(step<0?'':'<ol aria-label="Lesson progress">'+['Experiment','Proof','Repair','Check'].map((t,i)=>'<li '+(i===step?'aria-current="step"':i<step?'class="done"':'')+'>'+t+'</li>').join('')+'</ol>')
  app.innerHTML='<h1 id="title" tabindex="-1">'+title+'</h1><p>'+description+'</p>'+body
  $('#title').focus({preventScroll:true})
  window.scrollTo(0,0)
}
const card=body=>'<div class="board work">'+body+'</div>'
const btn=(id,label,primary=false)=>'<button type="button" id="'+id+'" '+(primary?'class="primary"':'')+'>'+label+'</button>'
const buttons=body=>'<div class="actions">'+body+'</div>'
const bind=(id,fn)=>{$('#'+id).onclick=fn}
const symbol=v=>v===1?'&gt;':v===-1?'&lt;':'='
const eq=(p,v)=>p[0]+' '+symbol(v)+' '+p[1]
const win=(p,v)=>v===0?'Equal':p[v===1?0:1]
const truth=p=>E.decide('Pip',...p)
const table=(heads,rows)=>'<div class="wrap" tabindex="0" role="region" aria-label="Scrollable results"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr class="'+(r.flag?'flag':'')+'">'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const choices=p=>buttons(btn('left',p[0])+btn('tie','Equal')+btn('right',p[1]))
function choose(fn){['left','tie','right'].forEach((id,i)=>bind(id,()=>fn(1-i)))}
const read=p=>'<div class="readout">'+p.join(' or ')+'</div>'
function output(){
  const code=$('#code').value.trim()
  const valid=/^L[0-9]{3,6}$/.test(code)
  $('#info').textContent=valid?events.length+' local events. Copy before closing this tab.':'Use L followed by 3 to 6 digits.'
  $('#json').value=valid?JSON.stringify({version:2,session,code,events},null,2):''
  $('#copy').disabled=!valid
}
$('#code').oninput=output
bind('results',()=>{output();$('#log').showModal()})
bind('close',()=>$('#log').close())
bind('copy',async()=>{
  const area=$('#json')
  area.focus();area.select()
  try{await navigator.clipboard.writeText(area.value);$('#info').textContent='Copied. Save this as a local .json file.'}
  catch{$('#info').textContent='Text selected. Use your device’s Copy command.'}
})
bind('clear',()=>{if(confirm('Clear this session? Copy the results first if you need them.')){
  events=[];session=uid();run=0;started=performance.now();set=pick(2);$('#code').value='';$('#json').value='';$('#log').close();lesson()
}})
function bot(zip,choice,initial,short){
  const color=zip?(short?'#ffb692':'#ffd249'):'#5de3d1'
  const face=zip?'<path d="M36 58l10 6-10 6M75 58l10 6-10 6"/>':'<path d="M39 58v11M81 58v11"/>'
  return `<div class="robot"><svg viewBox="0 0 120 116" aria-hidden="true">
    <g stroke="#172655" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="${color}">
    <path d="M60 35V15"/>${zip?'<path d="M60 3l10 10-10 10-10-10z"/>':'<circle cx="60" cy="13" r="10"/>'}
    <rect x="3" y="52" width="114" height="26" rx="9"/>
    <rect x="12" y="27" width="96" height="72" rx="${zip?(short?4:18):35}"/>
    <rect x="22" y="44" width="76" height="39" rx="18" fill="#172655"/>
    <g stroke="#fff" fill="none">${face}<path d="M54 69q6 6 12 0"/></g>
    <path d="M30 37h18" stroke="white" opacity=".75"/>
    <rect x="25" y="95" width="22" height="14" rx="7"/><rect x="73" y="95" width="22" height="14" rx="7"/>
    </g></svg><div class="speech"><b>${zip?(short?'Mox':'Zip'):'Pip'} ${initial?'picked':'picks'} ${choice}</b>${zip?'I pick the decimal with '+(short?'fewer':'more')+' digits after the point.':'I compare tenths, then hundredths.'}</div></div>`
}

const duo=(p,short=false,initial=false)=>'<div class="duo">'+bot(true,win(p,E.decide(short?'Mox':'Zip',...p)),initial,short)+bot(false,win(p,truth(p)),initial,short)+'</div>'
function lesson(demo=false){enter('learn',demo);round(false)}
function round(short){
  attempts=0;hints=0
  const a=short?'0.7':'0.4',original=short?'0.35':'0.62',rule=short?'Mox':'Zip'
  let digit=sample?(short?7:3):+original[2]
  const pair=()=>[a,'0.'+digit+original[3]]
  itemTime=performance.now()
  function draw(){
    page('Make the bots disagree.',short?'Mox bets on fewer decimal places. Can you break that shortcut too?':'Both picked the bigger decimal. Change one digit to expose a bad rule.',
      '<div class="board">'+duo([a,original],short,true)+'<div class="work"><h2>Change the yellow digit</h2><div class="row"><span class="number">'+a+'</span><span class="vs">vs</span><span class="number">0.<span class="mark" aria-label="Tenths digit">'+digit+'</span>'+original[3]+'</span></div>'+
      '<div class="digits" role="group" aria-label="Choose the tenths digit">'+Array.from({length:10},(_,i)=>'<button aria-pressed="'+(i===digit)+'">'+i+'</button>').join('')+'</div>'+
      '<div class="predictions" role="group" aria-label="Predict the robots’ answers">'+
      btn('agree','I predict they AGREE')+btn('split','I predict they DISAGREE')+'</div>'+
      feedback+'<p class="note" id="attempts">Attempts so far · '+attempts+'</p>'+btn('hint','Hint 1 of 3')+'<div id="clue" role="status"></div></div></div>',0)
    function markPrediction(choice){
      $('#agree').setAttribute('aria-pressed',choice==='agree')
      $('#split').setAttribute('aria-pressed',choice==='split')
    }
    markPrediction(null)
    const digits=document.querySelectorAll('.digits button')
    digits.forEach((b,i)=>b.onclick=()=>{
      digit=i;$('.mark').textContent=i
      digits.forEach((el,j)=>el.setAttribute('aria-pressed',j===digit))
      markPrediction(null)
      say('')
    })
    bind('hint',()=>{
      if(hints>=3)return
      hints++;record('hint',{rule,level:hints})
      $('#clue').textContent=['Compare the tenths before looking at the last digit.',short?'Try more than seven tenths.':'Try fewer than four tenths.',short?'Spoiler · choose 7 to make 0.75.':'Spoiler · choose 3 to make 0.32.'][hints-1]
      $('#hint').textContent=['','Hint 2 of 3','Show spoiler · hint 3','All hints shown'][hints]
      $('#hint').disabled=hints===3
    })
    function predict(disagree){
      markPrediction(disagree?'split':'agree')
      attempts++
      const p=pair(),split=E.decide(rule,...p)!==truth(p),correct=split===disagree
      record('prediction',{rule,pair:p,disagree,split,correct,attempts,hints})
      const result=(correct?'Prediction matched. ':'Prediction missed. ')
      if(!split){
        say(result+'Both picked '+win(p,truth(p))+'. Try another digit.')
        $('#attempts').textContent='Attempts so far · '+attempts
        return
      }
      const prediction=disagree?'DISAGREE':'AGREE'
      page('The rules split.','You predicted <strong>'+prediction+'</strong>. '+result+'Attempt '+attempts+' · Which rule can you prove?',
        '<div class="board">'+duo(p,short)+'<div class="work">'+read(p)+btn('prove','Build the proof',true)+'</div></div>',0)
      bind('prove',()=>proof(p,short?'repair':'second'))
    }
    bind('agree',()=>predict(false));bind('split',()=>predict(true))
  }
  draw()
}
function lab(){
  enter('proof')
  page('Build a proof.','Choose a scale. Each picture represents one whole.',card(buttons(['Tenths','Hundredths','Thousandths'].map((t,i)=>btn('scale'+i,t)).join(''))))
  ;[['0.2','0.7'],['0.6','0.53'],['0.34','0.305']].forEach((p,i)=>bind('scale'+i,()=>proof(p,'lab')))
}
function grid(total,n){
  const cells=(k,start)=>'<div class="grid">'+Array.from({length:k},(_,i)=>'<i class="'+(i+start<total?'filled':'')+'"></i>').join('')+'</div>'
  return '<div aria-hidden="true">'+(n<1000?cells(n,0):'<div class="grid blocks">'+Array.from({length:10},(_,i)=>cells(100,100*i)).join('')+'</div>')+'</div>'
}
function proof(pair,next){
  const p=pair.slice(),d=Math.max(...p.map(x=>x.length-2)),n=10**d
  const units=['','tenths','hundredths','thousandths'][d],values=p.map(x=>E.parts(x).v/(1000/n))
  itemTime=performance.now()
  function pad(){
    page('Make the units match.','Add a zero to the end of the shorter decimal until both show the same number of places.',card(
      '<div class="columns">'+p.map((x,i)=>'<div class="panel"><div class="readout">'+x+'</div>'+btn('pad'+i,'Add zero to '+x)+'</div>').join('')+'</div>'+feedback+btn('count','Count the pieces',true)),1)
    p.forEach((x,i)=>bind('pad'+i,()=>{
      if(x.length===d+2){say('This number already has enough places.');return}
      p[i]+='0';record('pad',{pair:[...p]});pad()
    }))
    if(p[0].length===p[1].length)say('Same size pieces. The amounts stayed the same.')
    bind('count',()=>{if(p[0].length===p[1].length)count();else say('One number still needs a trailing zero.')})
  }
  function count(){
    page('Count the shaded pieces.',n===1000?'Ten blocks of 100 tiny squares make one whole.':n===100?'Each row holds ten hundredths.':'Each strip holds ten tenths.',card(
      '<div class="columns">'+p.map((x,i)=>'<div class="panel"><b>'+x+'</b>'+grid(values[i],n)+'<label>How many '+units+'? <input id="qty'+i+'" aria-label="'+x+' in '+units+'" type="number" inputmode="numeric" min="0" max="'+n+'"></label></div>').join('')+'</div>'+btn('place','Check my counts',true)+feedback),1)
    bind('place',()=>{
      const counts=values.map((_,i)=>$('#qty'+i).valueAsNumber)
      if(counts.some((x,i)=>x!==values[i]))return say('Count full groups first, then add the leftover shaded pieces.')
      record('counts',{pair,counts});line()
    })
  }
  function line(){
    page('Place both numbers.','Move each marker on the same 0 to 1 scale. Use the arrow keys for one small step or type a position.',card(
      p.map((x,i)=>'<div class="panel"><b>'+pair[i]+'</b><input type="range" id="line'+i+'" aria-label="Place '+pair[i]+'" min="0" max="'+n+'" value="0"><div class="scale"><span>0</span><span>1</span></div><label>Position <input id="pos'+i+'" type="number" min="0" max="'+n+'" value="0" inputmode="numeric"> '+units+'</label></div>').join('')+
      '<h3>Which count is bigger?</h3>'+choices(pair)+feedback),1)
    values.forEach((_,i)=>{
      const slider=$('#line'+i),input=$('#pos'+i)
      slider.oninput=()=>input.value=slider.value
      input.oninput=()=>slider.value=input.value
    })
    choose(answer=>{
      if(values.some((x,i)=>$('#pos'+i).valueAsNumber!==x))return say('Place each marker at the number of pieces you counted.')
      if(answer!==truth(pair))return say('The marker farther to the right shows the greater amount.')
      record('proof',{pair,answer,values})
      page('You proved it.',eq(pair,answer),card('<h2>'+eq(values,answer)+' '+units+'</h2><p>Both counts use the same size pieces. The difference is '+Math.abs(values[0]-values[1])+' '+units+'.</p>'+
        btn('next',next==='second'?'Try the opposite rule':next==='repair'?'Repair Zip':'Choose another scale',true)),1)
      bind('next',()=>next==='second'?round(true):next==='repair'?repair():lab())
    })
  }
  pad()
}
function repair(){
  repairTries=0
  const rules=shuffle(Object.keys(E.rules))
  page('Repair Zip.','Teach Zip a rule that works on every pair. All robots compare the whole parts first.',card(
    '<div class="answers">'+rules.map(r=>btn('rule'+r,E.label(r))).join('')+'</div><div id="out" tabindex="-1" aria-live="polite"></div>'),2)
  rules.forEach(rule=>bind('rule'+rule,()=>{
    const tests=E.repair(rule),passed=tests.filter(t=>t.ok).length
    record('repair',{rule,passed,attempt:++repairTries})
    $('#out').innerHTML='<h2>'+passed+' of 8 passed</h2><p>'+E.label(rule)+'</p>'+table(['Pair','Zip chose','Correct','Check'],tests.map(t=>[t.pair.join(' vs '),win(t.pair,t.answer),win(t.pair,t.truth),t.ok?'Pass':'Fails']))+
     (passed===8?btn('continue','Try eight new pairs',true):'<p>Find a failed pair above and pick a different rule.</p>')
    $('#out').focus()
    if(passed===8)bind('continue',()=>transfer(sample))
  }))
}
function transfer(demo=false,showExample=false){
  enter('transfer',demo||showExample)
  const group=showExample?0:set,items=E.transfer[group],scores=[]
  function add(answer,reason){
    const index=scores.length,r=E.score(items[index],answer,reason)
    scores.push(r);record('transfer',{set:group,index,...r})
  }
  function ask(){
    if(scores.length===8)return report()
    const p=items[scores.length]
    itemTime=performance.now()
    page('Which is greater?','Pair '+(scores.length+1)+' of 8 · Choose first, then explain your choice.',card(read(p)+choices(p)),3)
    choose(answer=>{
      const answerMs=Math.round(performance.now()-itemTime)
      record('transfer-choice',{index:scores.length,answer,set:group,answerMs})
      page('How did you decide?','Pair '+(scores.length+1)+' of 8 · You chose '+win(p,answer)+'. Say your reason aloud first.',card(read(p)+
       '<div class="answers">'+shuffle(E.reasons).map(r=>btn('why'+r,E.label(r))).join('')+'</div>'),3)
      E.reasons.forEach(r=>bind('why'+r,()=>{add(answer,r);ask()}))
    })
  }
  function report(){
    const count=k=>scores.filter(r=>r.category===k).length
    const rows=scores.map(r=>{
      const row=[eq(r.pair,r.truth),win(r.pair,r.answer),E.label(r.reason),r.category]
      row.flag=r.category==='lucky'
      return row
    })
    const tips=scores.map((r,i)=>{
      if(r.category!=='lucky')return ''
      const p=E.examples[r.reason]
      return '<p>Pair '+(i+1)+' · '+r.reason+' got lucky. Try '+p.join(' vs ')+'. That shortcut chooses '+win(p,E.decide(r.reason,...p))+', but '+eq(p,truth(p))+'.</p>'
    }).join('')
    page('Two ways to read your quiz.',showExample?'Invented sample • all answers and reasons below were scripted.':'A point for understanding requires a correct choice and a valid reason.',card(
      '<div class="scores"><div>Quiz score<strong>'+scores.filter(x=>x.correct).length+' of 8</strong></div><div>Understanding score<strong>'+count('understood')+' of 8</strong></div></div>'+
      '<p>'+count('lucky')+' lucky · '+count('mismatch')+' mismatches · '+count('unsure')+' unsure · '+count('rule-error')+' rule errors · '+count('wrong')+' other wrong</p>'+
      '<p class="note">Selecting a reason tests recognition, not recall. We can spot a lucky correct answer only when the chosen shortcut agrees with the truth. This cannot prove how you thought.</p>'+
      tips+table(['Truth','Choice','Selected reason','Pattern'],rows)+
      '<p class="note">Understood means the answer and a valid rule match. Mismatch means a correct choice contradicts the shortcut. A rule error is a wrong choice predicted by the shortcut. Unsure takes priority.</p>'+
      '<h2>Can you teach Zip?</h2><p>Invent a pair where the shorter decimal wins. Explain it with equal-sized pieces.</p>'+
      buttons(btn('again','Try the other set')+btn('export','Open results',true))),3)
    bind('again',()=>{set=1-group;transfer()});bind('export',()=>$('#results').click())
  }
  if(showExample){
    ;['Mox','Zip','Pip','Pad','Pad','Pad','Pip','Nub'].forEach((r,i)=>add(truth(items[i]),r))
    report()
  }else ask()
}
const policy='<p class="note">All compare whole parts first. Zip picks more decimal places, Mox fewer. On equal lengths both use place value. Nub reads the fractional digits as an integer, so 0.04 and 0.4 tie for Nub. Pip uses place value.</p>'
function audit(){
  enter('audit')
  page('Can a shortcut ace your quiz?','Paste one pair per line, such as 0.4, 0.62 or 0.4 vs 0.62. Up to three decimal places. Keep names out.',card(
    '<label for="sheet">Decimal pairs</label><textarea id="sheet" spellcheck="false" autocomplete="off" placeholder="0.4 vs 0.62"></textarea>'+
    buttons(btn('load','Load invented quiz')+btn('run','Audit quiz',true))+policy+feedback+'<div id="out" tabindex="-1"></div>'))
  let invented=false
  $('#sheet').oninput=()=>{invented=false;$('#out').innerHTML='';say('')}
  function show(){
    const a=E.audit($('#sheet').value),n=a.rows.length
    say((a.errors.length?'Skipped invalid lines '+a.errors.join(', ')+'. ':'')+(n?'':'Enter at least one valid pair.'))
    const headers=['Pair','Truth',...E.bots,'Coverage']
    const rows=items=>items.map(x=>{
      const r=[x.pair.join(' vs '),win(x.pair,x.truth),...x.choices.map(c=>win(x.pair,c)),x.blind?'All agree · non-discriminating':x.type]
      r.flag=x.blind;return r
    })
    $('#out').innerHTML=n?'<h2>'+(invented?'Invented sample · ':'')+a.blind+' of '+n+' pairs give all four the same answer</h2><p>'+E.bots.map((b,i)=>b+' '+a.scores[i]+'/'+n).join(' · ')+'</p><p>'+Object.entries(a.counts).map(([k,v])=>k+' '+v).join(' · ')+'</p>'+
      table(headers,rows(a.rows))+'<h2>Replacement candidates</h2><p>We search 891 pairs for disagreements, prioritizing robot pairs the quiz has yet to separate. Check that each choice fits your lesson.</p>'+table(headers,rows(a.suggestions)):''
    if(n)$('#out').focus()
  }
  bind('run',show)
  bind('load',()=>{$('#sheet').value='0.23 vs 0.28\n0.56, 0.59\n0.3 vs 0.46\n0.6, 0.73\n1.4 vs 2.05';invented=true;show()})
}
const periods={A:'Before',B:'After',C:'Next day'}
function quick(){
  enter('quick')
  page('Quick Check','A screening aid. Twelve comparisons, no hints. An expert-like pattern cannot prove the reasoning is right.',card(
    '<p>Open Results to set your facilitator code. Keep the same code for each visit. Copy the JSON before closing this tab.</p>'+
    buttons(Object.entries(periods).map(([f,name])=>btn('form'+f,f+' · '+name)).join(''))+
    '<p class="note">The forms are original and have matching item counts. They have not been validated as equivalent tests.</p>'))
  for(const f in periods)bind('form'+f,()=>check(f))
}
function check(form){
  const answers=[],items=E.forms[form]
  function ask(){
    const index=answers.length
    if(index===12){
      const result=E.screen(items,answers)
      record('screen',{form,...result})
      page('Quick Check complete.','Form '+form+' · '+periods[form],card('<h2>12 answers saved in this tab</h2><p>Ask your facilitator to copy the results. Keep your code for the next form.</p>'+
        buttons(btn('save','Open results',true)+btn('lesson',form==='A'?'Start the lesson':'Back to Quick Check'))+
        '<details><summary>Facilitator screening summary</summary><p>Pattern · '+result.label+'</p><p>Agreement out of 12 · Place value '+result.Pip+' · Zip '+result.Zip+' · Mox '+result.Mox+'</p><p>11+ place-value matches give expert-like, 10+ shortcut matches give Zip or Mox, otherwise mixed. Screening only. An expert-like pattern cannot establish reasoning. In a simulation with 10% answer noise, 18.4% missed the generating label.</p></details>'))
      bind('save',()=>$('#results').click());bind('lesson',()=>form==='A'?lesson():quick())
      return
    }
    const pair=items[index]
    itemTime=performance.now()
    page('Which is greater?','Quick Check '+form+' · '+(index+1)+' of 12',card(read(pair)+choices(pair)))
    choose(answer=>{answers.push(answer);record('quick',{form,index,pair,answer});ask()})
  }
  ask()
}
function detective(){
  enter('detect')
  const secret=E.bots[pick(4)],probes=[]
  page('Who is behind the screen?','A hidden robot answers your decimal pairs. Choose tests that separate the four rules.',card(
    policy+'<form id="probe"><div class="units"><label>First <input id="one" value="0.6" maxlength="13" inputmode="decimal"></label><label>Second <input id="two" value="0.25" maxlength="13" inputmode="decimal"></label></div>'+
    '<button class="primary">Ask the robot</button></form>'+feedback+'<div id="history"></div><h3>Name the hidden rule</h3>'+buttons(E.bots.map(b=>btn('guess'+b,b)).join(''))))
  $('#probe').onsubmit=e=>{
    e.preventDefault()
    const p=[$('#one').value.trim(),$('#two').value.trim()]
    try{
      const r=E.row(p);probes.push(r)
      const answer=r.choices[E.bots.indexOf(secret)]
      say('The robot chose '+win(p,answer)+'.')
      $('#history').innerHTML=table(['Probe','Reply'],probes.slice().reverse().map(x=>[x.pair.join(' vs '),win(x.pair,x.choices[E.bots.indexOf(secret)])]))
    }catch(err){say(err.message)}
  }
  E.bots.forEach(b=>bind('guess'+b,()=>{
    if(!probes.length)return say('Ask the robot about a pair first.')
    const left=E.bots.filter((name,i)=>probes.every(x=>x.choices[i]===x.choices[E.bots.indexOf(secret)]))
    const minimum=E.minimum()
    page(secret+' was behind the screen.',(b===secret?'You found it.':'You chose '+b+'.')+' Your '+probes.length+' probes fit '+left.join(', ')+'.',card(
     '<h2>Fewest probes to separate all four · '+minimum.length+'</h2><p>One question has only three possible replies. In these two questions each robot has a different combination of replies.</p>'+
     table(['Probe',...E.bots],minimum.map(x=>[x.pair.join(' vs '),...x.choices.map(c=>win(x.pair,c))]))+btn('replay','Hide another robot',true)))
    bind('replay',detective)
  }))
}
bind('sample',()=>{
  enter('sample',true)
  page('Choose a sample.','These examples are invented and excluded from learner summaries.',card(buttons(btn('guided','Guided split')+btn('example','Sample score reveal',true)+btn('examplequiz','Teacher audit'))))
  bind('guided',()=>lesson(true));bind('example',()=>transfer(true,true));bind('examplequiz',()=>{audit();$('#load').click()})
})
bind('learn',()=>lesson());bind('reset',()=>lesson());bind('transfer',()=>transfer())
bind('audit',audit);bind('quick',quick);bind('detect',detective)
bind('proof',lab);bind('fix',()=>{enter('fix');repair()})
lesson()
