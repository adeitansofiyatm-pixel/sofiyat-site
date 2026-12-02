/**
 * Rounded panel — the core building block of every layout.
 * @startingPoint section="Display" subtitle="Card tones: white, tint, sky, brand, deep" viewport="700x300"
 */
export interface CardProps{ tone?:'default'|'elevated'|'tint'|'sky'|'brand'|'deep'|'dark'; padding?:number|string; radius?:'md'|'lg'|'xl'; interactive?:boolean; onClick?:()=>void; children?:React.ReactNode; style?:React.CSSProperties; }
export declare function Card(props:CardProps):JSX.Element;
