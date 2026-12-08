import {useState} from 'react';
import TrainingStage from '../components/canvas/SceneCanvas.jsx';
import {FireBadge} from '../components/ui/FireBadge.jsx';
import {ScenePanel} from '../components/ui/ScenePanel.jsx';
import {Glass,Btn,Fb} from '../components/ui/Hud.jsx';
import {FIRE_CLASSES,EXT_TYPES} from '../data/content.js';
export default function Identify({api}){
const[cls,setCls]=useState('A'),[type,setType]=useState(null),[solved,setSolved]=useState([]);
const f=FIRE_CLASSES[cls],ok=type&&f.ok.includes(type),danger=type&&f.bad.includes(type),t=EXT_TYPES[type];
const pick=k=>{setType(k);if(f.ok.includes(k)&&!solved.includes(cls)){const n=[...solved,cls];setSolved(n);api.grant('identify:'+cls,10,f.name+' matched');if(n.length===5){api.markComplete('identify',30);api.award('classmaster')}}};
return <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
<ScenePanel title="FIRE CLASS VISUALIZER" hint="Pick a class badge, then the right extinguisher"
overlay={<span className="hud-chip">● {f.name} · {f.fuel}</span>}
dock={Object.keys(FIRE_CLASSES).map(c=><FireBadge key={c} k={c} on={cls===c} done={solved.includes(c)} onClick={()=>{setCls(c);setType(null)}}/>)}>
<TrainingStage chapter="identify" tankColor={t?.color} bandColor={t?.band} gauge={.5} fireClass={cls} fireTag={f.short} fireLevel={ok?.05:danger?1.6:1}/></ScenePanel>
<Glass className="space-y-3 p-4"><b className="eyebrow">1 · What is burning?</b>
<p className="text-sm text-white/80"><b className="text-safety">{f.name}:</b> {f.fuel} <span className="text-white/50">({f.eg})</span></p>
<small className="block text-white/50">Choose a class badge in the dock below the scene.</small>
<b className="eyebrow">2 · Choose the extinguisher</b><div className="grid grid-cols-2 gap-2">{Object.entries(EXT_TYPES).map(([k,v])=><Btn key={k} on={type===k} onClick={()=>pick(k)}>{v.name}</Btn>)}</div>
{type&&<Fb ok={ok}>{ok?`${t.name} is suitable for ${f.name}. Always follow your site guidance and only fight small fires if trained with a clear exit.`:`${t.name} is not suitable for ${f.name}. ${danger?f.warn:'Check the label and site guidance.'}`}</Fb>}
<small className="text-white/50">{solved.length}/5 classes matched</small></Glass></div>}
