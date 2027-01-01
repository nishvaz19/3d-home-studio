/** Preliminary spiral stair geometry shared by the 3D renderer and model audit. */
export function spiralStairLayout({width=2.2,depth=2.2,height=3,steps=18}={}) {
 const w=Number(width),d=Number(depth),h=Number(height),n=Math.max(3,Math.round(Number(steps)||18))
 const radius=Math.max(0,Math.min(w,d)/2-.12),innerRadius=.16
 return {steps:n,radius,innerRadius,rise:h/n,going:radius-innerRadius,turnDegrees:360,clearWidth:Math.max(0,radius-innerRadius),height:h}
}
export function auditSpiralStaircase(item={}) {
 const g=spiralStairLayout({width:item.width??item.w??2.2,depth:item.depth??item.d??2.2,height:item.height??item.h??3,steps:item.steps??18}),issues=[]
 if(!Number.isFinite(g.height)||g.height<2||g.height>4.5)issues.push({code:'SPIRAL_STAIR_HEIGHT',severity:'warning',message:'Spiral stair floor-to-floor height is outside the usual residential concept range; verify the actual storey and landing levels.'})
 if(g.radius<.75)issues.push({code:'SPIRAL_STAIR_FOOTPRINT',severity:'warning',message:'Spiral stair footprint is narrow; verify clear width, handrail offsets and access requirements.'})
 if(g.rise<.14||g.rise>.2)issues.push({code:'SPIRAL_STAIR_RISER',severity:'warning',message:`Concept spiral stair riser is ${(g.rise*1000).toFixed(0)} mm; review tread count and local stair regulations.`})
 return issues
}
