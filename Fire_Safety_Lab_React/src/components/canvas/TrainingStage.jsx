import {Suspense,lazy,useEffect,useMemo,useRef} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {ContactShadows,Environment,Html,Lightformer,OrbitControls,Sparkles} from '@react-three/drei';
import * as THREE from 'three';
import {SceneLoader} from '../loaders/SceneLoader.jsx';
import {Extinguisher,Discharge} from './Extinguisher.jsx';
import {Fire} from './Fire.jsx';
import {VIEWS} from '../../data/content.js';
const Warehouse=lazy(()=>import('./Warehouse.jsx'));

/* Smooth camera lerp between chapter views; hands control back to OrbitControls after 1.8s */
function Rig({view,ctl}){const{camera}=useThree(),t=useRef(1.8),v=typeof view==='string'?(VIEWS[view]||VIEWS.hero):view,key=v.p.join()+'|'+v.t.join();
const P=useMemo(()=>new THREE.Vector3(...v.p),[key]),T=useMemo(()=>new THREE.Vector3(...v.t),[key]);
useEffect(()=>{t.current=1.8},[key]);
useFrame((_,d)=>{const c=ctl.current;if(!c||t.current<=0)return;t.current-=d;const k=1-Math.exp(-5*d);camera.position.lerp(P,k);c.target.lerp(T,k);c.update()});return null}

const Pin=({p,text})=><Html position={p} center distanceFactor={7} zIndexRange={[20,0]} style={{pointerEvents:'none'}}><div className="tip tip-hot">{text}</div></Html>;

/* Per-chapter defaults so chapters only pass what is different */
const PASS_VIEW=['pass','pin','nozzle','pass','pass'];
const DEF={identify:{ext:[-1.7,0,.4],fp:[1.6,-.82,0]},mission:{ext:[-1.7,0,.4],fp:[1.6,-.82,0]},pass:{ext:[0,0,0],fp:[-.7,-.82,2.9]}};

/**
 * Shared, reusable stage.
 * Controlled props: chapter, exploded, gaugeValue, passStep, fireClass, discharging (+ optional overrides).
 */
export default function TrainingStage({chapter,view,exploded=false,tankColor='#b3141f',bandColor='#FACC15',gaugeValue,gauge=.5,passStep=null,pinOut,squeeze,discharging,sweeping,dischargeColor,
hotspots=[],found=[],active=null,onPick,extPos,fireClass,fireLevel,firePos,fireTag,children}){
const ctl=useRef(),d=DEF[chapter]||{},ps=passStep,isPass=ps!=null;
const ext=extPos||d.ext||[0,0,0],fp=firePos||d.fp||[1.6,-.82,0];
const v=view??(isPass?PASS_VIEW[ps]:chapter==='identify'||chapter==='mission'?'wide':chapter==='pressure'?'gauge':exploded?'exploded':'hero');
const gv=gaugeValue??gauge,po=pinOut??(isPass&&ps>=1?1:0),sq=squeeze??(isPass&&ps>=3?1:0),dis=discharging??(isPass&&ps>=3),sw=sweeping??(isPass&&ps>=4);
const fl=fireLevel??(isPass?(ps>=4?0:ps===3?.75:1):1);
const passPin=isPass&&ps>=1?[null,[ext[0]+.26,ext[1]+1.55,ext[2]+.2,'P · PULL THE PIN'],[fp[0],fp[1]+.5,fp[2],'A · AIM AT THE BASE'],[ext[0]+.5,ext[1]+1.55,ext[2],'S · SQUEEZE THE HANDLE'],[fp[0],fp[1]+1.9,fp[2],'S · SWEEP SIDE TO SIDE']][ps]:null;
return <Canvas shadows dpr={[1,1.6]} camera={{position:VIEWS.hero.p,fov:40}}>
<color attach="background" args={['#0b0a0a']}/><fogExp2 attach="fog" args={['#1d0f0a',.045]}/>
<Suspense fallback={<SceneLoader/>}>
<ambientLight intensity={.3}/><directionalLight position={[4,6,5]} intensity={1.7} castShadow shadow-mapSize={[1024,1024]}/>
{/* dramatic warm-red / orange rim lighting */}
<pointLight position={[-5,2.6,-4]} color="#ff2a1a" intensity={40} distance={14}/><pointLight position={[5,2,-4]} color="#ff7a1a" intensity={30} distance={14}/><spotLight position={[0,6,-6]} angle={.5} penumbra={1} color="#ff5a2a" intensity={60} distance={18}/>
<Environment resolution={256} frames={1}><color attach="background" args={['#0c0a0a']}/>
<Lightformer form="rect" intensity={4} position={[0,5,-3]} scale={[10,3,1]} color="#fff1d0"/><Lightformer form="rect" intensity={4} position={[-6,2,-2]} rotation-y={Math.PI/2} scale={[6,3,1]} color="#ff2a1a"/><Lightformer form="rect" intensity={3.5} position={[6,1,-2]} rotation-y={-Math.PI/2} scale={[6,3,1]} color="#ff7a1a"/><Lightformer form="rect" intensity={1.5} position={[0,1,6]} scale={[8,2,1]} color="#cbd5e1"/></Environment>
<group position={ext}><Extinguisher {...{exploded,tankColor,bandColor,gauge:gv,pinOut:po,squeeze:sq,hotspots,found,active,onPick}}/><Discharge active={dis} sweeping={sw} color={dischargeColor}/></group>
{fireClass&&<Fire key={fireClass} kind={fireClass} position={fp} intensity={fl}/>}
{fireClass&&fireTag&&<Pin p={[fp[0],fp[1]+2.1,fp[2]]} text={fireTag}/>}
{isPass&&ps===2&&<mesh position={[fp[0],fp[1]+.04,fp[2]]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.7,.78,32]}/><meshBasicMaterial color="#FACC15" toneMapped={false}/></mesh>}
{passPin&&<Pin p={passPin.slice(0,3)} text={passPin[3]}/>}
{children}
<mesh receiveShadow position={[0,-.87,0]}><cylinderGeometry args={[4.3,4.3,.1,64]}/><meshStandardMaterial color="#1a1c20" metalness={.6} roughness={.5}/></mesh>
<Suspense fallback={null}><Warehouse/></Suspense>
<Sparkles count={90} scale={[14,5,14]} position={[0,2.2,0]} size={3} speed={.45} noise={.6} color="#ff8a3a" opacity={.7}/>
<ContactShadows position={[0,-.815,0]} opacity={.6} scale={12} blur={2.4} far={3}/>
</Suspense>
<OrbitControls ref={ctl} makeDefault enablePan={false} enableDamping minDistance={2.2} maxDistance={9.5} minPolarAngle={.35} maxPolarAngle={Math.PI/2.05}/>
<Rig view={v} ctl={ctl}/>
</Canvas>}
