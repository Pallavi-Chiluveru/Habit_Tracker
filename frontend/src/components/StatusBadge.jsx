function StatusBadge({ variant = 'pending', label }) {
  return <span className={`hf-badge hf-badge--${variant}`}>{label}</span>;
}

export default StatusBadge;
