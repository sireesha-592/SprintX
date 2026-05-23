import { CinematicNav } from '@/components/cinematic-nav';
import { AboutExperience } from '@/components/about-experience';
import { CinematicFooter } from '@/components/cinematic-footer';
import { CinematicBackground } from '@/components/cinematic-background';

export const metadata = {
  title: 'About | SprintX',
  description: "India's first full-stack sports accelerator — our story and ecosystem.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <CinematicBackground />
      <CinematicNav />
      <div className="pt-20">
        <AboutExperience />
      </div>
      <CinematicFooter />
    </main>
  );
}
