// Local model metres. The strips overlap so a walk can continue through both bridge ends.
export function galleryFree(x,z,wings){
 if(x> -9.12&&x<11.24&&z>45.97&&z<47.93)return true
 if(x> -9.12&&x<.99&&z>43.42&&z<48)return true
 if(z>30.56&&z<47.6&&(x> -9.12&&x< -7.98||x>9.8&&x<11.2))return true
 if(x<=-69||x>=40)return false
 if(x< -10.6)return Math.abs(z-wings.west.aisle)<.44
 if(x< -1.3)return z>30.34&&z<33.7
 if(x<12.48)return z>29.9&&z<33.95
 return Math.abs(z-wings.east.aisle)<.44
}

export function galleryDetails(box,gate,wings){
 const stone=0x9c9990,purple=0x65578b,steel=0xb1b6bb
 for(let k=1;k<=4;k++){
  const y=k*3.7
  function b(x,h,z,w,t,d,c){box(x,y+h,z,w,t,d,c)}
  // Health Road side: lift opens south, the bridge crosses the entrance.
  b(-4.02,-.12,45.9,11.18,.24,5.6,0x585b61)
  b(-8.79,-.12,37.74,2.22,.24,13.94,0x585b61)
  b(10.5,-.1,39.6,2.72,.2,17.4,0x585b61)
  b(6.78,-.09,47,10.44,.18,3.21,0x928e85)
  for(const z of [45.43,48.51]){
   for(let n=0;n<5;n++)b(5.54,.29+n*.22,z,7.88,.049,.065,purple)
   for(let n=0;n<8;n++)b(1.62+n*1.11,.61,z,.065,1.22,.072,purple)
  }
  for(const x of [-9.79,-7.67,9.41,11.81]){
   const openEnd=x===-9.79||x===11.81
   for(let n=0;n<5;n++)b(x,.26+n*.22,openEnd?39.95:38.96,.068,.048,openEnd?11.16:13.14,purple)
   for(let n=openEnd?2:0;n<12;n++)b(x,.59,32.51+n*1.16,.064,1.18,.062,purple)
  }
  b(-4.23,.53,48.41,11.39,1.06,.16,stone)
  b(-4.23,1.14,48.41,11.39,.06,.072,steel)
  // Court-side landing.
  b(-6,-.095,31.74,9.1,.19,4.38,0x585b61)
  // Mesh, two guardrails, kick plates, and contrasting surface at the steel bridge.
  b(gate+3.3,-.105,31.94,14.1,.21,4.88,0x928e85)
  for(const z of [29.58]){
   b(gate+3.3,.095,z,14.1,.19,.12,purple)
   for(let i=0;i<=12;i++)b(gate-3.7+i*1.17,.61,z,.058,1.22,.07,purple)
   for(let i=0;i<5;i++)b(gate+3.3,.32+i*.22,z,14.1,.048,.069,purple)
   for(let i=0;i<4;i++)b(gate-3.57+i*4.57,1.75,z,.1,3.5,.11,purple)
  }
  for(const x of [-1.66,11.86])b(x,.008,31.17,.15,.018,3,steel)
  // Corridor sinks, taps, extinguisher cabinets and contrasting floor strips.
  for(const x of [-45,-21,21,35]){
   const z=(x<0?wings.west:wings.east).north+.17
   if(k===1||k===3){
    b(x-1.14,.2,z,.44,.4,.42,0x955639)
    for(let i=0;i<6;i++)b(x-1.14+Math.sin(i)*.16,.47+i*.043,z+Math.cos(i)*.14,.15,.25,.14,i%2?0x467248:0x638d45)
   }
   b(x,.81,z,1.62,.14,.63,stone)
   b(x,.89,z,1.45,.035,.46,0x4b5150)
   b(x,1.1,z-.29,1.62,.54,.1,stone)
   for(const s of [-1,1]){
    b(x+s*.73,.4,z,.11,.8,.6,stone)
    b(x+s*.4,1.21,z-.15,.043,.045,.26,steel)
    b(x+s*.4,1.17,z-.03,.044,.105,.044,steel)
   }
   b(x+1.65,.019,z+1.12,.27,.02,2.32,0xbdbab0)
   b(x+2.24,.72,z+2.17,.47,1.16,.19,0xd5d1c1)
   b(x+2.24,1.02,z+2.06,.12,.12,.04,0xae3926)
  }
 }
}
