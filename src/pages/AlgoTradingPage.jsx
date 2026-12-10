import Layout from '../layout/Layout';
import { T, Reveal, Section, Check, Banner } from '../components/ui';
import { ChartCard, useChart } from '../components/Ai900Charts';
import { useRef, useState, useEffect, useCallback } from 'react';

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */
const C = { accent: 'var(--accent)', blue: '#3b82f6', amber: '#f59e0b', violet: '#a855f7' };
const AXIS = 'var(--text-muted)';
const FLIP_MS = 700;
const DRAG_THRESHOLD = 50;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function StepList({ steps }) {
  return (
    <ol className="space-y-3.5">
      {steps.map(([label, text], i) => (
        <li key={label} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--surface-strong)] text-xs font-bold text-[var(--accent-strong)]"
          >
            {i + 1}
          </span>
          <p className="min-w-0 pt-0.5 text-sm leading-6 text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">{label}.</span> {text}
          </p>
        </li>
      ))}
    </ol>
  );
}

function CodeBlock({ code, note }) {
  return (
    <div className="min-w-0">
      <pre className={`${T.inner} max-w-full overflow-x-auto font-mono text-xs leading-6 text-[var(--text-primary)]`}>
        <code>{code}</code>
      </pre>
      {note && <p className={`${T.small} mt-2`}>{note}</p>}
    </div>
  );
}

const ArrowIcon = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'left' ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Charts                                                              */
/* ------------------------------------------------------------------ */
function PairsChart() {
  const { ref, show, anim } = useChart();
  const draw = (delay = 0, duration = 1500) => ({
    pathLength: 1,
    strokeDasharray: 1,
    style: {
      strokeDashoffset: show ? 0 : 1.02,
      transition: anim ? `stroke-dashoffset ${duration}ms ease-out ${show ? delay : 0}ms` : 'none',
    },
  });
  const pop = (delay) => ({
    style: {
      opacity: show ? 1 : 0,
      transition: anim ? `opacity 500ms ease-out ${show ? delay : 0}ms` : 'none',
    },
  });

  return (
    <svg ref={ref} viewBox="0 0 520 240" className="h-auto w-full" role="img" aria-label="Spread z-score illustration">
      {[[50, '+2'], [120, '0'], [190, '−2']].map(([y, label]) => (
        <g key={label}>
          <line x1="40" y1={y} x2="510" y2={y} stroke={AXIS} strokeOpacity="0.5" strokeDasharray={label === '0' ? '0' : '4 5'} />
          <text x="8" y={y + 4} fill={AXIS} fontSize="15">{label}</text>
        </g>
      ))}
      <line x1="40" y1="18" x2="510" y2="18" stroke="#ef4444" strokeOpacity="0.35" strokeDasharray="2 5" />
      <line x1="40" y1="226" x2="510" y2="226" stroke="#ef4444" strokeOpacity="0.35" strokeDasharray="2 5" />
      <text x="510" y="12" textAnchor="end" fill="#ef4444" fontSize="14">Stop ±3.5</text>

      <path
        d="M40 120 C70 112 90 28 122 26 S165 96 185 120 S235 214 268 208 S315 140 335 120 S385 92 405 94 S470 120 510 120"
        fill="none"
        stroke="var(--text-primary)"
        strokeWidth="3"
        strokeLinecap="round"
        {...draw()}
      />
      <g {...pop(500)}>
        <circle cx="103" cy="50" r="7" fill={C.amber} />
        <circle cx="185" cy="120" r="7" fill={C.accent} />
      </g>
      <g {...pop(1000)}>
        <circle cx="250" cy="190" r="7" fill={C.blue} />
        <circle cx="335" cy="120" r="7" fill={C.accent} />
      </g>
      <text x="103" y="40" textAnchor="middle" fill="var(--text-secondary)" fontSize="14">Short A, long B</text>
      <text x="250" y="178" textAnchor="middle" fill="var(--text-secondary)" fontSize="14">Long A, short B</text>
    </svg>
  );
}

