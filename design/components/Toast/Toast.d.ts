/** Dark transient notification. */
export interface ToastProps{ tone?:'info'|'success'|'warning'|'danger'; title:React.ReactNode; message?:React.ReactNode; onClose?:()=>void; style?:React.CSSProperties; }
export declare function Toast(props:ToastProps):JSX.Element;
