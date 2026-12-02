/** On/off toggle. */
export interface SwitchProps{ checked?:boolean; defaultChecked?:boolean; label?:React.ReactNode; disabled?:boolean; onChange?:(on:boolean)=>void; }
export declare function Switch(props:SwitchProps):JSX.Element;
