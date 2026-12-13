import {
  CtaSection,
  FeaturesSection,
  Footer,
  HeroSection,
  LandingNavbar,
  WhyHabitFlowSection,
} from '../components/landing/index.js';

function LandingPage() {
  return (
    <div className="hf-landing">
      <div className="electric-atmosphere electric-atmosphere--landing" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <LandingNavbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <WhyHabitFlowSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
