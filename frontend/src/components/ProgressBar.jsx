function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = true,
  size = 'md',
  tone = 'primary',
  className = '',
}) {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const percentage = Math.round((clampedValue / safeMax) * 100);

  return (
    <div className={`hf-progress ${className}`.trim()}>
      {(label || showValue) && (
        <div className="hf-progress__header">
          <span className="hf-progress__label">{label}</span>
          {showValue && <span className="hf-progress__value">{percentage}%</span>}
        </div>
      )}
      <div
        className={`hf-progress__track hf-progress__track--${size}`}
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={safeMax}
      >
        <div
          className={`hf-progress__fill hf-progress__fill--${tone}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
