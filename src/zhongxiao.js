// Roof bounds include the track-facing galleries. Do not add another bay
// outside that footprint. Portico, lift core and sunshades are independent.
export function wingPlan(buildings,campus){
 const walk=2.6
 function wing(name){
  const {boundsPx:[,top,,bottom]}=buildings.find(b=>b.name==='忠孝樓·'+name)
  const z=v=>(v-campus.originPixel[1])*campus.metersPerPixel
  const north=z(top),south=z(bottom)
  return {north,south,aisle:north+walk/2,body:south-north-walk}
 }
 return {west:wing('西棟'),east:wing('東棟'),walk}
}
