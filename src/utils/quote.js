// The customer quotation: a mail-merge letter, views of the design, floor plans, itemised price,
// payment stages and terms. Every figure comes from priceHome(), the same source as the screen.
import {priceHome,inr,FEES,WARRANTY_YEARS} from './pricing.js'
import {schedule,PHASES,today,addDays,words} from './payment.js'
import {merge,QUOTE_TEMPLATE} from './merge.js'
import {bounds,onLevel,openingPoint,footprint} from './geometry.js'
import {CATALOG} from '../catalog/items.js'

export const VALID_DAYS=15
const INK=[42,33,28], BRAND=[139,74,50], MUTED=[110,102,96], PAPER=[247,243,236], LINE=[214,205,194]
const M=16, W=210, H=297, CW=W-M*2
export const GROUPS=[
 ['Pre-renovation repairs',k=>k.startsWith('PR-')],
 ['Signature designs',k=>k.startsWith('sig_')],
 ['Civil works',k=>/^(foundation|structure|services|site|approvals|masonry|roof|skirting|parapet|false_ceiling|double_height)$|^terrace_/.test(k)],
 ['Floors and paint',k=>/^(paint|floor)-/.test(k)],
 ['Doors and windows',k=>/^(door|window)(_|$)|^(brass_strip|threshold_step)$/.test(k)],
 ['Electrical and plumbing',k=>/_point$/.test(k)||/Electrical|Plumbing|HVAC/.test(CATALOG[k]?.layer||'')],
 ['Furniture, fittings and other works',()=>true]]

export function quoteData(home,{date=today(),customer}={}){
 const price=priceHome(home), k=home.contract||{}, pay=schedule(price.total,k.start||date)
 const rest=[...price.rows], groups=GROUPS.map(([title,test])=>{const rows=[]
  for(let i=0;i<rest.length;)if(test(rest[i].key))rows.push(...rest.splice(i,1));else i++
  return {title,rows,amount:rows.reduce((n,r)=>n+r.amount,0)}}).filter(g=>g.rows.length)
 const row={name:k.name||home.biz?.customer||customer,address:k.address,company:k.company||'Home Studio contractor',
  number:k.number||`HSQ-${date.replaceAll('-','')}`,date,validUntil:addDays(date,VALID_DAYS),
  area:Math.round(price.area*10.764).toLocaleString('en-IN'),total:inr(price.total),totalWords:words(price.total),gst:String(FEES.gst)}
 const letter=merge(k.quoteTemplate||QUOTE_TEMPLATE,row)
 const summary=[['Items and works',price.subtotal],['Discount',-price.discount],[`Design and project management (${FEES.design}%)`,price.design],
  [`Contingency (${FEES.contingency}%)`,price.contingency],[`GST (${FEES.gst}%)`,price.gst]].filter(x=>x[1])
 return {price,pay,groups,summary,row,letter,gstin:k.gstin}
}

function plan(doc,home,level,box){
 const h=onLevel(home,level), b=bounds(h.walls);if(!b)return
 const s=Math.min(box.w/(b.x2-b.x1+1),box.h/(b.z2-b.z1+1))
 const ox=box.x+(box.w-(b.x2-b.x1)*s)/2, oy=box.y+(box.h-(b.z2-b.z1)*s)/2, X=x=>ox+(x-b.x1)*s, Y=z=>oy+(z-b.z1)*s
 doc.setLineWidth(.2).setDrawColor(...LINE)
 for(const i of h.items){if(!CATALOG[i.type]||CATALOG[i.type].layer)continue;const f=footprint(i);doc.rect(X(f.x1),Y(f.z1),(f.x2-f.x1)*s,(f.z2-f.z1)*s)}
 doc.setDrawColor(...BRAND).setLineWidth(Math.max(.6,.2*s))
 for(const w of h.walls)doc.line(X(w.x1),Y(w.z1),X(w.x2),Y(w.z2))
 for(const o of h.openings){const w=h.walls.find(w=>w.id===o.wall), L=Math.hypot(w.x2-w.x1,w.z2-w.z1)||1, p=openingPoint(o,w)
  const dx=(w.x2-w.x1)/L*o.width/2, dz=(w.z2-w.z1)/L*o.width/2
  doc.setDrawColor(...(o.kind==='door'?[255,255,255]:[120,170,200])).line(X(p.x-dx),Y(p.z-dz),X(p.x+dx),Y(p.z+dz))}
 doc.setFont('q','bold').setFontSize(8).setTextColor(...INK)
 for(const r of h.rooms||[])if((r.level||0)===level)doc.text(r.name,X(r.x),Y(r.z),{align:'center'})
 doc.setFont('q','normal').setTextColor(...MUTED)
 doc.text(`Overall ${(b.x2-b.x1).toFixed(2)} m × ${(b.z2-b.z1).toFixed(2)} m`,box.x+box.w/2,box.y+box.h+4,{align:'center'})
}

