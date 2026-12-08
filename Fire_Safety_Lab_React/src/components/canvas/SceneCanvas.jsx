import {lazy,Suspense} from 'react';
/* The whole 3D stack (three, drei, warehouse, extinguisher) is code-split behind this wrapper. */
const Stage=lazy(()=>import('./TrainingStage.jsx'));
export default function TrainingStage(props){return <Suspense fallback={<div className="skeleton h-full w-full rounded-none"/>}><Stage {...props}/></Suspense>}
