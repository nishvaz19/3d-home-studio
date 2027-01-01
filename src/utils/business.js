export const total=rows=>rows.reduce((n,r)=>n+(r.amount||0),0)
export function summary({quotes=[],orders=[]},estimate){
 const quoted=quotes.at(-1)?.total||0, ordered=total(orders), received=total(orders.filter(o=>o.received))
 return {estimate,quoted,ordered,received,uncommitted:quoted-ordered}
}
export const ORDER_STATUS=['Ordered','Delivered','Invoiced','Paid']
export function bySupplier(orders=[]){
 const out={}
 for(const o of orders){const s=out[o.supplier]||={supplier:o.supplier,orders:0,amount:0,paid:0};s.orders++;s.amount+=o.amount||0;if(o.status==='Paid')s.paid+=o.amount||0}
 return Object.values(out)
}
export function portfolioRow(name,biz={}){
 const {quoted,ordered,received}=summary(biz,0)
 const next=(biz.followUps||[]).filter(f=>!f.done).map(f=>f.date).sort()[0]||''
 return {name,stage:biz.stage||'Lead',quoted,ordered,received,next}
}
export function costs(subtotal,{labour=0,contingency=0,margin=0,discount=0,gst=0}={}){
 const up=p=>1+(+p||0)/100
 const beforeTax=subtotal*up(labour)*up(contingency)*up(margin)*up(-discount)
 return {beforeTax,tax:beforeTax*(up(gst)-1),total:beforeTax*up(gst)}
}
