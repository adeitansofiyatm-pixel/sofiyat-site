/** Segmented (pill) or underline tabs. */
export interface TabsProps{ items:{id:string;label:React.ReactNode}[]; value?:string; defaultValue?:string; onChange?:(id:string)=>void; variant?:'pill'|'underline'; style?:React.CSSProperties; }
export declare function Tabs(props:TabsProps):JSX.Element;
