function PageHeader({ eyebrow, title, subtitle, actions, className = '' }) {
  return (
    <div className={`hf-page-header ${className}`.trim()}>
      <div>
        {eyebrow && <p className="hf-page-header__eyebrow">{eyebrow}</p>}
        <h1 className="hf-page-header__title">{title}</h1>
        {subtitle && <p className="hf-page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="hf-page-header__actions">{actions}</div>}
    </div>
  );
}

export default PageHeader;
