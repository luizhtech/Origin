import { Cursor } from '@/components/origin/cursor';
import { ScrollProgress } from '@/components/origin/scroll-progress';
import { LateralProgress } from '@/components/origin/lateral-progress';
import { Loading } from '@/components/origin/loading';
import { Nav } from '@/components/origin/nav';
import { Intro } from '@/components/origin/sections/intro';
import { Hero } from '@/components/origin/sections/hero';
import { Formations } from '@/components/origin/sections/formations';
import { Method } from '@/components/origin/sections/method';
import { Results } from '@/components/origin/sections/results';
import { Community } from '@/components/origin/sections/community';
import { Mentors } from '@/components/origin/sections/mentors';
import { Companies } from '@/components/origin/sections/companies';
import { FinalCTA } from '@/components/origin/sections/final-cta';
import { Footer } from '@/components/origin/sections/footer';
import { SectionDivider } from '@/components/origin/section-divider';

export default function Home() {
  return (
    <>
      <Loading />
      <Cursor />
      <ScrollProgress />
      <LateralProgress />
      <Nav />
      <main className="relative">
        <Intro />
        <Hero />
        <Formations />
        <SectionDivider index={1} />
        <Method />
        <SectionDivider index={2} />
        <Results />
        <SectionDivider index={3} />
        <Community />
        <SectionDivider index={4} />
        <Mentors />
        <Companies />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
