/** Checkbox (square, blue fill + check). */
export interface CheckboxProps{ label?:React.ReactNode; checked?:boolean; defaultChecked?:boolean; disabled?:boolean; value?:string; name?:string; onChange?:(checked:boolean,value?:string)=>void; }
export declare function Checkbox(props:CheckboxProps):JSX.Element;
/** Radio (round, blue dot). Control with checked + onChange. */
export declare function Radio(props:CheckboxProps):JSX.Element;
