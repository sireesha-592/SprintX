import { CinematicNav } from '@/components/cinematic-nav';
import { ProgramsPageContent } from '@/components/ui/programs-page-content';
import { CinematicFooter } from '@/components/cinematic-footer';

export const metadata = {
  title: 'Programs | SprintX',
  description: 'Three programs for every stage — SPARK, STRIDE, and SPRINTX.',
};

export default function ProgramsPage() {
  return (
    <main className="relative bg-background min-h-screen">
      <CinematicNav />
      <ProgramsPageContent />
      <CinematicFooter />
    </main>
  );
}
