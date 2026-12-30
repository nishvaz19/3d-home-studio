import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
// Moving parts. Doors and lifts open while the item is selected.
const DOORS={pivot_door:'turn',hidden_bookshelf_door:'turn',hidden_pantry:'turn',vault_door:'turn',glass_pocket_doors:'slide',motorised_gate_with_camera:'slide',bi_fold_glass_garage_door:'lift',motorised_drapes:'slide',four_post_car_lift:'lift',tv_lift_footboard:'lift',garment_lift_wardrobe:'lift'}
export default function Motion({type,open,children}){
 const g=useRef()
 useFrame(({clock},dt)=>{const o=g.current,t=clock.elapsedTime,k=Math.min(1,dt*3),d=DOORS[type]
  if(d==='turn')o.rotation.y+=((open?1.4:0)-o.rotation.y)*k
  else if(d==='slide')o.position.x+=((open?1.8:0)-o.position.x)*k
  else if(d==='lift')o.position.y+=((open?1.5:0)-o.position.y)*k
  else if(/turntable|shoe_carousel/.test(type))o.rotation.y=t*.4
  else if(/pool|tub|spa|pond|fountain|waterfall|plunge/.test(type))o.scale.y=1+Math.sin(t*2)*.04
  else if(/fire|torch/.test(type))o.scale.y=1+Math.sin(t*11)*.06
  else if(/moving_lights|windsock/.test(type))o.rotation.y=Math.sin(t)*.8
 })
 return <group ref={g}>{children}</group>
}
