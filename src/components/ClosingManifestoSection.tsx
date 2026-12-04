import React from 'react';

const PILLARS = [
  {
    index: '01',
    title: 'Typographic Restraint',
    copy: 'Hierarchy carried by scale, weight, and negative space—not neon gradients or gratuitous ornamentation.',
  },
  {
    index: '02',
    title: 'Directed Motion',
    copy: 'Every transition has a physical vector and narrative reason to exist. Nothing shakes, bounces, or begs for clicks.',
  },
  {
    index: '03',
    title: 'Structural Honesty',
    copy: 'Interfaces built around clarity and intent, tailored to the product rather than generated from template defaults.',
  },
] as const;

export const ClosingManifestoSection: React.FC = () => {
  return (
    <section className="closing" aria-labelledby="closing-heading">
      <div className="container closing__grid">
        <span className="closing__label mono-label">03 / What Remains</span>

        <div className="closing__main">
          <h2 id="closing-heading" className="closing__statement">
            When the noise leaves the room, only proportion, pacing, and intent remain.
          </h2>

          <div className="closing__pillars">
            {PILLARS.map((pillar) => (
              <article key={pillar.index}>
                <span className="closing__pillar-index mono-label">{pillar.index}</span>
                <h3 className="closing__pillar-title">{pillar.title}</h3>
                <p className="closing__pillar-copy">{pillar.copy}</p>
              </article>
            ))}
          </div>

          <footer className="closing__footer mono-label">
            <span>Atelier Kinetik — Selected Standards</span>
            <span>End of Sequence</span>
          </footer>
        </div>
      </div>
    </section>
  );
};
