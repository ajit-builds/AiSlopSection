import React from 'react';

export const PhilosophyPreludeSection: React.FC = () => {
  return (
    <section className="prelude" aria-labelledby="prelude-heading">
      <div className="editorial-grid-backdrop" aria-hidden="true">
        <div className="container editorial-grid-backdrop__inner">
          <div className="editorial-grid-backdrop__col" />
          <div className="editorial-grid-backdrop__col" />
          <div className="editorial-grid-backdrop__col" />
          <div className="editorial-grid-backdrop__col" />
        </div>
      </div>

      <header className="container prelude__nav">
        <span className="prelude__brand">Atelier Kinetik</span>
        <div className="prelude__meta mono-label">
          <span>Digital Architecture</span>
          <span>Zurich / NYC</span>
        </div>
      </header>

      <div className="container prelude__body">
        <span className="prelude__index mono-label">01 / Philosophy</span>

        <div className="prelude__content">
          <h1 id="prelude-heading" className="prelude__headline">
            We build digital systems with <em>quiet</em> precision and deliberate pacing.
          </h1>

          <div className="prelude__columns">
            <p className="prelude__paragraph">
              Every interface we ship begins with subtraction. Before we introduce motion,
              texture, or contrast, we establish typographic proportion and an honest spatial grid.
            </p>
            <p className="prelude__paragraph">
              Good software should feel authored, calm, and unmistakable—never assembled from
              borrowed formulas or synthetic visual noise.
            </p>
          </div>
        </div>
      </div>

      <div className="container prelude__handoff">
        <span className="prelude__scroll-cue mono-label">Scroll to continue ↓</span>
        <p className="prelude__handoff-sentence">
          But there&apos;s also a lot we would rather stay away from.
        </p>
      </div>
    </section>
  );
};
