import {useState} from 'react';
import TrainingStage from '../components/canvas/SceneCanvas.jsx';
import {ScenePanel} from '../components/ui/ScenePanel.jsx';
import {Glass,Btn,Fb} from '../components/ui/Hud.jsx';
const SEQ=[.52,.12,.9,.64,.2,.84],kind=v=>v<.25?'under':v>.75?'over':'safe',L={under:'Under-charged',safe:'Safe (green zone)',over:'Over-charged'};
const Chip=({c,t})=><span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/80"><i className="h-2.5 w-2.5 rounded-full" style={{background:c}}/>{t}</span>;
export default function Pressure({api}){
const[i,setI]=useState(0),[phase,setPhase]=useState('idle'),[ans,setAns]=useState(null),[score,setScore]=useState(0);
const v=SEQ[i],done=i>=SEQ.length,right=ans&&ans===kind(v);
const answer=a=>{setAns(a);setPhase('done');if(a===kind(v)){setScore(s=>s+1);api.grant('pressure:'+i,10)}};
const next=()=>{const n=i+1;if(n>=SEQ.length&&score>=4){api.markComplete('pressure',30);api.award('pressure')}setI(n);setPhase('idle');setAns(null)};
const retry=()=>{setI(0);setScore(0);setPhase('idle');setAns(null)};
return <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
<ScenePanel title="GAUGE SIMULATOR" hint="Run the test, then classify the reading" overlay={<span className="hud-chip">● TEST {Math.min(i+1,SEQ.length)}/{SEQ.length} · SCORE {score}</span>}
dock={<><Chip c="#ef4444" t="Under-charged"/><Chip c="#22c55e" t="Safe"/><Chip c="#F97316" t="Over-charged"/></>}>
<TrainingStage chapter="pressure" gaugeValue={phase==='idle'||done?0:v}/></ScenePanel>
<Glass className="space-y-3 p-4"><b className="eyebrow">Test {Math.min(i+1,SEQ.length)} of {SEQ.length} · score {score}</b>
{!done&&phase==='idle'&&<Btn on onClick={()=>setPhase('read')} className="w-full">Run gauge test</Btn>}
{!done&&phase==='read'&&<><p className="text-sm text-white/80">Where is the needle? Classify the reading.</p>{Object.entries(L).map(([k,t])=><Btn key={k} onClick={()=>answer(k)} className="w-full text-left">{t}</Btn>)}</>}
{!done&&phase==='done'&&<><Fb ok={right}>{right?'Correct.':'Not quite.'} This reading is <b>{L[kind(v)]}</b>. {kind(v)==='safe'?'The unit can be relied on.':'Do not use it — tag it out of service and report it.'}</Fb><Btn on onClick={next}>{i===SEQ.length-1?'Finish':'Next reading'}</Btn></>}
{done&&<><Fb ok={score>=4}>{`You classified ${score}/${SEQ.length} correctly. ${score>=4?'Pressure Pro unlocked.':'Aim for 4 or more — try again.'}`}</Fb><Btn onClick={retry}>Retry</Btn></>}</Glass></div>}
