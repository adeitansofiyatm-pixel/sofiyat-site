/** Modal dialog over a blurred dark overlay. */
export interface DialogProps{ open:boolean; onClose?:()=>void; title?:React.ReactNode; footer?:React.ReactNode; width?:number; children?:React.ReactNode; }
export declare function Dialog(props:DialogProps):JSX.Element|null;
