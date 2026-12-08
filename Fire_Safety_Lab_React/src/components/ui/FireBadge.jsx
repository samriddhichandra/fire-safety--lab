const star=(cx,cy,R,r)=>Array.from({length:10},(_,i)=>{const a=(-90+i*36)*Math.PI/180,k=i%2?r:R;return`${(cx+Math.cos(a)*k).toFixed(1)},${(cy+Math.sin(a)*k).toFixed(1)}`}).join(' ');
/* Standard geometric fire-class symbols: A green triangle, B red square, C blue circle, D yellow star, K black hexagon */
const SHAPE={
A:{fill:'#16a34a',txt:'#fff',el:<polygon points="50,7 95,89 5,89"/>,ty:70},
B:{fill:'#dc2626',txt:'#fff',el:<rect x="9" y="9" width="82" height="82" rx="3"/>,ty:63},
C:{fill:'#2563eb',txt:'#fff',el:<circle cx="50" cy="50" r="43"/>,ty:63},
D:{fill:'#facc15',txt:'#18181b',el:<polygon points={star(50,52,46,20)}/>,ty:64},
K:{fill:'#0a0a0a',txt:'#fff',el:<polygon points="50,5 90,27 90,73 50,95 10,73 10,27"/>,ty:63}};
export function FireIcon({k,size=44}){const s=SHAPE[k];
return <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true"><g fill={s.fill} stroke="rgba(255,255,255,.85)" strokeWidth="4" strokeLinejoin="round">{s.el}</g>
<text x="50" y={s.ty} textAnchor="middle" fontSize="38" fontWeight="900" fill={s.txt} fontFamily="Inter,system-ui,sans-serif">{k}</text></svg>}
export function FireBadge({k,on,done,label,onClick}){
return <button onClick={onClick} aria-pressed={!!on} title={`Class ${k}${label?' · '+label:''}`} className={`badge-btn ${on?'badge-on':''}`}>
<span className="relative"><FireIcon k={k}/>{done&&<i className="badge-done">✓</i>}</span>
{label&&<small className="hidden max-w-[88px] text-center text-[9px] font-bold uppercase leading-tight tracking-wider text-white/70 sm:block">{label}</small>}</button>}
