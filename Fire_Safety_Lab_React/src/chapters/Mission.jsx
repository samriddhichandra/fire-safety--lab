import {useEffect,useState} from 'react';
import TrainingStage from '../components/canvas/SceneCanvas.jsx';
import {ScenePanel} from '../components/ui/ScenePanel.jsx';
import {ProgressBar} from '../components/ui/ProgressBar.jsx';
import {Glass,Btn,Fb} from '../components/ui/Hud.jsx';
import {SCENARIOS,BADGES} from '../data/content.js';
const LIMIT=20,TIMEOUT='__timeout';
export default function Mission({api}){
const[i,setI]=useState(0),[pick,setPick]=useState(null),[score,setScore]=useState(0),[pts,setPts]=useState(0),[gain,setGain]=useState(0),[t,setT]=useState(LIMIT);
const done=i>=SCENARIOS.length,s=SCENARIOS[Math.min(i,SCENARIOS.length-1)],ok=pick&&pick===s.ok,sc=s.scene;
/* per-scenario countdown; pauses once answered */
useEffect(()=>{if(pick||done)return;setT(LIMIT);const id=setInterval(()=>setT(x=>Math.max(0,x-1)),1000);return()=>clearInterval(id)},[i,pick,done]);
useEffect(()=>{if(t<=0&&!pick&&!done)setPick(TIMEOUT)},[t,pick,done]);
const answer=v=>{if(pick)return;setPick(v);if(v===s.ok){const g=50+Math.round(t/LIMIT*25);setGain(g);setPts(x=>x+g);setScore(x=>x+1);api.grant('mission:'+i,g,'Correct call');if(i===0)api.award('evac')}};
const next=()=>{const n=i+1;if(n>=SCENARIOS.length){api.markComplete('mission',40);if(score>=4)api.award('champion')}setI(n);setPick(null)};
const retry=()=>{setI(0);setPick(null);setScore(0);setPts(0);setGain(0)};
const low=!pick&&!done&&t<=6;
return <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
<ScenePanel title="FIELD SCENARIO" hint={`Scenario ${Math.min(i+1,5)} of 5`}
overlay={<div className="flex w-full flex-wrap items-start justify-between gap-2">
<div className="flex flex-col gap-1.5"><span className={`hud-chip ${low?'!border-red-500 !text-red-300 animate-pulse':''}`}>⏱ {done?'--':String(t).padStart(2,'0')}s</span>
<div className="w-28"><ProgressBar value={done?0:t/LIMIT*100}/></div></div>
<div className="flex flex-col items-end gap-1.5"><span className="hud-chip">SCORE {pts}</span><span className="hud-chip">LVL {api.level} · {api.xp%100}/100 XP</span><span className="hud-chip">🏅 {api.badges.length}/{Object.keys(BADGES).length} BADGES</span></div></div>}>
<TrainingStage chapter="mission" view={sc.view||'wide'} gauge={sc.gauge??.5} bandColor={ok?'#22c55e':'#FACC15'} fireClass={sc.kind||undefined} fireLevel={pick?(ok?.05:sc.level+.9):sc.level}/></ScenePanel>
<Glass className="space-y-3 p-4"><b className="eyebrow">XP {api.xp} · Level {api.level} · {score}/5 correct</b>
{!done?<><h3 className="head text-xl leading-tight">{s.q}</h3>{s.opts.map(([v,tx],k)=><Btn key={v} on={pick===v} disabled={!!pick&&pick!==v} onClick={()=>answer(v)} className="w-full text-left"><b className="mr-2 text-safety">{'AB C'[k===2?3:k]}</b>{tx}</Btn>)}
{pick&&<><Fb ok={ok}>{ok?`${s.good} +${gain} XP`:`${pick===TIMEOUT?'Time’s up. ':''}${s.bad}`}</Fb><Btn on onClick={next}>{i===SCENARIOS.length-1?'See results':'Next scenario'}</Btn></>}</>
:<><h3 className="head text-2xl">Mission {score>=4?'complete':'debrief'}</h3><Fb ok={score>=4}>{`${score}/5 correct · ${pts} mission points. ${score>=4?'Safety Champion badge unlocked.':'Review the chapters and try again — you need 4 to earn the badge.'}`}</Fb><Btn onClick={retry}>Retry mission</Btn></>}</Glass></div>}