function WalkForwardFolds() {
  const { ref, show, anim } = useChart();
  return (
    <div ref={ref} role="img" aria-label="Walk-forward folds">
      <div className="space-y-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-xs text-[var(--text-muted)]">Fold {i + 1}</span>
            <div className="relative h-7 min-w-0 flex-1 overflow-hidden rounded-md bg-[var(--surface-strong)]">
              <div
                className="absolute top-0 h-full origin-left rounded-md"
                style={{
                  left: `${i * 9}%`,
                  width: '52%',
                  background: C.accent,
                  opacity: 0.85,
                  transform: `scaleX(${show ? 1 : 0})`,
                  transition: anim ? `transform 700ms ease-out ${show ? i * 150 : 0}ms` : 'none',
                }}
              />
              <div
                className="absolute top-0 h-full rounded-md"
                style={{
                  left: `${i * 9 + 52}%`,
                  width: '14%',
                  background: C.amber,
                  opacity: show ? 0.95 : 0,
                  transition: anim ? `opacity 500ms ease-out ${show ? i * 150 + 500 : 0}ms` : 'none',
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className={`${T.small} mt-4`}>
        The model never sees the test months while it learns. Then the window rolls forward.
      </p>
    </div>
  );
}

function MetricTable() {
  const rows = [
    ['Sharpe ratio', 'Return per unit of risk', '> 1, net'],
    ['Sortino ratio', 'Return ÷ downside risk', '> 1.5, net'],
    ['Max drawdown', 'Worst fall from a peak', 'Survivable'],
    ['Hit rate', 'Share of winning trades', 'Read with R:R'],
    ['Profit factor', 'Profits ÷ losses', '> 1.3'],
    ['Calmar ratio', 'Yearly return ÷ max DD', '> 1'],
  ];
  const cols = 'grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.9fr)] gap-2 px-3 sm:gap-3 sm:px-4';
  return (
    <div className={`${T.card} overflow-hidden !p-0`}>
      <div className={`${cols} border-b border-[var(--border-soft)] bg-[var(--surface-strong)] py-2.5 text-xs font-semibold text-[var(--text-muted)]`}>
        <div>Metric</div>
        <div>Plain meaning</div>
        <div>Rule of thumb</div>
      </div>
      {rows.map(([metric, meaning, rule]) => (
        <div key={metric} className={`${cols} border-b border-[var(--border-soft)] py-2.5 last:border-b-0`}>
          <div className="break-words text-xs font-semibold text-[var(--accent-strong)] sm:text-sm">{metric}</div>
          <div className="break-words text-xs leading-5 text-[var(--text-secondary)]">{meaning}</div>
          <div className="break-words text-xs leading-5 text-[var(--text-primary)]">{rule}</div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Content data                                                        */
/* ------------------------------------------------------------------ */
const classifierSteps = [
  ['Data', '10 years of NIFTY 50 daily bars, India VIX, FII/DII flows and the GIFT Nifty gap.'],
  ['Label', '1 if tomorrow’s close beats today’s by more than costs, else 0.'],
  ['Features', '1, 5 and 20-day returns, RSI, ATR, VIX change, PCR and 5-day FII flow.'],
  ['Train', 'LightGBM with walk-forward: train on 3 years, test the next 3 months, roll.'],
  ['Signal', 'Long above 58% probability, short below 42%, otherwise flat.'],
  ['Risk', 'Size by volatility, set a daily loss limit, exit by the close.'],
];

const classifierCode = `for w in walk_forward(train="3y", test="3m"):
    m = LGBMClassifier(max_depth=4)
    m.fit(X[w.train], y[w.train])
    p = m.predict_proba(X[w.test])[:, 1]
    sig = where(p > 0.58, 1,
               where(p < 0.42, -1, 0))
    pnl += backtest(sig, costs=NSE_COSTS)
    report(pnl)`;

const regimeInputs = ['20-day return', '20-day volatility', 'India VIX level', 'Breadth: % of stocks above 50-DMA'];
const regimes = [
  ['Calm trend', 'Momentum and breakouts, full size.'],
  ['Range-bound', 'Mean reversion and option selling.'],
  ['Stress', 'Cut size, hedge, or stay flat.'],
];

const pairsSteps = [
  ['Pick', 'Two same-sector F&O stocks, for example two large private banks.'],
  ['Test', 'Cointegration on 1 year of data (Engle-Granger, p < 0.05).'],
  ['Hedge', 'Regress A on B to get β; spread = A − β × B.'],
  ['Score', 'z = (spread − 60-day mean) ÷ 60-day standard deviation.'],
  ['Trade', 'z above +2: short A, long B. Below −2: the reverse. Exit at 0.'],
  ['Protect', 'Stop beyond ±3.5 or after 20 days; re-test the pair monthly.'],
];

const lstmCards = [
  ['Input · 60 days', 'NIFTY returns, realised volatility, India VIX, ATM IV and PCR.'],
  ['Model', 'LSTM, 2 layers × 64 units, dropout 0.2.'],
  ['Output', 'Forecast of the next 5 days of realised volatility.'],
];

const lstmCode = `model = Sequential([
    LSTM(64, return_sequences=True),
    Dropout(0.2),
    LSTM(64),
    Dense(1)
])
model.fit(X_60d, y_vol5d, epochs=50)
edge = atm_iv - model.predict(X_today)`;

const sentimentSteps = [
  ['Collect', 'NSE announcements and news, timestamped.'],
  ['Score', 'LLM returns JSON: type, sentiment, materiality.'],
  ['Validate', 'Schema check; humans audit a sample.'],
  ['Aggregate', 'Per stock, per day, decay-weighted.'],
  ['Feed', 'New features go into the Algorithm 1 model.'],
];

const sentimentCode = `SYSTEM: Indian equity analyst. JSON only.
USER: Classify this NSE announcement:
<announcement_text>

{"type": "order_win",
 "sentiment": 0.7,
 "materiality": 4,
 "reason": "order ~ 8% of revenue"}`;

const sentimentRules = [
  'Use announcement time, not processing time',
  'Temperature 0; freeze the model version',
  'Keep the feature only if it adds out-of-sample value',
  'Log every prompt and output for audit',
];

const agentSchedule = [
  ['07:30', 'Collect', 'GIFT Nifty, global indices, crude and USD/INR via MCP data servers.'],
  ['07:45', 'Read', 'Overnight NSE announcements and watchlist news, sentiment-scored.'],
  ['08:00', 'Analyse', 'Previous day’s FII/DII flows, OI build-up, India VIX and today’s regime.'],
  ['08:15', 'Draft', 'Ranked events, key levels, risks and suggested strategy switches.'],
  ['08:45', 'Human review', 'Desk head edits and approves the brief.'],
  ['09:00', 'Pre-open', 'Team trades the plan; the agent has logged every source it used.'],
];

/* ------------------------------------------------------------------ */
/* Notebook pages                                                      */
/* Index 0 is the contents page; the rest are numbered 1–7.            */
/* Each page is one half of a spread on desktop, a full page on mobile. */
/* ------------------------------------------------------------------ */
const PAGES = [
  {
    eyebrow: 'Field notes',
    title: 'Contents',
    body: ({ jump }) => {
      const toc = [
        ['Algorithm 1', 'NIFTY next-day direction classifier', 1],
        ['Algorithm 2', 'Market regime detection', 2],
        ['Algorithm 3', 'Pairs trading with cointegration', 3],
        ['Validation', 'Walk-forward testing', 4],
        ['Algorithm 4', 'LSTM volatility forecaster', 5],
        ['Algorithm 5', 'Announcement sentiment as a feature', 6],
        ['Algorithm 6', 'Pre-market brief agent', 7],
      ];
      return (
        <div>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            Six recipes on Indian market data, plus the testing method that keeps them honest. Tap a line to turn to it.
          </p>
          <ul className="mt-5 divide-y divide-dashed divide-[var(--border-soft)]">
            {toc.map(([tag, name, page]) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => jump(page)}
                  className="group flex w-full items-baseline gap-3 py-3 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[var(--accent-strong)]">{tag}</span>
                    <span className="block text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-strong)] sm:text-base">
                      {name}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-sm tabular-nums text-[var(--text-muted)]">p. {page}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      );
    },
  },
  {
    eyebrow: 'Algorithm 1 · Classification',
    title: 'NIFTY next-day direction classifier',
    body: () => (
      <div className="space-y-4">
        <div className={T.cardAlt}><StepList steps={classifierSteps} /></div>
        <div className={T.cardAlt}>
          <CodeBlock code={classifierCode} note="Tune inside walk-forward windows only." />
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 2 · Unsupervised learning',
    title: 'Market regime detection',
    body: () => (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className={T.card}>
            <h3 className={T.h3}>Inputs, daily</h3>
            <ul className="mt-3 space-y-2.5">
              {regimeInputs.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <Check /><span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-5 text-center">
            <p className={T.eyebrow}>Model</p>
            <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">HMM or K-Means</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">3 states · retrained monthly</p>
          </div>
        </div>
        <div className="space-y-3">
          {regimes.map(([title, copy]) => (
            <div key={title} className={`${T.card} !p-4`}>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{title}</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{copy}</p>
            </div>
          ))}
        </div>
        <Banner>Most strategies work in one regime and bleed in another. <strong>The regime model decides which strategy may trade today.</strong></Banner>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 3 · Statistical arbitrage',
    title: 'Pairs trading with cointegration',
    body: () => (
      <div className="space-y-4">
        <ChartCard
          alt
          title="The spread z-score"
          caption="Enter at ±2, exit at 0, stop beyond ±3.5"
          legend={[
            { label: 'Short the spread', color: '#f59e0b' },
            { label: 'Long the spread', color: '#3b82f6' },
            { label: 'Exit at 0', color: 'var(--accent)' },
          ]}
        >
          <PairsChart />
        </ChartCard>
        <div className={T.cardAlt}><StepList steps={pairsSteps} /></div>
      </div>
    ),
  },
  {
    eyebrow: 'Module · Validation',
    title: 'Walk-forward testing',
    body: () => (
      <div className="space-y-4">
        <ChartCard
          title="Train → Test → Roll"
          legend={[
            { label: 'Train (past only)', color: 'var(--accent)' },
            { label: 'Test (unseen)', color: '#f59e0b' },
          ]}
        >
          <WalkForwardFolds />
        </ChartCard>
        <MetricTable />
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 4 · Deep learning',
    title: 'LSTM volatility forecaster',
    body: () => (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {lstmCards.map(([title, text]) => (
            <div key={title} className={`${T.cardAlt} !p-4`}>
              <div className="mb-3 h-1 w-8 rounded-full bg-[var(--accent)]" />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
              <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">{text}</p>
            </div>
          ))}
        </div>
        <div className={T.cardAlt}><CodeBlock code={lstmCode} /></div>
        <div className={T.cardAlt}>
          <h3 className={T.h3}>Decision rule</h3>
          <ul className="mt-3 space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <Check /><span className="min-w-0">IV well above forecast → sell defined-risk premium (iron condor).</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <Check /><span className="min-w-0">IV well below forecast → buy straddle / strangle.</span>
            </li>
          </ul>
          <p className={`${T.small} mt-4`}>Skip RBI / Budget / results days. Cap loss per trade.</p>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 5 · Generative AI',
    title: 'Announcement sentiment as a feature',
    body: () => (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {sentimentSteps.map(([title, text], i) => (
            <div key={title} className={`${T.card} min-w-0 !p-3.5`}>
              <span className="inline-flex rounded bg-[var(--accent)]/15 px-2 py-0.5 text-xs font-bold text-[var(--accent-strong)]">{i + 1}</span>
              <h3 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
              <p className="mt-1 break-words text-xs leading-5 text-[var(--text-secondary)]">{text}</p>
            </div>
          ))}
        </div>
        <div className={T.card}><CodeBlock code={sentimentCode} /></div>
        <div className={T.card}>
          <h3 className={T.h3}>Rules that keep it honest</h3>
          <ul className="mt-3 space-y-2.5">
            {sentimentRules.map((rule) => (
              <li key={rule} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <Check /><span className="min-w-0">{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 6 · Agentic AI',
    title: 'Pre-market brief agent',
    body: () => (
      <div className="space-y-4">
        <div className={`${T.cardAlt} overflow-hidden !p-0`}>
          {agentSchedule.map(([time, task, detail]) => (
            <div key={time} className="grid grid-cols-[52px_minmax(0,1fr)] gap-x-3 gap-y-0.5 border-b border-[var(--border-soft)] px-3 py-3 last:border-b-0 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-x-4 sm:px-4">
              <time className="text-sm font-bold tabular-nums text-[var(--accent-strong)]">{time}</time>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{task}</p>
              <span />
              <p className="text-xs leading-5 text-[var(--text-secondary)] sm:text-sm">{detail}</p>
            </div>
          ))}
        </div>
        <Banner label="Boundary">The agent prepares; humans decide. Its tools are read-only — it never places orders.</Banner>
      </div>
    ),
  },
];

const TOTAL_PAGES = PAGES.length; // 8 (contents + 7)
const TOTAL_SPREADS = Math.ceil(TOTAL_PAGES / 2); // 4

/* ------------------------------------------------------------------ */
/* Paper                                                               */
/* ------------------------------------------------------------------ */
const RULED = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(120,130,150,0.13) 31px, rgba(120,130,150,0.13) 32px)',
};

function Paper({ index, side, jump }) {
  const page = PAGES[index];
  const single = side === 'single';

  // Empty back cover when the book has an odd number of pages
  if (!page) {
    return (
      <div
        className={`relative w-full min-w-0 bg-[var(--surface)] ${side === 'left' ? 'rounded-l-xl' : 'rounded-r-xl'}`}
        style={RULED}
      />
    );
  }

  const spine =
    side === 'left'
      ? 'linear-gradient(to left, rgba(0,0,0,0.22), rgba(0,0,0,0.04) 9%, transparent 22%)'
      : side === 'right'
        ? 'linear-gradient(to right, rgba(0,0,0,0.22), rgba(0,0,0,0.04) 9%, transparent 22%)'
        : 'none';

  const corners =
    side === 'left' ? 'rounded-l-xl' : side === 'right' ? 'rounded-r-xl' : 'rounded-xl';

  // Horizontal padding per side. On a single (mobile) page the text sits
  // just right of the red margin line.
  const pad =
    side === 'left' ? 'pl-6 pr-12' : side === 'right' ? 'pl-12 pr-6' : 'pl-9 pr-4 sm:pl-12 sm:pr-6';

  const marginStyle =
    side === 'left'
      ? { right: '2.25rem' }
      : side === 'right'
        ? { left: '2.25rem' }
        : { left: '1.65rem' };

  return (
    <div className={`relative flex w-full min-w-0 flex-col overflow-hidden bg-[var(--surface)] ${corners}`}>
      {/* ruled lines + red margin */}
      <div className="pointer-events-none absolute inset-0" style={RULED} />
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-[#ef4444]/35"
        style={marginStyle}
      />
      {/* gutter shadow */}
      <div className="pointer-events-none absolute inset-0 z-10" style={{ background: spine }} />

      {/* header */}
      <header
        className={`relative z-[5] border-b border-[var(--border-soft)] bg-[var(--surface)]/90 py-3 backdrop-blur-[1px] sm:py-4 ${pad}`}
      >
        <p className={T.eyebrow}>{page.eyebrow}</p>
        <h2 className="mt-1 break-words text-lg font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-2xl">
          {page.title}
        </h2>
      </header>

      {/* body (grows with its content, no inner scrolling) */}
      <div className={`relative z-[5] min-w-0 flex-1 py-4 sm:py-5 ${pad}`}>
        {page.body({ jump })}
      </div>

      {/* page number */}
      {index > 0 && (
        <footer
          className={`relative z-[5] flex px-4 pb-3 pt-1 text-xs tabular-nums text-[var(--text-muted)] sm:px-6 ${
            side === 'left' ? 'justify-start' : 'justify-end'
          }`}
        >
          {index} / {TOTAL_PAGES - 1}
        </footer>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */
const DESKTOP_QUERY = '(min-width: 1024px)';

function useIsDesktop() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return desktop;
}

/* ------------------------------------------------------------------ */
/* Notebook                                                            */
/* ------------------------------------------------------------------ */
function Notebook() {
  const desktop = useIsDesktop();
  const [pos, setPos] = useState(0); // page index (mobile) – spread = floor(pos / 2) on desktop
  const [flip, setFlip] = useState(null); // { dir, from, to } in spread indexes
  const [dragging, setDragging] = useState(false);
  const [mobDir, setMobDir] = useState('next');
  const [lockH, setLockH] = useState(null); // freezes book height while a page turns
  const timer = useRef(null);
  const drag = useRef(null);
  const bookRef = useRef(null);

  const spread = Math.floor(pos / 2);
  const last = desktop ? TOTAL_SPREADS - 1 : TOTAL_PAGES - 1;
  const current = desktop ? spread : pos;

  useEffect(() => () => clearTimeout(timer.current), []);

  const goTo = useCallback(
    (target) => {
      if (flip) return;
      if (!desktop) {
        const to = Math.max(0, Math.min(target, TOTAL_PAGES - 1));
        if (to === pos) return;
        setMobDir(to > pos ? 'next' : 'prev');
        setPos(to);
        // bring the top of the page back into view after a turn
        const el = bookRef.current;
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top < 0) window.scrollBy({ top: top - 90, behavior: 'smooth' });
        }
        return;
      }
      const to = Math.max(0, Math.min(target, TOTAL_SPREADS - 1));
      if (to === spread) return;
      setLockH(bookRef.current ? bookRef.current.offsetHeight : null);
      setFlip({ dir: to > spread ? 'next' : 'prev', from: spread, to });
      timer.current = setTimeout(() => {
        setPos(to * 2);
        setFlip(null);
        setLockH(null);
      }, FLIP_MS);
    },
    [desktop, flip, spread, pos],
  );

  // Jump from the contents page: argument is a page index
  const jump = (pageIndex) => goTo(desktop ? Math.floor(pageIndex / 2) : pageIndex);

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  /* Keyboard */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') next();
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  /* Drag / swipe to turn the page */
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // let buttons, links and code blocks behave normally
    if (e.target.closest('button, a, pre, input, textarea')) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false, fired: false };
  };

  useEffect(() => {
    const onMove = (e) => {
      const d = drag.current;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.active && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        d.active = true;
        setDragging(true);
      }
      if (d.active) {
        window.getSelection()?.removeAllRanges();
        if (!d.fired && Math.abs(dx) >= DRAG_THRESHOLD) {
          d.fired = true;
          if (dx < 0) next();
          else prev();
        }
      }
    };
    const end = (e) => {
      const d = drag.current;
      if (!d || (e.pointerId !== undefined && e.pointerId !== d.id)) return;
      drag.current = null;
      setDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    };
  });

  /* What sits under the turning leaf */
  const leftSpread = flip ? (flip.dir === 'next' ? flip.from : flip.to) : spread;
  const rightSpread = flip ? (flip.dir === 'next' ? flip.to : flip.from) : spread;

  const dotCount = desktop ? TOTAL_SPREADS : TOTAL_PAGES;

  const navBtn =
    'flex shrink-0 items-center justify-center rounded-lg border px-3 py-2 text-sm font-semibold transition sm:px-4 ' +
    'border-[var(--accent)] bg-[var(--accent)] text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100';

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl">
      <style>{`
        @keyframes nb-next { from { transform: rotateY(0deg); } to { transform: rotateY(-180deg); } }
        @keyframes nb-prev { from { transform: rotateY(0deg); } to { transform: rotateY(180deg); } }
        @keyframes nb-in-next { from { opacity: 0; transform: translateX(16px); }  to { opacity: 1; transform: none; } }
        @keyframes nb-in-prev { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
        .nb-leaf { transform-style: preserve-3d; animation-duration: ${FLIP_MS}ms; animation-timing-function: cubic-bezier(.45,.05,.25,1); animation-fill-mode: forwards; }
        .nb-face { position: absolute; inset: 0; display: flex; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .nb-single-next { animation: nb-in-next 320ms ease-out; }
        .nb-single-prev { animation: nb-in-prev 320ms ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .nb-leaf { animation-duration: 1ms; }
          .nb-single-next, .nb-single-prev { animation: none; }
        }
      `}</style>

      {/* Leather cover */}
      <div
        className="relative rounded-2xl p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] sm:rounded-[1.4rem] sm:p-4"
        style={{ background: 'linear-gradient(135deg, #3a2a1d 0%, #231710 55%, #2f2118 100%)' }}
      >
        {/* stitching */}
        <div className="pointer-events-none absolute inset-1 rounded-[0.9rem] border border-dashed border-[#d9b98a]/30 sm:inset-2 sm:rounded-[1.1rem]" />

        {/* Side arrows (desktop) */}
        {desktop && (
          <>
            <button
              type="button"
              onClick={prev}
              disabled={current === 0 || !!flip}
              aria-label="Previous page"
              className="absolute left-0 top-1/2 z-50 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg ring-2 ring-black/20 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
              <ArrowIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={current === last || !!flip}
              aria-label="Next page"
              className="absolute right-0 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg ring-2 ring-black/20 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
              <ArrowIcon dir="right" />
            </button>
          </>
        )}

        {/* Book block: height follows the content, also the drag surface */}
        <div
          ref={bookRef}
          onPointerDown={onPointerDown}
          className={`relative flex min-h-[520px] w-full min-w-0 lg:min-h-[640px] ${
            dragging ? 'select-none cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ touchAction: 'pan-y', minHeight: lockH ? `${lockH}px` : undefined }}
        >
          {desktop ? (
            <>
              {/* page stack edges */}
              <div className="pointer-events-none absolute -bottom-1 left-2 right-2 h-2 rounded-b-xl bg-[var(--border-soft)] opacity-70" />
              <div className="pointer-events-none absolute -bottom-2 left-4 right-4 h-2 rounded-b-xl bg-[var(--border-soft)] opacity-40" />

              {/* CLIP BOX: keeps the turning leaf inside the book */}
              <div className="relative flex min-w-0 flex-1 overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
                <div
                  className="relative grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                  style={{ perspective: '6500px' }}
                >
                  {/* left half */}
                  <div className="flex min-w-0">
                    <Paper index={leftSpread * 2} side="left" jump={jump} />
                  </div>
                  {/* right half */}
                  <div className="flex min-w-0">
                    <Paper index={rightSpread * 2 + 1} side="right" jump={jump} />
                  </div>

                  {/* turning leaf */}
                  {flip && (
                    <div
                      key={`${flip.from}-${flip.to}`}
                      className="nb-leaf absolute top-0 z-30 h-full w-1/2"
                      style={
                        flip.dir === 'next'
                          ? { right: 0, transformOrigin: 'left center', animationName: 'nb-next' }
                          : { left: 0, transformOrigin: 'right center', animationName: 'nb-prev' }
                      }
                    >
                      {flip.dir === 'next' ? (
                        <>
                          <div className="nb-face"><Paper index={flip.from * 2 + 1} side="right" jump={jump} /></div>
                          <div className="nb-face" style={{ transform: 'rotateY(180deg)' }}>
                            <Paper index={flip.to * 2} side="left" jump={jump} />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="nb-face"><Paper index={flip.from * 2} side="left" jump={jump} /></div>
                          <div className="nb-face" style={{ transform: 'rotateY(180deg)' }}>
                            <Paper index={flip.to * 2 + 1} side="right" jump={jump} />
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* spiral rings on the spine */}
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 z-40 flex -translate-x-1/2 flex-col justify-evenly py-3">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-3 w-9 rounded-full"
                        style={{
                          background: 'linear-gradient(to bottom, #e9e4d8, #8d8a82 45%, #d4cfc2 60%, #6f6c65)',
                          boxShadow: '0 2px 3px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(0,0,0,0.25)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* bookmark ribbon (outside the clip so it can hang over the top edge) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-10 z-40 h-14 w-4 bg-[var(--accent)] shadow-md"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }}
              />
            </>
          ) : (
            <div
              key={pos}
              className={`${mobDir === 'next' ? 'nb-single-next' : 'nb-single-prev'} relative flex min-w-0 flex-1 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]`}
            >
              <Paper index={pos} side="single" jump={jump} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 right-5 z-40 h-10 w-3 bg-[var(--accent)] shadow-md sm:-top-2 sm:right-6 sm:h-12 sm:w-3.5"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between gap-2 sm:mt-6 sm:gap-3">
        <button type="button" onClick={prev} disabled={current === 0 || !!flip} className={navBtn}>
          ← Previous
        </button>

        {/* dots on larger screens, a compact counter on phones */}
        <div className="hidden items-center gap-2 sm:flex">
          {Array.from({ length: dotCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${
                i === current ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-[var(--border-soft)] hover:bg-[var(--text-muted)]'
              }`}
              aria-label={desktop ? `Go to pages ${i * 2}–${i * 2 + 1}` : `Go to page ${i}`}
              aria-current={i === current ? 'true' : undefined}
            />
          ))}
        </div>
        <span className="text-xs font-medium tabular-nums text-[var(--text-muted)] sm:hidden">
          {current + 1} / {dotCount}
        </span>

        <button type="button" onClick={next} disabled={current === last || !!flip} className={navBtn}>
          Next →
        </button>
      </div>

      <p className={`${T.small} mt-4 text-center`}>
        <span className="sm:hidden">Swipe the page or use the buttons to turn it</span>
        <span className="hidden sm:inline">
          Drag or swipe the page, use the arrows, dots, or ← → keys to turn the page
        </span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Component                                                      */
/* ------------------------------------------------------------------ */
export default function AlgoTradingPage() {
  return (
    <Layout
      title="Algorithms | AlphaEdge"
      description="Six worked algorithms for the trading desk with walk-forward validation."
    >
      {/* Hero */}
      <Section>
        <Reveal as="p" className={T.eyebrow}>AI for the trading desk</Reveal>
        <Reveal
          as="h1"
          delay={100}
          className="mt-3 max-w-4xl text-3xl font-black leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
        >
          Six algorithms, built from data to desk
        </Reveal>
        <Reveal as="p" delay={200} className={`${T.lead} !max-w-3xl`}>
          Each one is a complete recipe on Indian market data. Open the notebook and turn the pages.
        </Reveal>
      </Section>

      {/* ===================== NOTEBOOK ===================== */}
      <Section>
        <Notebook />
      </Section>
    </Layout>
  );
}