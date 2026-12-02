/** Text field with label, hint and error; multiline renders a textarea. */
export interface InputProps{ label?:string; hint?:string; error?:string; icon?:string; multiline?:boolean; rows?:number; type?:string; placeholder?:string; value?:string; defaultValue?:string; disabled?:boolean; onChange?:(e:any)=>void; style?:React.CSSProperties; }
export declare function Input(props:InputProps):JSX.Element;
