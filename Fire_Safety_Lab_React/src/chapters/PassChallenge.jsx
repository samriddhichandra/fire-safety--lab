import {useEffect,useState} from 'react';
import TrainingStage from '../components/canvas/SceneCanvas.jsx';
import {ScenePanel} from '../components/ui/ScenePanel.jsx';
import {Glass,Btn} from '../components/ui/Hud.jsx';
const STEPS=[['P','Pull the pin','Break the tamper seal and pull the safety pin.'],['A','Aim low','Aim the nozzle at the base of the fire.'],['S','Squeeze','Squeeze the lever to discharge.'],['S','Sweep','Sweep side to side across the base until the fire is out.']];
export default function PassChallenge({api}){
const[step,setStep]=useState(0),[play,setPlay]=useState(false);
useEffect(()=>{if(!play)return;const t=setTimeout(()=>{if(step<4)setStep(step+1);else setPlay(false)},2600);return()=>clearTimeout(t)},[play,step]);
useEffect(()=>{if(step===4){const t=setTimeout(()=>{api.markComplete('pass',30);api.grant('pass:run',20);api.award('pass')},2500);return()=>clearTimeout(t)}},[step]);
const cur=step>0?STEPS[step-1]:null;
return <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
<ScenePanel title="PASS SIMULATOR" hint="Play the sequence or step through it" overlay={<span className="hud-chip">● STEP {step}/4{step===4?' · FIRE OUT':''}</span>}
dock={<>{STEPS.map(([l],k)=><Btn key={k} on={step===k+1} onClick={()=>{setPlay(false);setStep(k+1)}} className="!px-3 text-center text-base font-black">{l}</Btn>)}<i className="mx-1 h-6 w-px bg-white/15"/>
<Btn on onClick={()=>{if(step>=4)setStep(0);setPlay(true)}} disabled={play}>▶ Play</Btn><Btn onClick={()=>setPlay(false)} disabled={!play}>❚❚ Pause</Btn><Btn onClick={()=>{setPlay(false);setStep(0)}}>↺ Reset</Btn></>}>
<TrainingStage chapter="pass" passStep={step} fireClass="A"/></ScenePanel>
<Glass className="space-y-3 p-4"><b className="eyebrow">Step {step}/4</b>
<ol className="space-y-2">{STEPS.map(([l,t],k)=><li key={k} className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${step===k+1?'border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.4)]':step>k+1?'border-emerald-400/40 text-emerald-200':'border-white/10 text-white/60'}`}><b className="head w-5 text-lg">{step>k+1?'✓':l}</b>{t}</li>)}</ol>
<p className="fb good min-h-[72px]">{cur?<><b>{cur[1]}.</b> {cur[2]}</>:'Ready. Press Play to watch the full PASS sequence.'}</p>
<small className="block text-white/50">Only attempt this if trained and you have a clear escape route.</small></Glass></div>}
