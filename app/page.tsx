import HeroSection from '@/components/landing/HeroSection';
import StatsSection from '@/components/landing/StatsSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import FeaturedCarsSection from '@/components/landing/FeaturedCarsSection';
import SustainabilitySection from '@/components/landing/SustainabilitySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <FeaturedCarsSection />
      <SustainabilitySection />
    </>
  );
}
