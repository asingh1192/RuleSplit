function run(){
  const list=Array.from({length:110},(_,i)=>'0.'+(i<10?i:String(i-10).padStart(2,'0')))
  let long=0,short=0,ties=0,pairs=0,guesses=0,proofs=0,bad=0
  for(const a of list)for(const b of list){
    const sign=Math.sign(Number(a)-Number(b))
    pairs++
    if(sign!==Rules.value(a,b))bad++
    if(a.length===b.length)continue
    if(a.length<b.length){
      if(sign===0)ties++
      else if(sign<0)long++
      else short++
    }
    for(const mode of ['long','short']){
      const t=Rules.trial(a,b,mode)
      const prediction=(mode==='long')===(a.length>b.length)?1:-1
      guesses++
      if(t.guess!==prediction||t.actual!==sign||t.split!==(prediction!==sign))bad++
    }
  }
  for(const [a,tail,digits] of [['0.4',2,[0,1,2,3]],['0.7',5,[7,8,9]]]){
    for(const digit of digits){
      const b='0.'+digit+tail
      for(let x=0;x<100;x++)for(let y=0;y<100;y++){
        proofs++
        if(Rules.proof(a,b,String(x),String(y))!==(x/100===Number(a)&&y/100===Number(b)))bad++
      }
    }
  }
  document.querySelector('#result').textContent=[
    'Out of 1,000 pairs, the longer decimal wins '+long+' times, the shorter wins '+short+' times and '+ties+' are equal.',
    '','Ordered comparisons checked • '+pairs,'Shortcut decisions checked • '+guesses,
    'Integer proof attempts checked • '+proofs,'Mismatches • '+bad
  ].join('\n')
}
run()
