/** Figure + unit + small descriptor, as used in deck stat grids. */
export interface StatProps{ value:React.ReactNode; unit?:string; label?:string; size?:'sm'|'md'|'lg'|'xl'; tone?:'ink'|'brand'|'onBrand'; align?:'left'|'center'|'right'; }
export declare function Stat(props:StatProps):JSX.Element;
