import {basementStone,basementRiser} from './finishes.js'
import {passageCut,passageMove,whitePassage} from './white-passage.js'
import {InstancedMesh,Matrix4,Vector2,LatheGeometry,TorusGeometry,Color,Float32BufferAttribute,CylinderGeometry,Vector3,BoxGeometry,Mesh,MeshStandardMaterial,MeshBasicMaterial} from 'three'

// Facing west at the cabinet wall: white-tiled stair on the right (north),
// perforated stair on the left (south). Plan distances and risers estimated.
// 140600 235–255, 121318 174–188. Return pier stands clear of
// the cupboard wall. Local dimensions are perspective estimates.
const pierX=-56.62,pierZ=34.43,cabinetX=-60.48
const base=3.7,top=7.4,run=.285,axis=33.26
// 140832 97–100: four risers at the upper end. The lower count is
// independently provisional because the stone cheek obscures the ends.
const lowerCount=4,upperCount=4,thresholdRise=base/22
const lowerLevel=base-lowerCount*thresholdRise
const thresholdCount=k=>k===1?lowerCount:upperCount
// 140832 90–98: table beyond the short flight, doors on the return.
const extension=1.75
export const inTableBay=(x,z)=>x>=-56.65&&x< -53.9&&z>=26.85&&z<31.06
// 121318 125–179, 211–214: preserve the door plane and move both
// flights together. Estimated from the two views, not a surveyed setback.
export const southRunOffset=3.1
const shift=southRunOffset
// 121318 155–163. The visible strip ends at the cleaning tools.
// The continuation beyond the grille is not established.
const recessZ=38.18+shift,stripX=-57.89,panX=-56.53
export const westCut=[-64.2,-55.8,base-.06,10.72,26.7,39.82+shift]
// Recess the generic solid wing behind the two perforated faces.
export const westRecesses=[
 passageCut(lowerLevel),
 // Remove the last thin remnant of the generic shoe rack.
 [-55.82,-52.16,base+.042,base+.70,33.90,34.03],
 [-64.2,-59,base-.32,base,35.52+shift,39.52+shift],
 // 121318 205–214 / 140832 0–6: recessed wash area across the gallery.
 [-55.82,-52.16,3.698,6.99,34.02,36.87],
 // 121318 96–119. The west parapet looks outside, not into another bay.
 [-78,-64.19,6.89,10.74,31.16,34.54],
 // Clear the old window strip and expose only the portion visible from the hall.
 [-48.14,-43.4,7.395,7.415,34.14,34.36],
 [-55.8,-48.14,7.399,7.451,31.55,34.61],
 [-55.81,-48.14,7.45,10.51,33.96,34.65],
 [-55.81,-48.14,7.41,10.51,34.6,37.94],
 [-55.81,-49.78,7.399,10.49,31.48,32.15],
 [-55.81,-48.12,7.46,10.42,30.96,31.52],
 // 140832 75–78: half-landing recess. 90–96: air well behind desks.
 [-65.04,-64.19,lowerLevel-2.08,base,27.1,28.36],
 [-65.4,-64.19,4.81,7.26,27.78,28.94],
 [-55.81,-47.68,6.46,10.14,24.2,30.97],
 [-64.2,-59,lowerLevel-2.1,lowerLevel,26.7,29],
 // 140600 frame 246. The north sightline from the dark gallery passes
 // over the timber strip, through an opening in the old classroom facade.
 [-56.14,-53.88,base-.12,6.48,30.99,32.51],
 [-49.34,-47.68,lowerLevel+1.04,lowerLevel+3.18,11.2,30.97],
 [-64.2,-55.8,lowerLevel-.22,base,26.7,32.15],
 [-65.15,-64.19,base,10.68,35.54+shift,40.32+shift],
 [-64.2,-55.82,base,10.68,39.8+shift,40.32+shift]
]
// 140832 15–23 and 50–60. Keep the rear threshold fixed and give
// the stair foot more room beside the table. This is an estimate.
const courtApron=.58
const stairs=[
 {court:true,center:29,side:-1,n:11},
 {court:false,center:37.52+shift,side:-1,n:11}
].map(s=>{
 const low=s.court?lowerLevel:base,landing=top-(s.court?upperCount*thresholdRise:0)
 const rise=(landing-low)/(2*s.n)
 const edge=-59-(s.court?courtApron:0)
 return {...s,edge,rise,low,mid:low+s.n*rise,landing,turn:edge-s.n*run}
})
const stairAt=z=>stairs[Number(z>axis)]
const risers=(d,n)=>Math.max(0,Math.min(n,Math.ceil(d/run)))
export function westY(k,x,z){
 const s=stairAt(z),edge=s.edge
 if(k===1&&x>cabinetX&&Math.abs(z-axis)<1.01)return base
 if(k===1&&x>=-59.75&&z>=34.9&&z<35.2+shift)return base
 if(x>edge){
  const count=thresholdCount(k)
  if(s.court&&z<31+count*run)return (k===1?s.low:s.landing)+risers(z-31,count)*thresholdRise
  return k*base
 }
 if(s.court&&k===1&&z<s.center)return s.low-risers(edge-x,s.n)*s.rise
 if(x<=s.turn)return s.mid
 const delta=risers(edge-x,s.n)*s.rise
 return (z-s.center)*s.side>0?s.landing-delta:s.low+delta
}

// Use the floor only at the throat of each flight. Both runs and the
// intermediate landing share a continuous height field inside the stairwell.
export function westMove(k,x,z,u,v){
 if(k===1){
  if(u<=-58.07&&u> -59.62&&v>30.8&&v<32.26)return 0
  if(Math.abs(u-pierX)<.54&&Math.abs(v-pierZ)<.55)return 0
  if(Math.abs(v-axis)<.98&&u<=-58.4)return u>cabinetX+.29?1:0
  if(u< -58.43&&u> -60.1&&v>=34.24&&v<34.93)return 0
  if(u< -58.63&&u> -60.14&&v>=34.93&&v<36.76)return 0
  if(u>pierX&&u<pierX+.74&&Math.abs(v-pierZ)<.31)return 0
  // The gallery side of the guard widens before the return flight.
  if(u>=-59.75&&u< -58.5&&v>=34.9&&v<35.2+shift)return 1
  if(u>=-57.55&&u< -52.08&&v>=33.5&&v<36.88){
   if(v>36.04||u> -53.29&&v>34.02)return 0
   return 1
  }
  const open=passageMove(u,v)
  if(open!==null)return open?1:0
 }
 if(k===2&&inTableBay(u,v)){
  if(u> -56.25&&v>30.03)return 0
  if(v<27.52&&u> -56.28)return 0
  if(u> -57.73+extension||v<27.35)return 0
  return 2
 }
 if((k!==1&&k!==2)||u> -56)return null
 const s=stairAt(v),edge=s.edge,offset=(v-s.center)*s.side
 if(u>edge){
  if(x<=edge&&!(s.court&&k===1))k=offset>0?2:1
  if(k===1&&!s.court&&u> -57.55&&v>recessZ-.28){
   if(v<recessZ+.26||v>recessZ+1.01||u>panX-.41)return 0
   return 1
  }
  if(u>=-56.25)return k===2?(v>32.56&&v<33.5?k:0):Math.abs(v-axis)<.43?k:0
  if(k===2&&u< -58.56&&v>=30.9&&v<=32.39)return 0
  if(k===2&&u< -58.4&&v>32.22&&v<33.05)return 0
  if(k===2&&v>=36.1&&(u> -57.81||v>38.86+shift||u< -58.34&&Math.abs(v-37.69-shift)<.45))return 0
  if(k===2&&u< -58.44&&v>34.22&&v<35.88)return 0
  if(Math.abs(v-axis)<.89)return u> -58.59?k:0
  if((s.court?offset:-offset)>1.66)return 0
  if(u< -58.72&&(Math.abs(offset)>1.64||(k===1?(s.court?Math.abs(offset)<.28:offset>-.28):offset<.28)))return 0
  if(u> -56.65&&Math.abs(v-axis)>1.21)return 0

  if(k===1&&s.court&&(v<27.95||v>=30.94&&v<32.39&&u> -56.6))return 0
  if(k===1&&v>34.35&&u> -57.55)return 0
  if(k===1&&u< -58.65&&v>35.32&&v<37.76+shift)return 0
  if(k===2&&v>=34.15&&v<36.1){
   // The opening narrows at the extinguisher, then at the stair return.
   if(u>(v>35.17?-57.82:-57.57))return 0
  }
  if(u> -56.94&&v>34.66&&v<35.92)return 0
  return k
 }
 if(Math.abs(offset)>1.66||u< -63.83)return 0
 if(s.court){
  if(k===1&&z<s.center){
   if(offset<.28)return 0
   return 1
  }
  if(x>edge&&offset<.28&&k===2)return 0
  if(u>s.turn-.25&&Math.abs(offset)<.28)return 0
  return offset>0?2:1
 }
 if(x>edge&&(k===2?offset<.28:offset>-.28))return 0
 if(u>s.turn-.25&&Math.abs(offset)<.28)return 0
 return 1
}

