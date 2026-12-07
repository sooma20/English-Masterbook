import type {ReactNode} from 'react';
import {ChevronRight,type LucideIcon} from 'lucide-react';
export type Translate=(ar:string,en:string)=>string;
export function Panel({children,className='',label}:{children:ReactNode;className?:string;label?:string}){return <section className={'ui-panel '+className} aria-label={label}>{children}</section>}
export function SectionHeader({title,action,children}:{title:string;action?:{label:string;onClick:()=>void};children?:ReactNode}){return <div className="ui-heading"><h2>{title}</h2>{children}{action&&<button type="button" className="ui-text-action" onClick={action.onClick}>{action.label}<ChevronRight className="ui-chevron" size={16} aria-hidden="true"/></button>}</div>}
export function Meter({value,total,label}:{value:number;total:number;label:string}){return <progress className="ui-meter" aria-label={label} max={Math.max(1,total)} value={Math.min(Math.max(0,value),Math.max(1,total))}/>}
export function Metric({icon:Icon,label,value,detail,onClick}:{icon:LucideIcon;label:string;value:ReactNode;detail?:string;onClick:()=>void}){return <button type="button" className="ui-metric" onClick={onClick}><span className="ui-icon"><Icon size={20} aria-hidden="true"/></span><strong dir="auto">{value}</strong><span>{label}</span>{detail&&<small>{detail}</small>}</button>}
export function FeatureTile({icon:Icon,title,description,meta,onClick}:{icon:LucideIcon;title:string;description:string;meta?:string;onClick:()=>void}){return <button type="button" className="ui-feature" onClick={onClick}><span className="ui-icon"><Icon size={23} aria-hidden="true"/></span><span className="ui-feature-text"><strong>{title}</strong><small>{description}</small>{meta&&<span className="ui-meta">{meta}</span>}</span><ChevronRight className="ui-chevron" size={17} aria-hidden="true"/></button>}

/** Shared accessible view control, with explicit selected state. */
export function ViewSwitch<T extends string>({label,value,options,onChange}:{label:string;value:T;options:readonly {value:T;label:string}[];onChange:(v:T)=>void}){
 return <div className="lx-view-switch" role="group" aria-label={label}>{options.map(o=><button type="button" key={o.value} aria-pressed={value===o.value} onClick={()=>onChange(o.value)}>{o.label}</button>)}</div>;
}
