import HeroSection from '@/components/landing/HeroSection';
import StatsSection from '@/components/landing/StatsSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import FeaturedCarsSection from '@/components/landing/FeaturedCarsSection';
import SustainabilitySection from '@/components/landing/SustainabilitySection';

export default function HomePage() {
  return (
    <main className="snap-scroll-container">
      <div className="snap-start">
        <HeroSection />
      </div>
      <div className="snap-start">
        <StatsSection />
      </div>
      <div className="snap-start">
        <FeaturesSection />
      </div>
      <div className="snap-start">
        <FeaturedCarsSection />
      </div>
      <div className="snap-start">
        <SustainabilitySection />
      </div>
    </main>
  );
}
