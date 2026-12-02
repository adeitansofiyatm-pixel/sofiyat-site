/* @ds-bundle: {"format":4,"namespace":"SofiyatDesignSystem_52e14a","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Quote","sourcePath":"components/display/Quote.jsx"},{"name":"Stat","sourcePath":"components/display/Stat.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Radio","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"1536f7db3424","components/actions/IconButton.jsx":"5e14807eac15","components/display/Badge.jsx":"bd35ec753786","components/display/Card.jsx":"8a3151f83162","components/display/Quote.jsx":"dc8a2740dbe5","components/display/Stat.jsx":"94a0ae22b065","components/display/Tag.jsx":"2bd945652208","components/feedback/Dialog.jsx":"d6efbb0e1700","components/feedback/Toast.jsx":"b0880546286a","components/feedback/Tooltip.jsx":"030c0b6ac6c8","components/forms/Checkbox.jsx":"d2e9521e0b3e","components/forms/Input.jsx":"2af487d3dda1","components/forms/Select.jsx":"4dfa8b6740ba","components/forms/Switch.jsx":"2bde4ef0f760","components/icons/Icon.jsx":"c07b68a8ac9e","components/navigation/NavBar.jsx":"92e70c4ba5ac","components/navigation/Tabs.jsx":"2d32c89b129c","ui_kits/portfolio/Contact.jsx":"b7c1515c362b","ui_kits/portfolio/Hero.jsx":"4d85f4c51082","ui_kits/portfolio/Services.jsx":"630ff1c1e23f","ui_kits/portfolio/Work.jsx":"b2d742b62032"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SofiyatDesignSystem_52e14a = window.SofiyatDesignSystem_52e14a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/display/Badge.jsx
try { (() => {
const T = {
  neutral: ['var(--surface-muted)', 'var(--text-body)'],
  brand: ['var(--blue-100)', 'var(--blue-600)'],
  solid: ['var(--accent)', '#fff'],
  success: ['var(--success-soft)', 'var(--success)'],
  warning: ['var(--warning-soft)', '#9A6100'],
  danger: ['var(--danger-soft)', 'var(--danger)'],
  onBrand: ['rgba(255,255,255,.18)', '#fff']
};
function Badge({
  tone = 'neutral',
  dot,
  children,
  style
}) {
  const [bg, fg] = T[tone] || T.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 24,
      padding: '0 10px',
      borderRadius: 999,
      background: bg,
      color: fg,
      font: '500 12px/1 var(--font-sans)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
const T = {
  default: {
    background: 'var(--surface-card)',
    color: 'var(--text-body)',
    border: '1px solid var(--border-subtle)'
  },
  elevated: {
    background: 'var(--surface-card)',
    color: 'var(--text-body)',
    border: '1px solid transparent',
    boxShadow: 'var(--shadow-2)'
  },
  tint: {
    background: 'var(--surface-tint)',
    color: 'var(--text-body)',
    border: '1px solid transparent'
  },
  sky: {
    background: 'var(--surface-sky)',
    color: 'var(--text-body)',
    border: '1px solid transparent'
  },
  brand: {
    background: 'var(--surface-brand)',
    color: 'var(--text-on-brand)',
    border: '1px solid transparent'
  },
  deep: {
    background: 'var(--surface-brand-deep)',
    color: 'var(--text-on-brand)',
    border: '1px solid transparent'
  },
  dark: {
    background: 'var(--ink-900)',
    color: 'var(--ink-200)',
    border: '1px solid transparent'
  }
};
function Card({
  tone = 'default',
  padding = 28,
  radius = 'lg',
  interactive,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      borderRadius: 'var(--radius-' + radius + ')',
      padding,
      overflow: 'hidden',
      position: 'relative',
      ...T[tone],
      cursor: interactive ? 'pointer' : undefined,
      transform: interactive && h ? 'translateY(-3px)' : 'none',
      boxShadow: interactive && h ? 'var(--shadow-3)' : T[tone].boxShadow,
      transition: 'transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Quote.jsx
try { (() => {
function Quote({
  children,
  author,
  role,
  tone = 'sky'
}) {
  const bg = {
    sky: 'var(--surface-sky)',
    white: 'var(--surface-card)',
    brand: 'var(--surface-brand)',
    none: 'transparent'
  }[tone];
  const on = tone === 'brand';
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      background: bg,
      borderRadius: 'var(--radius-lg)',
      padding: tone === 'none' ? 0 : '24px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      font: '700 56px/0.7 var(--font-sans)',
      color: on ? 'var(--sky-300)' : 'var(--accent)',
      height: 26
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: '8px 0 0',
      font: 'var(--text-body-lg)',
      color: on ? '#fff' : 'var(--text-strong)',
      textWrap: 'pretty'
    }
  }, children), author && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 14,
      font: 'var(--text-small)',
      color: on ? 'rgba(255,255,255,.8)' : 'var(--text-muted)',
      textAlign: 'right'
    }
  }, "\u2014 ", author, role && ', ' + role));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Quote.jsx", error: String((e && e.message) || e) }); }

// components/display/Stat.jsx
try { (() => {
function Stat({
  value,
  unit,
  label,
  size = 'md',
  tone = 'ink',
  align = 'left'
}) {
  const fs = {
    sm: 20,
    md: 28,
    lg: 48,
    xl: 120
  }[size];
  const vc = tone === 'brand' ? 'var(--accent)' : tone === 'onBrand' ? '#fff' : 'var(--text-strong)';
  const uc = tone === 'brand' ? 'var(--accent-soft)' : vc;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: size === 'xl' ? 12 : 6,
      textAlign: align
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: (size === 'xl' ? 700 : 600) + ' ' + fs + 'px/0.95 var(--font-sans)',
      letterSpacing: size === 'xl' ? '-0.05em' : '-0.02em',
      color: vc
    }
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      color: uc,
      fontSize: size === 'xl' ? '0.6em' : '1em',
      marginLeft: size === 'xl' ? 0 : 4
    }
  }, unit)), label && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      fontSize: size === 'xl' || size === 'lg' ? 13 : 11,
      color: tone === 'onBrand' ? 'rgba(255,255,255,.8)' : 'var(--text-muted)',
      maxWidth: 180
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Stat.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children,
  placement = 'top'
}) {
  const [s, setS] = React.useState(false);
  const pos = placement === 'top' ? {
    bottom: 'calc(100% + 8px)'
  } : {
    top: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setS(true),
    onMouseLeave: () => setS(false),
    onFocus: () => setS(true),
    onBlur: () => setS(false),
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      ...pos,
      transform: 'translateX(-50%) translateY(' + (s ? 0 : 4) + 'px)',
      opacity: s ? 1 : 0,
      pointerEvents: 'none',
      background: 'var(--ink-900)',
      color: '#fff',
      font: '500 12px/1.3 var(--font-sans)',
      padding: '6px 10px',
      borderRadius: 6,
      whiteSpace: 'nowrap',
      transition: 'opacity var(--dur-fast),transform var(--dur-fast) var(--ease-out)',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked ?? inner;
  const t = () => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer',
      font: 'var(--text-body)',
      color: 'var(--text-strong)',
      opacity: disabled ? .5 : 1
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": on,
    onClick: t,
    style: {
      width: 40,
      height: 24,
      borderRadius: 999,
      border: 0,
      padding: 2,
      background: on ? 'var(--accent)' : 'var(--ink-300)',
      cursor: 'pointer',
      transition: 'background var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-1)',
      transform: on ? 'translateX(16px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CDN = 'https://unpkg.com/lucide-static@0.460.0/icons/';
function Icon({
  name,
  size = 18,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = 'url(' + CDN + name + '.svg) center/contain no-repeat';
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMask: url,
      mask: url,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const V = {
  primary: {
    background: 'var(--accent)',
    color: 'var(--text-on-brand)',
    border: '1px solid transparent',
    hover: 'var(--accent-hover)'
  },
  deep: {
    background: 'var(--surface-brand-deep)',
    color: 'var(--text-on-brand)',
    border: '1px solid transparent',
    hover: 'var(--blue-700)'
  },
  secondary: {
    background: 'var(--surface-card)',
    color: 'var(--text-strong)',
    border: '1px solid var(--border-subtle)',
    hover: 'var(--ink-50)'
  },
  inverse: {
    background: 'var(--white)',
    color: 'var(--blue-600)',
    border: '1px solid transparent',
    hover: 'var(--blue-50)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-brand)',
    border: '1px solid transparent',
    hover: 'var(--blue-50)'
  }
};
const S = {
  sm: {
    h: 32,
    px: 12,
    fs: 13,
    ic: 14
  },
  md: {
    h: 40,
    px: 16,
    fs: 14,
    ic: 16
  },
  lg: {
    h: 52,
    px: 22,
    fs: 16,
    ic: 18
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled,
  fullWidth,
  children,
  style,
  onClick,
  type = 'button',
  ...rest
}) {
  const v = V[variant] || V.primary,
    s = S[size] || S.md;
  const [h, setH] = React.useState(false),
    [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false),
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: s.h,
      padding: '0 ' + s.px + 'px',
      font: '500 ' + s.fs + 'px/1 var(--font-sans)',
      borderRadius: 'var(--radius-sm)',
      border: v.border,
      background: h && !disabled ? v.hover : v.background,
      color: v.color,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      transform: p && !disabled ? 'translateY(1px)' : 'none',
      boxShadow: variant === 'primary' && h && !disabled ? 'var(--shadow-brand)' : 'none',
      transition: 'background var(--dur-fast) var(--ease-out),box-shadow var(--dur-base) var(--ease-out),transform var(--dur-fast)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.ic
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.ic
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  label,
  variant = 'secondary',
  size = 40,
  onClick,
  disabled,
  style
}) {
  const [h, setH] = React.useState(false);
  const bg = {
    primary: ['var(--accent)', 'var(--accent-hover)'],
    secondary: ['var(--surface-card)', 'var(--ink-50)'],
    ghost: ['transparent', 'var(--surface-muted)'],
    dark: ['rgba(255,255,255,.12)', 'rgba(255,255,255,.2)']
  }[variant];
  const fg = {
    primary: '#fff',
    secondary: 'var(--text-strong)',
    ghost: 'var(--text-body)',
    dark: '#fff'
  }[variant];
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    title: label,
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-sm)',
      border: variant === 'secondary' ? '1px solid var(--border-subtle)' : '1px solid transparent',
      background: h ? bg[1] : bg[0],
      color: fg,
      cursor: 'pointer',
      opacity: disabled ? .45 : 1,
      transition: 'background var(--dur-fast)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.45)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
function Tag({
  children,
  icon,
  selected,
  onClick,
  onRemove,
  style
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 32,
      padding: '0 12px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + (selected ? 'var(--accent)' : 'var(--border-subtle)'),
      background: selected ? 'var(--blue-50)' : h && onClick ? 'var(--ink-50)' : 'var(--surface-card)',
      color: selected ? 'var(--blue-600)' : 'var(--text-strong)',
      font: '500 13px/1 var(--font-sans)',
      whiteSpace: 'nowrap',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all var(--dur-fast)',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }), children, onRemove && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'inline-flex',
      cursor: 'pointer',
      color: 'var(--text-subtle)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 520
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'var(--overlay)',
      backdropFilter: 'blur(var(--blur-overlay))',
      WebkitBackdropFilter: 'blur(var(--blur-overlay))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      maxHeight: '90vh',
      overflow: 'auto',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-3)',
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 16,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      flex: 1,
      font: 'var(--text-h3)',
      letterSpacing: 'var(--track-heading)',
      color: 'var(--text-strong)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    variant: "ghost",
    size: 36,
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-body)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 24
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const T = {
  info: ['info', 'var(--accent)'],
  success: ['circle-check', 'var(--success)'],
  warning: ['triangle-alert', 'var(--warning)'],
  danger: ['circle-x', 'var(--danger)']
};
function Toast({
  tone = 'info',
  title,
  message,
  onClose,
  style
}) {
  const [ic, c] = T[tone] || T.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: 360,
      maxWidth: '100%',
      padding: '14px 16px',
      background: 'var(--ink-900)',
      color: '#fff',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-3)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ic,
    size: 18,
    color: tone === 'info' ? 'var(--sky-300)' : c,
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 14px/1.4 var(--font-sans)'
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--ink-300)',
      marginTop: 2
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      background: 'none',
      border: 0,
      color: 'var(--ink-400)',
      cursor: 'pointer',
      padding: 2,
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  radio,
  name,
  value
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    if (disabled) return;
    const n = radio ? true : !on;
    if (checked === undefined) setInner(n);
    onChange && onChange(n, value);
  };
  return /*#__PURE__*/React.createElement("label", {
    onClick: e => {
      e.preventDefault();
      toggle();
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .5 : 1,
      font: 'var(--text-body)',
      color: 'var(--text-strong)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: radio ? 'radio' : 'checkbox',
    "aria-checked": on,
    style: {
      width: 20,
      height: 20,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radio ? '50%' : 6,
      border: on ? '1.5px solid var(--accent)' : '1.5px solid var(--border-strong)',
      background: on && !radio ? 'var(--accent)' : 'var(--surface-card)',
      transition: 'all var(--dur-fast)'
    }
  }, on && (radio ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--accent)'
    }
  }) : /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "#fff"
  }))), label);
}
function Radio(props) {
  return /*#__PURE__*/React.createElement(Checkbox, _extends({}, props, {
    radio: true
  }));
}
Object.assign(__ds_scope, { Checkbox, Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  icon,
  multiline,
  rows = 4,
  value,
  defaultValue,
  onChange,
  placeholder,
  type = 'text',
  disabled,
  style,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const El = multiline ? 'textarea' : 'input';
  const bc = error ? 'var(--danger)' : f ? 'var(--accent)' : 'var(--border-subtle)';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 0,
      font: 'var(--text-small)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: multiline ? 'flex-start' : 'center',
      gap: 8,
      padding: multiline ? '10px 12px' : '0 12px',
      minHeight: 44,
      background: disabled ? 'var(--surface-muted)' : 'var(--surface-card)',
      border: '1px solid ' + bc,
      borderRadius: 'var(--radius-sm)',
      boxShadow: f && !error ? 'var(--focus-ring)' : 'none',
      transition: 'border-color var(--dur-fast),box-shadow var(--dur-fast)'
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16,
    color: "var(--text-subtle)",
    style: {
      marginTop: multiline ? 3 : 0
    }
  }), /*#__PURE__*/React.createElement(El, _extends({
    type: multiline ? undefined : type,
    rows: multiline ? rows : undefined,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false)
  }, rest, {
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      background: 'transparent',
      font: 'var(--text-body)',
      color: 'var(--text-strong)',
      resize: 'vertical',
      padding: 0,
      minWidth: 0
    }
  }))), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      color: error ? 'var(--danger)' : 'var(--text-muted)',
      font: 'var(--text-caption)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  placeholder,
  disabled,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 0,
      font: 'var(--text-small)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: value,
    defaultValue: defaultValue ?? (placeholder ? '' : undefined),
    onChange: onChange,
    disabled: disabled,
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      height: 44,
      padding: '0 38px 0 12px',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-card)',
      font: 'var(--text-body)',
      color: 'var(--text-strong)',
      cursor: 'pointer',
      outline: 0
    }
  }, placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 16,
    color: "var(--text-muted)",
    style: {
      position: 'absolute',
      right: 12,
      top: 14,
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function NavBar({
  brand = 'Sofiyat',
  links = [],
  active,
  onNavigate,
  actions,
  tone = 'light',
  style
}) {
  const dark = tone === 'brand';
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      gap: 32,
      padding: '0 var(--gutter)',
      background: dark ? 'var(--surface-brand)' : 'var(--surface-page)',
      borderBottom: dark ? 0 : '1px solid var(--border-subtle)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate('home');
    },
    style: {
      font: '600 20px/1 var(--font-sans)',
      letterSpacing: '-0.02em',
      color: dark ? '#fff' : 'var(--text-strong)',
      textDecoration: 'none'
    }
  }, brand, /*#__PURE__*/React.createElement("span", {
    style: {
      color: dark ? 'var(--sky-300)' : 'var(--accent)'
    }
  }, ".")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 24,
      flex: 1
    }
  }, links.map(l => {
    const on = l.id === active;
    return /*#__PURE__*/React.createElement("a", {
      key: l.id,
      href: '#' + l.id,
      onClick: e => {
        e.preventDefault();
        onNavigate && onNavigate(l.id);
      },
      style: {
        font: '500 14px/1 var(--font-sans)',
        color: dark ? on ? '#fff' : 'rgba(255,255,255,.75)' : on ? 'var(--text-strong)' : 'var(--text-muted)',
        textDecoration: 'none'
      }
    }, l.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, actions));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'pill',
  style
}) {
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].id));
  const cur = value ?? inner;
  const pick = id => {
    if (value === undefined) setInner(id);
    onChange && onChange(id);
  };
  const pill = variant === 'pill';
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'inline-flex',
      gap: pill ? 4 : 24,
      padding: pill ? 4 : 0,
      background: pill ? 'var(--surface-muted)' : 'transparent',
      borderRadius: pill ? 10 : 0,
      borderBottom: pill ? 0 : '1px solid var(--border-subtle)',
      ...style
    }
  }, items.map(it => {
    const on = it.id === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => pick(it.id),
      style: pill ? {
        height: 34,
        padding: '0 14px',
        border: 0,
        borderRadius: 8,
        background: on ? 'var(--surface-card)' : 'transparent',
        boxShadow: on ? 'var(--shadow-1)' : 'none',
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        font: '500 13px/1 var(--font-sans)',
        cursor: 'pointer',
        transition: 'all var(--dur-fast)'
      } : {
        height: 40,
        padding: 0,
        border: 0,
        background: 'transparent',
        borderBottom: '2px solid ' + (on ? 'var(--accent)' : 'transparent'),
        marginBottom: -1,
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        font: '500 14px/1 var(--font-sans)',
        cursor: 'pointer'
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Contact.jsx
try { (() => {
function Contact({
  onSent
}) {
  const {
    Card,
    Input,
    Select,
    Checkbox,
    Button,
    Quote
  } = window.DS;
  const [email, setEmail] = React.useState('');
  const [err, setErr] = React.useState('');
  const submit = e => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      setErr('Enter a valid email so I can reply.');
      return;
    }
    setErr('');
    setEmail('');
    onSent();
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "contact",
    className: "wrap",
    style: {
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(360px,1fr))',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "sky",
    padding: 40,
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h2)',
      letterSpacing: 'var(--track-heading)'
    }
  }, "Let's fix your follow-up."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      marginTop: 12,
      maxWidth: 380
    }
  }, "Tell me what you're working with. I'll reply within 24 hours with next steps \u2014 no hard sell.")), /*#__PURE__*/React.createElement(Quote, {
    tone: "white",
    author: "Client",
    role: "Upwork review"
  }, "Add a real client review here.")), /*#__PURE__*/React.createElement(Card, {
    padding: 40
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Name",
    placeholder: "Your name"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    icon: "mail",
    placeholder: "you@company.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    error: err
  }), /*#__PURE__*/React.createElement(Select, {
    label: "What do you need?",
    placeholder: "Choose one",
    options: ['GoHighLevel setup', 'Workflow automation', 'AI chatbot', 'Integrations', 'Not sure yet'],
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Project details",
    multiline: true,
    placeholder: "Your current tools, what's not working, timeline\u2026",
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "I already use GoHighLevel"
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    iconRight: "send"
  }, "Send message"))))));
}
window.Contact = Contact;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Hero.jsx
try { (() => {
function Hero({
  onCta,
  onWork
}) {
  const {
    Button,
    Badge,
    Stat
  } = window.DS;
  return /*#__PURE__*/React.createElement("section", {
    className: "wrap",
    style: {
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-brand)',
      borderRadius: 'var(--radius-xl)',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.7fr) minmax(0,1fr)',
      overflow: 'hidden',
      minHeight: 560
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '48px 56px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 40,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "onBrand",
    dot: true
  }, "Available for new projects"), /*#__PURE__*/React.createElement(Badge, {
    tone: "onBrand"
  }, "Upwork Top Rated")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-display)',
      letterSpacing: 'var(--track-display)',
      color: '#fff',
      fontSize: 'clamp(48px,7vw,88px)'
    }
  }, "Leads that book themselves."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'rgba(255,255,255,.85)',
      maxWidth: 520,
      marginTop: 20
    }
  }, "I set up GoHighLevel, automations and AI chat so every enquiry gets a fast reply and a booked call \u2014 without you chasing it."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    iconRight: "chevron-right",
    onClick: onCta
  }, "Book a call"), /*#__PURE__*/React.createElement(Button, {
    variant: "deep",
    size: "lg",
    onClick: onWork
  }, "See my work")))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-brand-deep)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ph",
    style: {
      flex: 1,
      margin: '0 0 0 0',
      minHeight: 300
    }
  }, "portrait photo"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 32px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "1,000+",
    tone: "onBrand",
    label: "Client hours on Upwork"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "5.0",
    unit: "\u2605",
    tone: "onBrand",
    label: "Client feedback"
  })))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Services.jsx
