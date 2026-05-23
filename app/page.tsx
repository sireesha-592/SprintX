import { CinematicBackground } from '@/components/cinematic-background';
import { CinematicNav } from '@/components/cinematic-nav';
import { HeroExperience } from '@/components/hero-experience';
import { AboutExperience } from '@/components/about-experience';
import { ProgramsExperience } from '@/components/programs-experience';
import { SectorsExperience } from '@/components/sectors-experience';
import { AudienceExperience } from '@/components/audience-experience';
import { CinematicFooter } from '@/components/cinematic-footer';

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Cinematic animated background */}
      <CinematicBackground />
      
      {/* Navigation - glass morphism with scroll effects */}
      <CinematicNav />
      
      {/* Hero - Full screen video-style experience */}
      <HeroExperience />
      
      {/* About - Scroll-triggered story mode */}
      <AboutExperience />
      
      {/* Programs - Horizontal full-screen carousel */}
      <ProgramsExperience />
      
      {/* Sectors - Interactive floating ecosystem */}
      <SectorsExperience />
      
      {/* Audience - Identity selection with background transitions */}
      <AudienceExperience />
      
      {/* Footer - Cinematic branded footer */}
      <CinematicFooter />
    </main>
  );
}
