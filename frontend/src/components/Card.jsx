function Card({
  title,
  subtitle,
  action,
  footer,
  padding = 'md',
  hoverable = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'hf-card',
    `hf-card--pad-${padding}`,
    hoverable ? 'hf-card--hoverable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasHeader = Boolean(title || subtitle || action);

  return (
    <div className={classes} {...props}>
      {hasHeader && (
        <div className="hf-card__header">
          <div>
            {title && <h2 className="hf-card__title">{title}</h2>}
            {subtitle && <p className="hf-card__subtitle">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div>{children}</div>
      {footer && <div className="hf-card__footer">{footer}</div>}
    </div>
  );
}

export default Card;
