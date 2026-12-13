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
