import { Cursor } from '@/components/origin/cursor';
import { ScrollProgress } from '@/components/origin/scroll-progress';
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

export default function Home() {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main className="relative">
        <Intro />
        <Hero />
        <Formations />
        <Method />
        <Results />
        <Community />
        <Mentors />
        <Companies />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
