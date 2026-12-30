export const total=rows=>rows.reduce((n,r)=>n+(r.amount||0),0)
export function summary({quotes=[],orders=[]},estimate){
 const quoted=quotes.at(-1)?.total||0, ordered=total(orders), received=total(orders.filter(o=>o.received))
 return {estimate,quoted,ordered,received,uncommitted:quoted-ordered}
}
export function costs(subtotal,{labour=0,contingency=0,margin=0,discount=0,gst=0}={}){
 const up=p=>1+(+p||0)/100
 const beforeTax=subtotal*up(labour)*up(contingency)*up(margin)*up(-discount)
 return {beforeTax,tax:beforeTax*(up(gst)-1),total:beforeTax*up(gst)}
}
