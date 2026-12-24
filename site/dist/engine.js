'use strict'
const Lab = (() => {
  const s=Math.sign
  function parts(x){
    if(typeof x!=='string'||!/^\d{1,9}(?:\.\d{1,3})?$/.test(x)) throw Error('Use nonnegative numbers with up to 9 whole digits and 3 decimal places.')
    const [w,f='']=x.split('.')
    return {w:+w,f,v:+w*1000+Number(f.padEnd(3,'0'))}
  }
  const bots=['Zip','Mox','Nub','Pip']
  // Whole parts have priority. A tied length falls back to place value.
  const rules={
    Pip:['Compare place values from left to right.',(a,b)=>s(a.v-b.v)],
    Pad:['Add trailing zeros to match places, then compare.',(a,b)=>{
      const n=Math.max(a.f.length,b.f.length)
      return s(Number(a.f.padEnd(n,'0'))-Number(b.f.padEnd(n,'0')))
    }],
    Zip:['More digits after the point means bigger.',(a,b)=>s(a.f.length-b.f.length)||s(a.v-b.v)],
    Mox:['Fewer digits after the point means bigger.',(a,b)=>s(b.f.length-a.f.length)||s(a.v-b.v)],
    Nub:['Read the digits after the point as a whole number.',(a,b)=>s(+a.f - +b.f)],
    First:['Compare just the tenths and stop.',(a,b)=>s(+(a.f[0]||0)- +(b.f[0]||0))]
  }
  function decide(rule,a,b){
    const x=parts(a),y=parts(b)
    return s(x.w-y.w)||rules[rule][1](x,y)
  }
  const reasons=['Pip','Pad','Zip','Mox','Nub','Unsure']
  const label=r=>r==='Unsure'?"I'm not sure.":rules[r][0]
  const parseList=t=>t.split(' ').map(x=>x.split('/'))
  const transfer=[
    parseList('0.8/0.73 0.562/0.51 0.69/0.7 0.34/0.340 0.215/0.28 0.093/0.086 0.32/0.328 0.427/0.4'),
    parseList('0.9/0.86 0.473/0.43 0.47/0.5 0.62/0.620 0.341/0.39 0.084/0.072 0.58/0.587 0.736/0.7')
  ]
  function score(pair,answer,reason){
    if(!reasons.includes(reason)||![-1,0,1].includes(answer))throw Error('Invalid choice')
    const truth=decide('Pip',...pair), correct=truth===answer
    const predicted=reason==='Unsure'?null:decide(reason,...pair)
    const valid=reason==='Pip'||reason==='Pad'
    const category=reason==='Unsure'?'unsure':valid?(correct?'understood':'wrong'):
      correct?(predicted===answer?'lucky':'mismatch'):(predicted===answer?'rule-error':'wrong')
    return {pair,answer,reason,truth,correct,predicted,category}
  }
  const examples={Zip:['0.6','0.49'],Mox:['0.5','0.68'],Nub:['0.7','0.51']}
  const suite=parseList('0.6/0.49 0.5/0.68 0.63/0.67 0.2/0.20 0.09/0.9 0.74/0.735 0.055/0.05 2.1/1.92')
  const repair=rule=>suite.map(pair=>{
    const truth=decide('Pip',...pair),answer=decide(rule,...pair)
    return {pair,truth,answer,ok:truth===answer}
  })
  function row(pair){
    const choices=bots.map(b=>decide(b,...pair)),truth=choices[3]
    const d=parts(pair[0]).f.length-parts(pair[1]).f.length
    const type=!truth?'equivalent':!d?'same-length':truth*d>0?'longer-larger':'shorter-larger'
    return {pair,choices,truth,type,blind:new Set(choices).size===1}
  }
  const candidates=[]
  for(let i=1;i<=9;i++)for(let j=1;j<100;j++)candidates.push(row(['0.'+i,'0.'+String(j).padStart(2,'0')]))
  const key=p=>[...p].sort().join('|')
  function contrast(x){
    let mask=0
    for(let i=0;i<4;i++)for(let j=0;j<i;j++)mask=mask*2+Number(x.choices[i]!==x.choices[j])
    return mask
  }
  const bits=n=>n.toString(2).replaceAll('0','').length
  function suggest(rows){
    const used=new Set(rows.map(x=>key(x.pair))),out=[]
    let covered=rows.reduce((m,r)=>m|contrast(r),0)
    const seen=new Set()
    for(let i=0;i<5;i++){
      let best,rank=0
      for(const x of candidates){
        if(used.has(key(x.pair)))continue
        const c=contrast(x)
        const score=100*bits(c&~covered)+10*Number(!seen.has(c))+bits(c)
        if(c&&score>rank){best=x;rank=score}
      }
      if(!best)break
      covered|=contrast(best);seen.add(contrast(best));used.add(key(best.pair));out.push(best)
    }
    return out
  }
  function audit(text){
    const rows=[],errors=[],counts={'longer-larger':0,'shorter-larger':0,'same-length':0,equivalent:0}
    const scores=[0,0,0,0]
    text.split(/\r?\n/).forEach((line,i)=>{
      if(!line.trim())return
      const m=line.trim().match(/^(\d{1,9}(?:\.\d{1,3})?)\s*(?:,|vs)\s*(\d{1,9}(?:\.\d{1,3})?)$/i)
      if(!m){errors.push(i+1);return}
      const x=row([m[1],m[2]])
      counts[x.type]++
      x.choices.forEach((v,j)=>scores[j]+=Number(v===x.truth))
      rows.push(x)
    })
    return {rows,errors,counts,scores,blind:rows.filter(x=>x.blind).length,suggestions:suggest(rows)}
  }
  const forms={
    A:parseList('0.36/0.389 0.824/0.85 0.7/0.673 0.493/0.41 0.54/0.58 0.217/0.2 0.91/0.856 0.35/0.368 0.30/0.3 0.542/0.57 0.693/0.6 0.8/0.719'),
    B:parseList('0.575/0.61 0.43/0.457 0.3/0.30 0.781/0.7 0.6/0.543 0.24/0.27 0.658/0.67 0.72/0.749 0.412/0.4 0.9/0.827 0.87/0.854 0.296/0.21'),
    C:parseList('0.49/0.451 0.623/0.6 0.932/0.97 0.58/0.591 0.8/0.764 0.30/0.3 0.356/0.3 0.53/0.57 0.447/0.49 0.71/0.739 0.9/0.876 0.875/0.81')
  }
  function screen(items,answers){
    if(answers.length!==12||items.length!==12||!answers.every(x=>[-1,0,1].includes(x)))throw Error('Complete 12 items')
    const hits=rule=>items.reduce((n,p,i)=>n+Number(decide(rule,...p)===answers[i]),0)
    const Pip=hits('Pip'),Zip=hits('Zip'),Mox=hits('Mox')
    return {Pip,Zip,Mox,label:Pip>=11?'expert-like':Zip>=10?'Zip':Mox>=10?'Mox':'mixed'}
  }
  function minimum(){
    // At most three possible replies per probe, so one cannot identify four suspects.
    const unique=[...new Map(candidates.map(r=>[contrast(r),r])).values()]
    for(const x of unique)for(const y of unique)if((contrast(x)|contrast(y))===63)return [x,y]
    throw Error('No two-probe solution')
  }
  const symbol=v=>v===0?'=':v>0?'>':'<'
  return {parts,bots,rules,decide,transfer,score,reasons,label,examples,repair,row,audit,forms,screen,minimum,symbol}
})()
if(typeof module!=='undefined')module.exports=Lab
