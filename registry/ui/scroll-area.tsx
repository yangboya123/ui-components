import type { CSSProperties, ReactNode } from "react";
export interface ScrollAreaProps { label:string; children:ReactNode; height?:number|string; className?:string; style?:CSSProperties }
export function ScrollArea({label,children,height=200,className="",style}:ScrollAreaProps){
 return <div tabIndex={0} role="region" aria-label={label} style={{maxHeight:height,...style}} className={"w-full overflow-auto overscroll-contain rounded-lg border border-slate-300 bg-white focus-visible:outline-2 focus-visible:outline-indigo-600 [scrollbar-color:#94a3b8_transparent] [scrollbar-width:thin] "+className}>{children}</div>
}
