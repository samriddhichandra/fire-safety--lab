export const Glass=({className='',children})=><div className={`glass ${className}`}>{children}</div>;
export const Btn=({on,className='',...p})=><button className={`btn ${on?'btn-on':''} ${className}`} {...p}/>;
export const Fb=({ok,children})=><p key={String(children)} className={`fb pop ${ok?'good':'bad shake'}`}>{children}</p>;
