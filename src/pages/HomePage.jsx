import { Link } from 'react-router-dom';
import Layout from '../layout/Layout';
import NumberCounter from '../components/NumberCounter';
import { T as BaseT, Reveal, Section, SectionHeader, Check } from '../components/ui';
import { ChartCard, TermTimeline } from '../components/Ai900Charts';
// import MarketTicker from '../components/MarketTicker';
import {
  RegulatoryTimeline,
  AlgoThresholdMeter,
  ModulePathRail,
  CapstoneFlow,
} from '../components/HomeCharts';
import { ai900ProgrammeData } from '../data/ai900Data';

/* Shared tokens come from ui.jsx; only the hero buttons are home-specific. */
const T = {
  ...BaseT,
  btnPrimary:
    'inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:brightness-110 sm:w-auto',
  btnSecondary:
    'inline-flex w-full items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:brightness-110 sm:w-auto',
};

function CapstoneBanner({ children, extra }) {
  return (
    <Reveal className="mt-8 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-6 sm:p-8">
      <p className="text-sm font-semibold text-[var(--accent-strong)]">Capstone</p>
      <p className="mt-2 text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">
        {children}
      </p>
      {extra}
    </Reveal>
  );
}

export default function HomePage() {
  const heroStats = [
    { target: 52, duration: 2000, suffix: '', label: 'Weeks' },
    { target: 13, duration: 1500, suffix: '', label: 'Modules' },
    { target: 1100, duration: 2000, suffix: '+', label: 'Guided hours' },
  ];

  const pillars = [
    {
      title: 'Quantitative Methods',
      description:
        'Statistical foundations, probability, optimization and mathematical modelling for financial systems.',
    },
    {
      title: 'Algorithmic Trading',
      description:
        'Strategy design, market microstructure, execution, risk management and portfolio construction.',
    },
    {
      title: 'Machine Learning Systems',
      description:
        'Feature engineering, supervised learning, deep learning and production-grade ML pipelines.',
    },
  ];

  const programmeStats = [
    { target: 52, suffix: '', label: 'Weeks' },
    { target: 13, suffix: '', label: 'Modules' },
    { target: 1100, suffix: '+', label: 'Hours' },
    { target: 17, suffix: '', label: 'Week capstone' },
    { target: 400, suffix: '+', label: 'Concepts' },
    { target: 1, suffix: ':6', label: 'Research mentor ratio' },
  ];

  const whyAlphaEdge = [
    {
      title: 'First Principles',
      description:
        'Understand mechanisms before relying on tools. The programme reconstructs core mathematical and computational ideas from first principles instead of treating frameworks as black boxes.',
    },
    {
      title: 'Research Discipline',
      description:
        'Quantitative results are validated under a rigorous process designed for noisy and non-stationary financial data, rather than accepted on intuition or presentation quality alone.',
    },
    {
      title: 'Production Engineering',
      description:
        'Systems move beyond notebooks into production-grade evaluation, monitoring, governance and deployment patterns.',
    },
    {
      title: 'AI + Markets',
      description:
        'AlphaEdge combines modern AI engineering and financial systems to create practitioners who can design, test and govern intelligent market applications.',
    },
  ];

  const researchPosts = [
    { title: 'Signal Design 101', category: 'Research', excerpt: 'Foundations of building robust trading signals from market data.', author: 'Team', readTime: '5 min' },
    { title: 'ML in Finance', category: 'Systems', excerpt: 'Applying machine learning responsibly in algorithmic systems.', author: 'Team', readTime: '8 min' },
    { title: 'Risk Frameworks', category: 'Risk', excerpt: 'Building risk controls that survive market stress.', author: 'Team', readTime: '6 min' },
  ];

  const aboutPillars = [
    {
      title: 'AI, ML and deep learning',
      text: 'Production models we have built, e.g., forecasting, NLP, risk scoring — with scale and outcome',
    },
    {
      title: 'Data engineering at market scale',
      text: 'Tick-data platforms, real-time pipelines, data volumes handled',
    },
    {
      title: 'Indian capital markets',
      text: 'Desks and products — equity, F&O, quant research — plus publications or patents',
    },
  ];

  const aboutBullets = [
    'PhD and M.Tech-qualified faculty',
    'Practitioners in AI/ML, data and markets',
    'Built around NSE data and SEBI rules',
  ];

  const whyNowCards = [
    { title: '1 Apr 2026', text: "SEBI's framework for safer retail algo trading became fully applicable to all stock brokers." },
    { title: 'Algo ID', text: 'Every algo order carries an exchange-issued tag. Above 10 orders per second per exchange, the strategy must be registered.' },
    { title: 'AI rules', text: 'SEBI has consulted on responsible AI/ML use and signalled human oversight and kill switches.' },
  ];

  const courseModules = [
    { code: 'M1', title: 'Data foundation', description: 'NSE data, cleaning, features, backtest biases' },
    { code: 'M2', title: 'Machine learning', description: 'Classifiers, regimes, pairs, walk-forward tests' },
    { code: 'M3', title: 'Deep learning', description: 'LSTM, CNN and Transformers for time series' },
    { code: 'M4', title: 'GenAI and LLMs', description: 'Prompt engineering; filings and concalls at scale' },
    { code: 'M5', title: 'RAG, vector DB, MCP', description: 'AI connected to your documents and tools' },
    { code: 'M6', title: 'Agents and governance', description: 'AI teammates inside SEBI-aware guardrails' },
  ];

  const outcomes = [
    'Build clean, point-in-time NSE datasets and leakage-free features',
    'Forecast volatility with LSTMs — and know when simpler models win',
    'Build a citable RAG assistant over SEBI circulars and company filings',
    'Train, walk-forward test and cost-adjust ML classifiers and regime models',
    'Turn announcements and concalls into tested LLM sentiment features',
    'Design a governed multi-agent research desk connected through MCP',
  ];

  return (
    <Layout
      title="Quantitative Finance & AI Institute in India | AlphaEdge"
      description="Explore AlphaEdge's 52-week programme in quantitative finance, algorithmic trading and applied AI. Learn machine learning and LLM workflows using Indian market and NSE data."
      keywords="quantitative finance course India, algorithmic trading course India, AI in finance, machine learning for finance, NSE, financial engineering"
    >
      {/* ============================ HERO ============================ */}
      <section className="relative isolate flex min-h-[90svh] w-full items-center overflow-hidden sm:min-h-[80vh] lg:min-h-0">
        <img
          src="/pageone.jpeg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] sm:object-[60%_center] md:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/70 md:bg-slate-950/55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/85 via-slate-950/50 to-slate-950/85 md:bg-gradient-to-r md:from-slate-950/80 md:via-slate-950/45 md:to-blue-950/20" />

        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <Reveal
              as="p"
              className="mb-6 inline-flex rounded-full border border-teal-300/40 bg-slate-950/70 px-4 py-2 text-xs font-semibold text-teal-300 shadow-lg backdrop-blur-md"
            >
              Research-led education for modern markets
            </Reveal>

            <Reveal
              as="h1"
              delay={100}
              className="max-w-4xl text-balance text-3xl font-black leading-[1.1] tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Build the next generation of market intelligence.
            </Reveal>

            <Reveal
              as="p"
              delay={200}
              className="mt-6 max-w-2xl text-base font-medium leading-7 text-white/90 drop-shadow-md sm:text-lg sm:leading-8"
            >
              AlphaEdge brings together quantitative finance, algorithmic trading,
              machine learning and applied AI in a disciplined system for
              professionals, researchers and future market builders.
            </Reveal>

            <Reveal delay={300} className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link to="/programmes/master-programme" className={T.btnPrimary}>
                Explore Master Programme
              </Link>
              <Link to="/contact" className={T.btnSecondary}>
                Book a consultation
              </Link>
            </Reveal>

            <Reveal delay={400} className="mt-12 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">
              {heroStats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/25 bg-slate-950/65 p-3 shadow-lg backdrop-blur-md sm:p-5"
                >
                  <div className="text-xl font-black text-white sm:text-3xl">
                    <NumberCounter target={s.target} duration={s.duration} suffix={s.suffix} />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-slate-200">{s.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
              {/* <MarketTicker /> */}
      {/* ============================ ABOUT ============================ */}
      <Section>
        <SectionHeader eyebrow="About AlphaEdge" title="Industry depth meets research rigor" />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className={`${T.card} flex flex-col`}>
            <div className="flex items-center gap-4">
              
<div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl">
  <img
    src="/logocroppedbg.png"
    alt="AlphaEdge Logo"
    className="h-full w-full object-contain"
  />
</div>

              <div>
                <p className="text-xl font-black tracking-wide text-[var(--text-primary)]">ALPHAEDGE</p>
                <p className="text-xs text-[var(--text-muted)]">Quant and financial engineering academy</p>
              </div>
            </div>

            <p className="mt-6 text-lg font-medium leading-7 text-[var(--text-primary)] sm:text-xl sm:leading-8">
              At AlphaEdge, we don’t see ourselves as traders, investors or researchers in the traditional sense. We are scientists working across mathematics, statistics, computing, machine learning, economics, finance and artificial intelligence to evolve what we believe could become the greatest risk-neutral money-making system the world has ever seen. And boy, does it work.
            </p>

            <ul className="mt-8 space-y-4">
              {aboutBullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[var(--text-secondary)]">
                  <Check />
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="flex flex-col gap-4">
            {aboutPillars.map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) * 120} className={`${T.card} flex-1`}>
                <h3 className={T.h3}>{item.title}</h3>
                <p className={T.body}>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ============================ WHY NOW ============================ */}
      <Section alt>
        <SectionHeader eyebrow="Why now" title="The Indian algo desk changed in 2026" />

        <div className="grid gap-6 lg:grid-cols-3">
          {whyNowCards.map((card, i) => (
            <Reveal key={card.title} delay={i * 120} className={T.cardAlt}>
              <p className="text-3xl font-black tracking-tight text-[var(--accent-strong)] sm:text-4xl">
                {card.title}
              </p>
              <p className={T.body}>{card.text}</p>
            </Reveal>
          ))}
        </div>

        <ChartCard
          alt
          className="mt-6"
          title="Key dates behind the shift"
          caption="The dates cited in the sources below, spaced in proportion to the time between them."
        >
          <RegulatoryTimeline />
          <div className="my-8 border-t border-[var(--border-soft)]" />
          <AlgoThresholdMeter />
        </ChartCard>

        {/* Photo banner (pic1): the closing statement of this section, set over the trading-desk photo. */}
        <Reveal className="relative isolate mt-12 overflow-hidden rounded-3xl border border-[var(--border-soft)]">
          <img
            src="/pic1.jpg"
            alt="Analyst monitoring live trading charts across several screens"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/35" />
          <div className="px-6 py-14 sm:px-10 sm:py-20 lg:py-24">
            <p className="max-w-3xl text-2xl font-bold leading-snug text-white drop-shadow-md sm:text-3xl lg:text-4xl">
              Desks that understand AI and its controls will build faster — and stay compliant.
            </p>
          </div>
        </Reveal>

        <Reveal as="p" delay={100} className="mt-6 text-sm text-[var(--text-muted)]">
          Sources: SEBI circular, 30 Sep 2025 • NSE implementation standards, 5 May 2025 • SEBI AI/ML
          consultation, 20 Jun 2025
        </Reveal>
      </Section>

      {/* ============================ WHAT WE TEACH ============================ */}
      <Section>
        <SectionHeader
          eyebrow="Core disciplines"
          title="What we teach"
          action={
            <Link to="/programmes" className="text-sm font-semibold text-[var(--accent-strong)] hover:underline">
              View all programmes
            </Link>
          }
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.3fr]">
          {/* Photo (pic2): the mathematics behind the models. On mobile it sits above the cards. */}
          <Reveal className="relative isolate min-h-[260px] overflow-hidden rounded-3xl border border-[var(--border-soft)]">
            <img
              src="/pic2.jpg"
              alt="Quantitative analysis formulas and statistical models"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-6 text-lg font-semibold leading-snug text-white drop-shadow-md sm:text-xl">
              Every model starts with the mathematics behind it.
            </p>
          </Reveal>

          <div className="flex flex-col gap-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 120} className={`${T.card} flex-1`}>
                <h3 className={T.h3}>{pillar.title}</h3>
                <p className={T.body}>{pillar.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ============================ COURSE MAP ============================ */}
      <Section alt>
        <SectionHeader eyebrow="Course map" title="Six modules, one capstone" />

        <ModulePathRail modules={courseModules} />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courseModules.map((module, i) => (
            <Reveal key={module.code} delay={(i % 3) * 120} className={T.cardAlt}>
              <span className="inline-flex rounded-md bg-[var(--accent)]/15 px-2.5 py-1 text-sm font-bold text-[var(--accent-strong)]">
                {module.code}
              </span>
              <h3 className={`${T.h3} mt-4`}>{module.title}</h3>
              <p className={T.body}>{module.description}</p>
            </Reveal>
          ))}
        </div>

        {/* Photo (pic3): the capstone, shown next to the laptop-with-charts photo. Stacks on mobile. */}
        <Reveal className="mt-8 grid overflow-hidden rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 lg:grid-cols-[1fr_1.1fr]">
          <img
            src="/pic3.jpg"
            alt="Laptop showing several market charts"
            loading="lazy"
            decoding="async"
            className="h-56 w-full object-cover sm:h-72 lg:h-full"
          />
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-sm font-semibold text-[var(--accent-strong)]">Capstone</p>
            <p className="mt-2 text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">
              Build, backtest and paper-trade an ML + LLM signal on real NSE data
            </p>
          </div>
        </Reveal>
      </Section>

      {/* ============================ OUTCOMES ============================ */}
      <Section>
        <SectionHeader eyebrow="Outcomes" title="What participants will be able to do" />

        <div className="grid gap-4 lg:grid-cols-2">
          {outcomes.map((item, i) => (
            <Reveal
              key={item}
              delay={(i % 2) * 120}
              className={`${T.card} flex items-center gap-4 !p-5`}
            >
              <Check />
              <p className="text-base font-medium leading-7 text-[var(--text-primary)]">{item}</p>
            </Reveal>
          ))}
        </div>

        <CapstoneBanner extra={<CapstoneFlow />}>
          Build, backtest and paper-trade one ML + LLM signal on NSE data — then defend it before a mock
          risk committee.
        </CapstoneBanner>
      </Section>

      {/* ============================ WHY ALPHAEDGE ============================ */}
      <Section alt>
        <SectionHeader eyebrow="AlphaEdge advantage" title="Why teams choose us" />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {whyAlphaEdge.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 100} className={T.cardAlt}>
              <div className="mb-5 h-1 w-10 rounded-full bg-[var(--accent)]" />
              <h3 className={T.h3}>{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============================ METRICS ============================ */}
      <Section>
        <SectionHeader eyebrow="Built for action" title="Programme metrics" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          {programmeStats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={(i % 6) * 80}
              className={`${T.card} text-center !p-5`}
            >
              <div className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
                <NumberCounter target={stat.target} duration={2000} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{stat.label}</p>
            </Reveal>
          ))}
        </div>
        <ChartCard
          className="mt-6"
          title="Four terms across 52 weeks"
          caption="Each bar is sized by the number of weeks the term covers."
        >
          <TermTimeline terms={ai900ProgrammeData.terms} />
        </ChartCard>
      </Section>

      {/* ============================ RESEARCH ============================ */}
      <Section alt>
        <SectionHeader
          eyebrow="Research desk"
          title="Fresh thinking from the lab"
          action={
            <Link to="/programmes/master-programme" className="text-sm font-semibold text-[var(--accent-strong)] hover:underline">
              Read more
            </Link>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {researchPosts.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 120} className={`${T.cardAlt} flex flex-col`}>
              <p className="text-sm font-semibold text-[var(--accent-strong)]">{item.category}</p>
              <h3 className={`${T.h3} mt-3`}>{item.title}</h3>
              <p className={`${T.body} flex-1`}>{item.excerpt}</p>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-soft)] pt-4 text-sm text-[var(--text-muted)]">
                <span>{item.author}</span>
                <span>{item.readTime}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y border-[var(--border-soft)] bg-slate-950/20">
        <div className="market-pic-marquee flex min-w-max items-center gap-3 p-2 sm:p-3">
          {[...Array(2)].flatMap(() => [
            'images (1).jpg.jpeg',
            'images (2).jpg.jpeg',
            'images (3).jpg.jpeg',
            'images (4).jpg.jpeg',
            'images (5).jpg.jpeg',
            'images (6).jpg.jpeg',
            'images (7).jpg.jpeg',
            'images (8).jpg.jpeg',
            'images.jpg.jpeg',
          ]).map((image, index) => (
            <img
              key={`${image}-${index}`}
              src={`/marketpic/${image}`}
              alt="Market exchange imagery"
              className="h-20 w-28 rounded-xl object-cover shadow-md sm:h-24 sm:w-36 md:h-28 md:w-44 lg:h-32 lg:w-52"
            />
          ))}
        </div>
      </div>

      {/* ============================ CTA ============================ */}
      <Section>
        <Reveal className="rounded-3xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className={T.eyebrow}>Admissions open</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Prepare for quantitative, AI-led decision making in modern capital markets.
              </h2>

              
            </div>
            
            <Link
              to="/admissions"
              className="inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-black shadow-lg transition hover:brightness-110 sm:w-auto"
            >
              Apply for next cohort
            </Link>
          </div>
          
        </Reveal>
        
      </Section>
    </Layout>
  );
}