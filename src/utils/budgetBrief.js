// Pre-project order-of-magnitude budget. unitCost is priceHome().total (fees and GST included).
export const BAND={low:.8,high:1.3}
const num=(v,min,max)=>Math.min(max,Math.max(min,Number(v)||0))
export function budgetBrief(unitCost,{units=1,external=12,escalation=6,years=2}={}){
 const n=Math.round(num(units,1,100000)),homes=unitCost*n
 const works=homes*num(external,0,100)/100
 // spend assumed spread evenly, so escalate to the mid-point of the programme
 const rise=(homes+works)*((1+num(escalation,0,30)/100)**(num(years,0,15)/2)-1)
 const expected=homes+works+rise
 return {units:n,homes,works,rise,expected,low:expected*BAND.low,high:expected*BAND.high}
}
