import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SlopBadgeConfig {
  id: string;
  className: string;
  label: string;
  entryX: number;
  entryY: number;
  exitX: string;
  exitY: string;
  exitRot: number;
}

const SLOP_BADGES: readonly SlopBadgeConfig[] = [
  {
    id: 'ai',
    className: 'slop-badge--ai',
    label: '✨ AI-POWERED',
    entryX: -60,
    entryY: -120,
    exitX: '-85vw',
    exitY: '-95vh',
    exitRot: -24,
  },
  {
    id: 'fast',
    className: 'slop-badge--fast',
    label: '🚀 10x FASTER',
    entryX: -140,
    entryY: -40,
    exitX: '-115vw',
    exitY: '-35vh',
    exitRot: -18,
  },
  {
    id: 'product',
    className: 'slop-badge--product',
    label: '🏆 #1 PRODUCT OF THE DAY',
    entryX: 80,
    entryY: -130,
    exitX: '75vw',
    exitY: '-105vh',
    exitRot: 20,
  },
  {
    id: 'trending',
    className: 'slop-badge--trending',
    label: '🔥 TRENDING NOW',
    entryX: 160,
    entryY: 0,
    exitX: '115vw',
    exitY: '-20vh',
    exitRot: 26,
  },
  {
    id: 'effort',
    className: 'slop-badge--effort',
    label: '⚡ ZERO EFFORT',
    entryX: -160,
    entryY: 30,
    exitX: '-120vw',
    exitY: '25vh',
    exitRot: -22,
  },
  {
    id: 'synergy',
    className: 'slop-badge--synergy',
    label: '📈 SYNERGY SCORE: 99%',
    entryX: 140,
    entryY: -50,
    exitX: '115vw',
    exitY: '-55vh',
    exitRot: 16,
  },
  {
    id: 'rating',
    className: 'slop-badge--rating',
    label: '★ 4.98 / 5.0 RATING',
    entryX: -120,
    entryY: 90,
    exitX: '-105vw',
    exitY: '85vh',
    exitRot: -16,
  },
  {
    id: 'unicorn',
    className: 'slop-badge--unicorn',
    label: '🦄 UNICORN STACK',
    entryX: 130,
    entryY: 90,
    exitX: '105vw',
    exitY: '75vh',
    exitRot: 22,
  },
  {
    id: 'beta',
    className: 'slop-badge--beta',
    label: 'NEW v4.20 BETA',
    entryX: -40,
    entryY: 130,
    exitX: '-45vw',
    exitY: '110vh',
    exitRot: -14,
  },
  {
    id: 'scroll',
    className: 'slop-badge--scroll',
    label: 'SCROLL FOR MORE ↓',
    entryX: 60,
    entryY: 130,
    exitX: '65vw',
    exitY: '110vh',
    exitRot: 14,
  },
];

