import {renaiGallery,renaiObstacle} from './renai-gallery.js'
import {studyBay,studyCut,studyFree} from './north-study.js'
import {Matrix4,CylinderGeometry} from 'three'
// The route order is observed. Widths, exact junctions and step count are estimates.
// Rectangles are [west,east,north,south]. Positive Z points toward Jiankang Rd.
// 164050 +00:54–01:10. North flight, landing, then a single raised
// sill on the east. The flight continuing west has no filmed destination.
const stairX=44.94, foot=32.28, count=8, run=.30, rise=.15
const top=foot-count*run, landing=11.1+count*rise
export const upperRise=(count+1)*rise
const upper=11.1+upperRise
const plan=[
 [11.74,14.02,-52,-25.45],
 [11.74,48.17,-27.68,-25.45],
 [46.04,48.17,-27.68,30.04],
 [43.84,46.04,28.10,32.60],
 [39.1,48.17,32.28,34.56]
]
// 100912 +01–09. Offsets along each bay remain estimates.
const northSink=20.8
const holders=[24.4,27.2,33.6,44.65]
export function eastFree(x,z){
 if(studyFree(x,z))return true
 if(x<12.19&&x>11.74&&z>-32.38&&z<-27.45)return false
 if(z>-26.2&&z<-25.4&&holders.some(a=>Math.abs(x-a)<1.02))return false
 if(Math.abs(x-northSink)<1.32&&z>-26.44&&z<-25.4)return false
 if(renaiObstacle(x,z))return false
 if(x>39.42&&x<47.8&&z>32.60&&z<34.18)return true
 if(x>44.18&&x<45.70&&z>28.45&&z<33.36)return true
 if(x>44.18&&x<47.82&&z>28.45&&z<29.59)return true
 return plan.slice(0,3).some(([a,b,c,d])=>x>a+.32&&x<b-.32&&z>c+.32&&z<d-.32)
}
export function eastRise(x,z){
 if(studyFree(x,z))return upperRise
 if(x<11.74||z>=foot)return 0
 if(z<=28.1||x>=46.04)return upperRise
 if(x<43.84)return 0
 return rise*Math.min(count,Math.ceil((foot-z)/run))
}

// Open the previously solid masses only in the fourth-floor passage.
// Keep the original volumes above, below and either side of each opening.
export function openings(batches,shapes,extra=[]){
 const cuts=plan.map(([a,b,c,d],i)=>[a,b,11.08,i===4?14.18:15.24,c,d])
 cuts.push(studyCut,[48.16,48.35,12.45,15.24,-25.45,28.1],...extra)
 cuts.push([43.9,46.05,13.17,14.92,-24.9,27.8],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28])
 subtractBoxes(batches,shapes,cuts)
}

