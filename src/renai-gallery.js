// 100912 frames 120–319, 164050 00:59–01:07. Observed bay order,
// estimated spacing. Positive z goes south, the court is to the west.
const sinks=[-5.6,22.65]
const tables=[-5.6,22.65,28.87]
export function renaiObstacle(x,z){
 if(x<46||x>48.2)return false
 if(x<46.94&&sinks.some(s=>Math.abs(z-s)<1.39))return true
 if(x>47.32&&tables.some(s=>Math.abs(z-s)<1.41))return true
 if(x>47.35&&Math.abs(z-14.2)<.62)return true
 return false
}
export function renaiGallery(box,y){
 const tile=0xe3dfd2,grout=0x77766f,metal=0xbfc2bc,black=0x383637,stone=0x9c9990
 const b=(x,h,z,w,t,d,c)=>box(x,y+h,z,w,t,d,c)
 // Keep the line of the windows recessed behind the piers.
 const bays=15,depth=53.45/bays
 for(let i=0;i<bays;i++){
  const z=-25.45+(i+.5)*depth
  b(48.18,1.37,z,.18,2.74,depth,tile)
  b(48,.06,z,.22,.12,depth,black)
  b(48.032,1.65,z,.1,1.35,depth-.34,0x526160)
  b(47.97,.96,z,.28,.062,depth-.34,tile)
  for(let j=0;j<5;j++)b(47.96,1.65,z+(j-2)*(depth-.34)/4,.065,1.36,.042,metal)
  for(const h of [1,2.03,2.31])b(47.95,h,z,.06,.04,depth-.34,metal)
  for(let j=1;j<=9;j++)b(48.083,.115+j*.086,z,.017,.009,depth,grout)
  for(let j=-5;j<=5;j++)b(48.081,.51,z+j*.316,.019,.81,.01,grout)
  const p=z-depth/2
  b(47.95,1.37,p,.45,2.74,.39,tile)
  b(47.95,.062,p,.47,.124,.41,black)
  for(let j=1;j<=7;j++)b(47.718,.12+j*.35,p,.016,.009,.4,grout)
  for(let j=-2;j<=2;j++)b(47.718,1.42,p+j*.074,.016,2.56,.009,grout)
  for(const s of [-1,1])for(let j=0;j<6;j++)b(47.76+j*.075,1.42,p+s*.198,.009,2.56,.01,grout)
  b(47.08,2.64,p,2.19,.28,.32,tile)
  b(47.11,2.74,z,.19,.065,1.12,0xfffbed)
  if(i===2||i===13){
   b(47.69,.4,p,.12,.56,.16,0xaf3431)
   b(47.69,.57,p,.13,.13,.17,black)
   b(47.706,1.47,p,.028,.42,.15,0xb13230)
  }
 }
 // Court edge. The two troughs interrupt the upper rails.
 for(const [a,c] of [[-25.45,sinks[0]-1.06],[sinks[0]+1.06,sinks[1]-1.06],[sinks[1]+1.06,28.1]]){
  const z=(a+c)/2,d=c-a
  b(46.05,.36,z,.16,.72,d,tile)
  for(let j=1;j<9;j++)b(46.136,j*.083,z,.015,.008,d,grout)
  for(let p=a+.16;p<c;p+=.34)b(46.136,.36,p,.015,.72,.009,grout)
  for(const h of [.87,1.17])b(46.05,h,z,.053,.05,d,metal)
  const n=Math.ceil(d/1.28)
  for(let j=0;j<=n;j++)b(46.05,.95,a+j*d/n,.045,.46,.045,metal)
 }
 for(const z of sinks){
  b(46.1,.625,z,.14,1.25,2.12,stone)
  b(46.37,.58,z,.56,.13,2.12,stone)
  b(46.37,.65,z,.43,.022,1.89,0x4a4945)
  b(46.62,.72,z,.1,.29,2.12,stone)
  for(const side of [-1,1]){
   b(46.36,.64,z+side, .63,1.28,.12,stone)
   const p=z+side*.54
   b(46.19,1.19,p,.037,.23,.037,0x465a6c)
   b(46.13,1.3,p,.15,.034,.034,metal)
   b(46.29,1.09,p,.22,.048,.046,metal)
   b(46.4,1.055,p,.045,.089,.045,metal)
   b(46.24,1.16,p,.028,.029,.136,0x597077)
   b(46.24,1.126,p,.028,.078,.028,metal)
  }
  b(46.182,1.11,z,.024,.16,.39,0x638e99)
 }
 for(const z of tables){
  b(47.8,.77,z,.49,.049,2.04,0xaba9a0)
  b(47.8,.706,z,.4,.076,1.97,black)
  for(const s of [-1,1])for(const x of [47.61,47.99])b(x,.35,z+s*.88,.039,.7,.039,black)
 }
 b(47.81,.46,14.2,.41,.055,.48,0x9e794d)
 b(48,.73,14.2,.046,.51,.48,0x9e794d)
 for(const x of [47.65,47.98])for(const z of [14.02,14.38])b(x,.22,z,.033,.44,.033,black)
 // High ventilation screen is on the field side. Leave the eye-level slot open.
 b(46.1,2.67,1.33,.25,.2,53.55,tile)
 for(let z=-24;z<28;z+=3.56){
  const trough=sinks.find(s=>Math.abs(s-z)<1.15)
  const post=trough===undefined?z:trough+Math.sign(z-trough)*1.18
  b(46.12,1.36,post,.112,2.72,.13,tile)
 }
 for(let i=0;i<10;i++)b(46.1,1.96+.063*i,12.57,.142,.041,30.92,0xc5c3b5)
}