// libs: {jsPDF, autoTable, fonts:{regular,bold}} with base64 TTF fonts (needed for the ₹ sign).
export function buildQuote(home,{jsPDF,autoTable,fonts},{shots=[],...opts}={}){
 const d=quoteData(home,opts), doc=new jsPDF({unit:'mm',format:'a4',compress:true})
 for(const style of ['regular','bold']){doc.addFileToVFS(`${style}.ttf`,fonts[style]);doc.addFont(`${style}.ttf`,'q',style==='bold'?'bold':'normal')}
 const text=(t,x,y,{size=10,bold,color=INK,...o}={})=>doc.setFont('q',bold?'bold':'normal').setFontSize(size).setTextColor(...color).text(t,x,y,o)
 let y=0
 const heading=t=>{text(t,M,y,{size:14,bold:true,color:BRAND});doc.setDrawColor(...LINE).setLineWidth(.4).line(M,y+2.5,W-M,y+2.5);y+=9}
 const page=t=>{doc.addPage();y=22;heading(t)}
 const room=need=>{if(y+need>H-22){doc.addPage();y=22}}
 const table=o=>{autoTable(doc,{startY:y,margin:{left:M,right:M,top:22,bottom:20},theme:'striped',
  styles:{font:'q',fontSize:9,textColor:INK,cellPadding:2},headStyles:{fillColor:BRAND,textColor:255,fontStyle:'bold'},
  alternateRowStyles:{fillColor:PAPER},footStyles:{fillColor:PAPER,textColor:INK,fontStyle:'bold'},showFoot:'lastPage',...o});y=doc.lastAutoTable.finalY+10}
 const right=(...cols)=>x=>{if(cols.includes(x.column.index))x.cell.styles.halign='right'}

 // Cover with the letter
 doc.setFillColor(...BRAND).rect(0,0,W,36,'F')
 text(d.row.company,M,16,{size:18,bold:true,color:[255,255,255]})
 text(d.gstin?`GSTIN ${d.gstin}`:'Home design and build',M,24,{color:[255,255,255]})
 text('QUOTATION',W-M,16,{size:18,bold:true,color:[255,255,255],align:'right'})
 text(`${d.row.number}  ·  ${d.row.date}`,W-M,24,{color:[255,255,255],align:'right'})
 y=48
 doc.setFont('q','normal').setFontSize(10.5)
 for(const line of doc.splitTextToSize(d.letter.text,CW)){room(6);text(line,M,y,{size:10.5});y+=5.4}
 y+=4
 if(shots[0]){const w=CW,h=Math.min(w*shots[0].h/shots[0].w,H-24-y);if(h>50)doc.addImage(shots[0].src,'JPEG',M+(w-h*shots[0].w/shots[0].h)/2,y,h*shots[0].w/shots[0].h,h,undefined,'FAST')}

 if(shots.length>1){page('Your design');for(const s of shots.slice(1)){const h=Math.min(CW*s.h/s.w,106),w=h*s.w/s.h;room(h+10)
  doc.addImage(s.src,'JPEG',M+(CW-w)/2,y,w,h,undefined,'FAST');text(s.label,W/2,y+h+5,{size:9,color:MUTED,align:'center'});y+=h+12}}

 const levels=[...new Set(home.walls.map(w=>w.level||0))].sort()
 for(const n of levels){page(levels.length>1?`Floor plan: ${n?'upper floor':'ground floor'}`:'Floor plan');plan(doc,home,n,{x:M,y:y+2,w:CW,h:180})}

 page('Itemised price')
 for(const g of d.groups){room(30);text(g.title,M,y,{size:11,bold:true});y+=3
  table({head:[['Item','Quantity','Rate','Amount']],body:g.rows.map(r=>[r.name[0].toUpperCase()+r.name.slice(1),`${r.qty} ${r.unit}`,inr(r.rate),inr(r.amount)]),
   foot:[['Section total','','',inr(g.amount)]],columnStyles:{0:{cellWidth:90},1:{cellWidth:30},2:{cellWidth:28}},didParseCell:right(1,2,3)})}
 room(d.summary.length*8+20);heading('Price summary')
 table({body:d.summary.map(([n,v])=>[n,inr(v)]),foot:[['Total payable',inr(d.price.total)]],footStyles:{fillColor:BRAND,textColor:255,fontStyle:'bold',fontSize:12},didParseCell:right(1)})

 room(70);heading('Payment stages')
 table({head:[['Stage','Due date','Share','Amount']],body:d.pay.map(p=>[`${p.no}. ${p.stage}`,p.due,'25%',inr(p.amount)]),didParseCell:right(2,3)})
 room(100);heading('Work plan')
 table({head:[['Work','From week','To week']],body:PHASES.map(([n,a,b])=>[n,a+1,b]),didParseCell:right(1,2)})

 room(95);heading('Terms')
 for(const t of [`Valid until ${d.row.validUntil}.`,`Warranty of ${WARRANTY_YEARS} year from handover on workmanship and fittings; makers’ warranties apply to appliances.`,
  'Land, government fees and deposits, and anything not listed above are not included.','Any change after acceptance is priced and agreed before work starts.',
  'Rates are indicative until the site is measured. Structural, electrical and statutory approvals must be confirmed by qualified professionals.'])
  for(const line of doc.splitTextToSize('•  '+t,CW)){text(line,M,y,{size:9.5});y+=5}
 y+=24;room(20)
 for(const [x,who] of [[M,`Accepted by: ${d.row.name||''}`],[M+CW/2+6,`For ${d.row.company}`]]){doc.setDrawColor(...INK).setLineWidth(.3).line(x,y,x+CW/2-6,y);text(who,x,y+5,{size:9});text('Signature and date',x,y+10,{size:8,color:MUTED})}

 const pages=doc.getNumberOfPages()
 for(let i=1;i<=pages;i++){doc.setPage(i);text(`${d.row.company}  ·  ${d.row.number}`,M,H-8,{size:8,color:MUTED});text(`Page ${i} of ${pages}`,W-M,H-8,{size:8,color:MUTED,align:'right'})}
 return doc
}
