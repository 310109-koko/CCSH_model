import {aggregate} from './finishes.js'
import * as T from 'three'

// B1 and B2 are placed below the campus relative to the lift.
export function garage(){
 const room=new T.Group(), cube=new T.BoxGeometry(), tube=new T.CylinderGeometry(1,1,1,16)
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
 for(const s of [-1,1]){
  part(8*s,3,0,.2,6.14,26,white)
  part(0,3,13*s,16,6.14,.2,white)
 }
 for(let k=-2;k<=2;k++){
  const z=5*k
  if(k< -1)continue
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
  if(i>=-3)part(6.5,3.11,i,2.8,.018,.045,white)
  if(i%3===0||i< -3)continue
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

 return room
}
