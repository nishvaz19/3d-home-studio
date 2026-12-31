export const STYLES={hip:'Hip tiles',gable:'Gable tiles',flat:'Flat terrace'}
export const EXTRAS={garden:'Terrace garden',pergola:'Pergola',solar:'Solar panels',tank:'Water tank'}
export const setStyle=(home,roofStyle)=>({...home,roof:true,roofStyle})
// Terrace features need a flat roof, so choosing one switches to it.
export const toggleExtra=(home,key)=>{const on=!(home.roofStyle==='flat'&&home.terrace?.[key]);return {...home,roof:true,roofStyle:on?'flat':home.roofStyle,terrace:{...home.terrace,[key]:on}}}
