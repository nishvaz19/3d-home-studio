import {useEffect,useState} from 'react'
import Scene from './3d/Scene.jsx'
import {useHome} from '../store/useHome.js'
import {CATALOG} from '../catalog/items.js'
import {setH,setT} from '../utils/geometry.js'
import {readLink} from '../utils/share.js'
// Read-only client view: no sign-in, no editing, no costs.
export default function Viewer(){
 const [state,setState]=useState('Opening design…'), home=useHome(s=>s.home)
 useEffect(()=>{readLink(location.hash).then(h=>{
  if(!['walls','items','openings'].every(k=>Array.isArray(h[k]))||!h.items.every(i=>Object.hasOwn(CATALOG,i.type)))throw 0
  useHome.setState({home:h});setState('')}).catch(()=>setState('This link is broken or incomplete.'))},[])
 setH(home.height||3);setT(home.thickness||.2)
 return <><div className="bar"><h1>3D Home Studio: client view</h1><span role="status">{state}</span></div>{!state&&<main><Scene sun={10} cutaway={false} before/></main>}</>
}
