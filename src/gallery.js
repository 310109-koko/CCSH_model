// Local model metres. The strips overlap so a walk can continue through both bridge ends.
export function galleryFree(x,z){
 if(x<=-69||x>=40)return false
 if(x< -10.6)return z>29.98&&z<30.83
 if(x< -1.3)return z>30.34&&z<31.92
 if(x<12.48)return z>29.9&&z<32.26
 return z>30.28&&z<31.16
}

export function galleryDetails(box,gate){
 const stone=0x9c9990,purple=0x65578b,steel=0xb1b6bb
 for(let k=1;k<=4;k++){
  const y=k*3.7
  function b(x,h,z,w,t,d,c){box(x,y+h,z,w,t,d,c)}
  // Elevator hall and the dark tile landing in the 4F and B1 walks.
  b(-6,-.095,31.17,9.1,.19,3.24,0x585b61)
  b(-5.65,1.71,32.8,3.46,3.43,.42,stone)
  b(-9.95,1.71,32.8,1.02,3.43,.42,stone)
  b(-2.15,1.71,32.8,.72,3.43,.42,stone)
  b(-6,3.33,34.65,8.8,.24,4.5,stone)
  b(-6,1.64,36.72,8.8,3.34,.18,stone)
  for(let j=0;j<10;j++){
   b(-8.4,.085+j*.17,32.68+j*.305,2,.17,.31,0xbdbab0)
   b(-8.4,.158+j*.17,32.55+j*.305,2,.019,.042,0x585b61)
   b(-2.93,.08+j*.17,35.43-j*.305,1.93,.17,.31,0x908b82)
  }
  for(let j=0;j<9;j++)b(-2.9,.25+j*.33,36.52,1.96,.13,.18,0xc7c3ba)
  for(let j=0;j<7;j++)b(-3.83+j*.31,1.59,36.52,.12,3.18,.18,0xc7c3ba)
  b(-2.9,1.59,36.65,1.96,3.18,.05,0x525457)
  for(const x of [-9.28,-7.52]){
   for(let j=0;j<10;j++)b(x,.97+j*.17,32.68+j*.305,.05,.062,.34,steel)
   for(const j of [0,4,9])b(x,.58+j*.17,32.68+j*.305,.046,.85,.046,steel)
  }
  for(const s of [-1,1]){
   b(-5.64+s*.38,1.12,32.53,.744,2.24,.09,0x209abb)
   b(-5.64+s*.27,1.53,32.477,.207,1,.02,0x19393e)
   b(-5.64+s*.84,1.18,32.52,.14,2.36,.22,0x74797b)
  }
  b(-5.64,2.3,32.5,1.8,.14,.2,0x74797b)
  b(-4.53,1.27,32.53,.14,.48,.12,steel)
  b(-4.53,1.28,32.46,.07,.07,.03,0xeae7da)
  b(-6.96,1.66,32.54,.5,.78,.08,0x4a4577)
  for(let i=0;i<5;i++)b(-6.96,1.89-i*.1,32.49,.35,.016,.017,0xc6c1de)
  for(let i=0;i<6;i++)b(-7.11,.3+i*.49,32.58,.44,.018,.02,0x77746d)
  b(-4.25,1.65,32.55,.17,.21,.09,0x515254)
  const glyph=['','bc','abged','abgcd','fgbc'][k]
  for(const [segment,x,h] of [['a',0,1],['g',0,0],['d',0,-1],['b',1,.5],['c',1,-.5],['f',-1,.5],['e',-1,-.5]]){
   if(glyph.includes(segment))b(-4.25+x*.04,1.65+h*.073,32.495,x?.012:.09,x?.076:.012,.012,0xeeeecc)
  }
  // Mesh, two guardrails, kick plates, and contrasting surface at the steel bridge.
  b(gate+3.3,-.01,31.19,14.1,.025,3.33,0x928e85)
  for(const z of [29.58,32.76]){
   b(gate+3.3,.095,z,14.1,.19,.12,purple)
   for(let i=0;i<=12;i++)b(gate-3.7+i*1.17,.61,z,.058,1.22,.07,purple)
   for(let i=0;i<5;i++)b(gate+3.3,.32+i*.22,z,14.1,.048,.069,purple)
   for(let i=0;i<4;i++)b(gate-3.57+i*4.57,1.75,z,.1,3.5,.11,purple)
  }
  for(const x of [-1.66,11.86])b(x,.008,31.17,.15,.018,3,steel)
  // Corridor sinks, taps, extinguisher cabinets and contrasting floor strips.
  for(const x of [-45,-21,21,35]){
   const z=x<0?29.22:29.59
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
