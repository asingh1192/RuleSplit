'use strict'
const fs=require('node:fs')
const {forms,screen,score,transfer}=require('../site/dist/engine.js')
const groups=new Map(),seen=new Set()
if(!process.argv[2])throw Error('node tools/summarize.js export1.json export2.json')
for(const file of process.argv.slice(2)){
  const {code,events,session,version}=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
  if(!/^L[0-9]{3,6}$/.test(code)||version!==2||!session||!Array.isArray(events))throw Error('Invalid export '+file)
  if(!groups.has(code))groups.set(code,[])
  for(const e of events){
    const key=JSON.stringify([code,session,e.id])
    if(!seen.has(key)&&!e.sample)groups.get(code).push({...e,session})
    seen.add(key)
  }
}
for(const [code,all] of groups){
  const runs=new Map()
  for(const e of all){
    const key=e.session+'/'+e.run
    if(!runs.has(key))runs.set(key,[])
    runs.get(key).push(e)
  }
  const result={learner:code,before:[],after:[],nextDay:[],accuracy:[],understanding:[],lucky:[],hints:all.filter(x=>x.type==='hint').length}
  for(const run of runs.values()){
    const q=run.filter(e=>e.type==='quick').sort((a,b)=>a.index-b.index)
    if(q.length){
      const f=q[0].form
      const field={A:'before',B:'after',C:'nextDay'}[f]
      const resultQ=q.length===12?screen(forms[f],q.map(e=>e.answer)):null
      result[field].push(resultQ?resultQ.label+' '+resultQ.Pip+'/12':'partial '+q.length+'/12')
    }
    const t=run.filter(e=>e.type==='transfer').map(e=>score(transfer[e.set][e.index],e.answer,e.reason))
    if(t.length){
      result.accuracy.push(t.filter(x=>x.correct).length+'/'+t.length+(t.length<8?' partial':''))
      result.understanding.push(t.filter(x=>x.category==='understood').length+'/'+t.length+(t.length<8?' partial':''))
      result.lucky.push(t.filter(x=>x.category==='lucky').length)
    }
  }
  console.table([Object.fromEntries(Object.entries(result).map(([k,v])=>[k,Array.isArray(v)?v.join(' | ')||'-':v]))])
}
