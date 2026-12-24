'use strict'
const assert=require('node:assert/strict')
const E=require('../site/dist/engine.js')
const decimals=[]
for(let n=1;n<=3;n++)for(let i=0;i<10**n;i++)decimals.push({text:'0.'+String(i).padStart(n,'0'),n,i})
let pairs=0
for(const a of decimals)for(const b of decimals){
  // Independent integer cross multiplication, including printed leading zeros.
  const exact=Math.sign(a.i*10**b.n-b.i*10**a.n)
  const expected={Pip:exact,Pad:exact,Zip:Math.sign(a.n-b.n)||exact,Mox:Math.sign(b.n-a.n)||exact,Nub:Math.sign(a.i-b.i),First:Math.sign(+a.text[2]- +b.text[2])}
  for(const name in expected)assert.equal(E.decide(name,a.text,b.text),expected[name])
  pairs++
}
console.log({pairs,ruleChecks:pairs*6})
for(const id in E.rules){
  const failures=E.repair(id).filter(x=>!x.ok)
  assert.equal(failures.length===0,['Pip','Pad'].includes(id))
  assert.equal(E.decide(id,'2.1','1.987'),1)
  console.log(id,'repair failures',failures.length)
}
for(const pair of E.transfer.flat())for(const answer of [-1,0,1])for(const reason of E.reasons){
  const r=E.score(pair,answer,reason)
  const [a,b]=pair,truth=Math.sign(+a- +b)
  const vote={Zip:Math.sign(a.length-b.length)||truth,Mox:Math.sign(b.length-a.length)||truth,Nub:Math.sign(+a.slice(2)- +b.slice(2))}
  let tag='wrong'
  if(reason==='Unsure')tag='unsure'
  else if(answer===truth)tag=reason in vote?(vote[reason]===truth?'lucky':'mismatch'):'understood'
  else if(vote[reason]===answer)tag='rule-error'
  assert.equal(r.category,tag)
  if(tag==='lucky')assert.notEqual(E.decide(reason,...E.examples[reason]),E.decide('Pip',...E.examples[reason]))
}
const a=E.audit('0.4, 0.62\n0.4 vs 0.32\n0.3,0.30\n1.25 VS 1.26\n2.1,1.99\n0.4,0.04\nbad\n2.5555,0.1')
assert.deepEqual(a.errors,[7,8])
assert.deepEqual(a.scores,[3,4,3,6])
assert.equal(a.blind,2)
assert.deepEqual(Object.values(a.counts),[1,3,1,1])
assert.equal(a.suggestions.length,5)
assert.ok(a.suggestions.every(x=>!x.blind))
assert.deepEqual(E.audit('0.4 vs 0.4\n0.40, 0.4').scores,[1,1,1,2])
assert.equal(E.audit('1.2,1.2,1.2\n-1 vs 2\n<script>').rows.length,0)
assert.equal(new Set(E.bots.map((b,i)=>E.minimum().map(x=>x.choices[i]).join(','))).size,4)
console.log('minimum',E.minimum().map(r=>r.pair))
let seed=20261223
const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
for(const items of Object.values(E.forms)){
  const a=E.audit(items.map(p=>p.join(',')).join('\n'))
  assert.deepEqual(Object.values(a.counts),[5,5,1,1])
}
for(const noise of [0,0.1,0.2]){
  let total=0,miss=0
  const errors={}
  for(const rule of ['Pip','Zip','Mox']){
    errors[rule]=0
    for(const items of Object.values(E.forms))for(let k=0;k<1000;k++){
      const answers=items.map(p=>{
        const correct=E.decide(rule,...p)
        return rng()<noise?[-1,0,1].filter(x=>x!==correct)[Math.floor(rng()*2)]:correct
      })
      if(E.screen(items,answers).label!==(rule==='Pip'?'expert-like':rule)){miss++;errors[rule]++}
      total++
    }
  }
  if(!noise)assert.equal(miss,0)
  console.log({noise,total,miss,errors,rate:miss/total})
}
console.log('All checks passed')
