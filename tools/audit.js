'use strict'
const fs=require('node:fs')
const {audit,bots}=require('../site/dist/engine.js')
const files=process.argv.slice(2)
if(!files.length)throw Error('node tools/audit.js path/to/sheet1.txt path/to/sheet2.txt')
const results=files.map(file=>{
  try{
    const a=audit(fs.readFileSync(file,'utf8'))
    if(a.errors.length||!a.rows.length)process.exitCode=1
    return {file,n:a.rows.length,badLines:a.errors.join(',')||'-',...a.counts,blind:a.blind,
      ...Object.fromEntries(bots.map((b,i)=>[b,a.rows.length?a.scores[i]+'/'+a.rows.length:'-'])),
      replacements:a.suggestions.map(x=>x.pair.join('/')).join(' ')}
  }catch(e){process.exitCode=1;return {file,error:e.message}}
})
console.table(results)
