import { CalendarCheck2, CheckCircle2, Circle } from 'lucide-react';
import ProgressBar from '../ProgressBar.jsx';
import StatusBadge from '../StatusBadge.jsx';

const PREVIEW_ITEMS = [
  { label: 'Morning hydration & stretch', tag: 'Habit', done: true },
  { label: 'Deep work focus block', tag: 'Daily Plan', done: true },
  { label: 'System design reading (45m)', tag: 'Study', done: false },
];

function DashboardPreview() {
  return (
    <div className="hf-preview" aria-label="HabitFlow workspace preview">
      <div className="hf-preview__topbar">
        <div className="hf-preview__dots" aria-hidden="true">
          <span className="hf-preview__dot hf-preview__dot--sage" />
          <span className="hf-preview__dot" />
          <span className="hf-preview__dot" />
        </div>
        <StatusBadge variant="ok" label="Today's Flow" />
      </div>

      <div className="hf-preview__metrics">
        <div className="hf-preview__metric">
          <p className="hf-preview__metric-label">Habit Completion</p>
          <p className="hf-preview__metric-value">5 / 6 Done</p>
        </div>
        <div className="hf-preview__metric">
          <p className="hf-preview__metric-label">Active Streak</p>
          <p className="hf-preview__metric-value">12 Days</p>
        </div>
      </div>

      <ProgressBar label="Daily Focus Progress" value={78} tone="primary" />

      <div className="hf-preview__list">
        {PREVIEW_ITEMS.map((item) => (
          <div key={item.label} className="hf-preview__item">
            <span className="hf-preview__item-left">
              <span
                className={item.done ? 'hf-preview__check' : 'hf-preview__pending'}
                aria-hidden="true"
              >
                {item.done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
              </span>
              <span>{item.label}</span>
            </span>
            <span className="hf-preview__tag">{item.tag}</span>
          </div>
        ))}
      </div>

      <div className="hf-row" style={{ justifyContent: 'space-between', paddingTop: '0.25rem' }}>
        <span className="hf-row" style={{ gap: '0.4rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          <CalendarCheck2 size={15} aria-hidden="true" />
          <span>Weekly Review Scheduled</span>
        </span>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)' }}>
          On Track
        </span>
      </div>
    </div>
  );
}

export default DashboardPreview;