export function westStair(b,scene){
 const tile=0xe4e0d8,stone=0x9c9990,wood=0x774634,steel=0xa1a5a6,grey=0x585b61
 const slab=(x,y,z,w,d,c=stone)=>b(x,y-.105,z,w,.21,d,c)
 const railMat=new MeshStandardMaterial({color:0x683e2d,roughness:.31})
 // 140832 59,64,85: turned timber on metal shoes. Scale each post
 // between the actual tread and the underside of the sloping handrail.
 const profile=[[.021,0],[.021,.06],[.029,.073],[.029,.106],[.023,.12],
  [.018,.19],[.022,.27],[.034,.33],[.034,.38],[.022,.44],[.018,.52],
  [.021,.61],[.03,.69],[.03,.73],[.021,.77],[.018,.86],[.025,.9],[.025,1]]
 const spindleGeometry=new LatheGeometry(profile.map(([r,h])=>new Vector2(r,h)),12)
 const timberPosts=[]
 function spindle(x,h,z,railY){
  tube([x,h,z],[x,h+.175,z],.014)
  tube([x,h,z],[x,h+.022,z],.025)
  timberPosts.push(new Matrix4().makeScale(1,railY-h-.17,1).setPosition(x,h+.154,z))
 }
 function handrailTurn(x,h,z,west){
  const bend=new Mesh(new TorusGeometry(.058,.041,10,24,Math.PI),railMat)
  bend.rotation.order='YXZ'
  bend.rotation.x=Math.PI/2
  bend.rotation.y=west?-Math.PI/2:Math.PI/2
  bend.position.set(x,h,z)
  scene.add(bend)
 }
 const metal=new MeshStandardMaterial({color:0x94999b,metalness:.31,roughness:.3})
 function tube(a,b,r=.026){
  const p=new Vector3(...a),q=new Vector3(...b),dir=q.clone().sub(p)
  const mesh=new Mesh(new CylinderGeometry(r,r,dir.length(),12),metal)
  mesh.position.copy(p).lerp(q,.5)
  mesh.quaternion.setFromUnitVectors(new Vector3(0,1,0),dir.normalize())
  scene.add(mesh)
 }
 function incline(x,y,z,length,dy,alongZ,mat){
  if(mat===metal){
   const a=alongZ?0:length/2,d=alongZ?length/2:0
   tube([x-a,y-dy/2,z-d],[x+a,y+dy/2,z+d])
   return
  }
  const rail=new Mesh(new BoxGeometry(Math.hypot(length,dy),.078,.082),mat)
  rail.rotation.order='YXZ'
  rail.rotation.y=alongZ?-Math.PI/2:0
  rail.rotation.z=Math.atan2(dy,length)
  rail.position.set(x,y,z)
  scene.add(rail)
 }
 function screen(x,z,length,alongZ){
  const piece=(u,h,w,t)=>{
   if(alongZ)b(x,h,z+u,.085,t,w,stone)
   else{
    b(x+u,h,z+.009,w,t,.067,0xdad6bd)
    b(x+u,h,z-.0335,w,t,.018,0x807e74)
   }
  }
  const count=Math.round(length/.28)
  for(let i=0;i<=count;i++)piece(length*(i/count-.5),7.21,.093,7.02)
  for(let i=0;i<=25;i++)piece(0,base+i*.279,length,.09)
  if(alongZ)piece(0,7.21,length,.78)
  // Daylight proxy behind the perforations until the outside setback is surveyed.
  // 121318 144–161, 214: lower openings look into shade, upper ones
  // receive sky light. Interpolate over height, not a lit square per hole.
  const back=new BoxGeometry(alongZ?.02:length,6.86,alongZ?length:.02,alongZ?1:32,alongZ?8:24,1)
  const colors=[],point=back.attributes.position
  for(let i=0;i<point.count;i++){
   const v=(point.getY(i)+3.43)/6.86
   const warm=alongZ?new Color(0x86836d):new Color(0x91a385)
   const tint=warm.lerp(new Color(0xfffdf0),Math.min(1,Math.max(0,(v-.28)*2.5)))
   if(!alongZ){
    // 121318 155–161. Light paving below a broken strip of greenery.
    const u=point.getX(i)
    const leaves=.5+.25*Math.cos(4*u+23*v)+.25*Math.sin(8*u-31*v)
    const band=Math.max(0,1-Math.abs(v-.36)/.17)
    tint.set(0xfffcef).lerp(new Color(0x849950),band*leaves)
    tint.multiplyScalar(.79+.21*Math.cos(1.9*u+12*v)**2)
   }
   colors.push(tint.r,tint.g,tint.b)
  }
  back.setAttribute('color',new Float32BufferAttribute(colors,3))
  const glow=new Mesh(back,new MeshBasicMaterial({vertexColors:true,toneMapped:false}))
  glow.position.set(x-(alongZ?.45:0),7.16,z+(alongZ?0:.41))
  scene.add(glow)
 }
 whitePassage(b,lowerLevel,scene)
 for(const k of [1,2]){
  const h=k*base
  // Cross lobby, terminating the long west-facing classroom gallery.
  const lo=31+thresholdCount(k)*run
  slab(-57.4,h,(lo+34.52)/2,3.2,34.52-lo,k===1?0x65666a:0x918c85)
  if(k===1)slab(-61.6,h,axis,5.2,4.52,0x65666a)
  else{
   slab(-61.6,h,35.03+shift/2,5.2,1+shift,grey)
   // Cap the second-floor ceiling without continuing the walkable slab.
   b(-67.83,6.942,32.85,17.5,.104,3.38,0x999993)
   b(-61.64,h+1.39,34.57,5.37,3.84,.17,0xfff9e6)
   b(-61.64,h+1.39,31.09,5.37,3.84,.14,tile)
   for(const x of [-60.15,-60.69,-61.23]){
    b(x,h+1.98,34.47,.25,1.25,.04,0x51504b)
    b(x,h+1.98,34.44,.015,1.25,.04,steel)
   }
   b(-62.41,h+1.92,31.34,3.42,1.79,.51,0xfffae9)
   b(-62.41,h+1.04,31.36,3.48,.09,.58,stone)
   // 121318 104–116. Exposed side returns beyond the parapet,
   // no extra inner lid below the existing fourth-floor deck.
   for(const [d,x0,x1] of [[34.484,-64.2,-59.18],[31.168,-60.7,-59.16],[31.606,-64.12,-60.7]]){
    for(let x=x0+.18;x<x1;x+=.18)b(x,h+1.83,d,.006,2.84,.008,0xbdbab0)
    for(let y=.54;y<3.21;y+=.11)b((x0+x1)/2,h+y,d,x1-x0,.005,.008,0xbdbab0)
   }
  }
  if(k===1)b(-56,h+1.61,38.23+shift/2,.15,3.22,2.96+shift,stone)
  const level=k===1?h:stairs[0].landing
  if(k===2){
   // 121318 104–108: low header at the white stair and a raised
   // end on the gallery rail. Keep the flight clear below the warning edge.
   b(-57.56,h+2.52,31.46,2.57,.94,.2,0x94948e)
   b(-57.56,h+2.91,31.578,2.51,.06,.06,tile)
   b(-57.56,h+2.43,31.58,1.06,.34,.03,0xb6b1a4)
   b(-57.56,h+2.036,31.565,2.57,.096,.045,0x302e2e)
   for(let j=0;j<12;j++){
    const stripe=new Mesh(new BoxGeometry(.105,.095,.011),new MeshStandardMaterial({color:0xe3b258}))
    stripe.position.set(-58.72+j*.21,h+2.036,31.594)
    stripe.rotation.z=-.28
    scene.add(stripe)
   }
   // 140832 97–104: keep the reveal and gallery pipe behind the rail.
   b(-56.04,level+1.69,31.31,.28,3.38,.76,tile)
   for(let j=0;j<7;j++)b(-56.182,level+1.69,31+j*.107,.006,3.38,.008,0xb9b3a6)
   b(-55.78,h+1.63,31.72,.092,3.26,.092,0xcecdc6)
   for(const dh of [.28,1.54,1.91])b(-55.78,h+dh,31.72,.135,.049,.135,steel)
   b(-55.78,h+1.91,31.87,.074,.074,.32,0xcecdc6)
   b(-55.98,h+.575,32.07,.40,1.15,.15,stone)
   b(-55.98,h+1.166,32.07,.41,.033,.16,tile)
   // 140832 126–155: no second deck beyond the corridor railing.
   const bay=(x,...args)=>b(x+extension,...args)
   slab(-55.8+extension/2,level,28.69,extension,3.38,basementStone)
   b(-55.8+extension/2,level+1.69,26.97,extension,3.38,.12,tile)
   // Open east outlook, short sill and a separate door beside the steps.
   bay(-56,level+.14,28.62,.18,.28,3.36,stone)
   // Stepped parapet visible under the table in frames 93–96.
   for(const side of [-1,1]){
    bay(-56,level+.38,28.62+side*1.54,.18,.2,.28,stone)
    bay(-56,level+.33,28.62+side*1.32,.18,.1,.16,stone)
   }
   for(const h of [.62,.84,1.08])bay(-56,level+h,28.62,.06,.052,3.36,0x777975)
   for(const z of [27,28.62,30.24])bay(-56,level+.68,z,.05,.85,.05,steel)
   bay(-56,level+2.97,28.62,.18,.8,3.36,tile)
   for(let i=0;i<13;i++)bay(-56.78,level+.16+i*.245,30.514,1.91,.009,.008,0xaaa69e)
   for(let i=1;i<8;i++)bay(-57.74+i*.24,level+1.68,30.514,.007,3.36,.008,0xaaa69e)
   // Doors run along the south wall, perpendicular to the desk.
   bay(-56.78,level+1.69,30.43,1.92,3.38,.16,tile)
   for(const x of [-57.13,-56.45]){
    bay(x,level+1.16,30.33,.67,2.32,.07,0xc5cecf)
    bay(x,level+1.77,30.28,.56,.89,.035,0x8c9b97)
    bay(x,level+.99,30.26,.025,.16,.03,grey)
    for(const z of [1.64,1.99])bay(x,level+z,30.25,.58,.027,.028,steel)
    for(const dx of [-.105,.105])bay(x+dx,level+1.77,30.25,.023,.89,.028,steel)
   }
   b(-55.93,level+1.69,30.69,.15,3.38,.62,tile)
   bay(-56.86,level+.76,28.46,.63,.045,2.51,0x4c4947)
   bay(-56.86,level+.683,28.46,.055,.09,2.33,steel)
   for(const dz of [27.31,29.63])bay(-56.86,level+.707,dz,.59,.056,.065,steel)
   for(const x of [-57.13,-56.45]){
    bay(x,level+.065,30.285,.67,.125,.022,steel)
    for(const side of [-1,1])bay(x+side*.294,level+1.16,30.28,.031,2.32,.027,0xe0e1dc)
    bay(x,level+1.292,30.279,.61,.043,.028,0xe0e1dc)
   }
   for(const z of [27.32,29.6]){
    bay(-56.86,level+.41,z,.05,.64,.05,steel)
    bay(-56.86,level+.096,z,.69,.043,.05,steel)
    for(const dx of [-.31,.31])bay(-56.86+dx,level+.038,z,.038,.076,.045,grey)
   }
   for(const [i,z] of [27.43,28.2,29.02].entries()){
    const x=i===0?-57.38:-57.33
    const seat=new Mesh(new CylinderGeometry(.199,.18,.075,20),new MeshStandardMaterial({color:0x393838}))
    seat.position.set(x+extension,level+.44,z)
    scene.add(seat)
    bay(x,level+.236,z,.069,.37,.069,0x222729)
    bay(x,level+.152,z,.095,.157,.095,0x282d31)
    if(i===2){
     bay(x-.17,level+.64,z,.042,.42,.055,0x343534)
     bay(x-.17,level+.774,z,.076,.28,.37,0x393838)
    }
    for(let k=0;k<5;k++){
     const a=k*Math.PI*.4,dx=.263*Math.cos(a),dz=.263*Math.sin(a)
     tube([x+extension,level+.135,z],[x+extension+dx,level+.089,z+dz],.021)
     bay(x+dx,level+.07,z+dz,.029,.059,.029,grey)
     const wheel=new Mesh(new CylinderGeometry(.035,.035,.042,10),seat.material)
     wheel.rotation.order='YXZ'
     wheel.rotation.z=Math.PI/2
     wheel.rotation.y=-a
     wheel.position.set(x+extension+dx,level+.035,z+dz)
     scene.add(wheel)
    }
   }
   const extinguisher=new Mesh(new CylinderGeometry(.086,.094,.63,16),new MeshStandardMaterial({color:0xb42321}))
   extinguisher.position.set(-57.67+extension,level+.42,27.13)
   scene.add(extinguisher)
   bay(-57.67,level+.24,27.06,.14,.15,.094,0x464444)
   bay(-57.765,level+.49,27.13,.01,.208,.084,0xebe7d8)
   bay(-57.67,level+.785,27.13,.071,.105,.075,0x302c26)
   bay(-57.67,level+.85,27.13,.18,.032,.063,0x392e2c)
   b(-57.62,level+1.16,27.025,1.16,2.32,.06,0xbac2bf)
  }else{
   for(let i=0;i<23;i++)b(-55.01,h-.057,31.05+i*.064,2.22,.11,.061,0x805e4c)
   b(-53.96,h+1.42,31.56,.27,2.84,1.14,tile)
   b(-54.45,h+.268,31.85,1.18,.536,.17,grey)
   b(-54.45,h+.55,31.85,1.2,.039,.2,stone)
   for(const y of [.613,.84,1.07])b(-54.45,h+y,31.85,1.16,.035,.04,0x65578b)
   for(const x of [-55.04,-54.55,-53.93])b(x,h+.81,31.85,.043,.55,.043,0x65578b)
   // 140600 244–249 and 140832 11–16: the short purple return
   // ends on the high stone cheek, beside a tiled pier and downpipe.
   const end=31+lowerCount*run
   const cheekX=-56.2
   // 140600 240–244. Both cheeks follow the descent before a flat
   // end at the gallery. The purple rail wraps the right end only.
   for(const x of [cheekX,-58.53]){
    const slope=end-31,dy=.36
    for(let i=0;i<lowerCount;i++){
     const height=base-lowerLevel+1.13-dy+i*dy/lowerCount
     b(x,lowerLevel+height/2,31+(i+.5)*run,.18,height,run,stone)
    }
    const coping=new Mesh(new BoxGeometry(.184,.31,Math.hypot(slope,dy)),new MeshStandardMaterial({color:0xb4b1ac}))
    coping.rotation.x=-Math.atan2(dy,slope)
    coping.position.set(x,base+1.074-dy/2,(end+31)/2)
    scene.add(coping)
    b(x,base+.62,end-.035,.2,1.24,.24,stone)
    tube([x===cheekX?-56.42:-58.31,base+.9,end],[x===cheekX?-56.42:-58.31,base+.9,end+.075],.021)
   }
   b(cheekX,base+.67,end+.089,.194,.9,.015,grey)
   for(const x of [-56.16,-55.96])b(x,base+.76,end+.125,.026,.672,.034,0x59497b)
   for(const y of [.43,.65,.87,1.09])b(-56.06,base+y,end+.125,.225,.028,.034,0x59497b)
   // Lintel below the next short flight and tiled west reveal.
   b(-57.53,base+2.69,31.19,2.79,.62,.28,stone)
   b(-58.74,base+1.18,31.16,.41,3.54,.32,tile)
   for(let j=0;j<5;j++)b(-58.919+j*.09,base+1.75,31.323,.006,1.36,.009,0x918877)
   for(let j=0;j<6;j++)b(-58.735,base+1.13+j*.236,31.324,.4,.008,.01,0x918877)
   b(-56.18,base+1.55,30.95,.38,3.1,.34,tile)
   for(let j=0;j<4;j++)b(-56.31+j*.088,base+1.6,31.125,.007,3,.009,0x918877)
   b(-56.02,base+1.42,31.14,.102,2.84,.107,steel)
   for(const y of [.28,1.38,2.56])b(-56.02,base+y,31.14,.137,.046,.142,grey)
   for(const d of [31.16,31.79]){
    const y=lowerLevel+.9+(d-31)*thresholdRise/run
    tube([-58.31,y,d],[-58.31,y-.1,d],.015)
    tube([-58.31,y-.1,d],[-58.47,y-.1,d],.015)
   }
   b(-58.427,h+.62,31.91,.017,.17,.32,0xeae5d9)
   for(const d of [31.84,31.98])b(-58.414,h+.62,d,.012,.063,.052,0x982420)
   for(const x of [-55.83,-55.52]){
    b(x,base+.078,31.3,.23,.156,.22,0xb36f51)
    b(x,base+.175,31.3,.26,.05,.25,0xb88061)
    b(x,base+.2,31.3,.21,.028,.19,0x3f632c)
   }

  }
  if(k===2){
   // 140832 102–114: glazed corner, clear passage on the west.
   westOffice(b,h,scene)
  }
  if(k===1){
   // 121318 175–184. The terrazzo threshold is between the jambs,
   // not a stripe across the column base.
   b(-58.09,h+.002,36.435,1.62,.004,.115,stone)
   for(const d of [36.374,36.496])b(-58.09,h+.002,d,1.62,.004,.007,0x514f4d)
   b(pierX,h+1.65,pierZ,.61,3.3,.62,stone)
   for(let j=1;j<=5;j++){
    b(pierX,h+j*.60,pierZ,.62,.013,.63,0x77746b)
   }
   b(pierX,h+.054,pierZ,.63,.108,.64,0x837f76)
   // 140600 234–240. Cylinder and sign on the gallery side.
   const bottle=new Mesh(new CylinderGeometry(.081,.093,.544,18),new MeshStandardMaterial({color:0xb52522}))
   bottle.position.set(pierX+.409,h+.323,pierZ)
   scene.add(bottle)
   b(pierX+.409,h+.032,pierZ,.17,.064,.18,0x403d3a)
   b(pierX+.409,h+.61,pierZ,.065,.077,.065,0x48453e)
   b(pierX+.5,h+.33,pierZ,.018,.17,.105,tile)
   b(pierX+.414,h+.66,pierZ,.152,.027,.045,0x333433)
   b(pierX+.316,h+.98,pierZ,.018,.18,.083,0xb32424)
   // 140600 235–241. Three bays of slats, no projecting drawer pulls.
   const cabinetHeight=1.89
   b(cabinetX-.25,h+cabinetHeight/2,axis,.14,cabinetHeight,2.52,0x42352c)
   for(const z of [-1.235,-.414,.414,1.235])
    b(cabinetX-.096,h+.95,axis+z,.174,1.86,.047,0x614130)
   for(let j=0;j<9;j++)for(const col of [-1,0,1]){
    const v=axis+col*.832,y=h+.155+j*.202
    b(cabinetX+.012,y,v,.046,.177,.817,[0x906749,0x996e51,0x875d42][(j+col+1)%3])
    b(cabinetX+.036,y+.082,v,.006,.009,.816,0xb28a6b)
   }
   b(cabinetX-.14,h+.034,axis,.36,.068,2.52,0x494338)
   b(cabinetX-.14,h+cabinetHeight,axis,.36,.045,2.54,0x74513f)
   // Short side wall and the rounded screen behind the cabinet.
   b(cabinetX-.11,h+1.57,34.76,.25,3.14,.46,stone)
   b(cabinetX+.026,h+.765,34.72,.027,.16,.215,0xbab69e)
   b(cabinetX+.043,h+.77,34.72,.008,.045,.178,0x6b7a47)
   for(let i=0;i<32;i++){
    const d=(i+.5)*.058
    const rise=d<1?.68:.68*Math.sqrt(1-(d-1)**2/.86**2)
    b(cabinetX-.61,h+1.89+rise/2,32.02+d,.106,rise,.058,0xaaa999)
   }
   // Only the visible length of the canopy is inferred.
   const archStart=cabinetX-.35,archMat=new MeshBasicMaterial({color:0xbbe5cf})
   const ribs=new InstancedMesh(new CylinderGeometry(.016,.016,1,8),metal,88)
   let ribIndex=0
   function canopyRib(x,y1,z1,y2,z2){
    const m=new Matrix4().makeRotationX(Math.atan2(z2-z1,y2-y1))
    m.scale(new Vector3(1,Math.hypot(y2-y1,z2-z1),1))
    m.setPosition(x,(y1+y2)/2,(z1+z2)/2)
    ribs.setMatrixAt(ribIndex++,m)
   }
   for(let i=0;i<10;i++){
    const a=i*Math.PI/20,c=(i+1)*Math.PI/20
    const y=t=>h+2.43+.63*Math.sin(t),d=t=>31.2+.67*(1-Math.cos(t))
    const sheet=new Mesh(new BoxGeometry(3.22,.021,Math.hypot(y(c)-y(a),d(c)-d(a))+.002),archMat)
    sheet.rotation.x=-Math.atan2(y(c)-y(a),d(c)-d(a))
    sheet.position.set(archStart-1.61,(y(a)+y(c))/2,(d(a)+d(c))/2)
    scene.add(sheet)
    for(let k=0;k<8;k++){
     const x=archStart-.45*k
     canopyRib(x,y(a)-.025,d(a),y(c)-.025,d(c))
     if(i===9)canopyRib(x,y(c)-.025,d(c),y(c)-.025,34.68)
    }
   }
   scene.add(ribs)
   const canopy=new Mesh(new BoxGeometry(3.22,.02,2.81),archMat)
   canopy.position.set(archStart-1.61,h+3.06,33.275)
   scene.add(canopy)
   b(-59.52,h+.545,31.94,2.04,1.09,.14,stone)
   b(-59.52,h+1.104,31.94,2.06,.047,.17,tile)
   // 121318 174–183: short return facing the stair, then fire
   // equipment on the reveal before the wood fronts appear.
   b(-59.35,h+1.11,36.518,.153,.092,.027,0xafa38a)
   for(const dx of [-.033,.033])b(-59.35+dx,h+1.11,36.535,.043,.048,.014,0xe4d6b9)
   b(-59.50,h+1.62,36.43,1.20,3.24,.15,stone)
   b(-58.98,h+1.62,35.49,.16,3.24,1.82,stone)
   for(let i=1;i<=5;i++){
    b(-59.5,h+i*.58,36.51,1.20,.014,.01,0x706d66)
    b(-58.895,h+i*.58,35.5,.01,.014,1.78,0x706d66)
   }
   b(-59.16,h+1.35,36.53,.14,.08,.04,0xccbea1)
   b(-58.87,h+1.98,35.36,.055,.81,.63,tile)
   b(-58.838,h+1.98,35.36,.014,.74,.008,0x766e67)
   for(const v of [35.30,35.42])b(-58.82,h+1.9,v,.025,.107,.024,0x5e544e)
   b(-58.85,h+1.64,34.46,.27,3.28,.38,stone)
   b(-58.674,h+1.03,34.43,.108,1.66,.34,0xe6dfd4)
   b(-58.615,h+1.48,34.43,.016,.012,.34,0x746c60)
   b(-58.615,h+1.04,34.43,.016,.132,.21,0xb64939)
   b(-58.61,h+.81,34.57,.025,.158,.025,0x423f39)
   b(-58.80,h+.24,34.68,.087,.45,.082,0xb12922)
   b(-58.80,h+.48,34.68,.075,.035,.12,0x37312c)
   for(const d of [34.35,34.51])b(-58.614,h+1.68,d,.026,.084,.078,0xad2825)
   b(-58.67,h+1.32,34.668,.14,.09,.017,0xd7c7a3)
  }else{
   // The end wall turns toward the camera before the lower signed cheek.
   b(-59.12,h+.52,33.61,.24,1.04,1.9,stone)
   b(-58.99,h+.045,33.61,.026,.09,1.9,0x817e77)
   b(-59.12,h+1.06,33.61,.29,.05,1.9,stone)
   b(-58.86,h+.52,32.71,.46,1.04,.15,stone)
   b(-58.86,h+1.06,32.71,.46,.05,.18,stone)
   b(-58.82,h+.46,32.43,.24,.92,.41,stone)
   b(-58.82,h+.94,32.43,.26,.04,.41,stone)
   b(-58.686,h+.48,32.46,.014,.245,.31,0xe8e4dd)
   for(const sign of [-1,1]){
    const v=32.46+sign*.071
    b(-58.675,h+.516,v,.01,.079,.041,sign<0?0x635a84:0xae4556)
    b(-58.675,h+.573,v,.01,.025,.035,0xae4556)
    b(-58.675,h+.416,v,.01,.016,.073,0xae4556)
    for(const dy of [-1,1])for(let j=1;j<=3;j++)
     b(-58.675,h+.416+dy*j*.007,v+sign*(.036-j*.009),.01,.014,.012,0xae4556)
   }
  }
  if(k===2)b(-59.05,h+1.59,34.97,.22,3.18,.93,stone)
  else b(-59.75,h+1.59,34.57,1.72,3.18,.16,stone)
  const drop=k===1?base-lowerLevel:0
  b(-59.05,h+1.59-drop/2,31.44,.22,3.18+drop,.87,tile)
  if(k===1){
   for(let j=0;j<=8;j++)b(-58.934,h+1.21,31.04+j*.104,.012,3.7,.008,0x888176)
   for(let j=0;j<14;j++)b(-58.934,lowerLevel+.26*j,31.44,.012,.009,.864,0x888176)
  }
  b(k===1?-59.08:-58.87,h+1.63,k===1?34.419:34.48,.095,3.26,.095,0xac2f27)
  if(k===2)b(-56.01,h+1.6,31.8,.34,3.2,.46,stone)

  // 121318 207–214 and 140832 0–3. Curtain doors beside the dark stair.
  if(k===2)for(const dz of [-.46,.46]){
   b(-56.04,h+1.19,36.58+dz,.11,2.38,.92,tile)
   for(let j=0;j<10;j++)b(-56.113,h+1.19,36.58+dz+(j-4.5)*.079,.04,2.18,.079,j%2?0xb8c9c3:0xd3dcd3)
   b(-56.14,h+.93,36.58+dz,.045,.06,.91,tile)
   b(-56.17,h+1.03,36.58+dz*.19,.06,.04,.12,steel)
  }
  if(k===1){
   // The mirror and sink face west. The curtained leaves face north.
   // Closed as in 121318, although the left leaf is open in 140832.
   // Only fill the cut in the classroom slab, up to the stair slab edge.
   b(-54.065,h-.105,35.295,3.47,.21,2.55,0x65666a)
   b(-54.72,h+3.31,35.47,4.94,.18,2.84,stone)
   // 121318 211–214. The jamb ends flush with the stair opening.
   // At mid-height its projected width is about half the paired leaves.
   const cx=-55.28
   b(-52.33,h+1.62,35.3,.16,3.24,2.54,stone)
   for(const [left,right] of [[-57.12,cx-.94],[cx+.94,-52.25]]){
    const x=(left+right)/2
    b(x,h+1.62,36.57,right-left,3.24,.18,stone)
    for(let j=1;j<=5;j++)b(x,h+j*.61,36.476,right-left,.012,.01,0x747168)
   }
   for(let j=1;j<=5;j++)b(-52.414,h+j*.61,35.3,.01,.012,2.54,0x747168)
   b(cx,h+2.81,36.57,1.88,.86,.18,stone)
   b(cx,h+1.19,36.63,1.88,2.38,.046,0x6c6860)
   for(const sign of [-1,1]){
    const x=cx+sign*.465
    for(const side of [-1,1])b(x+side*.433,h+1.19,36.54,.062,2.36,.092,tile)
    for(const y of [.076,.974,2.312])b(x,h+y,36.54,.84,.11,.084,tile)
    for(let j=0;j<24;j++){
     const wave=Math.sin(j*1.81)+.28*Math.cos(j*.69)
     b(x+(j-11.5)*.0335,h+1.19,36.562+.018*wave,.034,2.18,.028,wave>.5?0xaab9b4:wave<-.45?0xe6ebe1:0xc3d1ca)
    }
   }
   b(cx-.117,h+.974,36.462,.113,.057,.09,0x8b7752)
   b(cx+.108,h+1.298,36.454,.023,.24,.045,steel)
   b(cx,h+.012,36.441,1.91,.024,.27,stone)
   b(-54.04,h+2.26,36.443,.46,.163,.065,0x453e37)
   b(-54.04,h+2.26,36.406,.42,.13,.014,tile)
   b(-53.02,h+2.24,36.436,.99,.54,.075,tile)
   for(const x of [-53.25,-52.79])b(x,h+2.24,36.385,.407,.44,.03,0x899c96)
   b(-53.99,h+1.33,36.44,.14,.09,.05,tile)
   b(-52.469,h+1.49,35.32,.095,1.12,.89,tile)
   b(-52.48,h+1.49,35.32,.11,1.04,.84,0x95aaa4)
   b(-52.72,h+.79,35.32,.62,.15,.8,0xc1b095)
   b(-52.75,h+.868,35.32,.39,.013,.54,0x776f60)
   b(-52.59,h+.95,35.32,.05,.19,.05,steel)
   b(-52.65,h+1.04,35.32,.17,.04,.05,steel)
   b(-52.56,h+.43,35.32,.07,.66,.07,steel)
   for(const z of [35,35.64])b(-52.72,h+.889,z,.62,.059,.15,0xc1b095)
   b(-52.994,h+.889,35.32,.072,.059,.52,0xc1b095)
   b(-52.71,h+.96,36.08,.53,.54,.53,steel)
   b(-52.984,h+.96,36.08,.03,.37,.45,0x494744)
   for(const x of [-52.94,-52.49])for(const z of [35.86,36.3])b(x,h+.35,z,.045,.7,.045,steel)
   b(-52.67,h+.98,34.58,.49,1.96,.53,0x58585a)
   for(const y of [1.18,1.61])b(-52.922,h+y,34.58,.01,.28,.21,0xcdc9bc)
   for(let j=0;j<5;j++)b(-52.922,h+.22,34.48+j*.05,.012,.145,.018,0x31302e)
  }
 }
 for(const s of stairs){
  const {center:z,edge,side,n,low,mid,landing,rise,turn,court}=s
  const wall=court?tile:stone
  const z0=z+(court?2:-2)
  const width=-55.8-edge
  if(court)slab(edge+width/2,low,z,width,4,basementStone)
  else{
   const north=z-2,end=z+2
   slab(edge+width/2,low,(north+recessZ)/2,width,recessZ-north,stone)
   slab((edge+stripX)/2,low,(recessZ+end)/2,stripX-edge,end-recessZ,stone)
   // Flush dark tile field, with the last row tucked under the screen.
   const w=(-55.8-stripX)/6,d=(end+.08-recessZ)/4
   b((stripX-55.8)/2,low-.112,(recessZ+end+.08)/2,6*w,.196,4*d,0x777982)
   for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    const shade=[0x686974,0x71727d,0x797b86,0x878996][j]
    b(stripX+(i+.5)*w,low-.009,recessZ+(j+.5)*d,w-.005,.018,d-.005,shade)
   }
   b(-57.4,low+.038,end+.022,3.2,.076,.12,stone)
   b(-55.85,low+1.72,end+.03,.12,3.44,.15,stone)
  }

  if(court){
   slab(edge+width/2,landing,z,width,4,basementStone)
   // 140832 98–102: rail brackets are fixed to the solid cheeks.
   for(const sign of [-1,1]){
    const x=sign===1?-56.27:-58.83
    b(x+sign*.16,landing+.81,31.59,.16,1.62,1.28,stone)
    b(x+sign*.16,landing+1.635,31.59,.18,.04,1.28,tile)
    const end=31+upperCount*run,yTop=top+.9
    const reach=sign<0?.045:.16
    tube([x,yTop,end],[x,yTop,end+reach])
    tube([x,yTop,end+reach],[x+sign*.10,yTop,end+reach],.021)
    b(x+sign*.13,yTop,end+reach,.083,.087,.096,steel)
    b(x+sign*.16,landing+.81,end+reach-.032,.16,1.62,.132,stone)
    if(sign>0)tube([x,landing+.9,31],[x+.18,landing+.9,31],.021)
    if(sign<0){
     tube([x,landing+.9,31],[x,landing+.9,29.12])
     for(const dz of [29.24,30.72]){
      tube([x,landing+.9,dz],[x,landing+.79,dz],.015)
      tube([x,landing+.79,dz],[x-.15,landing+.79,dz],.015)
     }
     b(-59.03,landing+1.36,30.05,.18,2.72,1.92,tile)
     b(-58.93,landing+1.19,30.67,.045,.118,.214,0x836c55)
    }
    for(const dz of [.13,.85,1.06]){
     const h=landing+.9+dz*thresholdRise/run
     b(x,h-.055,31+dz,.032,.11,.035,steel)
     b(x+sign*.06,h-.11,31+dz,.15,.034,.034,steel)
    }
   }
   for(const level of [low,landing]){
    const shortCount=level===low?lowerCount:upperCount
    if(level===low){
     for(const dz of [.16,.78]){
      const y=level+.9+dz*thresholdRise/run
      b(-56.42,y-.05,31+dz,.036,.11,.036,steel)
      b(-56.35,y-.102,31+dz,.16,.034,.036,steel)
     }
    }
    for(let i=0;i<shortCount;i++){
     const y=level+(i+1)*thresholdRise,d=31+run*(i+.5)
     slab(-57.4,y,d,3.2,run,level===low?stone:basementStone)
     if(level===low)b(-57.4,low-.21+i*thresholdRise/2,d,3.2,.42+i*thresholdRise,run,stone)
     b(-57.4,y+.002,d-.11,3.16,.005,.032,level===low?grey:0x867e71)
    }
    for(const x of [level===low?-58.31:-58.83,level===low?-56.42:-56.27])incline(x,level+thresholdRise*shortCount/2+.9,31+shortCount*run/2,shortCount*run,shortCount*thresholdRise,true,metal)
   }
  }else{
   slab(-57.4,top,35.02+shift/2,3.2,1+shift,grey)
   slab(-57.4,base,(36.43+z-2)/2,3.2,z-2-36.43,stone)
   b(-57.4,base-.125,35.475,3.2,.17,1.91,stone)
   b(-57.4,base-.02,35.475,3.2,.04,1.91,0x65666a)
   slab(-57.4,top,z,3.2,4,grey)
  }
  // Outer enclosure and turn. Keep the inner corners clear of the return.
  slab((turn-64.2)/2,mid,z,turn+64.2,4,court?basementStone:stone)
  if(court)b(-61.6,7.21,z0,5.2,7.02,.16,wall)
  else{
   // 121318 frames 134–145: perforated right cheek above a solid base.
   // Continue the approach along the well, on both levels.
   // 121318 126–137: the grille turns the corner onto the approach.
   const grilleStart=z0-.96
   b(-58.99,top+1.61,(35.42+grilleStart)/2,.14,3.22,grilleStart-35.42,stone)
   for(let j=0;j<=3;j++)b(-58.99,top+1.61,grilleStart+.28*j,.14,3.22,.092,stone)
   for(let j=0;j<=11;j++)b(-58.99,top+.04+.28*j,grilleStart+.42,.14,.092,.84,stone)
   b(-58.99,top+1.61,z0-.06,.18,3.22,.16,stone)
   slab(-59.55,base,35.52+shift/2,1.1,shift,stone)
   b(-62.15,5.25,z0,4.1,3.1,.16,wall)
   b(-59.55,6.53,z0,1.1,.54,.16,wall)
   b(-60.1,base+1.55,35+shift/2,.14,3.1,1.04+shift,wall)
   b(-59.52,base+.185,35.5+shift,1.14,.37,.15,stone)
   for(const y of [.45,.68,.91])b(-59.52,base+y,35.5+shift,1.14,.048,.052,0x514944)
   b(-59.96,base+.65,35.5+shift,.05,.59,.05,0x514944)
   // 121318 138–143. Dark reveals and a thin light front face
   // preserve the depth of each opening even at grazing angles.
   for(const [depth,d,color] of [[.148,z0-.006,0x66635d],[.012,z0+.074,0xd2d1ca]]){
    for(let j=0;j<=18;j++)b(-64.12+j*.28,8.76,d,.092,3.92,depth,color)
    for(let j=0;j<=14;j++)b(-61.6,6.8+j*.28,d,5.2,.092,depth,color)
   }
   b(-59.09,8.76,z0,.2,3.92,.23,stone)
  }
  if(court){
   // 140832 frames 49–60: a second run below the return flight.
   const bottom=low-n*rise
   b(-61.6,(low+base)/2,z0,5.2,base-low,.16,wall)
   b(-64.1,(low+base)/2,z+1,.2,base-low,2,wall)
   for(let j=0;j<n;j++){
    const x=edge-(j+.5)*run
    b(x,low+j*rise/2,z+.05,run,(j+1)*rise,.1,stone)
   }
   // Continuous underside of the return flight, above the down run.
   const soffit=new Mesh(new BoxGeometry(Math.hypot(n*run,n*rise),.16,1.99),new MeshStandardMaterial({color:tile}))
   soffit.rotation.z=Math.atan2(rise,run)
   soffit.position.set((turn+edge)/2,(mid+landing)/2-.32,z-1)
   scene.add(soffit)
   slab((turn-64.2)/2,bottom,z-1,turn+64.2,2)
   // 140832 51–59. The lower opening is visible, the route beyond is not.
   for(const [dz,width] of [[-1.94,.12],[-.36,.72]])
    b(-64.1,(bottom+base)/2,z+dz,.2,base-bottom,width,wall)
   slab(-64.47,bottom,z-1.3,.94,1.16,stone)
   for(const dz of [-1.88,-.72]){
    b(-64.5,(bottom+base)/2,z+dz,.92,base-bottom,.091,tile)
    b(-64.5,bottom+1.52,z+dz+(dz< -1?.05:-.05),.91,.116,.016,0xaf8061)
   }
   b(-64.93,(bottom+base)/2,z-1.3,.1,base-bottom,1.16,0xd5cdbb)
   b(-64.87,bottom+1.52,z-1.3,.02,.116,1.12,0xaf8061)
   b(-64.45,base-.05,z-1.3,.91,.1,1.16,tile)
   // 140832 53–58. Recess under the middle landing, with a deep
   // lintel, tiled returns and a lit strip behind the front edge.
   b(-63.957,(mid+base)/2,z-1,.12,mid-base,1.97,0xc8c7c3)
   b(-63.957,base+.016,z-1.3,.122,.032,1.16,0x928f87)
   const lamp=new Mesh(new BoxGeometry(.115,.045,.88),new MeshBasicMaterial({color:0xfff6c1}))
   lamp.position.set(-64.27,base-.131,z-1.3)
   scene.add(lamp)
   b(-64.36,bottom+.035,z-1.3,1,.07,1.07,0x66635d)
   for(let j=1;j<12;j++){
    const y=bottom+j*.203
    if(Math.abs(y-bottom-1.52)<.065)continue
    b(-64.816,y,z-1.3,.01,.007,1.06,0xb4aca0)
    for(const d of [-1.83,-.77])b(-64.45,y,z+d,.86,.007,.01,0xb4aca0)
   }
   for(let j=-2;j<=2;j++)b(-64.816,bottom+1.21,z-1.3+j*.204,.01,2.31,.007,0xb4aca0)
   // Stone skirt follows both pitches and meets the horizontal landing.
   for(const direction of [-1,1]){
    const skirt=new Mesh(new BoxGeometry(Math.hypot(n*run,n*rise),.39,.053),new MeshStandardMaterial({color:0x88847b}))
    skirt.position.set((turn+edge)/2,low+direction*n*rise/2+.068,z+direction*1.958)
    skirt.rotation.z=-direction*Math.atan2(rise,run)
    scene.add(skirt)
   }
   b(-63.36,bottom+.078,27.035,1.28,.156,.094,0x88847b)
   b(-59.2,low+.079,30.927,.76,.158,.06,0x88847b)
   for(const d of [27.013,30.917]){
    b(edge-.12,low+1.36,d,.102,.125,.027,0x948978)
    b(edge-.12,low+1.36,d+(d<29?.017:-.017),.04,.067,.016,0xf6f2e4)
   }
   b(-63.94,bottom+1.78,z-.46,.06,.33,.26,0x952c2a)
   b(-63.902,bottom+1.78,z-.46,.02,.2,.072,tile)
   b(-63.945,bottom+.9,z-.45,.07,.15,.09,steel)
   // Skirting follows the landing only. The wall rail carries on down.
   b(-57.83-courtApron/2,low+.08,27.005,2.32+courtApron,.16,.046,0x77746e)
   tube([edge,low+.88,27.14],[-58.55,low+.88,27.14])
   b(edge+courtApron/2,low+1.62,31.015,courtApron,3.24,.16,tile)
   b(edge+courtApron/2,landing+1.43,31.015,courtApron,2.86,.16,tile)
   for(const h of [low,landing])tube([edge,h+.88,30.86],[-58.84,h+.88,30.86])
   for(const v of [27.14,30.86]){
    tube([edge+.15,low+.88,v],[edge+.15,low+.78,v])
    tube([edge+.15,low+.78,v],[edge+.15,low+.78,v<29?27:31])
   }
   for(const dx of [.22,.86,1.58,2.36,2.98]){
    const y=low+.88-dx*rise/run
    tube([edge-dx,y,27.14],[edge-dx,y-.095,27.14],.014)
    tube([edge-dx,y-.095,27.14],[edge-dx,y-.095,26.99],.014)
    tube([edge-dx,y-.095,27.014],[edge-dx,y-.095,26.99],.045)
   }
   for(const x of [-58.61,-58.99]){
    tube([x,low+.88,27.14],[x,low+.79,27.14],.014)
    tube([x,low+.79,27.14],[x,low+.79,26.99],.014)
    tube([x,low+.79,27.014],[x,low+.79,26.99],.045)
   }
   b(-61.6,(bottom+low)/2,26.85,5.2,low-bottom,.28,wall)
   b(-61.6,(bottom+low)/2,z-.055,5.2,low-bottom,.11,stone)
   for(let j=0;j<n;j++){
    const x=edge-(j+.5)*run,h=westY(1,x,z-1)
    slab(x,h,z-1,run,2)
    b(x+.11,h+.003,z-1,.034,.006,1.96,grey)
    spindle(x,h,z-.058,low+.88-(j+.5)*rise)
   }
   for(const d of [.058,1.86]){
    incline((edge+turn)/2,(low+bottom)/2+.88,z-d,n*run,n*rise,false,d<1?railMat:metal)
    b((turn-63.91)/2,bottom+.88,z-d,turn+63.91,.061,.06,steel)
   }
   // The rounded end projects past the sloping rail in frames 55–59.
   const tail=.105
   for(const side of [-1,1])b(edge+tail/2,low+.88,z+side*.058,tail,.078,.082,0x683e2d)
   handrailTurn(edge+tail,low+.88,z,false)
   handrailTurn(turn,mid+.88,z,true)
   b(-63.91,bottom+.88,z-.35,.06,.06,.61,steel)
   // Break the rear wall and its handrail at the tiled threshold.
   for(const [d,w] of [[27.39,.78],[29.97,2.06]]){
    b(-64.1,7.21,d,.2,7.02,w,wall)
    tube([-63.91,mid+.88,d-w/2+.027],[-63.91,mid+.88,d+w/2-.027])
    b(-63.985,mid+.087,d,.04,.174,w,stone)
   }
   b(-64.1,(mid+base)/2,28.36,.2,mid-base,1.16,wall)
   b(-64.1,8.96,28.36,.2,3.52,1.16,wall)
   b(-64.69,mid+.036,28.36,1.38,.072,1.16,stone)
   b(-64.08,mid+.051,28.36,.16,.102,1.16,tile)
   b(-65.32,mid+1.18,28.36,.1,2.36,1.16,0xd4c2ac)
   for(const d of [27.81,28.91]){
    b(-64.67,mid+1.18,d,1.32,2.36,.06,0xe5cfb7)
    for(let i=1;i<11;i++)b(-64.67,mid+i*.21,d+(d<28?.034:-.034),1.3,.009,.01,stone)
   }
   // 140832 74–79. Separate handrail ends on each side of the raised sill.
   for(const d of [27.17,27.64,29.10,29.89,30.69]){
    tube([-63.91,mid+.88,d],[-63.91,mid+.79,d],.014)
    tube([-63.91,mid+.79,d],[-64,mid+.79,d],.014)
    tube([-64,mid+.79,d],[-63.977,mid+.79,d],.048)
   }
   for(const d of [27.81,28.91])for(let j=1;j<5;j++)
    b(-64.05-j*.26,mid+1.18,d+(d<28?.034:-.034),.008,2.36,.01,stone)
   b(-65.246,mid+1.18,28.36,.048,2.36,1.08,0xdbc3ac)
   for(let j=1;j<11;j++)b(-65.216,mid+j*.21,28.36,.016,.008,1.08,stone)
   for(let j=-1;j<=1;j++)b(-65.216,mid+1.18,28.36+j*.27,.016,2.36,.008,stone)
   b(-63.987,mid+1.53,29.14,.023,.334,.19,0xebe9dc)
   b(-63.976,mid+1.313,29.14,.03,.105,.134,0xc7c3ba)
   for(const [i,glyph] of ['abgcd','abged'].entries()){
    const y=mid+1.605-i*.142
    for(const [key,h,v] of [['a',0,1],['b',1,.5],['g',0,0],['c',1,-.5],['d',0,-1],['e',-1,-.5]])
     if(glyph.includes(key))b(-63.97,y+v*.046,29.175-h*.026,.012,h?.05:.01,h?.01:.06,0x353746)
    for(const v of [0,1])b(-63.97,y+v*.046,29.094,.012,.01,.049,0x353746)
    b(-63.97,y,29.117,.012,.1,.01,0x353746)
   }
   b(-61.45,6.84,26.85,5.5,7.7,.28,wall)
   b(-57.25,8.49,26.85,2.9,4.43,.28,wall)
   for(const dz of [27.14,30.86]){
    tube([-63.91,mid+.88,dz],[-63.91,mid+.88,dz+(dz<28?-.11:.11)])
   }
   const cylinder=new Mesh(new CylinderGeometry(.087,.096,.676,16),new MeshStandardMaterial({color:0xb42321}))
   cylinder.position.set(-63.78,mid+.341,30.66)
   scene.add(cylinder)
   b(-63.78,mid+.719,30.66,.076,.096,.075,0x423936)
   b(-63.78,mid+.78,30.66,.061,.044,.213,0x363336)
   b(-63.68,mid+.369,30.66,.019,.22,.103,0xe7e0cc)
  }else{
   // 121318 157–179: the two low signs face the returning flight.
   // Leave the south end recessed, without inferring a through route.
   const wallEnd=recessZ-.08,wallStart=36.48
   const wallZ=(wallStart+wallEnd)/2
   b(-57.2,base+1.735,wallZ,.16,3.47,wallEnd-wallStart,stone)
   for(let j=1;j<7;j++)b(-57.284,base+j*.47,wallZ,.01,.009,wallEnd-wallStart,0x79766e)
   for(const d of [37.48,recessZ-.96]){
    b(-57.31,base+.72,d,.065,.21,.49,0x55574e)
    const panel=new Mesh(new BoxGeometry(.016,.15,.44),new MeshBasicMaterial({color:0xedfff2}))
    panel.position.set(-57.35,base+.72,d)
    scene.add(panel)
    b(-57.363,base+.72,d,.013,.024,.21,0x379673)
    for(const sign of [-1,1])for(let j=0;j<4;j++)
     b(-57.363,base+.72+sign*j*.012,d-.11+j*.014,.013,.018,.021,0x379673)
   }
   b(-56.54,base+1.735,wallEnd,1.48,3.47,.16,stone)
   // Solid jamb at the end of the perforated wall. Switch faces the stair.
   b(-58.94,base+1.45,z+1.88,.18,2.9,.32,stone)
   b(-59.04,base+1.13,z+1.88,.025,.105,.151,0xbfb8a6)
   for(const d of [-.033,.033])b(-59.06,base+1.13,z+1.88+d,.016,.065,.038,0x6c6964)
   // The red profile and neighbouring strands are interpreted as a
   // long-handled dustpan and mop. Positions are estimates.
   const red=0xe63138,panZ=recessZ+.25
   b(panX,base+.024,panZ,.31,.036,.32,red)
   b(panX,base+.09,panZ-.15,.31,.135,.022,red)
   for(const d of [-.144,.144])b(panX+d,base+.062,panZ,.022,.08,.31,red)
   b(panX,base+.51,panZ-.135,.037,.91,.035,red)
   b(panX,base+.132,panZ-.122,.066,.178,.047,red)
   b(panX,base+.018,panZ+.156,.313,.012,.021,0x8a3536)
   b(panX,base+.971,panZ-.135,.146,.033,.039,red)
   tube([panX+.35,base+.108,panZ+.19],[panX+.51,base+1.31,panZ-.18],.017)
   tube([panX+.49,base+1.16,panZ-.134],[panX+.51,base+1.31,panZ-.18],.022)
   b(panX+.35,base+.089,panZ+.19,.29,.062,.075,0x686278)
   for(let j=0;j<11;j++)b(panX+.21+j*.028,base+.037,panZ+.19+Math.sin(j)*.035,.025,.065,.128+(j%3)*.039,0x837b8b)
   // 121318 212–214 and 140600 257–258 show a low guard with
   // daylight beneath the rake. Keep the flight edge open above it.
   // Enclose the space below the flight instead of exposing the roof below.
   b(-61.6,base-.19,37.52+shift,5.2,.18,4,0x62605b)
   b(-58.96,base+.185,36.52+shift,.15,.37,2,stone)
   for(const y of [.45,.68,.91])b(-58.96,base+y,36.52+shift,.052,.048,2,0x514944)
   for(const d of [35.55+shift,36.52+shift,37.49+shift])b(-58.96,base+.65,d,.05,.59,.05,0x514944)
   for(const leg of [-1,1]){
    const length=n*run,dy=leg*n*rise
    const underside=new Mesh(new BoxGeometry(Math.hypot(length,dy),.21,1.99),new MeshStandardMaterial({color:stone}))
    underside.rotation.z=Math.atan2(dy,length)
    underside.position.set((turn+edge)/2,mid+dy/2-.325,z+leg*side)
    scene.add(underside)
    // 121318 136–158. The central divider is sloped, with plumb
    // end faces at both landings and three square-section rails.
    const axis=z+leg*side*.068
    function pitched(y,thickness,width,material){
     const shape=new BoxGeometry(length,thickness,width)
     shape.applyMatrix4(new Matrix4().makeShear(dy/length,0,0,0,0,0))
     const part=new Mesh(shape,material)
     part.position.set((turn+edge)/2,mid+dy/2+y,axis)
     scene.add(part)
    }
    pitched(.11,.86,.132,new MeshStandardMaterial({color:stone}))
    pitched(.552,.025,.135,new MeshStandardMaterial({color:0xb3afa6}))
    for(const height of [.64,.78,.92])pitched(height,height===.92?.042:.024,.045,metal)
    for(const fraction of [0,1/3,2/3,1]){
     const x=turn+length*fraction,h=mid+dy*fraction
     b(x,h+.742,axis,.038,.36,.038,steel)
     b(x,h+.57,axis,.074,.022,.074,steel)
    }
   }
   // 121318 135: the soffit rises behind the cabinet. The upper
   // destination is not visible, so this section is visual only.
   const upperRise=n*rise
   const topSlope=new Matrix4().makeShear(-rise/run,0,0,0,0,0)
   const rake=new Mesh(new BoxGeometry(n*run,.32,1.99).applyMatrix4(topSlope),
    new MeshStandardMaterial({color:stone}))
   rake.position.set((edge+turn)/2,landing+upperRise/2-.185,z+1)
   scene.add(rake)
   slab((turn-64.2)/2,landing+upperRise,z,turn+64.2,4,stone)
   for(let j=0;j<n;j++){
    const x=edge-(j+.5)*run,y=landing+j*rise
    b(x,y+.055,z+1,run,.226,1.99,stone)
    b(x,y+rise+.002,z+1,.26,.004,1.91,basementStone)
   }
   for(const dh of [.64,.78,.92]){
    const rail=new Mesh(new BoxGeometry(n*run,.035,.045).applyMatrix4(topSlope),metal)
    rail.position.set((turn+edge)/2,landing+upperRise/2+dh,z+.068)
    scene.add(rail)
   }
   for(let j=0;j<=3;j++)b(edge-n*run*j/3,landing+upperRise*j/3+.46,z+.068,.043,.92,.043,steel)
   screen(-64.09,z,4,true)
   screen(-60,39.6+shift,8.2,false)
   // 121318 125–137: narrow lit strip, equipment beside the turn.
   b(-57.49,top+1.65,37.77+shift/2,.14,3.3,3.48+shift,stone)
   // Close the gap behind the extinguisher at the change of wall line.
   b(-57.36,top+1.61,35.94,.4,3.22,.2,stone)
   b(-57.29,top+1.61,35.8,.26,3.22,.1,stone)
   for(let j=1;j<7;j++)b(-57.563,top+j*.46,37.77+shift/2,.009,.009,3.48+shift,0x696355)
   for(const z of [36.55,37.47]){
    b(-57.58,top+.99,z,.039,.17,.32,0xddd9c8)
    for(const d of [-.075,0,.075])b(-57.604,top+.99,z+d,.012,.081,.041,0x565453)
   }
   b(-58.71,top+1.65,39.42+shift,.8,3.3,.19,stone)
   b(-58.88,top+1.65,37.69+shift,.23,3.3,.36,stone)
   b(-58.71,top+.91,37.69+shift,.15,1.82,.39,0x777976)
   b(-58.62,top+1.61,37.69+shift,.04,.25,.23,tile)
   for(let i=0;i<6;i++)b(-58.62,top+.19+i*.055,37.69+shift,.035,.02,.3,0x373a38)
   b(-58.57,top+.32,39.15+shift,.19,.64,.19,0xb32921)
   b(-58.57,top+.69,39.15+shift,.16,.1,.08,0x323333)
  }
  for(const leg of [-1,1]){
   const line=z+leg*side,dy=leg*n*rise
   for(let j=0;j<n;j++){
    const x=edge-(j+.5)*run,h=westY(leg===1?2:1,x,line)
    // The lower flight steps rise above the pitch line. Extend the
    // risers down to the inclined plate without changing tread height.
    if(!court&&leg===-1)b(x,h-.194,line,run,.388,2,stone)
    else slab(court?x+leg*.0045:x,h,line,court?run-.009:run,2,court?basementStone:stone)
    if(court){
     b(x-leg*.138,h-.105,line,.009,.21,2,basementRiser)
     b(x,h+.002,line,.26,.004,1.92,0xaba79f)
     b(x-leg*.1305,h-.011,line,.023,.021,1.94,0x8e8980)
    }
    b(x-leg*.11,h+.003,line,.034,.006,1.96,court?0x79766e:grey)
    if(court&&leg===1){
     // Splayed stone skirting follows the outer wall on the return.
     b(x,h+.045,z+leg*side*1.977,run,.255,.044,0x88847b)
    }
    if(court){
     spindle(x,h,z+leg*side*.058,mid+dy*(1-(j+.5)/n)+.88)
    }
   }
   if(court&&leg===-1){
    for(const j of [0,3,6,9]){
     const dx=(j+.5)*run,y=low+.88+dx*rise/run
     b(edge-dx,y-.095,z+1.914,.035,.038,.14,steel)
     b(edge-dx,y-.046,z+1.86,.036,.12,.035,steel)
    }
   }
   if(!court){
    // Wall rail is fixed through the vertical webs, clear of the openings.
    const outer=z+leg*side*1.86
    const railEnd=leg===1?landing:low
    tube([edge,railEnd+.88,outer],[edge,railEnd+.88,leg===1?z-1.94:z+2.05])
    for(const index of [8,12,16]){
     const x=leg===1?-64.12+index*.28:-64.1+index*8.2/29
     const anchor=leg===1?z-1.94:z+2.05
     const y=mid+dy*(x-turn)/(n*run)+.88
     tube([x,y,outer],[x,y-.082,outer],.014)
     tube([x,y-.082,outer],[x,y-.082,anchor],.014)
     tube([x,y-.082,anchor+leg*.03],[x,y-.082,anchor],.04)
    }
   }else incline((edge+turn)/2,mid+dy/2+.88,z+leg*side*.058,n*run,dy,false,railMat)
   incline((edge+turn)/2,mid+dy/2+.88,z+leg*side*1.86,n*run,dy,false,metal)
   tube([-63.91,mid+.88,z+leg*side*1.86],[turn,mid+.88,z+leg*side*1.86])
  }
  if(court)for(const sign of [-1,1])for(const x of [-63.64,turn+.44,edge-.54]){
   const y=mid+sign*side*Math.max(0,x-turn)*rise/run+.85
   b(x,y,z+sign*1.93,.045,.055,.14,steel)
  }
  if(!court){
   tube([-63.91,mid+.88,z-1.86],[-63.91,mid+.88,z+1.86])
   // Centre rail returns around the newel at the half landing.
   b(turn,mid+.275,z,.064,.55,.263,stone)
   for(const h of [.64,.78,.92])b(turn,mid+h,z,.045,h===.92?.042:.024,.156,steel)
   for(const side of [-1,1]){
    const end=z+side*1.86,web=side<0?-63.28:-64.1+3*8.2/29
    tube([web,mid+.88,end],[web,mid+.796,end],.014)
    tube([web,mid+.796,end],[web,mid+.796,z+side*(side<0?1.94:2.05)],.014)
   }
   for(const d of [-8/7,0,8/7]){
    tube([-63.91,mid+.88,z+d],[-63.91,mid+.796,z+d],.014)
    tube([-63.91,mid+.796,z+d],[-64.07,mid+.796,z+d],.014)
   }
   tube([edge,low+.92,z+.068],[edge,low+.92,z+.31])
   tube([edge,low+.92,z+.31],[edge,low+.47,z+.31])
  }
  for(const [h,sign] of [[low,1],[landing,-1]]){
   if(court){
    if(h===low)continue
    // Upper guard joins the return wall at the 3F landing.
    for(const d of [.058,.29,.52])spindle(edge+d-.058,h,z+.058,h+.88)
    b(edge+.265,h+.88,z+.058,.55,.078,.082,wood)
    continue
   }
   if(h===landing)b(-58.97,h+.285,z+1,.12,.57,2,stone)
   if(h===low)continue
   for(const d of [.06,1,1.94])b(edge+.018,h+.745,z+d,.042,.36,.042,steel)
   for(const y of [.64,.78,.92])b(edge+.018,h+y,z+1,.045,y===.92?.042:.024,2.16,steel)
  }
 }
 const spindles=new InstancedMesh(spindleGeometry,railMat,timberPosts.length)
 timberPosts.forEach((m,i)=>spindles.setMatrixAt(i,m))
 scene.add(spindles)
}

