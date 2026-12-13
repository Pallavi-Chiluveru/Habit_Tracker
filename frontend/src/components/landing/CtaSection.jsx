import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button.jsx';

function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="hf-section">
      <div className="hf-landing__container">
        <div className="hf-cta-card">
          <h2 className="hf-cta-card__title">Start Building the Life You Want.</h2>
          <p className="hf-cta-card__subtitle">
            Create your calm personal system for habits, daily planning, and meaningful goals.
          </p>
          <Button
            variant="primary"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate('/register')}
          >
            Get Started
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
