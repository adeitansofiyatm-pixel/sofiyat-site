/* Sofiyat Design System — component types (documentation). Each block is the component's own .d.ts, as written. */

// components/Button/Button.d.ts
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

// components/IconButton/IconButton.d.ts
/** Square icon-only button. Always pass a label for a11y. */
export interface IconButtonProps{ icon:string; label:string; variant?:'primary'|'secondary'|'ghost'|'dark'; size?:number; disabled?:boolean; onClick?:(e:any)=>void; style?:React.CSSProperties; }
export declare function IconButton(props:IconButtonProps):JSX.Element;

// components/Badge/Badge.d.ts
/** Small pill status/label. */
export interface BadgeProps{ tone?:'neutral'|'brand'|'solid'|'success'|'warning'|'danger'|'onBrand'; dot?:boolean; children?:React.ReactNode; style?:React.CSSProperties; }
export declare function Badge(props:BadgeProps):JSX.Element;

// components/Card/Card.d.ts
/**
 * Rounded panel — the core building block of every layout.
 * @startingPoint section="Display" subtitle="Card tones: white, tint, sky, brand, deep" viewport="700x300"
 */
export interface CardProps{ tone?:'default'|'elevated'|'tint'|'sky'|'brand'|'deep'|'dark'; padding?:number|string; radius?:'md'|'lg'|'xl'; interactive?:boolean; onClick?:()=>void; children?:React.ReactNode; style?:React.CSSProperties; }
export declare function Card(props:CardProps):JSX.Element;

// components/Quote/Quote.d.ts
/** Testimonial / pull quote with blue double-quote glyph. */
export interface QuoteProps{ author?:string; role?:string; tone?:'sky'|'white'|'brand'|'none'; children?:React.ReactNode; }
export declare function Quote(props:QuoteProps):JSX.Element;

// components/Stat/Stat.d.ts
/** Figure + unit + small descriptor, as used in deck stat grids. */
export interface StatProps{ value:React.ReactNode; unit?:string; label?:string; size?:'sm'|'md'|'lg'|'xl'; tone?:'ink'|'brand'|'onBrand'; align?:'left'|'center'|'right'; }
export declare function Stat(props:StatProps):JSX.Element;

// components/Tag/Tag.d.ts
/** Outlined chip — skills, tools, filters. */
export interface TagProps{ icon?:string; selected?:boolean; onClick?:()=>void; onRemove?:()=>void; children?:React.ReactNode; style?:React.CSSProperties; }
export declare function Tag(props:TagProps):JSX.Element;

// components/Dialog/Dialog.d.ts
/** Modal dialog over a blurred dark overlay. */
export interface DialogProps{ open:boolean; onClose?:()=>void; title?:React.ReactNode; footer?:React.ReactNode; width?:number; children?:React.ReactNode; }
export declare function Dialog(props:DialogProps):JSX.Element|null;

// components/Toast/Toast.d.ts
/** Dark transient notification. */
export interface ToastProps{ tone?:'info'|'success'|'warning'|'danger'; title:React.ReactNode; message?:React.ReactNode; onClose?:()=>void; style?:React.CSSProperties; }
export declare function Toast(props:ToastProps):JSX.Element;

// components/Tooltip/Tooltip.d.ts
/** Hover/focus hint. */
export interface TooltipProps{ label:React.ReactNode; placement?:'top'|'bottom'; children?:React.ReactNode; }
export declare function Tooltip(props:TooltipProps):JSX.Element;

// components/Checkbox/Checkbox.d.ts
/** Checkbox (square, blue fill + check). */
export interface CheckboxProps{ label?:React.ReactNode; checked?:boolean; defaultChecked?:boolean; disabled?:boolean; value?:string; name?:string; onChange?:(checked:boolean,value?:string)=>void; }
export declare function Checkbox(props:CheckboxProps):JSX.Element;
/** Radio (round, blue dot). Control with checked + onChange. */
export declare function Radio(props:CheckboxProps):JSX.Element;

// components/Input/Input.d.ts
/** Text field with label, hint and error; multiline renders a textarea. */
export interface InputProps{ label?:string; hint?:string; error?:string; icon?:string; multiline?:boolean; rows?:number; type?:string; placeholder?:string; value?:string; defaultValue?:string; disabled?:boolean; onChange?:(e:any)=>void; style?:React.CSSProperties; }
export declare function Input(props:InputProps):JSX.Element;

// components/Select/Select.d.ts
/** Native select styled to match Input. */
export interface SelectProps{ label?:string; options:(string|{value:string;label:string})[]; value?:string; defaultValue?:string; placeholder?:string; disabled?:boolean; onChange?:(e:any)=>void; style?:React.CSSProperties; }
export declare function Select(props:SelectProps):JSX.Element;

// components/Switch/Switch.d.ts
/** On/off toggle. */
export interface SwitchProps{ checked?:boolean; defaultChecked?:boolean; label?:React.ReactNode; disabled?:boolean; onChange?:(on:boolean)=>void; }
export declare function Switch(props:SwitchProps):JSX.Element;

// components/Icon/Icon.d.ts
/** Lucide icon rendered via CSS mask so it inherits currentColor. */
export interface IconProps{ /** Lucide icon name, kebab-case (e.g. "calendar-check") */ name:string; size?:number; color?:string; style?:React.CSSProperties; }
export declare function Icon(props:IconProps):JSX.Element;

// components/NavBar/NavBar.d.ts
/**
 * Top site navigation: wordmark, links, action slot.
 * @startingPoint section="Navigation" subtitle="Site header with wordmark and CTA" viewport="700x200"
 */
export interface NavBarProps{ brand?:string; links?:{id:string;label:string}[]; active?:string; onNavigate?:(id:string)=>void; actions?:React.ReactNode; tone?:'light'|'brand'; style?:React.CSSProperties; }
export declare function NavBar(props:NavBarProps):JSX.Element;

// components/Tabs/Tabs.d.ts
/** Segmented (pill) or underline tabs. */
export interface TabsProps{ items:{id:string;label:React.ReactNode}[]; value?:string; defaultValue?:string; onChange?:(id:string)=>void; variant?:'pill'|'underline'; style?:React.CSSProperties; }
export declare function Tabs(props:TabsProps):JSX.Element;
