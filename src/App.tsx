import React from 'react';
import { PhilosophyPreludeSection } from './components/PhilosophyPreludeSection';
import { AntiSlopSection } from './components/AntiSlopSection';
import { ClosingManifestoSection } from './components/ClosingManifestoSection';

export const App: React.FC = () => {
  return (
    <main>
      <PhilosophyPreludeSection />
      <AntiSlopSection />
      <ClosingManifestoSection />
    </main>
  );
};

export default App;
