import { useId } from 'react';

function Input({
  label,
  hint,
  error,
  icon: Icon,
  fullWidth = true,
  id,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  const fieldClasses = ['hf-field', fullWidth ? 'hf-field--full' : '', className]
    .filter(Boolean)
    .join(' ');

  const inputClasses = [
    'hf-input',
    Icon ? 'hf-input--with-icon' : '',
    error ? 'hf-input--error' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={fieldClasses}>
      {label && (
        <label className="hf-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="hf-field__control">
        {Icon && (
          <span className="hf-field__icon" aria-hidden="true">
            <Icon size={16} />
          </span>
        )}
        <input id={inputId} className={inputClasses} aria-invalid={Boolean(error)} {...props} />
      </div>
      {error ? (
        <span className="hf-field__error" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="hf-field__hint">{hint}</span>
      )}
    </div>
  );
}

export default Input;
