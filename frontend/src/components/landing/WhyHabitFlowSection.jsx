import { Compass, Layers, TrendingUp } from 'lucide-react';
import Card from '../Card.jsx';

const PILLARS = [
  {
    title: 'Organize Your Routines',
    description:
      'Bring morning rituals, daily tasks, and study blocks together so you never have to switch between scattered apps.',
    icon: Layers,
  },
  {
    title: 'Manage What Matters First',
    description:
      'Keep your focus on high-impact priorities each day with clean planning views designed to reduce mental clutter.',
    icon: Compass,
  },
  {
    title: 'Maintain Long-Term Consistency',
    description:
      'Spot patterns early and stay encouraged with gentle visual progress that rewards steady daily effort.',
    icon: TrendingUp,
  },
];

function WhyHabitFlowSection() {
  return (
    <section id="about" className="hf-section">
      <div className="hf-landing__container hf-why-grid">
        <div>
          <span className="hf-section__eyebrow">Why HabitFlow</span>
          <h2 className="hf-section__title">Everything You Need to Stay on Track</h2>
          <p className="hf-section__subtitle">
            HabitFlow replaces fragmented checklists and noisy productivity tools with one serene
            personal workspace. Plan your day intentionally, follow through on habits, and watch
            small consistent steps compound into lasting change.
          </p>
        </div>

        <div className="hf-why-pillars">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} padding="md" hoverable>
                <div className="hf-why-pillar">
                  <div className="hf-why-pillar__icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h3 className="hf-why-pillar__title">{pillar.title}</h3>
                    <p className="hf-why-pillar__text">{pillar.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyHabitFlowSection;
