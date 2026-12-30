// 12-week (3 month) work plan and the 25/25/25/25 payment split tied to it.
export const PHASES=[['Design sign-off',0,1],['Foundation and masonry',1,4],['Structure and roof',3,6],['Electrical and plumbing',4,7],['Flooring',6,8],['Doors and windows',7,9],['Painting',8,10],['Furniture and fittings',9,11],['Snag list and handover',11,12]]
const STAGES=[['On signing the agreement',0],['End of month 1: masonry complete',1],['End of month 2: roof and services complete',2],['End of month 3: handover',3]]
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)
export const today=()=>iso(new Date())
export const addDays=(start,n)=>{const [y,m,d]=start.split('-').map(Number);return iso(new Date(y,m-1,d+n))}
export function addMonths(start,n){const [y,m,d]=start.split('-').map(Number), last=new Date(y,m+n,0).getDate();return iso(new Date(y,m-1+n,Math.min(d,last)))}
export function schedule(total,start=today()){
 const quarter=Math.floor(total/4)
 return STAGES.map(([stage,month],i)=>({no:i+1,stage,month,percent:25,week:month*4,due:addMonths(start,month),amount:i<3?quarter:total-quarter*3}))
}
// Indian numbering: crore, lakh, thousand.
const ONES='Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen'.split(' '), TENS='_ _ Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety'.trim().split(' ')
export function words(n){
 n=Math.round(n)
 if(n<20)return ONES[n]
 if(n<100)return TENS[Math.floor(n/10)]+(n%10?' '+ONES[n%10]:'')
 for(const [v,name] of [[1e7,'Crore'],[1e5,'Lakh'],[1e3,'Thousand'],[100,'Hundred']])if(n>=v)return words(Math.floor(n/v))+' '+name+(n%v?' '+words(n%v):'')
}
