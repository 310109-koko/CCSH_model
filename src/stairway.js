// The deck numbers are internal: -1 B1, 0 ground, 1 second floor, etc.
// Both meshes and collision heights use these same dimensions.
export const decks=[-3.1,0,3.7,7.4,11.1]
export const floorY=k=>decks[k+1]
export const floorName=k=>k<0?'B1':(k+1)+'F'
const count=10,run=3,depth=run/count,back=4.75
export const span=2.72
export const levels=[-1,0,1,2]

// In stair coordinates u is positive to the right when facing the lift.
// d is positive from the lift doors into the stairwell.
export function tread(k,u,d){
 const base=floorY(k),rise=(floorY(k+1)-base)/(count*2)
 const n=Math.min(count,Math.max(0,Math.ceil(d/depth)))
 return base+(u>0?n:count*2-n)*rise
}
export function stairStep(k,active,u,d){
 if(d<0){
  if(active===null)return null
  return {deck:active+(u<0?1:0),active:null}
 }
 if(d>back-.26||Math.abs(u)>span+.69)return false
 if(d<run+.25&&Math.abs(u)<span-.69)return false
 if(active===null){
  const next=k-(u<0?1:0)
  if(!levels.includes(next))return false
  return {deck:k,active:next}
 }
 return {deck:k,active}
}

export function flights(put){
 const grey=0x9c9990,metal=0xb1b6bb
 for(const k of levels){
  const base=floorY(k),top=floorY(k+1),half=(top+base)/2
  const rise=(top-base)/(count*2)
  put(0,half-.1,(run+back)/2,7.5,.2,back-run,grey)
  for(const side of [-1,1]){
   const u=side*span
   for(let i=0;i<count;i++){
    const d=(i+.5)*depth,h=tread(k,u,d)
    put(u,h-.11,d,2.02,.22,depth,0xbdbab0)
    put(u,h+.002,d-side*.117,2,.009,.037,0x585b61)
    for(const edge of [-.92,.92]){
     if(i%3===0)put(u+edge,h+.46,d,.042,.92,.042,metal)
     for(let j=0;j<4;j++)put(u+edge,h+.9+side*(j-1.5)*rise/4,d+(j-1.5)*depth/4,.055,.073,depth/4+.005,metal)
    }
   }
  }
  // Guard the inside gap across the lift shaft.
  for(let i=-3;i<=3;i++)put(i*.54,half+.49,run,.048,.98,.056,metal)
  for(const y of [.32,.62,1])put(0,half+y,run,3.4,.055,.06,metal)
  for(let i=0;i<10;i++)put(0,base+.15+i*.34,back,7.54,.12,.18,grey)
  for(let i=-11;i<=11;i++)put(i*.33,(base+top)/2,back,.12,top-base,.18,grey)
 }
}

export function lift(put){
 const stone=0x9c9990
 for(const k of [-1,0,1,2,3]){
  const base=floorY(k),h=(floorY(k+1)??14.8)-base
  const b=(u,y,d,w,t,l,c)=>put(u,base+y,d,w,t,l,c)
  b(0,h/2,1.53,3.42,h,2.92,stone)
  for(const side of [-1,1]){
   b(side*.38,1.12,.006,.744,2.24,.09,0x209abb)
   b(side*.27,1.53,-.043,.207,1,.02,0x19393e)
   b(side*.84,1.18,-.005,.14,2.36,.14,0x74797b)
   b(side*3.78,h/2,2.39,.12,h,4.78,stone)
   b(side*2.72,h-.22,.09,2.06,.44,.18,stone)
  }
  b(0,2.3,-.005,1.8,.14,.16,0x74797b)
  b(.99,1.27,-.025,.14,.48,.12,0xb1b6bb)
  b(.99,1.28,-.09,.07,.07,.03,0xeae7da)
  b(-1.26,1.66,-.02,.47,.78,.08,0x4a4577)
  for(let i=0;i<5;i++)b(-1.26,1.89-i*.1,-.067,.35,.016,.017,0xc6c1de)
  b(1.31,1.65,-.01,.26,.34,.09,0x515254)
  const glyph=['cdefg','bc','abged','abgcd','fgbc'][k+1]
  for(const [seg,x,y] of [['a',0,1],['g',0,0],['d',0,-1],['b',1,.5],['c',1,-.5],['f',-1,.5],['e',-1,-.5]]){
   if(glyph.includes(seg))b(1.31+x*.068,1.65+y*.118,-.062,x?.02:.14,x?.12:.02,.012,0xeeeecc)
  }
  if(k===-1||k===3)b(k===3?2.72:-2.72,h/2,.1,2.06,h,.18,stone)
 }
}

// Transform between the elevator-centred plan and the campus axes.
export const coreX=-3.56,coreZ=43.1
export function installCore(box,scene,garage){
 const put=(u,h,d,w,t,l,c)=>box(coreX+u,h,coreZ-d,w,t,l,c)
 flights(put)
 lift(put)
 const parking=garage()
 parking.rotation.y=0
 parking.position.set(coreX-4,-6.2,coreZ+6)
 scene.add(parking)
 // Basement retaining wall and open-work rear wall.
 put(0,-1.59,back+.11,7.7,3.16,.12,0xbdbab0)
 put(0,12.76,back,7.6,3.6,.18,0x9c9990)
 put(0,14.6,2.38,7.68,.22,4.84,0x9c9990)
 for(let i=-1;i<3;i++){
  const y=(floorY(i)+floorY(i+1))/2
  put(0,y+1.58,back-.18,1.38,.08,.09,0xfff7dd)
 }
}

// Cut only horizontal slabs crossing the stairwell. The ground and garage
// remain in one scene; no scene swap or teleport at a landing.
export function slab(box,x,y,z,w,h,d,color){
 const l=x-w/2,r=x+w/2,n=z-d/2,s=z+d/2
 const a=Math.max(l,coreX-3.76),b=Math.min(r,coreX+3.76)
 const c=Math.max(n,coreZ-back),e=Math.min(s,coreZ)
 if(a>=b||c>=e)return box(x,y,z,w,h,d,color)
 if(l<a)box((l+a)/2,y,z,a-l,h,d,color)
 if(b<r)box((b+r)/2,y,z,r-b,h,d,color)
 if(n<c)box((a+b)/2,y,(c+n)/2,b-a,h,c-n,color)
 if(e<s)box((a+b)/2,y,(e+s)/2,b-a,h,s-e,color)
}
