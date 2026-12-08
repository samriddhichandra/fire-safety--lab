import {useState} from 'react';
import TrainingStage from '../components/canvas/SceneCanvas.jsx';
import {ScenePanel} from '../components/ui/ScenePanel.jsx';
import {Glass,Btn} from '../components/ui/Hud.jsx';
import {PARTS,INSPECT,focusOf} from '../data/content.js';
export default function Detective({api}){
const[found,setFound]=useState([]),[sel,setSel]=useState(null);
const pick=id=>{setSel(id);if(found.includes(id)||!INSPECT.includes(id))return;const n=[...found,id];setFound(n);api.grant('detective:'+id,5);if(n.length===INSPECT.length){api.markComplete('detective',30);api.award('inspector')}};
return <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
<ScenePanel title="INSPECTION BAY" hint="Drag to rotate · click glowing hotspots" overlay={<span className="hud-chip">● INSPECTION {found.length}/{INSPECT.length}</span>}><TrainingStage chapter="detective" view={sel&&PARTS[sel]?focusOf(sel):'hero'} hotspots={INSPECT} found={found} active={sel} onPick={pick}/></ScenePanel>
<Glass className="p-4"><b className="eyebrow">Inspection checklist · {found.length}/{INSPECT.length}</b><ul className="mt-3 space-y-2">{INSPECT.map(id=><li key={id}><button onClick={()=>pick(id)} className={`btn w-full text-left ${found.includes(id)?'!border-emerald-400/50 text-emerald-200':''} ${sel===id?'btn-on':''}`}>{found.includes(id)?'✓':'○'} {PARTS[id].check}</button></li>)}</ul>
{sel&&<p className="fb good pop mt-3"><b>{PARTS[sel].name}.</b> {PARTS[sel].text}</p>}
{found.length===INSPECT.length&&<p className="fb good pop mt-3">Inspection complete. If any check fails in real life, do not use the unit — report it.</p>}
<Btn className="mt-3" onClick={()=>{setFound([]);setSel(null)}}>Reset inspection</Btn></Glass></div>}
