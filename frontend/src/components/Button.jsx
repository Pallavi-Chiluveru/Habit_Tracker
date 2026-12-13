function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) {
  const isIconOnly = !children && Boolean(Icon);
  const classes = [
    'hf-btn',
    `hf-btn--${variant}`,
    isIconOnly ? 'hf-btn--icon' : `hf-btn--${size}`,
    fullWidth ? 'hf-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconEl = Icon ? <Icon size={size === 'sm' ? 15 : 17} aria-hidden="true" /> : null;

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...props}>
      {iconPosition === 'left' && iconEl}
      {children && <span>{loading ? 'Loading...' : children}</span>}
      {iconPosition === 'right' && iconEl}
    </button>
  );
}

export default Button;
