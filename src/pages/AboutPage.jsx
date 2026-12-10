import { Link } from 'react-router-dom';
import Layout from '../layout/Layout';
import { aboutCards } from '../data/aboutCards';

const checklist = [
  'PhD and M.Tech-qualified faculty',
  'Practitioners in AI/ML, data and markets',
  'Built around NSE data and SEBI rules',
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ApproachCard({ card, className = '' }) {
  const hasDescription = Boolean(card.description && card.description.trim());

  return (
    <article
      className={`relative overflow-hidden rounded-[16px] border border-[var(--border-soft)] bg-[var(--surface)] p-3.5 shadow-lg sm:rounded-[24px] sm:p-5 md:p-6 ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[var(--accent)] opacity-70" />
      <h3 className="text-sm font-semibold leading-snug tracking-[-0.03em] text-[var(--text-primary)] sm:text-base md:text-lg">{card.title}</h3>
      {hasDescription && (
        <p className="mt-2 text-[11px] leading-[1.45] text-[var(--text-secondary)] sm:mt-3 sm:text-sm sm:leading-6">{card.description}</p>
      )}
    </article>
  );
}

export default function AboutPage() {
  const count = aboutCards.length;

  return (
    <Layout
      title="About AlphaEdge | Quantitative Finance & AI Institute"
      description="AlphaEdge is a premium institute where research, strategy, execution and AI combine to develop leaders in quantitative finance and market intelligence."
    >
      <style>{`
        /* Orbit: cards sit on a circle that slowly turns around the centre label.
           Each card is counter-rotated by the same amount, so the text stays upright. */
        .ae-orbit {
          --r: 100px;
          --card-w: 148px;
          --orbit-time: 70s;
          position: relative;
          height: calc(var(--r) * 2 + 240px);
          overflow-x: clip;
        }
        @media (min-width: 640px) {
          .ae-orbit { --r: 160px; --card-w: 240px; height: calc(var(--r) * 2 + 260px); }
        }
        @media (min-width: 768px) {
          .ae-orbit { --r: 200px; --card-w: 280px; height: calc(var(--r) * 2 + 280px); }
        }
        @media (min-width: 1024px) {
          .ae-orbit { --r: 240px; }
        }
        .ae-orbit-path {
          position: absolute;
          left: 50%;
          top: 50%;
          width: calc(var(--r) * 2);
          height: calc(var(--r) * 2);
          transform: translate(-50%, -50%);
          border: 1px dashed var(--accent);
          border-radius: 9999px;
          opacity: 0.35;
        }
        .ae-orbit-ring {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 0;
          height: 0;
          animation: ae-orbit-spin var(--orbit-time) linear infinite;
        }
        .ae-orbit-slot {
          position: absolute;
          left: 0;
          top: 0;
          width: 0;
          height: 0;
          transform: rotate(var(--a)) translateY(calc(var(--r) * -1));
        }
        .ae-orbit-fix {
          position: absolute;
          left: 0;
          top: 0;
          width: 0;
          height: 0;
          transform: rotate(calc(var(--a) * -1));
        }
        .ae-orbit-upright {
          position: absolute;
          left: 0;
          top: 0;
          width: 0;
          height: 0;
          animation: ae-orbit-unspin var(--orbit-time) linear infinite;
        }
        .ae-orbit-card {
          position: absolute;
          left: 0;
          top: 0;
          width: var(--card-w);
          z-index: 2;
          transform: translate(-50%, -50%);
        }
        .ae-orbit:hover .ae-orbit-ring,
        .ae-orbit:hover .ae-orbit-upright,
        .ae-orbit:focus-within .ae-orbit-ring,
        .ae-orbit:focus-within .ae-orbit-upright {
          animation-play-state: paused;
        }
        @keyframes ae-orbit-spin   { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ae-orbit-unspin { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }

        @media (prefers-reduced-motion: reduce) {
          .ae-orbit-ring, .ae-orbit-upright { animation: none; }
        }
      `}</style>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, var(--accent), transparent)' }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              About AlphaEdge
            </span>

            <h1 className="mt-5 text-3xl font-black leading-[1.05] tracking-[-0.05em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Industry depth meets research rigour
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg sm:leading-8">
              We train capital-market professionals to build, test and govern AI-driven trading systems, with research, strategy, execution and AI taught as one discipline.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/programmes/master-programme"
                className="inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold shadow-[0_0_30px_rgba(16,185,129,0.35)] transition-all duration-200 hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] active:scale-95"
                style={{ color: '#020817' }}
              >
                Explore Master Programme
              </Link>
              <Link
                to="/admissions"
                className="inline-flex rounded-full border border-[var(--border-soft)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface)]"
              >
                View admissions
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-[var(--border-soft)] bg-[var(--surface)] p-6 shadow-lg sm:p-8">
            <img src="/logocroppedbg.png" alt="AlphaEdge" className="h-12 w-auto object-contain" />

            <p className="mt-6 text-lg font-medium leading-8 text-[var(--text-primary)] sm:text-xl sm:leading-9">
              Our faculty and curriculum come from the markets they teach.
            </p>

            <ul className="mt-6 divide-y divide-[var(--border-soft)] border-t border-[var(--border-soft)]">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 py-4 text-sm text-[var(--text-secondary)] sm:text-base">
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]"
                    style={{ color: '#020817' }}
                  >
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What defines our approach: cards orbiting a centre label */}
      <section className="bg-[var(--surface-strong)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-4xl">
              What defines our approach
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base sm:leading-7">
              The principles behind how AlphaEdge teaches, tests and applies quantitative finance.
            </p>
          </div>

          {/* Orbit (all screen sizes) */}
          <div className="ae-orbit mt-6 sm:mt-10">
            <div className="ae-orbit-path" aria-hidden="true" />

            <div className="absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="text-xl font-bold leading-tight tracking-[-0.04em] text-[var(--text-primary)] sm:text-3xl lg:text-4xl">Our</p>
              <p className="text-xl font-semibold italic leading-tight tracking-[-0.03em] text-[var(--accent)] sm:text-3xl lg:text-4xl">Edge</p>
            </div>

            <div className="ae-orbit-ring">
              {aboutCards.map((card, index) => (
                <div key={card.title} className="ae-orbit-slot" style={{ '--a': `${(360 / count) * index}deg` }}>
                  <div className="ae-orbit-fix">
                    <div className="ae-orbit-upright">
                      <div className="ae-orbit-card">
                        <ApproachCard card={card} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-soft)] bg-[var(--surface)] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, var(--accent), transparent)' }}
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-[-0.05em] text-[var(--text-primary)] sm:text-4xl">
                See the flagship programme
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base sm:leading-7">
                Our Master Programme in AI/ML for Trading and Investment covers the full path from research to live execution.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/programmes/master-programme"
                className="inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold shadow-[0_0_30px_rgba(16,185,129,0.35)] transition-all duration-200 hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] active:scale-95"
                style={{ color: '#020817' }}
              >
                Explore Master Programme
              </Link>
              <Link
                to="/contact"
                className="inline-flex rounded-full border border-[var(--border-soft)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-strong)]"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}