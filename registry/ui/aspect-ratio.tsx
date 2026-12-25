import type { ReactNode } from "react";
export interface AspectRatioProps { ratio?:number; children:ReactNode; className?:string }
export function AspectRatio({ratio=16/9,children,className=""}:AspectRatioProps){
 const safe=Number.isFinite(ratio)&&ratio>0?ratio:16/9;
 return <div style={{aspectRatio:safe}} className={"relative w-full overflow-hidden rounded-lg "+className}><div className="absolute inset-0">{children}</div></div>
}
