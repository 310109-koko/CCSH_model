import {Matrix4} from 'three'
// The route order is observed. Widths, exact junctions and step count are estimates.
// Rectangles are [west,east,north,south]. Positive Z points toward Jiankang Rd.
const plan=[
 [11.74,14.02,-52,-25.45], // Teaching Resource Center through the north wing
 [11.74,48.17,-27.68,-25.45],
 [46.04,48.17,-27.68,29.45], // Ren'ai: court on right when heading south
 [39.1,48.17,28.17,30.96],
 [37.5,41.3,29.92,31.45]
]
export function eastFree(x,z){
 return plan.some(([a,b,c,d])=>x>a+.32&&x<b-.32&&z>c+.32&&z<d-.32)
}
export function eastRise(x,z){
 if(x<11.74||z>=28.16)return 0
 if(z<=26.96)return .6
 return .15*Math.ceil((28.16-z)/.3)
}

// Open the previously solid masses only in the fourth-floor passage.
// Keep the original volumes above, below and either side of each opening.
export function openings(batches,shapes){
 const cuts=plan.map(([a,b,c,d])=>[a,b,11.08,14.18,c,d])
 for(const shape of shapes){
  const group=batches.get(shape)
  if(!group)continue
  const result=[]
  for(const item of group){
   const [matrix,color]=item,m=matrix.elements
   if(m[1]||m[2]||m[4]||m[6]||m[8]||m[9]||m[13]+m[5]/2<11.08){result.push(item);continue}
   let parts=[[m[12]-m[0]/2,m[12]+m[0]/2,m[13]-m[5]/2,m[13]+m[5]/2,m[14]-m[10]/2,m[14]+m[10]/2]]
   const original=parts[0]
   for(const cut of cuts){
    const next=[]
    for(const p of parts){
     if([0,2,4].some(i=>p[i]>=cut[i+1]||p[i+1]<=cut[i])){next.push(p);continue}
     const core=p.slice()
     for(const i of [0,2,4]){
      if(core[i]<cut[i]){const q=core.slice();q[i+1]=core[i]=cut[i];next.push(q)}
      if(core[i+1]>cut[i+1]){const q=core.slice();q[i]=core[i+1]=cut[i+1];next.push(q)}
     }
    }
    parts=next
   }
   for(const p of parts){
    if(p===original){result.push(item);continue}
    const [a,b,c,d,e,f]=p
    if(Math.min(b-a,d-c,f-e)>.001)result.push([new Matrix4().makeScale(b-a,d-c,f-e).setPosition((a+b)/2,(c+d)/2,(e+f)/2),color])
   }
  }
  batches.set(shape,result)
 }
}
export function eastDeck(box){
 const tile=0xd8d2c2,rail=0xb1b6bb
 function path(a,b,c,d,y){
  box((a+b)/2,y-.11,(c+d)/2,b-a,.22,d-c,0x928e85)
  box((a+b)/2,14.26,(c+d)/2,b-a,.15,d-c,tile)
 }
 path(11.74,14.02,-52,-27.68,11.7)
 path(11.74,48.17,-27.68,-25.45,11.7)
 path(46.04,48.17,-25.45,26.96,11.7)
 for(let i=0;i<4;i++){
  const z=26.96+i*.3
  path(46.04,48.17,z,z+.3,11.7-i*.15)
  box(47.1,11.706-i*.15,z+.27,2.1,.012,.044,0x50504e)
 }
 path(39.1,48.17,28.16,30.96,11.1)
 path(37.5,39.1,29.92,31.45,11.1)
 path(39.1,41.3,30.96,31.45,11.1)
 for(let x=14.12;x<46;x+=1.06){
  box(x,12.34,-25.49,.05,1.28,.066,rail)
  if(x>42)continue
  box(x,12.01,-25.49,1.06,.62,.17,tile)
 }
 for(const y of [12.55,12.89])box(30, y,-25.49,32,.052,.071,rail)
 for(let z=-24.9;z<26.8;z+=1.03)box(46.05,12.26,z,.05,1.14,.054,rail)
 box(46.05,12.06,.75,.16,.72,52.4,tile)
 for(const h of [12.58,12.89])box(46.05,h,.75,.068,.054,52.4,rail)
 for(let z=-50;z<-27;z+=3.45){
  box(12.88,14.11,z,1.18,.06,.2,0xf5f4e7)
  for(const x of [11.76,14])box(x,12.98,z,.055,2.56,.12,0xb1b6bb)
 }
 for(const x of [46.1,48.1])for(let j=0;j<4;j++)box(x,12.63-.15*j,27.11+.3*j,.06,.064,.34,rail)
 for(const z of [28.2,30.93]){
  const start=z<29?39.2:41.3,end=z<29?46:48
  box((start+end)/2,11.54,z,end-start,.88,.15,tile)
  box((start+end)/2,12.23,z,end-start,.053,.07,rail)
 }
}
