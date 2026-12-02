/** Testimonial / pull quote with blue double-quote glyph. */
export interface QuoteProps{ author?:string; role?:string; tone?:'sky'|'white'|'brand'|'none'; children?:React.ReactNode; }
export declare function Quote(props:QuoteProps):JSX.Element;