try { (() => {
const SERVICES = [{
  icon: 'layout-dashboard',
  t: 'GoHighLevel setup',
  d: 'Sub-accounts, pipelines, calendars and custom fields set up the right way from day one.'
}, {
  icon: 'workflow',
  t: 'Workflow automation',
  d: 'Follow-ups by SMS and email, reminders, no-show recovery and pipeline moves that run on their own.'
}, {
  icon: 'funnel',
  t: 'Funnels & lead capture',
  d: 'Landing pages, forms and surveys wired straight into your CRM.'
}, {
  icon: 'bot',
  t: 'AI chatbots',
  d: 'Conversation AI that answers questions and books appointments, 24/7.'
}, {
  icon: 'plug',
  t: 'Integrations',
  d: 'n8n, Zapier and Make connecting GHL to the tools you already use.'
}, {
  icon: 'calendar-check',
  t: 'Appointment scheduling',
  d: 'Round-robin calendars, confirmations and reminders that cut no-shows.'
}];
function Services() {
  const {
    Card,
    Icon,
    Tag
  } = window.DS;
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    className: "wrap",
    style: {
      padding: '96px var(--gutter) 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-label)',
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      color: 'var(--text-brand)'
    }
  }, "Services"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--track-heading)',
      maxWidth: 860,
      marginTop: 12
    }
  }, "One system for every lead. ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-headline-soft)'
    }
  }, "Capture, follow up, book and report \u2014 built in GoHighLevel and connected to the rest of your stack.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))',
      gap: 16,
      marginTop: 48
    }
  }, SERVICES.map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.t,
    tone: "tint",
    padding: 28
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--accent)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 22
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)',
      marginTop: 20
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, s.d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginTop: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--text-muted)',
      marginRight: 4
    }
  }, "Tools I work with"), ['GoHighLevel', 'n8n', 'Zapier', 'Make', 'Twilio', 'Stripe', 'Google Calendar'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t
  }, t))));
}
window.Services = Services;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Work.jsx
try { (() => {
const CASES = [{
  id: 1,
  tag: 'GoHighLevel',
  t: 'Agency onboarding snapshot',
  d: 'A reusable GHL snapshot with pipelines, calendars and nurture workflows for a marketing agency.',
  tone: 'brand'
}, {
  id: 2,
  tag: 'AI',
  t: 'AI chat for a home-service business',
  d: 'Conversation AI that qualifies enquiries and books estimates straight into the calendar.',
  tone: 'sky'
}, {
  id: 3,
  tag: 'Integrations',
  t: 'Lead routing with n8n',
  d: 'Form, ad and call leads routed into one pipeline with owner assignment and Slack alerts.',
  tone: 'default'
}, {
  id: 4,
  tag: 'GoHighLevel',
  t: 'No-show recovery workflow',
  d: 'SMS and email reminders plus a rebook sequence for missed appointments.',
  tone: 'tint'
}];
function Work() {
  const {
    Card,
    Badge,
    Tabs,
    Dialog,
    Button
  } = window.DS;
  const [f, setF] = React.useState('all');
  const [open, setOpen] = React.useState(null);
  const list = CASES.filter(c => f === 'all' || c.tag === f);
  return /*#__PURE__*/React.createElement("section", {
    id: "work",
    style: {
      background: 'var(--surface-stage)',
      padding: '80px 0',
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--track-heading)',
      color: '#fff'
    }
  }, "Selected work"), /*#__PURE__*/React.createElement(Tabs, {
    value: f,
    onChange: setF,
    style: {
      background: 'var(--ink-800)'
    },
    items: [{
      id: 'all',
      label: 'All'
    }, {
      id: 'GoHighLevel',
      label: 'GoHighLevel'
    }, {
      id: 'AI',
      label: 'AI'
    }, {
      id: 'Integrations',
      label: 'Integrations'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(440px,1fr))',
      gap: 16,
      marginTop: 32
    }
  }, list.map(c => {
    const on = c.tone === 'brand';
    return /*#__PURE__*/React.createElement(Card, {
      key: c.id,
      tone: c.tone,
      padding: 0,
      interactive: true,
      onClick: () => setOpen(c)
    }, /*#__PURE__*/React.createElement("div", {
      className: "ph",
      style: {
        height: 200,
        background: on ? 'var(--surface-brand-deep)' : undefined,
        color: on ? '#fff' : undefined
      }
    }, "project screenshot"), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: on ? 'onBrand' : 'brand'
    }, c.tag), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: 'var(--text-h3)',
        letterSpacing: 'var(--track-heading)',
        marginTop: 14,
        color: on ? '#fff' : 'var(--text-strong)'
      }
    }, c.t), /*#__PURE__*/React.createElement("p", {
      style: {
        font: 'var(--text-small)',
        marginTop: 8,
        color: on ? 'rgba(255,255,255,.85)' : 'var(--text-muted)'
      }
    }, c.d)));
  }))), /*#__PURE__*/React.createElement(Dialog, {
    open: !!open,
    onClose: () => setOpen(null),
    title: open && open.t,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => setOpen(null)
    }, "Close"), /*#__PURE__*/React.createElement(Button, {
      iconRight: "chevron-right",
      onClick: () => {
        setOpen(null);
        const el = document.getElementById('contact');
        window.scrollTo({
          top: el.offsetTop - 68,
          behavior: 'smooth'
        });
      }
    }, "Want something similar?"))
  }, open && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ph",
    style: {
      height: 180,
      borderRadius: 'var(--radius-md)'
    }
  }, "Loom / screenshot"), /*#__PURE__*/React.createElement("p", null, open.d), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '120px 1fr',
      gap: '8px 16px',
      font: 'var(--text-small)'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text-strong)'
    }
  }, "Problem"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Add the client's starting point."), /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text-strong)'
    }
  }, "Build"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Add what was set up."), /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text-strong)'
    }
  }, "Outcome"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Add the real result.")))));
}
const STEPS = [['Stage 1.', 'Audit', 'A short call and a look inside your account. I map lead sources, pipelines and where enquiries go cold.'], ['Stage 2.', 'Build', 'I set up the workflows, funnels, calendars and AI chat, testing each one with real scenarios.'], ['Stage 3.', 'Handover', 'You get Loom walkthroughs and a simple SOP, plus support while your team settles in.']];
function Process() {
  return /*#__PURE__*/React.createElement("section", {
    id: "process",
    className: "wrap",
    style: {
      padding: '96px var(--gutter)',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)',
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--track-heading)'
    }
  }, "How we work", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '110px 4px 1fr',
      gap: '0 24px'
    }
  }, STEPS.map(([a, b, c], i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: a
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      padding: '18px 0'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      font: '600 15px var(--font-sans)',
      color: 'var(--text-strong)'
    }
  }, a), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--text-muted)'
    }
  }, b)), /*#__PURE__*/React.createElement("div", {
    style: {
      background: i === 0 ? 'var(--accent)' : 'var(--sky-200)',
      width: i === 0 ? 4 : 2,
      justifySelf: 'center'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      padding: '18px 0',
      font: 'var(--text-body)'
    }
  }, c)))));
}
window.Work = Work;
window.Process = Process;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Work.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
