function Brand({ className = '' }) {
  return (
    <span className={`hf-brand ${className}`.trim()} aria-label="HabitFlow">
      <svg className="hf-brand__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 3.5 27 8v7.3c0 6.5-4.5 11.5-11 13.2C9.5 26.8 5 21.8 5 15.3V8l11-4.5Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="m10.5 15.8 3.7 3.7 7.5-7.6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="hf-brand__aura" aria-hidden="true" />
      <span className="hf-brand__wordmark">HabitFlow</span>
    </span>
  );
}

export default Brand;
