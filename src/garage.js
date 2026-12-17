import {aggregate} from './finishes.js'
import * as T from 'three'

// Local cross-section only. Measurements and stall count are illustrative.
// Walk from z=-6 to -9 and turn left across the intermediate landing.
export const stairRise=z=>Math.max(0,Math.min(10,Math.ceil((-6-z)/.3)))*.15
export function garage(){
 const room=new T.Scene(), cube=new T.BoxGeometry(), tube=new T.CylinderGeometry(1,1,1,16)
 const wheel=tube.clone().rotateX(Math.PI/2)
 const concrete=new T.BoxGeometry()
 const groups=new Map()
 function part(x,y,z,w,h,d,c,shape=cube,rz=0){
  if(shape===cube&&[0x888783,0x908b82,0x696355,0xe6e2db].includes(c))shape=concrete
  const matrix=new T.Matrix4().makeRotationZ(rz).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  if(!groups.has(shape))groups.set(shape,[])
  groups.get(shape).push([matrix,c])
 }
 const gray=0x888783,white=0xe6e2db,red=0xa43622,rail=0x604554
 part(0,-.12,0,16,.24,26,gray)
 part(4,2.97,0,8,.26,26,gray)
 part(0,6.33,3.5,16,.28,19,white)
 part(0,8.1,-9.5,16,.28,7,white)
 part(0,7.1,-6,16,1.95,.22,white)
 for(const s of [-1,1])part(8*s,7,-9.5,.2,2.3,7,white)
 part(0,7,-13,16,2.3,.2,white)
 for(let i=0;i<10;i++){
  const z=-6.15-i*.3,h=stairRise(z)
  part(2.55,3.1+h/2,z,4.2,h,.3,0x908b82)
  part(2.55,3.1+h,z+.12,4.2,.012,.032,0x4e4942)
 }
 part(2.55,3.85,-10.92,4.2,1.5,3.84,gray)
 for(const x of [2.49,4.22]){
  part(x,4.05,-7.5,.16,4.1,3,white)
  const bar=new T.Mesh(new T.CylinderGeometry(.036,.036,3.36,10),new T.MeshStandardMaterial({color:0x88898b}))
  bar.position.set(x+(x<3?.17:-.17),4.8,-7.5)
  bar.rotation.x=-Math.atan2(3,1.5);room.add(bar)
 }
 part(2.55,6.25,-12.75,4.25,3.3,.1,0xc4d6d8)
 // Blue lift beside the stair opening, seen at the start of the B1 clip.
 part(1.31,4.65,-5.88,2.3,3.1,.19,white)
 part(5.98,4.65,-5.88,3.82,3.1,.19,white)
 part(2.49,4.65,-7.54,.17,3.1,3.27,white)
 part(3.29,5.91,-5.88,1.85,.58,.19,white)
 part(4.22,4.65,-7.54,.17,3.1,3.27,white)
 part(1.02,4.69,-5.73,.2,.25,.07,0x555658)
 for(const s of [-1,1]){
  part(1.36+s*.4,4.23,-5.76,.776,2.26,.1,0x209abb)
  part(1.36+s*.3,4.59,-5.699,.21,1,.026,0x152f39)
  part(1.36+s*.86,4.27,-5.73,.1,2.34,.14,0x777d80)
 }
 part(1.36,5.39,-5.72,1.8,.12,.16,0x777d80)
 part(2.38,4.38,-5.73,.13,.48,.12,0x696966)
 // B1 frames 20–32: solid lower return, ventilation openings above.
 part(2.55,5.24,-12.51,4.25,1.32,.2,white)
 for(let i=0;i<=17;i++)part(.425+i*.25,6.89,-12.6,.106,2.06,.28,0x696355)
 for(let i=0;i<=8;i++)part(2.55,5.9+i*.25,-12.6,4.36,.11,.28,0x696355)
 for(let i=0;i<4;i++){
  part(.48,4.86+i*.24,-10.8,.055,.066,3.65,0x65568b)
  part(.48,5.1,-9.05-i*1.17,.065,1.08,.065,0x65568b)
 }
 // Recessed, cool daylight visible through the screen.
 const day=new T.Mesh(new T.PlaneGeometry(4.2,3.28),new T.MeshBasicMaterial({color:0xb2c6cc}))
 day.position.set(2.55,6.25,-12.69);room.add(day)
 for(let i=0;i<10;i++){
  const z=-6.15-i*.3
  part(2.55,3.1+stairRise(z)-.025,z+.152,4.15,.035,.012,0x504c46)
 }
 const windowLight=new T.PointLight(0xe3f3ff,4,7)
 windowLight.position.set(2.6,6.2,-11.2);room.add(windowLight)
 for(const s of [-1,1]){
  part(8*s,3,0,.2,6.6,26,white)
  part(0,3,13*s,16,6.6,.2,white)
 }
 for(let k=-2;k<=2;k++){
  const z=5*k
  if(k===-2)continue
  part(0,5.98,z,16,.42,.38,white)
  part(.22,3,z,.45,6.1,.45,white)
  part(.21,3.45,z,.48,.18,.46,gray)
  for(const x of [-3,3]){
   part(x,5.69,z,.22,.075,2.2,0xffffff)
   const light=new T.PointLight(0xf7f8ff,8,8)
   light.position.set(x,5.47,z);room.add(light)
  }
  part(0,5.45,z+.5,.074,15.8,.074,red,tube,Math.PI/2)
 }
 for(let i=0;i<4;i++){
  part(.12,3.32+i*.23,0,.055,.055,26,rail)
  const pipe=new T.Mesh(new T.CylinderGeometry(.068,.068,18,12),new T.MeshStandardMaterial({color:[red,0xd5b149,gray,red][i]}))
  pipe.rotation.x=Math.PI/2;pipe.position.set(1+i*.32,5.68,4);room.add(pipe)
 }
 part(.12,4.09,0,.105,.105,26,0xdc6228)
 for(let i=-12;i<=12;i++)part(.12,3.6,i,.065,1,.065,rail)
 for(let i=-10;i<=10;i++){
  part(6.5,3.11,i,2.8,.018,.045,white)
  if(i%3===0||i===-7||i===-5)continue
  const z=i+.5
  part(6.4,3.57,z,1.48,.4,.53,i%2?0x393b48:0x80524c)
  part(6.7,3.83,z,.85,.14,.48,0x27282a)
  part(5.84,3.97,z,.18,.64,.44,0x3b4146)
  part(5.84,4.26,z,.09,.08,.76,0x252525)
  for(const x of [5.76,7.04])part(x,3.36,z,.26,.26,.15,0x25272a,wheel)
 }
 for(let i=-4;i<=4;i++){
  const z=i*2.65
  part(-5.4,.014,z+1.3,5,.02,.065,white)
  if(i%3===0)continue
  const c=i%2?0xa9b0b2:0x575f67
  part(-5.44,.65,z,4.35,.72,1.83,c)
  part(-5.6,1.18,z,2.58,.53,1.69,0x344149)
  part(-5.6,1.47,z,2.58,.08,1.72,c)
  for(const s of [-1,1]){
   part(-3.25,.76,z+s*.64,.07,.19,.39,white)
   for(const x of [-6.8,-4.12])part(x,.31,z+s*.81,.32,.32,.26,0x222326,wheel)
  }
 }
 for(const [geometry,items] of groups){
  const mesh=new T.InstancedMesh(geometry,geometry===concrete?aggregate():new T.MeshStandardMaterial(),items.length)
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
  room.add(mesh)
 }
 room.add(new T.HemisphereLight(0xf2f6ff,0xc5b7a7,.88))
 return room
}
