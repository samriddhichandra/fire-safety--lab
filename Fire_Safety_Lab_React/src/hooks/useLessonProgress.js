import { useEffect, useReducer, useCallback } from 'react';
import { BADGES } from '../data/content.js';
const KEY='fsl-progress-v2',init={completed:[],xp:0,badges:[],awarded:{},gain:null};
const load=()=>{try{return{...init,...JSON.parse(localStorage.getItem(KEY)||'{}'),gain:null}}catch{return init}};
function reducer(s,a){switch(a.t){
case'grant':return s.awarded[a.key]?s:{...s,xp:s.xp+a.xp,awarded:{...s.awarded,[a.key]:1},gain:{id:Date.now()+Math.random(),text:`+${a.xp} XP${a.label?' · '+a.label:''}`}};
case'complete':return s.completed.includes(a.id)?s:{...s,completed:[...s.completed,a.id]};
case'badge':return s.badges.includes(a.id)?s:{...s,badges:[...s.badges,a.id],gain:{id:Date.now()+Math.random(),text:`Badge unlocked: ${BADGES[a.id].name}`}};
case'reset':return init;default:return s}}
export function useLessonProgress(total){
const[s,d]=useReducer(reducer,undefined,load);
useEffect(()=>{try{const{gain,...rest}=s;localStorage.setItem(KEY,JSON.stringify(rest))}catch{}},[s]);
const grant=useCallback((key,xp,label)=>d({t:'grant',key,xp,label}),[]);
const award=useCallback(id=>d({t:'badge',id}),[]);
const markComplete=useCallback((id,xp=25)=>{d({t:'complete',id});d({t:'grant',key:'complete:'+id,xp,label:'Chapter complete'})},[]);
const reset=useCallback(()=>d({t:'reset'}),[]);
return{completed:s.completed,xp:s.xp,level:Math.floor(s.xp/100)+1,badges:s.badges,gain:s.gain,grant,award,markComplete,reset,percent:Math.round(s.completed.length/total*100)};}
