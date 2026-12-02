/**
 * Top site navigation: wordmark, links, action slot.
 * @startingPoint section="Navigation" subtitle="Site header with wordmark and CTA" viewport="700x200"
 */
export interface NavBarProps{ brand?:string; links?:{id:string;label:string}[]; active?:string; onNavigate?:(id:string)=>void; actions?:React.ReactNode; tone?:'light'|'brand'; style?:React.CSSProperties; }
export declare function NavBar(props:NavBarProps):JSX.Element;
