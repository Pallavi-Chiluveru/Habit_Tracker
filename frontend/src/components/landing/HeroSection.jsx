import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { scrollToSection } from '../../utils/scroll.js';
import Button from '../Button.jsx';
import DashboardPreview from './DashboardPreview.jsx';

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hf-hero">
      <div className="hf-landing__container hf-hero__grid">
        <div>
          <span className="hf-hero__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Personal Life Management System</span>
          </span>

          <h1 className="hf-hero__title">
            Build Better Habits. Organize Your Life. Become Your Best Self.
          </h1>

          <p className="hf-hero__subtitle">
            Your personal space to track habits, manage daily plans, achieve goals and monitor your
            growth – all in one place.
          </p>

          <div className="hf-hero__actions">
            <Button
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => navigate('/register')}
            >
              Get Started
            </Button>
            <Button variant="secondary" size="lg" icon={Compass} onClick={() => scrollToSection('features')}>
              Explore Features
            </Button>
          </div>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}

export default HeroSection;
