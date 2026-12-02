/** Small pill status/label. */
export interface BadgeProps{ tone?:'neutral'|'brand'|'solid'|'success'|'warning'|'danger'|'onBrand'; dot?:boolean; children?:React.ReactNode; style?:React.CSSProperties; }
export declare function Badge(props:BadgeProps):JSX.Element;