export function subtractBoxes(batches,shapes,cuts){
 const low=Math.min(...cuts.map(c=>c[2])), high=Math.max(...cuts.map(c=>c[3]))
 for(const shape of shapes){
  const group=batches.get(shape)
  if(!group)continue
  const result=[]
  for(const item of group){
   const [matrix,color]=item,m=matrix.elements
   if(m[1]||m[2]||m[4]||m[6]||m[8]||m[9]||m[13]+m[5]/2<=low||m[13]-m[5]/2>=high){result.push(item);continue}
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
  box((a+b)/2,y+2.87,(c+d)/2,b-a,.15,d-c,tile)
 }
 path(11.74,14.02,-52,-27.68,upper)
 path(11.74,48.17,-27.68,-25.45,upper)
 path(46.04,48.17,-25.45,30.04,upper)
 path(39.1,48.17,foot,34.56,11.1)
 studyBay(box,upper)
 northGallery(box)
 junction(box)
 // 100912 frames 42–119. No rail through the basin or the solid bay.
 for(const [left,right] of [[14,19.82],[21.78,28.9],[32.7,46.05]]){
  const length=right-left,n=Math.ceil(length/1.14),x=(left+right)/2
  for(let i=0;i<=n;i++)box(left+i*length/n,upper+.965,-25.5,.044,.45,.044,rail)
  for(const y of [.86,1.18])box(x,upper+y,-25.5,length,.052,.062,rail)
 }
 box(30.025,upper+.37,-25.49,32.05,.74,.17,tile)
 box(30.025,upper+.754,-25.49,32.05,.028,.194,0xe8e0cb)
 box(46.05,upper+.36,-25.2,.16,.72,.55,tile)
 for(const h of [.88,1.19])box(46.05,upper+h,-25.21,.068,.054,.62,rail)
 renaiGallery(box,upper)
 for(let z=-50;z<-34.5;z+=3.45){
  box(12.88,upper+2.41,z,1.18,.06,.2,0xf5f4e7)
  for(const x of [11.76,14])box(x,upper+1.28,z,.055,2.56,.12,0xb1b6bb)
 }
}

function northGallery(box){
 const b=(x,y,z,w,h,d,c)=>box(x,upper+y,z,w,h,d,c)
 const tile=0xe3ddcc,steel=0xafb6b6,stone=0x99968c,trim=0x454949
 // Transverse beams, tiled piers and a silver rail above the low wall.
 for(let x=16;x<46;x+=5.9){
  b(x,2.63,-26.56,.34,.35,2.24,tile)
  b(x,2.52,-27.63,5.9,.58,.16,tile)
  b(x,2.61,-25.5,5.9,.4,.18,tile)
  b(x,1.35,-27.53,.42,2.7,.26,tile)
  b(x,.075,-27.53,.44,.15,.29,trim)
  for(let j=1;j<22;j++)b(x,.12*j,-27.391,.42,.007,.013,stone)
  b(x+2.9,2.76,-26.55,1.25,.08,.18,0xfffae2)
 }
 for(let j=1;j<10;j++)b(30.025,.077*j,-25.582,32.05,.009,.012,stone)
 for(let j=0;j<90;j++)b(14+.355*j,.37,-25.582,.009,.74,.012,stone)
 // Solid parapet bay with rounded internal corners between the racks.
 for(const h of [.90,2.39])b(30.8,h,-25.52,3.8,.29,.23,tile)
 for(const s of [-1,1]){
  b(30.8+s*1.67,1.65,-25.52,.46,1.24,.23,tile)
  for(let j=0;j<16;j++){
   const r=.32,dx=r*(j+.5)/16,t=r-Math.sqrt(r*r-dx*dx)
   for(const edge of [-1,1])b(30.8+s*(1.44-r+dx),1.645+edge*(.6-t/2),-25.52,r/16,t,.23,tile)
  }
 }
 const x=northSink
 b(x,.78,-25.86,1.96,.12,.64,stone)
 b(x,.85,-25.86,1.73,.035,.48,trim)
 b(x,1.03,-25.56,1.96,.53,.13,stone)
 for(const s of [-1,1]){
  b(x+s*.94,.65,-25.85,.11,1.3,.66,stone)
  b(x+s*.43,1.12,-25.75,.047,.05,.26,steel)
  b(x+s*.43,1.08,-25.88,.05,.11,.045,steel)
 }
 // The hanging baskets project into the corridor. Leave a clear centre lane.
 for(const x of holders){
  for(const y of [.37,.54,.72])b(x,y,-25.9,1.39,.024,.026,steel)
  for(const dz of [0,.14,.28])b(x,.37,-25.9+dz,1.39,.022,.026,steel)
  for(const offset of [-.68,0,.68]){
   b(x+offset,.55,-25.9,.028,.38,.027,steel)
   for(const h of [.37,.72])b(x+offset,h,-25.74,.025,.028,.34,steel)
  }
  if(x===33.6)for(let i=-2;i<=2;i++){
   b(x+i*.26,.54,-25.74,.235,.3,.23,0x964c32)
   b(x+i*.26,.73,-25.74,.24,.16,.21,0x506534)
  }
 }
 // Paired glazed leaves straight ahead before turning south.
 b(48,1.27,-26.55,.12,2.54,2.12,0x374c52)
 for(const z of [-27.54,-26.58,-26.49,-25.54])b(47.91,1.25,z,.07,2.5,.064,steel)
 for(const y of [.1,1.01,2.46])b(47.91,y,-26.54,.07,.08,2.05,steel)
 for(const z of [-26.69,-26.39])b(47.85,1.13,z,.06,.34,.035,trim)

}

function junction(b){
 const stone=0x9c9990,steel=0xb1b6bb,white=0xe8e6df,black=0x29292d
 // Keep the view down the hall beyond the drinking fountains.
 b(43.85,11.11,33.42,9.5,.02,2.25,0x48474c)
 for(let i=0;i<33;i++)b(39.23+i*.28,11.123,33.42,.008,.004,2.25,0x777679)
 for(let i=0;i<8;i++)b(43.85,11.123,32.42+i*.28,9.5,.004,.008,0x777679)
 b(40.5,11.13,33.42,.53,.018,2.25,0xbdbab0)
 b(43.53,12.6,32.15,.6,3,.46,stone)
 b(43.43,12.63,34.64,9.78,3.06,.19,stone)
 b(46.09,13.21,31.14,.14,4.22,2.32,white)
 b(47.12,12.59,32.18,2.11,3.03,.19,white)
 // Sightline only. The camera turns before the far stairs.
 b(50.68,11.04,33.42,5.06,.12,2.28,black)
 for(const z of [32.22,34.62])b(50.68,12.63,z,5.06,3.1,.12,0x827f77)
 b(50.68,14.17,33.42,5.06,.1,2.28,stone)
 b(53.16,12.64,33.42,.08,3.1,2.28,0x38383b)
 for(let i=0;i<9;i++)b(50.82+i*.27,11.16+i*.15,33.42,.27,.16,2.12,0x626261)
 for(const x of [41.75,42.44]){
  b(x,11.96,32.31,.62,1.68,.58,steel)
  b(x,12.25,32.61,.47,.68,.025,0x37383c)
  b(x,12.31,32.66,.081,.19,.11,steel)
  b(x,11.91,32.68,.47,.046,.21,black)
  b(x,12.65,32.63,.19,.048,.033,0xb2354e)
 }
 b(45.24,12.54,34.47,.12,2.88,.12,0xb02830)
 b(44.72,12.51,34.46,.72,.93,.16,0xe2dbcd)
 for(const x of [44.52,44.83])b(x,12.82,34.36,.086,.086,.04,0xcf3936)


 // First flight and its inside return wall.
 b(43.76,13.34,31.04,.15,4.48,2.34,stone)
 for(let j=0;j<6;j++)b(43.84,11.44+j*.58,31.04,.012,.014,2.33,0x726f68)
 for(const z of [30.07,31.91])b(43.9,11.99+(32-z)*.5,z,.16,.06,.056,steel)
 b(43.88,12,32.24,.18,.055,.06,steel)
 b(43.96,12,32.14,.06,.056,.25,steel)
 // 01:09. Paired curtained windows flank a fire cabinet.
 for(const x of [43.32,46.9]){
  b(x,12.31,34.48,1.58,2.39,.09,steel)
  for(let j=0;j<18;j++)b(x-.71+j*.083,12.34,34.42,.076,2.17,.045,j%2?0x928574:0xb3a495)
  b(x,12.41,34.38,1.59,.056,.053,steel)
  b(x,12.27,34.38,.061,2.31,.054,steel)
 }
 for(const y of [12.15,12.49,12.93])b(45.24,y,34.38,.16,.08,.18,0xa43629)
 b(44.94,12.21,34.34,.26,.22,.032,0xede6db)
 b(stairX,landing-.12,(28.1+top)/2,2.2,.24,top-28.1,stone)
 b(stairX,15.24,30.26,2.2,.17,4.32,white)
 for(let i=0;i<count;i++){
  const z=foot-run*(i+.5),y=11.1+(i+1)*rise
  b(stairX,y-.12,z,2.2,.24,run,stone)
  b(stairX,y+.003,z+.125,2.18,.007,.029,0xbdbab0)

 }
 // 164050 00:56 and 01:09. Round wall-mounted handrail and return.
 const length=foot-top
 const slope=new CylinderGeometry(.029,.029,Math.hypot(length,rise*count),12)
 slope.rotateX(-Math.atan2(length,rise*count))
 b(43.96,(11.1+landing)/2+.91,(foot+top)/2,1,1,1,0x737679,slope)
 for(const z of [30.07,31.91])b(43.96,12.01+(foot-z)*.5,z,.05,.12,.05,steel)
 b(43.86,12.23,31.84,.045,.13,.16,0xdecda9)
 b(stairX,landing+.18,28.15,2.2,.36,.15,stone)
 for(let j=0;j<4;j++)b(stairX,landing+.47+j*.2,28.15,2.2,.047,.05,steel)
 for(const x of [43.92,45,46])b(x,landing+.72,28.15,.046,.76,.046,steel)
 // A single raised sill between the stair landing and the tiled corridor.
 b(46.035,landing+.075,29.06,.055,.15,1.79,stone)
 b(46.04,upper+.005,29.06,.055,.015,1.79,steel)
 for(let i=0;i<13;i++)b(46.09,upper+1.83+i*.064,26.04,.13,.039,4.06,0xc7c4b8)
 b(46.09,upper+1.38,28.045,.13,2.76,.114,white)
 b(46.09,upper+2.16,26.04,.15,.85,.068,white)
 b(47.91,upper+1.38,28.03,.46,2.76,.39,white)
 b(47.91,upper+.063,28.03,.49,.126,.41,black)
 for(let i=0;i<8;i++)b(47.675,upper+.2+i*.35,28.03,.016,.009,.39,0x7c7973)
 for(let i=0;i<5;i++)b(47.674,upper+1.41,27.88+i*.075,.016,2.56,.009,0x7c7973)
 for(let i=0;i<10;i++)b(48.062,upper+.07+i*.088,29.17,.022,.008,1.78,0x7c7973)
 // Opposite flight seen at 01:07. Only the visible section is represented.
 for(let i=0;i<7;i++){
  const x=43.69-i*.3,y=landing+rise*(i+1)
  b(x,y-.12,28.99,.3,.24,1.78,stone)
  for(const z of [28.16,29.81]){
   b(x,y+.2,z,.31,.54,.12,stone)
   for(let j=0;j<4;j++)b(x+.115-j*.075,y+.95+j*.0375,z,.087,.06,.055,steel)
  }
 }
 b(42.57,14.04,29.89,2.67,3.47,.16,stone)
 for(let j=0;j<5;j++)b(42.57,12.42+j*.57,29.802,2.67,.015,.02,0x756e68)
 b(43.84,13.19,29.96,.22,.06,.06,steel)
 b(43.92,13.19,29.87,.057,.055,.18,steel)
 b(41.47,landing+.93,28.98,.62,.24,1.82,stone)
 b(41.21,landing+1.27,28.98,.12,.44,1.82,stone)
 for(let i=0;i<3;i++)b(41.21,landing+1.59+i*.22,28.98,.05,.05,1.82,steel)
 // Last window bay beyond the raised sill.
 b(48.15,upper+1.33,29.07,.16,2.66,1.94,white)
 b(48.04,upper+1.65,29.07,.1,1.36,1.84,0x596969)
 for(const z of [28.18,29.07,29.96])b(47.97,upper+1.65,z,.06,1.38,.044,steel)
 b(47.12,upper+.006,1.17,1.93,.011,55.35,stone)
}
