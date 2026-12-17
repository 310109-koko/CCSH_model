const {chromium}=require('playwright-core')
const fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:640,height:400}})
 const src=fs.readFileSync('src/main.js','utf8')+`
 const solids=[]
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isInstancedMesh||o.geometry.type!=='BoxGeometry')return
  for(let i=0;i<o.count;i++){
   const m=new T.Matrix4();o.getMatrixAt(i,m);m.premultiply(o.matrixWorld)
   const e=m.elements
   if(e[1]||e[2]||e[6])continue
   const [a,b,c]=[e[12],e[13],e[14]]
   const [w,h,d]=[e[0],e[5],e[10]].map(Math.abs)
   if(a+w/2< -10||a-w/2>49||c+d/2< -54||c-d/2>50)continue
   solids.push([a,b,c,w,h,d])
  }
 })
 const hits=new Set()
 window.probe=()=>{
  const y=cam.position.y
  for(const [a,b,c,w,h,d] of solids){
   if(Math.abs(x-a)<w/2+.07&&Math.abs(z-c)<d/2+.07&&y+.1>b-h/2&&y-1.33<b+h/2)hits.add([a,b,c,w,h,d].map(n=>n.toFixed(2)).join(' '))
  }
 }
 window.obstacles=()=>[...hits]
 window.pose=()=>[x,z,cam.position.y,deck,active,free(x,z)]
 window.skipDraw=()=>{r.render=()=>{}}
 `
 const js=require('esbuild').buildSync({stdin:{contents:src,resolveDir:require('node:path').resolve('src')},bundle:true,write:false}).outputFiles[0].text
 await p.route('**/campus.js',r=>r.fulfill({body:js,contentType:'application/javascript'}))
 await p.addInitScript(()=>window.requestAnimationFrame=f=>window.tick=f)
 await p.goto('file://'+process.cwd()+'/index.html',{timeout:90000})
 // Choose B1 exactly once. Exercise real key handlers and the normal frame loop.
 await p.evaluate(()=>{
  const s=document.querySelector('select')
  s.value='44';s.dispatchEvent(new Event('change'))
  window.clock=performance.now()+500
  tick(clock);skipDraw()
 })
 let pos=await p.evaluate(()=>pose()),maxRise=0
 async function walk(key,metres){
  await p.keyboard.down(key)
  const path=await p.evaluate(distance=>{
   const samples=[],n=Math.ceil(distance/.12)
   for(let i=0;i<n;i++){tick(window.clock+=distance/n/4.8*1000);samples.push(pose());probe()}
   return samples
  },metres)
  await p.keyboard.up(key)
  const start=pos
  for(const q of path){
   maxRise=Math.max(maxRise,Math.abs(q[2]-pos[2]))
   assert.ok(q[5],JSON.stringify(q))
   pos=q
  }
  const actual=Math.hypot(start[0]-pos[0],start[1]-pos[1])
  assert.ok(Math.abs(actual-metres)<.01,JSON.stringify({start,key,metres,pos}))
 }
 for(let k=0;k<4;k++){
  await walk('w',5.28);await walk('a',5.44);await walk('s',5.28)
  console.log('arrived',pos)
  assert.equal(pos[3],k)
  assert.equal(pos[4],null)
  assert.ok(Math.abs(pos[2]-1.65-3.7*k)<1e-5)
  if(k<3)await walk('d',5.44)
 }
 const route=[['s',2.25],['d',16.78],['w',13.50],['d',29.7],['w',3.93],['d',6.92],['w',55.95],['a',34.24],['w',24]]
 for(const [key,d] of route)await walk(key,d)
 console.log('north',pos)
 assert.ok(Math.abs(pos[2]-13.35)<1e-5)
 for(const [key,d] of route.reverse())await walk(({s:'w',w:'s',a:'d',d:'a'})[key],d)
 for(let k=2;k>=-1;k--){
  await walk('w',5.28);await walk('d',5.44);await walk('s',5.28)
  assert.equal(pos[3],k)
  if(k> -1)await walk('a',5.44)
 }
 console.log('B1 return',pos,'max rise',maxRise)
 assert.ok(maxRise<.19)
 assert.deepEqual(await p.evaluate(()=>obstacles()),[])
 }finally{await b.close()}
})()
