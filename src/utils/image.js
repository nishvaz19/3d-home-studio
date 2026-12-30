// Saves as WebP. Browsers that cannot encode it (Safari) hand back PNG, and the name says so.
export const extOf=type=>String(type).includes('image/webp')?'webp':'png'
export function picture(canvas,name){const href=canvas.toDataURL('image/webp',.9);return {href,download:`${name}.${extOf(href)}`}}
