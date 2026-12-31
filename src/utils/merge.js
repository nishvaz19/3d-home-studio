// Mail merge, ported from the truck studio: {{field}} placeholders; unknown or empty ones are reported.
export function merge(template,row){
 const missing=new Set()
 const text=template.replace(/\{\{\s*(\w+)\s*\}\}/g,(_m,k)=>{if(Object.hasOwn(row,k)&&row[k])return row[k];missing.add(k);return `[${k} missing]`})
 return {text,missing:[...missing]}
}
export const TEMPLATE=`Dear {{name}},
{{address}}

Thank you for choosing us. This agreement {{number}}, dated {{date}}, covers the design shown in 3D Home Studio for your home of about {{area}} sq ft.

The contract price is {{total}} ({{totalWords}} Rupees only), including materials, delivery, labour, installation, design, project management, contingency and {{gst}}% GST.

Payment is in four equal stages of 25% over 3 months, from {{start}} to {{handover}}, as set out in the schedule below.

Warranty: {{warranty}} from handover on workmanship and fittings. Appliance makers' own warranties apply to their products. Damage from misuse, later alteration by others or natural disaster is not covered.

Not included: land, government fees and deposits, and anything not listed in the bill. Any change after signing is priced and signed again before work starts. Structural, electrical and statutory approval must be confirmed by qualified professionals.

For {{company}}`

// Covering letter of the quotation PDF. Staff can edit it; the same {{field}} rules apply.
export const QUOTE_TEMPLATE=`Dear {{name}},

Thank you for the opportunity to quote for your home at {{address}}. This quotation {{number}}, dated {{date}}, is prepared from the latest design in 3D Home Studio, covering about {{area}} sq ft.

Our price is {{total}} ({{totalWords}} Rupees only), including materials, delivery, labour, installation, design, project management, contingency and {{gst}}% GST.

The following pages show your design, the itemised price and the payment stages. The price is valid until {{validUntil}}.

With regards,
{{company}}`
