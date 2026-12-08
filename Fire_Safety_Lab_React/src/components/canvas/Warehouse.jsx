import {useEffect,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {Grid} from '@react-three/drei';
import * as THREE from 'three';

/* Procedural industrial warehouse: concrete floor + grid, hazard boundaries, walls, pillars, pipes, crates,
   hose-reel cabinet, ceiling light shafts (cheap volumetric feel) and a pulsing emergency beacon. */

function HazardRing({r=4,n=72}){
  const im=useRef();
  useEffect(()=>{
    const o=new THREE.Object3D(),c=new THREE.Color();
    for(let i=0;i<n;i++){
      const a=i/n*Math.PI*2;
      o.position.set(Math.cos(a)*r,0,Math.sin(a)*r);o.rotation.set(0,-a-Math.PI/2,0);o.updateMatrix();
      im.current.setMatrixAt(i,o.matrix);im.current.setColorAt(i,c.set(i%2?'#0a0a0a':'#FACC15'));
    }
    im.current.instanceMatrix.needsUpdate=true;im.current.instanceColor.needsUpdate=true;
  },[r,n]);
  return <instancedMesh ref={im} args={[null,null,n]} position={[0,-.808,0]}>
    <boxGeometry args={[2*Math.PI*r/n*1.02,.012,.24]}/><meshBasicMaterial toneMapped={false}/></instancedMesh>;
}

const Line=({p,s})=><mesh position={p}><boxGeometry args={s}/><meshBasicMaterial color="#FACC15" toneMapped={false}/></mesh>;

function Beacon(){
  const l=useRef(),m=useRef();
  useFrame(({clock})=>{const k=.5+.5*Math.sin(clock.elapsedTime*4);l.current.intensity=10+60*k;m.current.emissiveIntensity=.4+2.4*k});
  return <group position={[-9.5,6.2,-10.4]}>
    <mesh><cylinderGeometry args={[.28,.34,.4,16]}/><meshStandardMaterial ref={m} color="#7f1d1d" emissive="#ff3b1f" emissiveIntensity={1}/></mesh>
    <pointLight ref={l} color="#ff3b1f" distance={14} intensity={30}/></group>;
}

function LightShaft({x,z}){
  return <group position={[x,0,z]}>
    <mesh position={[0,7.1,0]}><boxGeometry args={[2.2,.15,.5]}/><meshBasicMaterial color="#ffe2b0" toneMapped={false}/></mesh>
    <mesh position={[0,3.45,0]} rotation={[Math.PI,0,0]}><coneGeometry args={[3,7.2,24,1,true]}/>
      <meshBasicMaterial color="#ffb766" transparent opacity={.045} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending}/></mesh>
  </group>;
}

const Crate=({p,s=[1.2,1.2,1.2],r=0})=><mesh position={p} rotation={[0,r,0]} castShadow receiveShadow>
  <boxGeometry args={s}/><meshStandardMaterial color="#5b4129" roughness={.9}/></mesh>;

export default function Warehouse(){
  const ribs=[-12,-9,-6,-3,0,3,6,9,12];
  return <group>
    {/* concrete floor + tactical grid */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.93,0]} receiveShadow><planeGeometry args={[60,60]}/><meshStandardMaterial color="#141517" metalness={.35} roughness={.75}/></mesh>
    <Grid position={[0,-.925,0]} args={[40,40]} cellSize={1} cellThickness={.6} cellColor="#2b2d33" sectionSize={5} sectionThickness={1.2} sectionColor="#8a3512" fadeDistance={26} fadeStrength={1.6} infiniteGrid/>
    {/* hazard-yellow boundaries */}
    <HazardRing/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.809,0]}><ringGeometry args={[3.55,3.6,64]}/><meshBasicMaterial color="#FACC15" toneMapped={false}/></mesh>
    <Line p={[0,-.92,-8.5]} s={[18,.01,.2]}/><Line p={[0,-.92,8.5]} s={[18,.01,.2]}/>
    <Line p={[-9,-.92,0]} s={[.2,.01,17]}/><Line p={[9,-.92,0]} s={[.2,.01,17]}/>
    {/* walls */}
    <mesh position={[0,5,-11]} receiveShadow><boxGeometry args={[40,12,.4]}/><meshStandardMaterial color="#17191d" metalness={.5} roughness={.7}/></mesh>
    <mesh position={[-14,5,-2]}><boxGeometry args={[.4,12,26]}/><meshStandardMaterial color="#15171b" metalness={.5} roughness={.7}/></mesh>
    <mesh position={[14,5,-2]}><boxGeometry args={[.4,12,26]}/><meshStandardMaterial color="#15171b" metalness={.5} roughness={.7}/></mesh>
    {ribs.map(x=><mesh key={x} position={[x,5,-10.7]}><boxGeometry args={[.25,12,.3]}/><meshStandardMaterial color="#23262c" metalness={.7} roughness={.4}/></mesh>)}
    {/* pillars with red/white safety bands */}
    {[-8,8].map(x=><group key={x} position={[x,0,-8.5]}>
      <mesh castShadow><cylinderGeometry args={[.38,.38,12,20]}/><meshStandardMaterial color="#2a2d33" metalness={.8} roughness={.35}/></mesh>
      <mesh position={[0,-.1,0]}><cylinderGeometry args={[.4,.4,1.2,20]}/><meshStandardMaterial color="#FACC15" roughness={.5}/></mesh>
      <mesh position={[0,1.4,0]}><cylinderGeometry args={[.4,.4,.2,20]}/><meshStandardMaterial color="#b3141f" emissive="#b3141f" emissiveIntensity={.5}/></mesh></group>)}
    {/* overhead pipes */}
    {[5.6,6.2,6.8].map((y,i)=><mesh key={y} position={[0,y,-10.3+i*.1]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.14,.14,40,12]}/><meshStandardMaterial color={i===1?'#7f1d1d':'#3a3f47'} metalness={.85} roughness={.3}/></mesh>)}
    {/* hose reel cabinet */}
    <group position={[-5.5,1.1,-10.4]}>
      <mesh><boxGeometry args={[1.9,2.6,.5]}/><meshStandardMaterial color="#a31621" metalness={.4} roughness={.45}/></mesh>
      <mesh position={[0,0,.28]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.6,.2,12,32]}/><meshStandardMaterial color="#d4d8dd" metalness={.9} roughness={.25}/></mesh>
      <mesh position={[0,1.45,.1]}><boxGeometry args={[1.9,.25,.55]}/><meshBasicMaterial color="#FACC15"/></mesh></group>
    {/* crates & drums */}
    <Crate p={[-10,-.3,-7]} s={[1.6,1.2,1.6]} r={.3}/><Crate p={[-10,.9,-7]} s={[1.1,1.1,1.1]} r={-.2}/><Crate p={[10,-.3,-6.5]} s={[1.8,1.2,1.4]} r={-.4}/><Crate p={[11.5,-.3,-4]} s={[1.2,1.2,1.2]}/>
    {[[7.5,-9],[8.5,-8.4]].map(([x,z],i)=><mesh key={i} position={[x,-.25,z]} castShadow><cylinderGeometry args={[.45,.45,1.2,20]}/><meshStandardMaterial color={i?'#7f1d1d':'#1f3a5f'} metalness={.6} roughness={.4}/></mesh>)}
    {/* light shafts + beacon */}
    <LightShaft x={-4} z={-5}/><LightShaft x={5} z={-4}/><Beacon/>
  </group>;
}
