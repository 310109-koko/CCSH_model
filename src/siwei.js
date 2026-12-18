import * as T from 'three'
// 140832, frames 149–155. Coordinates and plaque artwork are estimates.
const cx=-38.55,lip=-23.6
const radii=i=>[3.95-i*.29,1.55-i*.29]
export const siweiCut=[cx-10.4,cx+11.1,-.02,11.19,-27.8,-21.86]
export function siweiHeight(x,z){
 if(z< -27.65||z>lip+1.55||Math.abs(x-cx)>4)return 0
 for(let i=2;i>=0;i--){
  const [a,b]=radii(i)
  if(((x-cx)/a)**2+(Math.max(0,z-lip)/b)**2<=1)return (i+1)*.14
 }
 return 0
}
export function siwei(box,block,scene,grade){
 const stone=0xb5b1a7,cream=0xe3e1d7,steel=0x454650
 const b=(x,y,z,w,h,d,c)=>box(cx+x,y,z,w,h,d,c)
 function mesh(g,x,y,z,color){
  const m=new T.Mesh(g,new T.MeshStandardMaterial({color}))
  m.position.set(cx+x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m)
  return m
 }
 function panel(w,h,y,z,draw){
  const c=document.createElement('canvas');c.width=768;c.height=512
  draw(c.getContext('2d'))
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  const m=mesh(new T.PlaneGeometry(w,h),0,y,z,0xffffff)
  m.material.map=t;m.material.transparent=true
 }
 // Stop before the textured north apron.
 b(1,.002,-23.45,21.9,.02,2.9,0xaaa59c)
 // The recessed entrance is framed by two piers and a landing.
 b(0,5.53,-27.72,21.45,11.1,.15,0x686560)
 // Recess depth is provisional. Keep the shaded return behind the piers.
 b(0,1.76,-27.61,5.94,3.5,.12,0x373b3b)
 for(const dir of [-1,1]){
  b(dir*2.55,1.8,-27.1,.72,2.84,1.02,0x747674)
  b(dir*2.15,1.8,-26.56,.09,2.84,.1,steel)
  b(dir*2.88,.54,-25.19,.12,.24,3.17,steel)
 }
 b(0,3.05,-26.6,4.35,.34,.23,0x646767)
 b(0,2.78,-27.46,4.24,.08,.15,steel)
 b(0,.46,-26.51,4.36,.08,.22,steel)
 b(0,.21,-25.625,6.74,.42,4.05,stone)
 for(let i=0;i<3;i++){
  const [a,d]=radii(i),s=new T.Shape()
  s.moveTo(-a,0);s.absellipse(0,0,a,d,Math.PI,2*Math.PI,false);s.closePath()
  const step=mesh(new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false}),0,.14*i,lip,0x575858)
  step.rotation.x=-Math.PI/2
  const surface=mesh(new T.ShapeGeometry(s),0,.14*(i+1)+.002,lip,stone)
  surface.rotation.x=-Math.PI/2
  if(i===2){
   const edge=new T.Shape()
   edge.moveTo(-a,0)
   edge.absellipse(0,0,a,d,Math.PI,2*Math.PI,false)
   edge.absellipse(0,0,a-.09,d-.09,2*Math.PI,Math.PI,true)
   edge.closePath()
   mesh(new T.ShapeGeometry(edge),0,.426,lip,0xe6bb62).rotation.x=-Math.PI/2
  }
 }
 for(const dir of [-1,1]){
  b(dir*3.13,2.32,-25.6,.4,4.64,4.13,stone)
  block(cx+dir*3.13,-25.6,.4,4.13)
  b(dir*3.18,7.94,-24.42,.37,6.5,.48,0xc59882)
 }
 b(0,4.04,-25.6,6.65,1.48,4.16,stone)
 b(0,5.89,-25.17,6.17,2.26,.16,cream)
 b(0,5.39,-25.06,2.06,1.21,.12,0x515052)
 for(const x of [-1,0,1])b(x,5.39,-24.96,.05,1.22,.04,stone)
 b(0,8.65,-24.67,6.17,4.6,.42,steel)
 panel(6,4.26,8.73,-24.44,c=>{
  c.fillStyle='#31736d';c.fillRect(0,0,768,512)
  c.fillStyle='#ecdfbd';c.beginPath();c.arc(309,171,182,0,Math.PI*2);c.fill()
  c.fillStyle='#d6a553'
  for(const p of ['M382 217 Q640 16 768 38 L768 117 Q621 62 382 237','M409 243 Q658 92 768 170 L768 238 Q659 146 409 261','M461 262 Q717 169 755 425 L620 510 L493 510 Q665 393 461 262','M6 141 Q122 260 191 275 Q139 242 175 108 Q195 51 130 50 Q248 -9 237 124 Q228 248 328 198 Q410 75 561 28 Q474 98 437 192 Q370 350 213 299 Q90 271 6 141']){
   const path=new Path2D(p);c.fill(path);c.strokeStyle='#f4dfaa';c.lineWidth=5;c.stroke(path)
  }
  c.fillStyle='#fff5cd'
  for(let i=0;i<6;i++)for(let j=0;j<6-i;j++){c.beginPath();c.arc(320+25*i+19*j,186-20*i+12*j,6,0,7);c.fill()}
 })
 panel(5.82,1.1,4.08,-23.51,c=>{
  c.fillStyle='#513820';c.textAlign='center';c.textBaseline='middle'
  c.scale(1,3.3);c.font='bold 104px serif';c.fillText('四　維　樓',384,80)
 })
 for(const [x,w] of [[-6.85,7.1],[7.2,7.8]]){
  b(x,5.5,-25.12,w,11,.24,cream)
  for(const y of [1.8,5.6,9.2]){
   b(x,y,-24.96,w-.45,1.21,.1,0x50585b)
   for(let j=0;j<7;j++)b(x+(j-3)*.95,y,-24.87,.073,1.21,.07,cream)
  }
 }
 // Exterior flight descending east from the raised landing.
 for(let i=0;i<24;i++){
  const x=3.32+(i+.5)*.278,y=(24-i)*.198
  b(x,y-.13,-23.61,.278,.26,1.92,stone)
  if(i%3===0)b(x,y+.42,-22.72,.046,.89,.046,steel)
 }
 for(const h of [-.36,.24,.52,.85]){
  const m=mesh(new T.BoxGeometry(8.2,h<0?.89:.052,h<0?1.95:.052),6.65,2.47+h,h<0?-23.61:-22.72,h<0?stone:steel)
  m.rotation.z=-Math.atan2(.198,.278)
 }
 block(cx+6.7,-23.61,6.76,1.96)
 b(-1,11.15,-24.45,19.5,1.02,1.26,0xc4987c)
 // Close the ends under the sloping roof.
 for(let i=0;i<32;i++){
  const rise=(i+.5)*.065
  b(-1,11.22+rise/2,-24.44-i*.2,19.31,rise+.4,.2,0xb6bb90)
 }
 const slope=.32
 mesh(new T.BoxGeometry(19.4,.18,6.8),-1,12.47,-27.6,0xb6bb90).rotation.x=slope
 for(let i=0;i<10;i++)mesh(new T.BoxGeometry(1.78,.09,2.85),-9.28+i*1.84,13.02,-28.79,0x4f5672).rotation.x=slope
}
