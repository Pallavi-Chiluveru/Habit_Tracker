import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ListTodo,
  SlidersHorizontal,
  Target,
} from 'lucide-react';
import Card from '../Card.jsx';

const FEATURES = [
  {
    title: 'Habit Tracking',
    description:
      'Build lasting daily routines with simple check-ins, streak visibility, and flexible schedules.',
    icon: CheckSquare,
  },
  {
    title: 'Daily Planner',
    description:
      'Structure each day around clear priorities so important work gets done without overwhelm.',
    icon: ListTodo,
  },
  {
    title: 'Goal Management',
    description:
      'Break long-term ambitions into measurable milestones and track steady progress over time.',
    icon: Target,
  },
  {
    title: 'Study Tracker',
    description:
      'Organize subjects, study sessions, and learning targets in a calm, distraction-free space.',
    icon: BookOpen,
  },
  {
    title: 'Calendar & Reminders',
    description:
      'Keep upcoming deadlines, sessions, and routine check-ins aligned with your weekly schedule.',
    icon: CalendarDays,
  },
  {
    title: 'Progress Analytics',
    description:
      'Review completion trends and consistency patterns to understand what supports your momentum.',
    icon: BarChart3,
  },
  {
    title: 'Custom Trackers',
    description:
      'Create tailored trackers for personal metrics like sleep, reading, mindfulness, or fitness.',
    icon: SlidersHorizontal,
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="hf-section hf-section--surface">
      <div className="hf-landing__container">
        <div className="hf-section__header">
          <span className="hf-section__eyebrow">Features</span>
          <h2 className="hf-section__title">Designed for Calm, Consistent Progress</h2>
          <p className="hf-section__subtitle">
            Every tool you need to organize your routines, stay focused on daily priorities, and
            measure steady growth.
          </p>
        </div>

        <div className="hf-features-grid">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} padding="md" hoverable>
                <div className="hf-feature-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3 className="hf-feature-card__title">{feature.title}</h3>
                <p className="hf-feature-card__desc">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
