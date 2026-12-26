// Windows • Node 22+ • isolated headless Edge profile, local by default, --live for the public app
const {spawn}=require('node:child_process')
const fs=require('node:fs'), os=require('node:os'), path=require('node:path')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rulesplit-'))
const edge=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--inprivate','--headless=new','--no-first-run','--disable-extensions','--disable-background-networking','--disable-gpu',
  '--user-data-dir='+dir,'--remote-debugging-port=0','about:blank'
],{windowsHide:true,stdio:'ignore'})
const wait=n=>new Promise(r=>setTimeout(r,n))
const here=path.resolve(__dirname,'../site/dist/index.html')
let id=0,socket,errors=[]
const pending=new Map()
function send(method,params={}){
  return new Promise((resolve,reject)=>{
    const n=++id
    pending.set(n,{resolve,reject})
    socket.send(JSON.stringify({id:n,method,params}))
  })
}
async function js(expression){
  const r=await send('Runtime.evaluate',{expression,returnByValue:true})
  if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description+' in '+expression)
  return r.result.value
}
const click=async s=>js('document.querySelector('+JSON.stringify(s)+').click()')
async function screen(name){
  await wait(150)
  assert.equal(await js('document.documentElement.scrollWidth<=innerWidth'),true,name+' overflow')
  if(process.argv.includes('--shots')){
    const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true})
    fs.writeFileSync(path.join(__dirname,'../docs/screenshots',name+'.png'),Buffer.from(r.data,'base64'))
  }
}
async function check(){
  const port=path.join(dir,'DevToolsActivePort')
  for(let i=0;i<150&&!fs.existsSync(port);i++)await wait(100)
  const url='http://127.0.0.1:'+fs.readFileSync(port,'utf8').split(/\s/)[0]
  const tab=(await (await fetch(url+'/json/list')).json()).find(t=>t.type==='page')
  socket=new WebSocket(tab.webSocketDebuggerUrl)
  socket.onmessage=e=>{
    const m=JSON.parse(e.data)
    if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)
    if(m.method==='Network.loadingFailed')console.log('Network',m.params.errorText)
    if(!pending.has(m.id))return
    const p=pending.get(m.id)
    pending.delete(m.id)
    if(m.error)p.reject(Error(m.error.message))
    else p.resolve(m.result)
  }
  await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject})
  await send('Runtime.enable')
  await send('Page.enable')
  // Keep the requested image width on long pages with a desktop scrollbar.
  if(process.argv.includes('--shots'))await send('Emulation.setScrollbarsHidden',{hidden:true})
  const live=process.argv.includes('--live')||process.argv.includes('--mirror')
  await send('Network.enable')
  await send('Page.navigate',{url:live?(process.argv.includes('--mirror')?'https://rulesplit-backup-lab.humanebead1024.chatgpt.site/':'https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/'):pathToFileURL(here).href})
  for(let i=0;i<165;i++){
    if(await js('!!document.querySelector("#split")'))break
    await wait(200)
  }
  console.log('Loaded',await js('document.title'),await js('location.origin'))
  console.log(await js('[document.readyState,document.body?.innerText.slice(0,140),typeof Lab,typeof lesson]'), errors)
  assert.ok(await js('!!document.querySelector("#split")'))
  await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0})
  const act=async id=>click('#'+id)
  const predictionState=()=>js('["agree","split"].map(id=>document.getElementById(id).getAttribute("aria-pressed"))')
  const appearance=selector=>js('Array.from(document.querySelectorAll('+JSON.stringify(selector)+'),el=>{const s=getComputedStyle(el);return [s.color,s.backgroundColor,s.border,s.fontWeight,s.borderRadius,s.height]})')
  const type=(id,value)=>js('document.getElementById('+JSON.stringify(id)+').value='+JSON.stringify(value)+';document.getElementById('+JSON.stringify(id)+').dispatchEvent(new Event("input"))')
  const counts=async(x,y)=>{await type('qty0',x);await type('qty1',y);await act('place')}
  const lines=async(x,y,choice)=>{
    await type('pos0',x);await type('line1',y);await act(choice)
    assert.match(await js('$("#title").textContent'),/proved/)
    await act('next')
  }
  for(const width of [1280,375]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<500})
    await act('reset')
    assert.equal(await js('$("#transfer").textContent'),'Transfer')
    assert.equal(await js('$("#track li:last-child").textContent'),'Check')
    assert.deepEqual(await predictionState(),['false','false'])
    const [agree,split]=await appearance('.predictions button')
    assert.deepEqual(agree,split)
    assert.equal(await js('$("#agree").offsetWidth===$("#split").offsetWidth'),true)
    const [normal,results]=await appearance('#detect,#results')
    assert.deepEqual(results,normal)
    const footer=await appearance('footer button,footer a')
    assert.equal(footer.length,5)
    for(const style of footer)assert.deepEqual(style,footer[0])
    await screen('start-'+width)
    await send('Page.bringToFront');await js('$("#agree").focus()');assert.equal(await js('document.activeElement.id'),'agree')
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:' ',code:'Space',windowsVirtualKeyCode:32})
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:' ',code:'Space',windowsVirtualKeyCode:32})
    assert.match(await js('$("#feedback").textContent'),/Both/)
    assert.deepEqual(await predictionState(),['true','false'])
    await act('split')
    assert.deepEqual(await predictionState(),['false','true'])
    for(let i=0;i<3;i++)await act('hint')
    assert.match(await js('$("#clue").textContent'),/Spoiler/)
    await click('.digits button:nth-child(4)')
    assert.deepEqual(await predictionState(),['false','false'])
    await act('split')
    assert.match(await js('$("#app").textContent'),/You predicted DISAGREE/)
    await act('prove')
    await act('count');assert.match(await js('$("#feedback").textContent'),/zero/)
    await act('pad0');await act('count')
    await type('qty0',40);await type('qty1',32)
    await screen('proof-'+width)
    await counts(4,32);assert.match(await js('$("#feedback").textContent'),/Count/)
    await counts(40,32);await lines(40,32,'left')
    assert.deepEqual(await predictionState(),['false','false'])
    await click('.digits button:nth-child(8)');await act('split');await act('prove')
    await act('pad0');await act('count');await counts(70,75);await lines(70,75,'right')
    await act('ruleNub');assert.equal(await js('!!$("#continue")'),false)
    await act('rulePad');await screen('repair-'+width);await act('continue')
    for(let i=0;i<8;i++){
      await act(['left','left','right','tie','right','left','right','left'][i])
      await act(['whyMox','whyZip','whyPip','whyPad','whyPad','whyPad','whyPip','whyNub'][i])
    }
    assert.deepEqual(await js('Array.from(document.querySelectorAll(".scores strong"),x=>x.textContent)'),['8 of 8','5 of 8'])
    assert.equal(await js('$("#track li[aria-current]").textContent'),'Check')
    await act('sample');await act('example')
    assert.deepEqual(await js('Array.from(document.querySelectorAll(".scores strong"),x=>x.textContent)'),['8 of 8','5 of 8'])
    await screen('transfer-'+width)
    await act('audit');await act('load')
    assert.match(await js('$("#out").textContent'),/3 of 5/)
    await screen('audit-'+width)
    await type('sheet','<img src=x>\n0.7 vs 0.70');await act('run')
    assert.match(await js('$("#feedback").textContent'),/lines 1/)
    for(const form of ['A','B','C']){
      await act('quick');await act('form'+form)
      for(let j=0;j<12;j++)await act(await js('["right","tie","left"][1+truth(E.forms["'+form+'"]['+j+'])]'))
      assert.match(await js('$("#app").textContent'),/expert-like/)
    }
    await act('detect')
    for(const x of ['0.09','0.90']){
      await type('one','0.9');await type('two',x);await click('#probe button')
    }
    await act('guessPip')
    assert.match(await js('document.body.innerText'),/all four · 2/)
    await act('results');await type('code','name');assert.ok(await js('$("#copy").disabled'))
    await type('code','L123')
    const exported=JSON.parse(await js('$("#json").value'))
    assert.ok(exported.events.some(x=>x.type==='hint'))
    assert.ok(exported.events.some(x=>x.type==='quick'))
    if(width===1280){
      const dest=path.join(dir,'synthetic.json')
      fs.writeFileSync(dest,JSON.stringify(exported))
      const summary=require('node:child_process').execFileSync(process.execPath,[path.join(__dirname,'../tools/summarize.js'),dest,dest],{encoding:'utf8'})
      assert.ok(summary.includes('5/8'))
      assert.equal(summary.includes('5/8 |'),false)
      console.log(summary)
    }
    await act('close');await act('proof');await act('scale2');await act('pad0');await act('count')
    assert.equal(await js('document.querySelectorAll(".grid i").length'),2000)
    await screen('thousandths-'+width)
    await counts(340,305);await lines(340,305,'left')
    await act('scale0');await act('count');await counts(2,7);await lines(2,7,'right')
    console.log(width,'all modes passed offline')
  }
  assert.deepEqual(errors,[])
}
const timer=setTimeout(()=>{edge.kill();process.exit(1)},90000)
check().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{
  clearTimeout(timer)
  if(socket?.readyState===1)socket.send(JSON.stringify({id:9999,method:'Browser.close'}))
  await wait(500)
  socket?.close()
  if(edge.exitCode===null)edge.kill()
  console.log('Temporary browser profile',dir)
})
