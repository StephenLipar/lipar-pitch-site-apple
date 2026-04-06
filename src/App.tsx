import { useState, useEffect } from 'react';
import { TableOfContents } from './components/TableOfContents';
import { SectionHero } from './components/SectionHero';
import { SectionProblem } from './components/SectionProblem';
import { SectionSolution } from './components/SectionSolution';
import { TechnicalOverview } from './components/TechnicalOverview';
import { SectionAppleOpportunity } from './components/SectionAppleOpportunity';
import { SectionProductVision } from './components/SectionProductVision';
import { SectionVision } from './components/SectionVision';
import { SectionAbout } from './components/SectionAbout';
import { SectionFooter } from './components/SectionFooter';

function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => {
    if (isAboutOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isAboutOpen]);
  return (
    <main className="app-container">
      <TableOfContents />
      <SectionHero />
      <SectionProblem />
      <SectionSolution />
      <TechnicalOverview />
      <SectionAppleOpportunity />
      <SectionProductVision />
      <SectionVision />
      <SectionFooter onOpenAbout={() => setIsAboutOpen(true)} />
      <SectionAbout isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </main>
  );
}

export default App;
