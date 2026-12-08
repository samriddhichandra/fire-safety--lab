import {useState} from 'react';
import TrainingStage from '../components/canvas/SceneCanvas.jsx';
import {ScenePanel} from '../components/ui/ScenePanel.jsx';
import {Glass,Btn} from '../components/ui/Hud.jsx';
import {PARTS} from '../data/content.js';
const IDS=Object.keys(PARTS);
export default function Anatomy({api}){
const[ex,setEx]=useState(false),[sel,setSel]=useState(null),[seen,setSeen]=useState([]);
const pick=id=>{setSel(id);if(seen.includes(id))return;const n=[...seen,id];setSeen(n);api.grant('anatomy:'+id,3);if(n.length===IDS.length){api.markComplete('anatomy',30);api.award('anatomy')}};
return <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
<ScenePanel title="ANATOMY EXPLORER" hint="Toggle exploded view · click parts" overlay={<span className="hud-chip">● PARTS {seen.length}/{IDS.length}</span>}
dock={<Btn on={ex} onClick={()=>setEx(!ex)} className="min-w-[150px]">{ex?'⇲ Assemble':'⇱ Explode view'}</Btn>}>
<TrainingStage chapter="anatomy" exploded={ex} hotspots={IDS} found={seen} active={sel} onPick={pick}/></ScenePanel>
<Glass className="space-y-3 p-4"><b className="eyebrow">Component callouts</b>
<div className="flex flex-wrap gap-2">{IDS.map(id=><Btn key={id} on={sel===id} onClick={()=>pick(id)} className="!px-2 !py-1 text-xs">{seen.includes(id)?'✓ ':''}{PARTS[id].name}</Btn>)}</div>
<div className="fb good pop min-h-[84px]">{sel?<><b>{PARTS[sel].name}</b><br/>{PARTS[sel].text}</>:'Select a part to see what it does.'}</div>
<small className="text-white/50">{seen.length}/{IDS.length} parts explored</small></Glass></div>}
