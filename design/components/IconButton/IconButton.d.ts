/** Square icon-only button. Always pass a label for a11y. */
export interface IconButtonProps{ icon:string; label:string; variant?:'primary'|'secondary'|'ghost'|'dark'; size?:number; disabled?:boolean; onClick?:(e:any)=>void; style?:React.CSSProperties; }
export declare function IconButton(props:IconButtonProps):JSX.Element;
