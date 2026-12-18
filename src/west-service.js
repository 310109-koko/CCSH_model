// 121318 frames 57–85, reversed in 140832 frames 127–145.
// Local u increases eastward. The pier separates the two basins.
export function westService(face,p,depth){
 const stone=0x9c9990,dark=0x55534e,metal=0xb1b6bb
 const b=(u,y,v,w,h,d,c=stone)=>face(p+u,y,depth-v,w,h,d,c)
 function tap(u,y,v){
  b(u,y,v+.08,.045,.045,.18,metal)
  b(u,y-.04,v+.16,.045,.11,.04,metal)
  b(u,y+.05,v+.06,.09,.023,.03,metal)
 }
 // 121318 48–68: three open racks continue across the floor band.
 // Work from the glazing face rather than the edge of the railing.
 const cabinet=0xcebfa1
 for(const u of [2.91,4.57,6.23]){
  b(u,.31,depth-.399,1.63,.55,.038,0x827968)
  for(const side of [-1,1])b(u+side*.81,.32,depth-.56,.04,.566,.36,cabinet)
  for(let k=0;k<=3;k++){
   b(u,.063+k*.18,depth-.56,1.65,.031,.36,cabinet)
   b(u,.063+k*.18,depth-.746,1.65,.026,.016,0xeee3cd)
   if(k<3)b(u,.084+k*.18,depth-.55,1.56,.009,.31,0x87785e)
  }
  for(const dx of [-.74,.74])b(u+dx,.051,depth-.54,.06,.073,.28,dark)
 }
 b(1.49,.91,depth-.337,.39,.16,.086,0xede8da)
 b(1.72,.91,depth-.36,.062,.17,.06,dark)
 // 121318 62–76. Continuous deep trough with an open pair of bays.
 b(1.89,1.03,.206,2.7,.93,.134)
 b(1.89,.591,.543,2.65,.076,.55)
 b(1.89,.636,.54,2.48,.018,.515,0x454440)
 b(1.89,.718,.836,2.7,.32,.087)
 b(1.89,.88,.836,2.7,.012,.091,0xbdbab0)
 b(1.89,.426,.278,2.42,.054,.053,metal)
 b(2.51,.351,.44,.065,.4,.065,metal)
 b(1.24,.351,.44,.065,.4,.065,metal)
 b(1.89,.085,.539,2.77,.092,.73)
 b(1.89,.142,.53,2.54,.025,.59,dark)
 b(1.89,.34,.23,2.59,.43,.075,0x48453d)
 for(const u of [.595,1.89,3.185]){
  const divider=u===1.89
  b(u,divider?.345:.498,.54,.11,divider?.46:.76,.66)
 }
 for(const u of [1.06,1.89,2.72])tap(u,1.018,.274)
 for(const [u,w,h,color] of [[1.54,.31,.19,0xd4d9d8],[1.87,.22,.27,0xb9bbae],[2.21,.38,.226,0xa5c5cb],[2.64,.4,.2,0x98bdca]]){
  b(u,1.33,.28,w,h,.015,color)
  for(const dy of [-.037,.031])b(u,1.33+dy,.29,w*.77,.017,.01,0x526e87)
 }
 for(const [u,v,h,color] of [[.6,.41,.22,0x323443],[.6,.565,.17,0xedeee4],[3.18,.46,.236,0xd8be53],[3.18,.61,.196,0xdd5928]]){
  b(u,.878+h/2,v,.084,h,.095,color)
  b(u+.043,.878+h*.47,v,.006,h*.51,.063,0xe5dfcf)
  b(u,.9+h,v,.039,.055,.04,0xdcd8d1)
  b(u,.931+h,v+.016,.039,.018,.088,0x49454a)
 }
 // Separate floor-level mop sink beyond the column.
 // 140832 136–146: recessed low basin on a plinth before the pier.
 b(-.79,.65,.17,1.24,1.3,.15)
 b(-.79,.056,.51,1.3,.112,.79,0xbdbab0)
 b(-.79,.13,.51,1.08,.04,.52,dark)
 b(-.79,.305,.784,1.21,.4,.09)
 for(const u of [-1.35,-.23])b(u,.305,.5,.09,.4,.55)
 tap(-.82,.805,.245)
 for(const [y,h,r] of [[1.63,3.19,.087],[.42,.06,.112],[1.73,.06,.112],[2.92,.06,.112]])
  b(-.232,y,.138,r,h,r,0xe4e1d7)
 for(const y of [.52,1.17,1.82,2.47])b(.16,y,.09,.686,.012,.696,0x726d66)
 b(.16,.095,.09,.699,.128,.704,0x807e79)
}
