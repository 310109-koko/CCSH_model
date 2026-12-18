import {CylinderGeometry,Mesh,MeshStandardMaterial} from 'three'
import {basementStone} from './finishes.js'
// 140832 frames 9–50 and 140600 frames 244–248.
// The short timber strip overlooks a separate, lower passage. Only the
// visible portion is traversable; no destination has been established.
const north=11.2,outer=-53.94,inner=-56.55,railZ=30.88
const pitch=3.92, bend=north+4*pitch, pierFace=inner+.54
export function passageCut(y){
 return [inner-.13,-49.28,y-.13,y+3.44,north,31.02]
}
export function passageMove(x,z){
 if(z>=31.06||x< -56.69||x> -53.3)return null
 if(z<north+.42||z>railZ-.34||x>outer-.33)return false
 // Include body clearance at the reveals and projecting parapet.
 if(z<bend+.48&&Math.abs(z-north-Math.round((z-north)/pitch)*pitch)<.48&&x<pierFace+.24)return false
 if(z>bend-.47&&z<bend+1.13&&x>outer-.68)return false
 if(z>21.66&&z<22.99&&x<inner+1.01)return false
 if(z>26.98)return x> -56.52||z>27.96
 return x>inner+.5&&x<outer-.54
}
export function whitePassage(b,y,scene){
 const tile=0xd9d4c4,steel=0xb4b7b2,dark=0x77746a
 const box=(x,h,z,w,t,d,c)=>b(x,y+h,z,w,t,d,c)
 const len=railZ-north,z=(railZ+north)/2
 // Join to the white stair landing without a second coplanar slab.
 box((outer+inner)/2,-.091,(north+26.99)/2,outer-inner,.182,26.99-north,basementStone)
 box((outer-55.8)/2,-.091,(26.99+railZ)/2,outer+55.8,.182,railZ-26.99,basementStone)
 box(inner-.04,1.7,19.1,.17,3.4,15.8,tile)
 box((inner+outer)/2,3.33,z,outer-inner,.22,len,tile)
 box(outer,.42,z,.2,.84,len,tile)
 box(outer,.86,z,.25,.055,len,0xf2eee4)
 // 140832 30–39. A recessed stone skirting follows the short
 // dogleg beyond the column, with horizontal courses on both faces.
 function courses(x,start,end){
  const d=end-start,c=(start+end)/2
  box(x,.065,c,.019,.13,d,0x928f87)
  for(let i=0;i<11;i++)box(x,.134+i*.066,c,.009,.008,d,dark)
  for(let i=.09;i<d;i+=.19)box(x,.49,start+i,.011,.71,.008,dark)
 }
 courses(outer-.104,north,railZ)
 const face=outer-.42
 box(outer-.24,.42,bend+.55,.36,.84,.66,tile)
 box(outer-.26,.856,bend+.56,.385,.055,.67,0xf2eee4)
 courses(face-.005,bend+.22,bend+.88)
 box(outer-.26,.065,bend+.884,.32,.13,.016,0x928f87)
 for(let j=0;j<11;j++)box(outer-.26,.134+j*.066,bend+.884,.32,.008,.008,dark)
 box(outer-.24,.49,bend+.884,.008,.71,.01,dark)
 for(const h of [1.04,1.25])box(outer,h,z,.045,.045,len,steel)
 // 140832 30–48: close vertical balusters above the tiled parapet.
 for(let i=0;i<=96;i++)box(outer,1.057,north+i*len/96,i%8?.019:.043,.395,.025,steel)
 for(let j=0;j<=5;j++){
  const d=north+j*pitch
  // 140832 39–45. Open span over the outer parapet at the two
  // nearest classroom bays. Keep the overhead cross beams.
  for(const x of (j===2||j===3?[inner]:[inner,outer])){
   const projection=x===inner&&j<=4?pierFace-inner-.2:0
   box(x+projection/2,1.65,d,.4+projection,3.3,.44,tile)
   const side=x===inner?x+.2+projection:x-.2
   box(side,.068,d,.021,.136,.44,0x928f87)
   for(let i=-2;i<=2;i++)box(side,1.7,d+i*.085,.012,3.12,.007,dark)
   for(let i=1;i<13;i++)box(side,i*.25,d,.012,.007,.44,dark)
   if(projection){
    for(let i=0;i<4;i++)box(x+.23+i*.085,1.65,d+.222,.007,3.3,.008,dark)
    for(let i=1;i<13;i++)box(x+.2+projection/2,i*.25,d+.223,projection,.007,.008,dark)
    box(x+projection/2,.067,d+.224,.4+projection,.134,.018,0x928f87)
   }
   for(let i=-2;i<=2;i++)box(x+i*.081,1.65,d+.222,.007,3.3,.008,dark)
   for(let i=1;i<13;i++)box(x, i*.25,d+.223,.4,.007,.008,dark)
  }
  box((inner+outer)/2,3.12,d,outer-inner,.32,.43,tile)
  if(j===3){
   // Continuous sill and dark sliding lights before the purple cabinet.
   const center=d+1.96
   box(inner+.06,1.72,center,.09,1.5,3.46,0x445463)
   for(let k=-2;k<=2;k++)box(inner+.117,1.72,center+k*.856,.055,1.55,.044,tile)
   for(const h of [.96,2.48])box(inner+.126,h,center,.13,.055,3.49,tile)
   for(let k=1;k<12;k++)box(inner+.051,k*.078,center,.009,.008,3.48,dark)
   for(let k=-10;k<=10;k++)box(inner+.052,.455,center+k*.162,.01,.91,.008,dark)
  }else if(j<3){
   box(inner+.055,1.19,d+1.06,.06,2.38,1.05,0x586364)
   for(const h of [.18,1.01,2.21])box(inner+.1,h,d+1.06,.05,.035,1.08,steel)
   box(inner+.095,1.83,d+2.64,.08,1.34,1.78,0x708182)
   box(inner+.15,1.83,d+2.64,.06,1.35,.052,tile)
  }
 }
 // The previous outer posts were in world coordinates and shifted
 // twice, leaving them suspended over the bend. The six outer piers
 // above already meet the parapet at local x=outer.
 for(let j=0;j<4;j++){
  const d=north+1.97+j*3.92
  box(inner+.16,2.92,d,.63,.43,3.92,tile)
  box(inner+.16,2.68,d,.65,.05,3.92,0xb3b19e)
 }
 box(inner+.39,.59,22.34,.74,1.18,.77,0x9857aa)
 box(-55.28,1.32,north+.1,2.22,2.64,.14,0x586569)
 for(const x of [-56.32,-55.28,-54.24])box(x,1.36,north+.2,.052,2.72,.06,steel)
 // 140600 245–248: the balusters stop below the upper tube.
 for(let j=0;j<=16;j++)box(-56.42+j*.15,.65,railZ,.024,1.16,.031,0xe4e4dc)
 for(const h of [.08,1.22])box(-55.22,h,railZ,2.43,.046,.05,0xe4e4dc)
 const metal=new MeshStandardMaterial({color:0xb2b7b8,metalness:.44,roughness:.28})
 for(const h of [1.39,1.85]){
  const handrail=new Mesh(new CylinderGeometry(.023,.023,2.83,12),metal)
  handrail.rotation.z=Math.PI/2
  handrail.position.set(-55.35,y+h,31.015)
  scene.add(handrail)
  for(const x of [-56.73,-53.97])box(x,h,31.015,.07,.089,.085,steel)
 }
 for(const x of [-55.81,-54.74])box(x,1.62,31.015,.018,.46,.018,steel)
 // North wall of the landing, visible at the foot of the short stairs.
 box(-57.66,1.61,26.87,2.11,3.22,.22,tile)
 box(-57.44,1.24,27.015,.91,2.48,.085,0x485454)
 box(-57.44,2.13,27.065,.87,.48,.032,0x68777c)
 box(-57.44,1.88,27.08,.91,.049,.041,tile)
 box(-57.77,1.05,27.105,.051,.23,.067,steel)
 box(-58.05,1.76,27.02,.23,.61,.045,dark)
 box(-58.05,1.76,27.046,.2,.57,.018,0xe2ddcb)
 for(const x of [-57.93,-56.95])box(x,1.25,27.06,.06,2.5,.075,steel)
 for(const h of [.07,1.02,2.44])box(-57.44,h,27.07,1.02,.069,.055,tile)
 box(-57.44,1.58,27.07,.35,.46,.03,0xe2ddcf)
 box(-57.44,.048,27.13,1.03,.096,.16,0x928f87)
 box(-56.54,1.77,27.11,.235,.47,.023,0x42705a)
 box(-57.44,.009,27.43,.64,.018,.39,0x38383a)
 // Metal folding chair and table beside the timber rail.
 box(-58.35,.76,27.35,.58,.06,.54,0x9d7658)
 for(const x of [-58.59,-58.11]){
  box(x,.38,27.34,.038,.76,.057,steel)
  box(x,.04,27.34,.062,.07,.52,steel)
 }
 box(-58.35,.27,27.23,.5,.064,.054,steel)
 box(-58.48,1.78,27,.44,.69,.04,0x564b82)
 for(let j=0;j<4;j++)box(-58.48,1.85-j*.055,27.024,.35,.009,.009,0xb2adc9)
 // Folding chair between the table and the foot of the handrail.
 box(-58.92,.43,27.42,.35,.042,.39,0x918673)
 box(-58.92,.718,27.26,.35,.18,.04,0x918673)
 for(const x of [-59.07,-58.77]){
  box(x,.56,27.26,.025,.52,.026,steel)
  for(const sign of [-1,1]){
   const leg=new Mesh(new CylinderGeometry(.014,.014,Math.hypot(.42,.34),8),metal)
   leg.rotation.x=sign*Math.atan2(.34,.42)
   leg.position.set(x,y+.21,27.42)
   scene.add(leg)
  }
 }
 for(const x of [-59.25,-56.79]){
  box(x,.36,27.23,.158,.66,.16,0xa61e28)
  box(x,.72,27.23,.19,.058,.083,0x373638)
  box(x,.39,27.315,.109,.23,.014,0xe0dbcd)
 }
}
