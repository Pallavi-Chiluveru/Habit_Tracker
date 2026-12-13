import Card from './Card.jsx';

function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendTone = 'positive',
  hint,
  className = '',
}) {
  return (
    <Card padding="md" hoverable className={`hf-stat-card ${className}`.trim()}>
      <div className="hf-stat-card__top">
        <span className="hf-stat-card__label">{label}</span>
        {Icon && (
          <span className="hf-stat-card__icon" aria-hidden="true">
            <Icon size={18} />
          </span>
        )}
      </div>

      <div className="hf-stat-card__value-row">
        <span className="hf-stat-card__value">{value}</span>
        {trend && (
          <span className={`hf-stat-card__trend hf-stat-card__trend--${trendTone}`}>
            {trend}
          </span>
        )}
      </div>

      {hint && <span className="hf-stat-card__hint">{hint}</span>}
    </Card>
  );
}

export default StatCard;
