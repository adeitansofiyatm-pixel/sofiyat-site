/**
 * Primary action. Rectangular, 8px radius, Poppins 500.
 * @startingPoint section="Actions" subtitle="Buttons in every variant and size" viewport="700x260"
 */
export interface ButtonProps{
  variant?:'primary'|'deep'|'secondary'|'inverse'|'ghost';
  size?:'sm'|'md'|'lg';
  /** Lucide icon name before label */ icon?:string;
  /** Lucide icon name after label (e.g. "arrow-right", "chevron-right") */ iconRight?:string;
  disabled?:boolean; fullWidth?:boolean; type?:'button'|'submit';
  onClick?:(e:any)=>void; children?:React.ReactNode; style?:React.CSSProperties;
}
export declare function Button(props:ButtonProps):JSX.Element;
