import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../layout/Layout';
import { Reveal, Section, SectionHeader, T } from '../components/ui';

const VIDEO_ID = 'IuLub-1mDME';

/* Small inline icons so no extra dependency is needed */
const PlayIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
  </svg>
);

const LockIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="4" y="10" width="16" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
);

const CheckIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const ExternalIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

function Badge({ children, tone = 'accent' }) {
  const styles =
    tone === 'accent'
      ? 'bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)]/30'
      : 'bg-white/5 text-[var(--text-secondary,#94a3b8)] border-[var(--border-soft)]';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${styles}`}>
      {children}
    </span>
  );
}

function VideoCard() {
  return (
    <Reveal className={`${T.cardAlt} lg:col-span-2 !p-0 overflow-hidden`}>
      {/* Video */}
      <div className="aspect-video w-full bg-black">
        <iframe
          title="AlphaEdge library video"
          src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              <PlayIcon className="h-3 w-3" /> Free video
            </Badge>
            <Badge tone="muted">Open to everyone</Badge>
          </div>
          <h2 className="mt-4 text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl">
            Featured lesson
          </h2>
          <p className={`${T.body} mt-2`}>
            Watch this session to get a feel for how AlphaEdge teaches markets, trading and technology.
          </p>
        </div>

        <a
          href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        >
          Watch on YouTube
          <ExternalIcon className="h-4 w-4" />
        </a>
      </div>
    </Reveal>
  );
}

function StudentCard() {
  return (
    <Reveal className={`${T.cardAlt} !p-0 overflow-hidden`} delay={100}>
      <div className="relative">
        <img
          src="/marketpic/images (1).jpg.jpeg"
          alt="Shanghai Futures Exchange"
          className="h-56 w-full object-cover lg:h-64"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge>
            <CheckIcon className="h-3 w-3" /> Unlocked
          </Badge>
        </div>
      </div>
      <div className="p-6">
        <p className={T.eyebrow}>Enrolled student resource</p>
        <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
          Shanghai Futures Exchange
        </h2>
        <p className={`${T.body} mt-2`}>
          Exclusive market imagery available to you as an enrolled student.
        </p>
      </div>
    </Reveal>
  );
}

function LockedCard({ authUser }) {
  const perks = ['Exclusive market images', 'Student-only study material', 'New resources added regularly'];

  return (
    <Reveal className={`${T.cardAlt} flex flex-col`} delay={100}>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
        <LockIcon className="h-7 w-7" />
      </div>

      <p className={`${T.eyebrow} mt-6`}>Students only</p>
      <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
        More resources inside
      </h2>
      <p className={`${T.body} mt-2`}>
        {authUser
          ? 'Your account is not enrolled as a student yet. Contact us to get access.'
          : 'Log in with your student account to unlock the full library.'}
      </p>

      <ul className="mt-5 space-y-3">
        {perks.map((perk) => (
          <li key={perk} className="flex items-start gap-3 text-sm text-[var(--text-primary)]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
              <CheckIcon className="h-3 w-3" />
            </span>
            {perk}
          </li>
        ))}
      </ul>

      {!authUser && (
        <Link
          to="/login"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        >
          Login to access
        </Link>
      )}
    </Reveal>
  );
}

export default function LibraryResourcesPage() {
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth', { credentials: 'include' })
      .then((response) => (response.ok ? response.json() : null))
      .then((result) => setAuthUser(result?.user || null))
      .catch(() => setAuthUser(null));
  }, []);

  const isStudent = authUser?.role === 'student';

  return (
    <Layout
      title="Library Resources | AlphaEdge"
      description="Free video resources, plus supplementary material for enrolled AlphaEdge students."
    >
      <Section>
        <SectionHeader
          eyebrow="Library resources"
          title="Library Resources"
          description="Learn from our free video, and unlock more material once you're enrolled."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <VideoCard />
          {isStudent ? <StudentCard /> : <LockedCard authUser={authUser} />}
        </div>
      </Section>
    </Layout>
  );
}