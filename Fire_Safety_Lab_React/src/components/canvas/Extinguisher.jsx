import {useMemo,useRef,useState} from 'react';
import {useFrame} from '@react-three/fiber';
import {Html} from '@react-three/drei';
import * as THREE from 'three';
import {PARTS} from '../../data/content.js';
const D=THREE.MathUtils.damp,V=THREE.Vector2;
const PROFILE=[[0,-.8],[.4,-.8],[.5,-.7],[.5,.62],[.46,.74],[.3,.84],[.2,.86],[0,.86]].map(([x,y])=>new V(x,y));
const HOSE=new THREE.CatmullRomCurve3([[-.15,1.02,0],[-.4,1.08,.05],[-.68,.85,.15],[-.74,.45,.3],[-.7,.15,.55],[-.7,.1,.72]].map(p=>new THREE.Vector3(...p)));
const ang=v=>(225-270*v)*Math.PI/180;
const Zone=({a,b,color})=><mesh position={[0,0,.034]}><ringGeometry args={[.1,.145,24,1,ang(b),ang(a)-ang(b)]}/><meshBasicMaterial color={color}/></mesh>;
function Gauge({value}){const n=useRef();useFrame((_,d)=>{n.current.rotation.z=D(n.current.rotation.z,ang(value)-Math.PI/2,6,d)});
return <group position={[0,1.1,.3]}><mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.18,.18,.06,32]}/><meshStandardMaterial color="#d8dde3" metalness={.95} roughness={.15}/></mesh>
<mesh position={[0,0,.03]}><torusGeometry args={[.172,.012,10,40]}/><meshStandardMaterial color="#eef1f4" metalness={1} roughness={.1}/></mesh>
{Array.from({length:11},(_,i)=><mesh key={i} position={[Math.cos(ang(i/10)+Math.PI/2)*.152,Math.sin(ang(i/10)+Math.PI/2)*.152,.036]} rotation={[0,0,ang(i/10)+Math.PI/2]}><boxGeometry args={[.016,.004,.002]}/><meshBasicMaterial color="#e5e7eb"/></mesh>)}
<mesh position={[0,0,.031]}><circleGeometry args={[.16,32]}/><meshBasicMaterial color="#0f1114"/></mesh>
<Zone a={0} b={.25} color="#ef4444"/><Zone a={.25} b={.75} color="#22c55e"/><Zone a={.75} b={1} color="#F97316"/>
<group ref={n} position={[0,0,.04]}><mesh position={[0,.05,0]}><boxGeometry args={[.014,.11,.004]}/><meshBasicMaterial color="#fff"/></mesh></group>
<mesh position={[0,0,.042]}><sphereGeometry args={[.018,12,12]}/><meshBasicMaterial color="#FACC15"/></mesh></group>}
function Part({id,exploded,extra,children}){const g=useRef();
useFrame((_,d)=>{const e=exploded?PARTS[id].ex:(extra||[0,0,0]),p=g.current.position;p.x=D(p.x,e[0],5,d);p.y=D(p.y,e[1],5,d);p.z=D(p.z,e[2],5,d)});
return <group ref={g}>{children}</group>}
function Hot({id,on,found,active,onPick}){const[h,setH]=useState(false),r=useRef();
useFrame(({clock})=>{if(r.current)r.current.scale.setScalar(1.4+.4*Math.sin(clock.elapsedTime*4))});
if(!on)return null;const c=found?'#22c55e':active?'#ffffff':'#FACC15';
return <group position={PARTS[id].hot}>
<mesh ref={r} renderOrder={9}><sphereGeometry args={[.06,12,12]}/><meshBasicMaterial color={c} transparent opacity={.25} depthTest={false}/></mesh>
<mesh renderOrder={10} onPointerOver={e=>{e.stopPropagation();setH(true);document.body.style.cursor='pointer'}} onPointerOut={()=>{setH(false);document.body.style.cursor=''}} onClick={e=>{e.stopPropagation();onPick&&onPick(id)}}><sphereGeometry args={[.065,16,16]}/><meshBasicMaterial color={c} depthTest={false}/></mesh>
{(h||active)&&<Html center distanceFactor={7} position={[0,.2,0]} zIndexRange={[20,0]} style={{pointerEvents:'none'}}><div className="tip">{PARTS[id].name}</div></Html>}</group>}
export function Extinguisher({exploded=false,tankColor='#d93a2b',bandColor='#FACC15',gauge=.5,pinOut=0,squeeze=0,hotspots=[],found=[],active=null,onPick}){
const lever=useRef();useFrame((_,d)=>{lever.current.rotation.z=D(lever.current.rotation.z,-.05+.2*squeeze,8,d)});
const H=id=><Hot id={id} on={hotspots.includes(id)} found={found.includes(id)} active={active===id} onPick={onPick}/>;
const steel={color:'#cfd6dd',metalness:.95,roughness:.15},dark={color:'#2a2f36',metalness:.7,roughness:.35};
return <group>
<Part id="tank" exploded={exploded}><mesh castShadow><latheGeometry args={[PROFILE,48]}/><meshPhysicalMaterial color={tankColor} metalness={.85} roughness={.25} clearcoat={.35} clearcoatRoughness={.35}/></mesh>
<mesh position={[0,.15,0]}><cylinderGeometry args={[.51,.51,.7,48,1,true,-.75,1.5]}/><meshStandardMaterial color="#f4efe4" roughness={.6} side={THREE.DoubleSide}/></mesh>
<mesh position={[0,.5,0]}><cylinderGeometry args={[.506,.506,.08,48]}/><meshStandardMaterial color={bandColor} roughness={.5}/></mesh>
<mesh position={[0,-.78,0]}><cylinderGeometry args={[.42,.44,.06,32]}/><meshStandardMaterial {...dark}/></mesh>{H('tank')}</Part>
<Part id="valve" exploded={exploded}><mesh castShadow position={[0,1,0]}><cylinderGeometry args={[.17,.2,.3,24]}/><meshStandardMaterial color="#e6eaee" metalness={.95} roughness={.12}/></mesh>
<mesh position={[0,.84,0]}><cylinderGeometry args={[.22,.22,.08,24]}/><meshStandardMaterial color="#f1f3f5" metalness={1} roughness={.08}/></mesh>
<mesh position={[-.2,1,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.07,.07,.2,16]}/><meshStandardMaterial color="#dfe3e8" metalness={.95} roughness={.12}/></mesh>
<mesh position={[0,1.17,0]}><boxGeometry args={[.3,.06,.2]}/><meshStandardMaterial {...steel}/></mesh>{H('valve')}</Part>
<Part id="gauge" exploded={exploded}><Gauge value={gauge}/>{H('gauge')}</Part>
<Part id="handle" exploded={exploded}><mesh castShadow position={[.2,1.27,0]}><boxGeometry args={[.62,.08,.15]}/><meshStandardMaterial {...dark}/></mesh>{H('handle')}</Part>
<Part id="lever" exploded={exploded}><group ref={lever} position={[-.08,1.1,0]}><mesh castShadow position={[.3,0,0]}><boxGeometry args={[.6,.07,.15]}/><meshStandardMaterial color="#b3261e" metalness={.5} roughness={.4}/></mesh></group>{H('lever')}</Part>
<Part id="pin" exploded={exploded} extra={[0,0,pinOut*.9]}><mesh position={[.26,1.18,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.018,.018,.28,12]}/><meshStandardMaterial {...steel}/></mesh>
<mesh position={[.26,1.18,.18]}><torusGeometry args={[.085,.02,10,28]}/><meshStandardMaterial color="#FACC15" metalness={.4} roughness={.35} emissive="#FACC15" emissiveIntensity={.25}/></mesh>{H('pin')}</Part>
<Part id="seal" exploded={exploded} extra={[0,pinOut*.5,-pinOut*.3]}><mesh position={[.26,1.18,-.12]} rotation={[0,Math.PI/2,0]} scale={1-.7*pinOut}><torusGeometry args={[.05,.01,8,20]}/><meshStandardMaterial color="#F97316" roughness={.5}/></mesh>{H('seal')}</Part>
<Part id="hose" exploded={exploded}><mesh castShadow><tubeGeometry args={[HOSE,40,.045,8]}/><meshStandardMaterial color="#0a0b0d" roughness={.75} metalness={.1}/></mesh>{H('hose')}</Part>
<Part id="nozzle" exploded={exploded}><mesh castShadow position={[-.7,.1,.85]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.04,.07,.3,16]}/><meshStandardMaterial {...dark}/></mesh>{H('nozzle')}</Part>
</group>}
export function Discharge({active,sweeping,color='#f4f7fa',len=2}){
const g=useRef(),im=useRef(),N=150,o=useMemo(()=>new THREE.Object3D(),[]);
const seeds=useMemo(()=>Array.from({length:N},(_,i)=>({o:i/N,x:Math.sin(i*12.9),y:Math.cos(i*7.3)})),[]);
useFrame(({clock})=>{const t=clock.elapsedTime;g.current.visible=active;if(!active)return;g.current.rotation.y=sweeping?Math.sin(t*2.4)*.5:0;
seeds.forEach((s,i)=>{const l=(t*1.1+s.o)%1;o.position.set(s.x*l*.7,s.y*l*.7-l*l*.15,l*len);o.scale.setScalar(.05+l*.12);o.updateMatrix();im.current.setMatrixAt(i,o.matrix)});im.current.instanceMatrix.needsUpdate=true});
return <group ref={g} position={[-.7,.1,1.02]} visible={false}>
<instancedMesh ref={im} args={[null,null,N]} frustumCulled={false}><sphereGeometry args={[1,8,8]}/><meshBasicMaterial color={color} transparent opacity={.55} depthWrite={false}/></instancedMesh>
<mesh position={[0,0,len/2]} rotation={[-Math.PI/2,0,0]}><coneGeometry args={[.5,len,24,1,true]}/><meshBasicMaterial color={color} transparent opacity={.1} depthWrite={false} side={THREE.DoubleSide}/></mesh></group>}
