import {useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {Sparkles} from '@react-three/drei';
import * as THREE from 'three';
export function Flames({level,count=7,spread=.4,h=1,y=0,outer='#F97316',inner='#FACC15'}){
const refs=useRef([]);const seeds=useMemo(()=>Array.from({length:count},(_,i)=>({a:i*2.4,r:i?spread*(.4+.6*((i*37)%10)/10):0,p:i*1.7})),[count,spread]);
useFrame(({clock})=>{const t=clock.elapsedTime,L=level.current;refs.current.forEach((m,i)=>{if(!m)return;const s=seeds[i],f=.75+.25*Math.sin(t*9+s.p)+.1*Math.sin(t*17+s.p*2),k=Math.max(L*f*(i%2?.7:1),.001);m.visible=L>.03;m.scale.set(1,k,1);m.position.y=y+h*k*.5;m.rotation.z=Math.sin(t*5+s.p)*.08})});
return <>{seeds.map((s,i)=><mesh key={i} ref={el=>(refs.current[i]=el)} position={[Math.cos(s.a)*s.r,y,Math.sin(s.a)*s.r]}><coneGeometry args={[i%2?.1:.15,h,10]}/><meshBasicMaterial color={i%2?inner:outer} transparent opacity={.88} toneMapped={false}/></mesh>)}</>}
const M=({c,m=.1,r=.8})=><meshStandardMaterial color={c} metalness={m} roughness={r}/>;
export function Fire({kind='A',intensity=1,position=[0,0,0]}){
const lv=useRef(intensity),lt=useRef();
useFrame((_,d)=>{lv.current=THREE.MathUtils.damp(lv.current,intensity,1.8,d);if(lt.current)lt.current.intensity=lv.current*8});
if(!kind)return null;
return <group position={position}>
{kind==='A'&&<>{[[-.35,.15,0,0],[.2,.15,.1,.4],[-.05,.45,.05,.2]].map(([x,y,z,r],i)=><mesh key={i} position={[x,y,z]} rotation={[0,r,0]} castShadow><boxGeometry args={[.6,.3,.5]}/><M c="#8b5e34" r={.9}/></mesh>)}<Flames level={lv} h={1.1} spread={.35} y={.6}/></>}
{kind==='B'&&<><mesh position={[0,.03,0]}><cylinderGeometry args={[.8,.8,.05,32]}/><M c="#0b0d10" m={.8} r={.15}/></mesh><mesh position={[1.1,.4,-.2]} castShadow><cylinderGeometry args={[.28,.28,.8,24]}/><M c="#3b4350" m={.7} r={.4}/></mesh><Flames level={lv} count={9} h={1} spread={.6} y={.05}/></>}
{kind==='C'&&<><mesh position={[0,.6,0]} castShadow><boxGeometry args={[.9,1.2,.5]}/><M c="#2a2f36" m={.6} r={.4}/></mesh><mesh position={[0,.6,.26]}><boxGeometry args={[.7,.9,.02]}/><M c="#3a414b" m={.5} r={.5}/></mesh><Sparkles count={20} scale={[1,1,.8]} position={[0,1,0]} size={4} speed={1.5} color="#FACC15"/><Flames level={lv} count={5} h={.7} spread={.25} y={1.2}/></>}
{kind==='D'&&<><group>{[[0,0,.3],[.35,0,-.1],[-.3,0,-.15],[.05,0,-.4]].map(([x,,z],i)=><mesh key={i} position={[x,.2,z]}><coneGeometry args={[.3,.4,7]}/><M c="#cbd5e1" m={1} r={.25}/></mesh>)}</group><Flames level={lv} count={8} h={1.1} spread={.4} y={.35} outer="#ffffff" inner="#fff1b8"/></>}
{kind==='K'&&<><mesh position={[0,.35,0]} castShadow><boxGeometry args={[.9,.7,.7]}/><M c="#9aa4b0" m={.9} r={.3}/></mesh><mesh position={[0,.78,0]}><cylinderGeometry args={[.4,.36,.16,28]}/><M c="#17191c" m={.6} r={.4}/></mesh><mesh position={[0,.84,0]}><cylinderGeometry args={[.36,.36,.02,28]}/><M c="#b7791f" m={.3} r={.2}/></mesh><Flames level={lv} count={7} h={.9} spread={.28} y={.86}/></>}
<pointLight ref={lt} color="#F97316" position={[0,1.2,0]} distance={7} intensity={8}/></group>}