export const AntiSlopSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      sectionEl.classList.add('antislop--reduced');

      gsap.set(
        [
          '.antislop__paper-echo',
          '.antislop__dark-curtain',
          '.antislop__dark-grid',
          '.antislop__scene1-line',
          '.slop-layer',
          '.slop-backdrop',
          '.slop-frag',
          '.slop-unnecessary-tag',
          '.slop-subcopy',
          '.slop-card',
          '.slop-badge',
          '.antislop__final-rule',
          '.antislop__final-line',
        ],
        { clearProps: 'all' }
      );

      return () => {
        sectionEl.classList.remove('antislop--reduced');
      };
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        /* ------------------------------------------------------------------
           Initial Deterministic States (t = 0)
           ------------------------------------------------------------------ */
        gsap.set('.antislop__dark-curtain', {
          clipPath: 'inset(100% 0% 0% 0%)',
        });
        gsap.set('.antislop__dark-grid', {
          clipPath: 'inset(0% 0% 0% 0%)',
        });

        gsap.set('.antislop__scene1-line', {
          yPercent: 115,
        });

        gsap.set('.slop-layer', {
          clipPath: 'inset(100% 0% 0% 0%)',
        });

        gsap.set('.slop-backdrop', {
          clipPath: 'inset(0% 0% 0% 0%)',
        });

        gsap.set('.slop-card--analytics', {
          x: '-35vw',
          y: '-20vh',
          rotation: -8,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        gsap.set('.slop-card--prompt', {
          x: '35vw',
          y: '-18vh',
          rotation: 8,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        gsap.set('.slop-card--pricing', {
          x: '-35vw',
          y: '22vh',
          rotation: 7,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        gsap.set('.slop-card--whitespace', {
          x: '35vw',
          y: '22vh',
          rotation: -8,
          clipPath: 'inset(0% 0% 0% 0%)',
        });

        gsap.set('.slop-unnecessary-tag', {
          yPercent: -140,
          clipPath: 'inset(0% 0% 0% 0%)',
        });

        gsap.set('.slop-frag--1', { x: '-40vw' });
        gsap.set('.slop-frag--2', { x: '40vw', rotation: -1.5 });
        gsap.set('.slop-frag--3', { y: '25vh' });
        gsap.set('.slop-frag--4', { x: '-35vw' });
        gsap.set('.slop-frag--5', { x: '35vw' });
        gsap.set('.slop-subcopy', {
          y: '18vh',
          clipPath: 'inset(0% 0% 0% 0%)',
        });

        SLOP_BADGES.forEach((badge) => {
          gsap.set(`[data-badge="${badge.id}"]`, {
            x: badge.entryX,
            y: badge.entryY,
            rotation: badge.exitRot * 0.25,
          });
        });

        gsap.set('.antislop__final-rule', {
          clipPath: 'inset(0% 100% 0% 0%)',
        });
        gsap.set('.antislop__final-line', {
          yPercent: 115,
        });

        /* ------------------------------------------------------------------
           Master Scroll-Synchronized Timeline
           ------------------------------------------------------------------ */
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 4.4)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // SCENE 1: Seamless Transition from Paper Prelude into Dark Environment
        tl.addLabel('scene1', 0)
          .to(
            '.antislop__paper-echo',
            { yPercent: -160, duration: 0.9, ease: 'power2.in' },
            0
          )
          .to(
            '.antislop__dark-curtain',
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power2.inOut' },
            0
          )
          .to(
            '.antislop__scene1-line',
            {
              yPercent: 0,
              stagger: 0.1,
              duration: 0.85,
              ease: 'power3.out',
            },
            0.55
          )
          // Controlled exit of Scene 1 typography upward out of masks
          .to(
            '.antislop__scene1-line',
            {
              yPercent: -120,
              stagger: 0.06,
              duration: 0.65,
              ease: 'power2.in',
            },
            1.75
          );

        // SCENE 2: AI Slop Composition Enters & Overwhelms
        tl.addLabel('scene2', 2.0)
          .to(
            '.slop-layer',
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut' },
            2.0
          )
          .to(
            '.slop-card--analytics',
            { x: 0, y: 0, rotation: -3, duration: 1.0, ease: 'power3.out' },
            2.3
          )
          .to(
            '.slop-card--prompt',
            { x: 0, y: 0, rotation: 2.5, duration: 1.0, ease: 'power3.out' },
            2.35
          )
          .to(
            '.slop-card--pricing',
            { x: 0, y: 0, rotation: 2, duration: 1.0, ease: 'power3.out' },
            2.4
          )
          .to(
            '.slop-card--whitespace',
            { x: 0, y: 0, rotation: -3.5, duration: 1.0, ease: 'power3.out' },
            2.45
          )
          .to(
            '.slop-unnecessary-tag',
            { yPercent: 0, duration: 0.7, ease: 'power3.out' },
            2.45
          )
          .to(
            ['.slop-frag--1', '.slop-frag--2', '.slop-frag--3', '.slop-frag--4', '.slop-frag--5'],
            {
              x: 0,
              y: 0,
              stagger: 0.06,
              duration: 0.85,
              ease: 'power3.out',
            },
            2.45
          )
          .to(
            '.slop-subcopy',
            { y: 0, duration: 0.8, ease: 'power3.out' },
            2.75
          );

        // Floating badges enter with staggered directional sweeps
        SLOP_BADGES.forEach((badge, idx) => {
          tl.to(
            `[data-badge="${badge.id}"]`,
            {
              x: 0,
              y: 0,
              rotation: idx % 2 === 0 ? -2.5 : 2.5,
              duration: 0.8,
              ease: 'power3.out',
            },
            2.55 + idx * 0.045
          );
        });

        // Intentional dwell / subtle parallax drift across Scene 2 so viewer absorbs the chaos
        tl.to(
          '.slop-orb--one',
          { xPercent: 12, yPercent: 8, duration: 1.4, ease: 'none' },
          3.4
        )
          .to(
            '.slop-orb--two',
            { xPercent: -12, yPercent: -8, duration: 1.4, ease: 'none' },
            3.4
          )
          .to(
            '.slop-card--prompt',
            { y: -12, duration: 1.4, ease: 'none' },
            3.4
          )
          .to(
            '.slop-card--pricing',
            { y: 10, duration: 1.4, ease: 'none' },
            3.4
          );

        // SCENE 3: Elimination — Badges Fly Out, Typography Fragments, Chaos Collapses
        tl.addLabel('scene3', 4.8);

        // 3A. Badges & unnecessary labels fly out of the viewport along directional vectors
        SLOP_BADGES.forEach((badge, idx) => {
          tl.to(
            `[data-badge="${badge.id}"]`,
            {
              x: badge.exitX,
              y: badge.exitY,
              rotation: badge.exitRot,
              duration: 1.15,
              ease: 'power2.in',
            },
            4.85 + idx * 0.055
          );
        });

        tl.to(
          '.slop-unnecessary-tag',
          {
            y: '-60vh',
            clipPath: 'inset(0% 50% 0% 50%)',
            duration: 0.9,
            ease: 'power2.in',
          },
          5.05
        );

        // 3B. Typography fragments and separates in opposite directions
        tl.to(
          '.slop-frag--1',
          { x: '-115vw', duration: 1.15, ease: 'power2.in' },
          5.4
        )
          .to(
            '.slop-frag--2',
            { x: '115vw', rotation: 6, duration: 1.15, ease: 'power2.in' },
            5.45
          )
          .to(
            '.slop-frag--3',
            { y: '-110vh', duration: 1.1, ease: 'power2.in' },
            5.5
          )
          .to(
            '.slop-frag--4',
            { x: '-115vw', y: '35vh', duration: 1.15, ease: 'power2.in' },
            5.55
          )
          .to(
            '.slop-frag--5',
            { x: '115vw', y: '45vh', duration: 1.15, ease: 'power2.in' },
            5.6
          )
          .to(
            '.slop-subcopy',
            {
              y: '35vh',
              clipPath: 'inset(0% 50% 100% 50%)',
              duration: 1.0,
              ease: 'power2.in',
            },
            5.5
          );

        // 3C. Overlapping cards peel away via directional movement + clipping masks
        tl.to(
          '.slop-card--analytics',
          {
            x: '-95vw',
            y: '-45vh',
            rotation: -14,
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 1.25,
            ease: 'power2.in',
          },
          5.85
        )
          .to(
            '.slop-card--prompt',
            {
              x: '95vw',
              y: '-45vh',
              rotation: 12,
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 1.25,
              ease: 'power2.in',
            },
            5.92
          )
          .to(
            '.slop-card--pricing',
            {
              x: '-95vw',
              y: '55vh',
              rotation: 12,
              clipPath: 'inset(100% 0% 0% 0%)',
              duration: 1.25,
              ease: 'power2.in',
            },
            5.98
          )
          .to(
            '.slop-card--whitespace',
            {
              x: '95vw',
              y: '55vh',
              rotation: -14,
              clipPath: 'inset(100% 0% 0% 0%)',
              duration: 1.25,
              ease: 'power2.in',
            },
            6.05
          );

        // 3D. Excessive gradients & entire slop layer collapse via architectural clip-mask to pure #000000
        tl.to(
          '.slop-backdrop',
          {
            clipPath: 'inset(50% 50% 50% 50%)',
            duration: 1.25,
            ease: 'power3.inOut',
          },
          6.45
        )
          .to(
            '.slop-layer',
            {
              clipPath: 'inset(50% 0% 50% 0%)',
              duration: 1.05,
              ease: 'power3.inOut',
            },
            6.75
          )
          // Ensure dark curtain transitions smoothly into pure #000000 void without lingering grid lines
          .to(
            '.antislop__dark-grid',
            {
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.7,
              ease: 'power2.inOut',
            },
            6.8
          )
          .to(
            '.antislop__dark-curtain',
            {
              backgroundColor: '#000000',
              duration: 0.7,
              ease: 'none',
            },
            6.85
          );

        // SCENE 4: Final Pure Black Reveal — "THIS IS WHAT WE AVOID."
        tl.addLabel('scene4', 7.9)
          .to(
            '.antislop__final-rule',
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.8,
              ease: 'power3.out',
            },
            7.95
          )
          .to(
            '.antislop__final-line',
            {
              yPercent: 0,
              stagger: 0.11,
              duration: 0.95,
              ease: 'power3.out',
            },
            8.1
          )
          // Intentional silent hold before natural unpin into ClosingManifestoSection
          .to({}, { duration: 0.95 }, 9.05);
      }, sectionEl);

      return () => {
        ctx.revert();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="antislop"
      aria-label="What our agency avoids"
    >
      <div className="antislop__stage">
        {/* Scene 1 Layer A: Seamless Inheritance of Prelude Paper & Grid */}
        <div className="antislop__paper-layer" aria-hidden="true">
          <div className="editorial-grid-backdrop">
            <div className="container editorial-grid-backdrop__inner">
              <div className="editorial-grid-backdrop__col" />
              <div className="editorial-grid-backdrop__col" />
              <div className="editorial-grid-backdrop__col" />
              <div className="editorial-grid-backdrop__col" />
            </div>
          </div>

          <div className="container antislop__paper-echo">
            <div className="antislop__paper-echo-text mono-label">
              <span>02 / Contrast</span>
              <span>Entering Observation</span>
            </div>
          </div>
        </div>

        {/* Scene 1 Layer B: Dark Environment Curtain & Controlled Typography */}
        <div className="antislop__dark-curtain">
          <div className="editorial-grid-backdrop antislop__dark-grid" aria-hidden="true">
            <div className="container editorial-grid-backdrop__inner">
              <div className="editorial-grid-backdrop__col" />
              <div className="editorial-grid-backdrop__col" />
              <div className="editorial-grid-backdrop__col" />
              <div className="editorial-grid-backdrop__col" />
            </div>
          </div>

          <div className="container antislop__scene1-grid">
            <span className="antislop__scene1-index mono-label">
              <span className="line-mask">
                <span className="line-mask__inner antislop__scene1-line">
                  02 / What We Reject
                </span>
              </span>
            </span>

            <h2 className="antislop__scene1-headline">
              <span className="line-mask">
                <span className="line-mask__inner antislop__scene1-line">
                  Every generic template
                </span>
              </span>
              <span className="line-mask">
                <span className="line-mask__inner antislop__scene1-line">
                  promises <em>effortless</em> magic.
                </span>
              </span>
              <span className="line-mask">
                <span className="line-mask__inner antislop__scene1-line">
                  What it ships is noise.
                </span>
              </span>
            </h2>
          </div>
        </div>

        {/* Scene 2 & 3: Intentional AI-Slop Satire & Kinetic Elimination */}
        <div className="slop-layer" aria-hidden="true">
          <div className="slop-backdrop">
            <div className="slop-backdrop__grid" />
            <div className="slop-orb slop-orb--one" />
            <div className="slop-orb slop-orb--two" />
          </div>

          <div className="slop-canvas">
            {/* Overlapping Card 1: Analytics + Pointless Empty Spacer */}
            <div className="slop-card slop-card--analytics">
              <span className="slop-card__label">HERO_SECTION_V2 // AUTO</span>
              <div className="slop-card__metric">+9,420% ROI 📈</div>
              <div className="slop-empty-spacer">BREATHING_ROOM_240PX</div>
            </div>

            {/* Overlapping Card 2: Fake AI Prompt + Hover Shimmer CTA + Fake Cursor */}
            <div className="slop-card slop-card--prompt">
              <span className="slop-card__label">AI_COPILOT_WIDGET</span>
              <div className="slop-prompt-input">
                <span>✨ Prompt anything...</span>
                <span>⌘K</span>
              </div>
              <div className="slop-cta-btn">🚀 Generate Magic Now →</div>
              <svg
                className="slop-fake-cursor"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 3L19 11.5L11.8 13.4L9.5 20.5L4 3Z"
                  fill="#FFFFFF"
                  stroke="#09090B"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Overlapping Card 3: Generic SaaS Pricing + Avatars */}
            <div className="slop-card slop-card--pricing">
              <span className="slop-card__label">💎 ENTERPRISE_PRO_TIER</span>
              <div className="slop-pricing-row">
                <span className="slop-pricing-strike">$999/mo</span>
                <span className="slop-pricing-price">$49/mo 🔥</span>
              </div>
              <div className="slop-avatars">
                <div className="slop-avatar-stack">
                  <span className="slop-avatar-dot" />
                  <span className="slop-avatar-dot" />
                  <span className="slop-avatar-dot" />
                </div>
                <span>Trusted by 10,000+ teams</span>
              </div>
            </div>

            {/* Overlapping Card 4: Decorative Whitespace Box + Spinning Ring */}
            <div className="slop-card slop-card--whitespace">
              <span className="slop-card__label">INTENTIONALLY_BLANK_CARD</span>
              <div className="slop-spinner" />
            </div>

            {/* Central Inconsistent Typography & Random Italic Words */}
            <div className="slop-hero-type">
              <span className="slop-unnecessary-tag">
                [ CONVERT_NOW • LIMITED TIME OFFER 💡 ]
              </span>

              <div className="slop-headline">
                <span className="slop-frag slop-frag--1">UNLEASH</span>
                <span className="slop-frag slop-frag--2">hyper-seamless</span>
                <span className="slop-frag slop-frag--3">AI ⚡ SYNERGY</span>
                <span className="slop-frag slop-frag--4">
                  for <em>disruptive</em> teams
                </span>
                <span className="slop-frag slop-frag--5">
                  10x <em>growth</em> 🚀🔥
                </span>
              </div>

              <p className="slop-subcopy">
                Empower your <em>next-gen</em> workflow with{' '}
                <em className="italic-pink">autonomous</em> pixel-perfect{' '}
                <em className="italic-cyan">magic</em> that <em>effortlessly</em>{' '}
                scales <em className="italic-pink">everything</em>. 🤯💎
              </p>
            </div>

            {/* Random Floating Badges & Unnecessary Micro-Labels */}
            {SLOP_BADGES.map((badge) => (
              <div
                key={badge.id}
                data-badge={badge.id}
                className={`slop-badge ${badge.className}`}
              >
                {badge.label}
              </div>
            ))}
          </div>
        </div>

        {/* Scene 4: Pure Black Final Reveal */}
        <div className="antislop__final">
          <div className="container antislop__final-inner">
            <span className="antislop__final-index mono-label">
              <span className="line-mask">
                <span className="line-mask__inner antislop__final-line">
                  02 / Principle
                </span>
              </span>
            </span>

            <div className="antislop__final-content">
              <div className="antislop__final-rule" aria-hidden="true" />

              <h2 className="antislop__final-statement">
                <span className="line-mask">
                  <span className="line-mask__inner antislop__final-line">
                    THIS IS WHAT
                  </span>
                </span>
                <span className="line-mask">
                  <span className="line-mask__inner antislop__final-line">
                    WE AVOID.
                  </span>
                </span>
              </h2>

              <p className="antislop__final-footnote mono-label">
                <span className="line-mask">
                  <span className="line-mask__inner antislop__final-line">
                    Zero templates — Zero filler — Zero synthetic hype
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
