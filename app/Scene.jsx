'use client';
import {Component,useRef,useState} from 'react';
import {Canvas} from '@react-three/fiber';
import {Euler} from 'three';
import {RotateCcw,Hand} from 'lucide-react';

class SceneBoundary extends Component {
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed ? null : this.props.children;}
}
export default function Scene(){
 const [angles,setAngles]=useState([0.5,0.15,0.25]);
 const start=useRef(null);
 function move(e){
   if(!start.current)return;
   const {x,y,old}=start.current;
   setAngles([old[0]+(e.clientY-y)*0.012,old[1]+(e.clientX-x)*0.012,old[2]]);
 }
 return <div className="scene">
 <div className="orbit" role="group" aria-label="Rotate the 3D study by dragging or using arrow keys" tabIndex={0}
 onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);start.current={x:e.clientX,y:e.clientY,old:angles};}}
 onPointerMove={move} onLostPointerCapture={()=>{start.current=null;}}
 onKeyDown={e=>{const d={ArrowLeft:[0,-.2],ArrowRight:[0,.2],ArrowUp:[-.2,0],ArrowDown:[.2,0]}[e.key];if(d){e.preventDefault();setAngles(([x,y,z])=>[x+d[0],y+d[1],z]);}}}>
 <SceneBoundary><Canvas frameloop="demand" dpr={[1,1.6]} camera={{position:[0,0,5],fov:40}} gl={{alpha:true}} fallback={null}>
 <group rotation={new Euler(...angles)}>
 <mesh><torusKnotGeometry args={[.91,.29,96,12]}/><meshBasicMaterial color="#ee512b"/></mesh>
 <mesh scale={1.006}><torusKnotGeometry args={[.91,.29,96,12]}/><meshBasicMaterial wireframe color="#3b211b"/></mesh>
 </group></Canvas></SceneBoundary></div>
 <span className="rotate-label"><Hand size={14}/> Drag to rotate</span><button className="reset" aria-label="Reset rotation" onClick={()=>setAngles([.5,.15,.25])}><RotateCcw size={16}/></button>
 </div>
}
