const assert = require('node:assert/strict')
const {units,value,shortcut,trial,proof}=require('../site/dist/rules.js')
const input=Array.from({length:10},(_,i)=>'0.'+i).concat(Array.from({length:100},(_,i)=>'0.'+String(i).padStart(2,'0')))
let pairs=0, trials=0, splits=0
for(const a of input)for(const b of input){
  const actual=Math.sign(Number(a)-Number(b))
  assert.equal(value(a,b),actual)
  pairs++
  if(a.length===b.length)continue
  for(const mode of ['long','short']){
    const guess=((a.length>b.length)===(mode==='long'))?1:-1
    const t=trial(a,b,mode)
    assert.deepEqual(t,{actual,guess,split:guess!==actual})
    trials++
    if(t.split)splits++
  }
}
let eligible=0, accepted=0, tried=0
for(const [a,tail,mode,valid] of [['0.4',2,'long',[0,1,2,3]],['0.7',5,'short',[7,8,9]]]){
  for(let d=0;d<10;d++){
    const b='0.'+d+tail
    const t=trial(a,b,mode)
    assert.equal(t.split,valid.includes(d))
    if(!t.split)continue
    eligible++
    for(let x=0;x<100;x++)for(let y=0;y<100;y++){
      const ok=proof(a,b,String(x),String(y))
      assert.equal(ok,x/100===Number(a)&&y/100===Number(b))
      tried++
      accepted+=Number(ok)
    }
    assert.ok(proof(a,b,String(units(a)),b.slice(2)))
  }
}
for(const n of ['','0.','0.123','-0.4','1.0',4,null])assert.throws(()=>units(n))
for(const s of ['','+4',' 4','4.0','40x','040','4e1'])assert.equal(proof('0.4','0.32',s,'32'),false)
assert.throws(()=>shortcut('0.2','0.3','long'))
assert.throws(()=>shortcut('0.2','0.32','other'))
console.log({pairs,trials,splits,eligible,tried,accepted})