// 140832 102–135. Looking east from the short flight, the glazed
// corner precedes an open sliding door, fire cabinet and a second door.
function westOffice(box,h,scene){
 const b=(x,y,z,w,t,d,c)=>box(x,h+y,z,w,t,d,c)
 const wall=0xbdbab0,frame=0xe5e3d9,glass=0x95adb3,red=0xae2829
 const front=34.43
 // 121318 81–104 and 140832 118–137. Two door crossings,
 // then a shorter rail between the western pier and the stair cheek.
 const first=-53.48,jamb=-49.8
 for(const axis of [first,jamb]){
  b(axis,1.56,31.78,.61,3.12,.62,0x9c9990)
  b(axis,.088,31.78,.67,.176,.68,0x817b72)
  for(const y of [.56,1.28,2,2.72])b(axis,y,31.78,.615,.012,.625,0x726d66)
  b(axis,2.89,33.12,.45,.43,2.96,0xaca79e)
  b(axis,.006,33.2,.48,.012,2.3,0xbdbab0)
 }
 for(const [a,end,n] of [[-55.81,first-.305,2],[first+.305,jamb-.305,3]]){
  const x=(a+end)/2,w=end-a
  b(x,.267,31.79,w,.534,.19,0x9c9990)
  b(x,.54,31.79,w,.037,.224,wall)
  b(x,.066,31.895,w,.12,.022,0x78746d)
  for(const y of [.635,.817,.999,1.181])b(x,y,31.79,w,y>1.1?.055:.032,.046,0x65578b)
  for(let j=0;j<=n;j++)b(a+.04+(w-.08)*j/n,.861,31.79,.044,.67,.047,0x65578b)
 }
 // Single finish between the stair landing and the second door.
 b(-45.77,-.003,34.25,4.74,.006,.22,0x918c85)
 b(-51.97,-.036,33.08,7.66,.072,3.06,0x918c85)
 b(-56,1.6,36.84,.14,3.2,2.12,wall)
 // 140832 108–115. High-level daylight continues around the return.
 b(-57.22,1.61,35.14,.14,3.22,1.43,wall)
 const light=new MeshBasicMaterial({color:0xfffdf0})
 function clerestory(x,z,w){
  b(x,.81,z,w,1.62,.12,wall)
  b(x,2.77,z,w,.86,.12,wall)
  const sky=new Mesh(new BoxGeometry(w,.72,.04),light)
  sky.position.set(x,h+1.98,z+.046)
  scene.add(sky)
  const count=Math.round(w/.19)
  for(let j=0;j<=count;j++)b(x-w/2+w*j/count,1.98,z-.04,.063,.72,.12,wall)
  for(const y of [1.8,1.98,2.16])b(x,y,z-.04,w,.056,.12,wall)
 }
 clerestory(-56.66,35.78,1.26)
 clerestory(-52.07,37.9,7.86)
 for(const x of [-55,-52,-49.4])b(x,2.78,36.6,1.42,.08,.18,0xfffbea)
 b(-55.56,.81,35.31,3.12,.06,.54,0x946e51)
 for(const x of [-57.03,-54.1])b(x,.39,35.31,.08,.78,.5,wall)
 for(let j=0;j<7;j++)b(-54.6+j*.072,1.01,35.23,.068,.34+(j%3)*.045,.21,[0x495763,0xa78970,frame,0x617677][j%4])
 for(const x of [-56.84,-55.54]){
  b(x,1.17,35.36,.49,.36,.08,0x333637)
  b(x,.93,35.36,.07,.2,.06,0x333637)
  b(x,.854,35.36,.27,.03,.18,0x333637)
 }
 for(const x of [-53.98,-53.72])b(x,.32,34.325,.21,.43,.04,frame)
 const clearPane=new MeshStandardMaterial({color:0xc9dedf,transparent:true,opacity:.14,roughness:.23,depthWrite:false})
 function windowBand(a,end,count){
  const w=end-a,x=(end+a)/2
  b(x,.47,front,w,.94,.16,wall)
  for(const y of [.09,.51])b(x,y,front-.082,w,.009,.01,0x726f68)
  for(let i=0;i<count;i++){
   const u=a+w*(i+.5)/count
   b(u,2.37,front,w/count,.38,.06,glass)
   if(count===8&&(i===3||i===6))continue
   const clear=new Mesh(new BoxGeometry(w/count-.05,.4,.012),clearPane)
   clear.position.set(u,h+1.98,front)
   scene.add(clear)
   b(u,1.36,front,w/count,.84,.06,0xc2d1cd)
   b(u,1.08,front-.035,w/count,.21,.015,0xacbcbb)
  }
  b(x,2.88,front,w,.64,.16,wall)
  for(let j=0;j<=count;j++)b(a+w*j/count,1.75,front-.066,.05,1.62,.08,frame)
  for(const y of [.94,2.18,2.56])b(x,y,front-.07,w,.052,.105,frame)
  b(x,.92,front-.11,w,.052,.18,frame)
 }
 b(-57.08,1.61,front,.42,3.22,.18,wall)
 for(const y of [.09,.51,.93,1.35,1.77,2.19,2.61])b(-57.08,y,front-.093,.42,.008,.008,0x726f68)
 // Bright stone strip across the full width of the recess.
 b(-58.09,.008,34.36,1.6,.016,.23,0xc9c2b2)
 windowBand(-56.87,-53.48,8)
 windowBand(-49.43,-48.14,2)
 // 140832 132–139: just beyond the second jamb.
 b(-49.615,1.6,front,.37,3.2,.18,wall)
 b(-49.59,.836,34.326,.32,.143,.032,0xe6e0c3)
 for(let j=0;j<4;j++)b(-49.7+j*.07,.836,34.304,.04,.068,.02,0x55534e)
 const tank=new Mesh(new CylinderGeometry(.087,.097,.505,20),new MeshStandardMaterial({color:red}))
 tank.position.set(-49.39,h+.297,34.2)
 scene.add(tank)
 b(-49.39,.058,34.2,.197,.062,.197,0x353431)
 b(-49.39,.354,34.107,.129,.181,.014,frame)
 b(-49.39,.566,34.2,.064,.113,.071,0x303330)
 b(-49.39,.636,34.2,.175,.032,.058,0x303330)
 for(const [a,end] of [[first,-52.16],[-51.08,jamb]]){
  b((a+end)/2,2.86,front,end-a,.68,.15,wall)
  for(const x of [a,end])b(x,1.26,front,.065,2.52,.15,frame)
  b(a+.23,1.24,front,.42,2.48,.065,glass)
  for(const y of [.04,.93,2.44])b(a+.23,y,front-.05,.45,.07,.06,frame)
  b(a+.44,1.24,front-.04,.051,2.48,.07,frame)
 }
 // Poster on the parked leaf, clear of the open part of the door.
 b(-50.85,1.71,front-.05,.382,.83,.014,0xf4eee4)
 b(-50.85,1.89,front-.061,.304,.386,.009,0xb25350)
 b(-50.85,1.42,front-.061,.302,.078,.009,0xe5ad51)
 b(-51.62,1.61,front,1.08,3.22,.17,wall)
 b(-51.62,1.14,34.22,.75,1.66,.23,0xe4decb)
 function bell(x,y,z,r,side=false){
  const m=new Mesh(new CylinderGeometry(r,r,.056,20),new MeshStandardMaterial({color:red}))
  m.position.set(x,h+y,z)
  if(side)m.rotation.z=-Math.PI/2
  else m.rotation.x=Math.PI/2
  scene.add(m)
 }
 b(-51.62,1.13,34.098,.7,1.59,.02,0x837c70)
 b(-51.62,.963,34.08,.67,1.23,.02,frame)
 b(-51.62,1.76,34.08,.67,.31,.02,0xeedfb8)
 bell(-51.8,1.74,34.05,.067)
 bell(-51.46,1.74,34.05,.11)
 b(-51.19,2.22,34.21,.049,1.86,.053,red)
 b(-51.19,1.29,34.29,.049,.055,.2,red)
 b(-58.857,1.18,35.275,.17,1.65,.71,frame)
 b(-58.766,1.58,35.275,.022,.018,.71,0x766c61)
 for(const z of [35.12,35.43])bell(-58.75,1.76,z,.082,true)
 b(-58.87,2.12,34.86,.07,.07,.76,red)
 for(const z of [34.934,35.616])b(-58.764,1.123,z,.026,1.49,.017,0x817b70)
 b(-58.746,1.18,35.575,.046,.168,.032,0x52514d)
 b(-58.753,1.38,35.275,.016,.139,.4,red)
 b(-58.753,1.092,35.275,.016,.375,.37,0xd0cec7)
 for(const z of [35.17,35.35])for(let i=0;i<4;i++)
  b(-58.741,1.205-i*.069,z,.012,.023,.125,0x585653)
 for(const y of [.26,1.19,2.31])b(-58.87,y,34.48,.137,.054,.14,0x676460)
 b(-58.87,.66,34.48,.102,.22,.102,frame)
 const cylinder=new Mesh(new CylinderGeometry(.083,.093,.56,18),tank.material)
 cylinder.position.set(-57.48,h+.32,35.51)
 scene.add(cylinder)
 b(-57.48,.038,35.51,.19,.076,.19,0x323535)
 b(-57.57,.34,35.51,.012,.19,.082,frame)
 b(-57.48,.613,35.51,.05,.068,.051,0x403f3e)
 b(-57.48,.653,35.51,.15,.08,.06,0x363433)

 b(-52.07,.014,36.2,7.86,.02,3.42,0xb5ae9c)
 for(const x of [-53.2,-51.55,-50]){
  b(x,.74,36.43,1.44,.08,.72,0x936548)
  for(const dx of [-.65,.65])b(x+dx,.35,36.43,.06,.7,.6,0x525456)
  b(x,1.05,36.53,.65,.44,.065,0x404749)
 }
}
