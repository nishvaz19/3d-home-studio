import {Component,Suspense,useEffect} from 'react'
import {useThree} from '@react-three/fiber'
import {useGLTF} from '@react-three/drei'
import {VRButton} from 'three/examples/jsm/webxr/VRButton.js'
import {useStudio} from '../../store/useStudio.js'
// A bad upload must not take down the 3D view.
class Safe extends Component{state={bad:false};static getDerivedStateFromError(){return {bad:true}}render(){return this.state.bad?null:this.props.children}}
const Upload=({url})=><primitive object={useGLTF(url).scene} position={[2,0,19]}/>
export default function Extras3D(){
 const gl=useThree(s=>s.gl), url=useStudio(s=>s.model)
 useEffect(()=>{if(!navigator.xr)return;gl.xr.enabled=true
  const button=VRButton.createButton(gl);gl.domElement.parentElement.appendChild(button)
  return ()=>button.remove()},[gl])
 return url?<Safe key={url}><Suspense fallback={null}><Upload url={url}/></Suspense></Safe>:null
}
