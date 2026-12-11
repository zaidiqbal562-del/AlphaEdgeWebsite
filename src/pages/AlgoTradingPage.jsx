import Layout from '../layout/Layout';
import { T, Reveal, Section } from '../components/ui';
import { useChart } from '../components/Ai900Charts';
import { useRef, useState, useEffect, useCallback } from 'react';

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */
const C = { accent: 'var(--accent)', blue: '#3b82f6', amber: '#f59e0b', violet: '#a855f7' };
const AXIS = 'var(--text-muted)';
const FLIP_MS = 700;
const DRAG_THRESHOLD = 50;

const HAND = "'Caveat', 'Bradley Hand', 'Segoe Script', 'Comic Sans MS', cursive";
const tint = (color, pct) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const WOBBLE = '255px 15px 225px 15px / 15px 225px 15px 255px';

const Tape = ({ className = '' }) => (
  <span aria-hidden="true" className={`absolute z-[1] bg-white/50 shadow-sm ${className}`} style={{ clipPath: TAPE_CLIP }} />
);

const Squiggle = () => (
  <svg viewBox="0 0 48 6" width="48" height="6" className="shrink-0 text-[var(--accent)]" aria-hidden="true">
    <path d="M1 3 Q4 0 7 3 T13 3 T19 3 T25 3 T31 3 T37 3 T43 3 T47 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/* Handwritten heading with a squiggle underline */
const Scribble = ({ children }) => (
  <h3 className="flex items-center gap-2 text-2xl font-bold leading-8 text-[var(--text-primary)]">
    {children}
    <Squiggle />
  </h3>
);

/* Highlighter swipe behind inline text */
const Hl = ({ color = C.accent, children }) => (
  <span
    className="[box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
    style={{ backgroundImage: `linear-gradient(transparent 55%, ${tint(color, 38)} 55%)` }}
  >
    {children}
  </span>
);

const Tick = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" className="mt-1 shrink-0" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 11 L8 16 L17 4" />
  </svg>
);

const DownArrow = ({ color = 'var(--accent)' }) => (
  <svg viewBox="0 0 24 30" width="24" height="30" className="my-0.5 ml-3" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2 C9 10 15 16 12 26 M6 20 L12 27 L18 20" />
  </svg>
);

/* Pencil aside, like a note in the margin */
const Aside = ({ children }) => (
  <p className="mt-3 -rotate-[0.5deg] text-lg leading-6 text-[var(--text-muted)]">✎ {children}</p>
);

function InkList({ items }) {
  return (
    <ul className="mt-1 space-y-1">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-xl leading-7 text-[var(--text-primary)]">
          <Tick />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StepList({ steps }) {
  return (
    <ol className="space-y-2.5">
      {steps.map(([label, text], i) => (
        <li key={label} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[var(--accent)] text-lg font-bold leading-none text-[var(--accent-strong)]"
            style={{ borderRadius: WOBBLE }}
          >
            {i + 1}
          </span>
          <p className="min-w-0 text-xl leading-7 text-[var(--text-secondary)]">
            <Hl><span className="font-bold text-[var(--text-primary)]">{label}</span></Hl> — {text}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* A printout taped onto the page */
function CodeBlock({ code, note }) {
  return (
    <div className="min-w-0 pt-3">
      <div className="relative -rotate-[0.5deg]">
        <Tape className="-top-2.5 left-5 h-4 w-12 -rotate-3" />
        <Tape className="-top-2.5 right-5 h-4 w-12 rotate-2" />
        <pre className="max-w-full overflow-x-auto rounded-sm bg-[var(--surface-strong)] px-4 py-4 font-mono text-xs leading-6 text-[var(--text-primary)] shadow-[0_4px_10px_rgba(0,0,0,0.18)]">
          <code>{code}</code>
        </pre>
      </div>
      {note && <Aside>{note}</Aside>}
    </div>
  );
}

/* A chart or figure taped on, with a handwritten caption */
function Figure({ title, caption, legend, children }) {
  return (
    <figure className="relative -rotate-[0.4deg] rounded-sm bg-[var(--surface-strong)] px-4 pb-4 pt-5 shadow-[0_4px_12px_rgba(0,0,0,0.18)]">
      <Tape className="-top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 rotate-1" />
      <figcaption className="text-2xl font-bold leading-8 text-[var(--text-primary)]">{title}</figcaption>
      <div className="mt-2">{children}</div>
      {legend && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {legend.map((l) => (
            <li key={l.label} className="flex items-center gap-1.5 text-lg leading-6 text-[var(--text-secondary)]">
              <span className="h-3 w-3 rounded-full" style={{ background: l.color }} />
              {l.label}
            </li>
          ))}
        </ul>
      )}
      {caption && <p className="mt-2 text-lg leading-6 text-[var(--text-muted)]">{caption}</p>}
    </figure>
  );
}

/* Hand-boxed remark, replaces the old banner */
function MarginNote({ label, color = C.accent, children }) {
  return (
    <div
      className="-rotate-[0.6deg] border-2 border-dashed px-4 py-3"
      style={{ borderColor: tint(color, 70), borderRadius: WOBBLE, background: tint(color, 8) }}
    >
      {label && (
        <span className="mb-0.5 block font-sans text-[11px] font-bold uppercase tracking-widest" style={{ color }}>
          {label}
        </span>
      )}
      <p className="text-xl leading-7 text-[var(--text-primary)]">{children}</p>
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
            <span className="w-16 shrink-0 text-lg leading-6 text-[var(--text-muted)]">Fold {i + 1}</span>
            <div className="relative h-7 min-w-0 flex-1 overflow-hidden rounded-md bg-[var(--surface)]">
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
      <Aside>The model never sees the test months while it learns. Then the window rolls forward.</Aside>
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
  return (
    <div className="min-w-0">
      <Scribble>Score the results</Scribble>
      <div className="mt-1">
        {rows.map(([metric, meaning, rule]) => (
          <div key={metric} className="border-b border-dashed border-[var(--border-soft)] py-1.5 last:border-b-0">
            <div className="flex items-end gap-2">
              <span className="text-xl font-bold leading-7 text-[var(--text-primary)]"><Hl>{metric}</Hl></span>
              <span aria-hidden="true" className="mb-2 min-w-4 flex-1 border-b-2 border-dotted border-[var(--text-muted)]/50" />
              <span className="shrink-0 text-xl font-bold leading-7 text-[var(--accent-strong)]">{rule}</span>
            </div>
            <p className="text-lg leading-6 text-[var(--text-secondary)]">{meaning}</p>
          </div>
        ))}
      </div>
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
  ['Calm trend', 'Momentum and breakouts, full size.', C.accent],
  ['Range-bound', 'Mean reversion and option selling.', C.blue],
  ['Stress', 'Cut size, hedge, or stay flat.', '#ef4444'],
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
  ['Input · 60 days', 'NIFTY returns, realised volatility, India VIX, ATM IV and PCR.', C.blue],
  ['Model', 'LSTM, 2 layers × 64 units, dropout 0.2.', C.violet],
  ['Output', 'Forecast of the next 5 days of realised volatility.', C.amber],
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
/* Contents data                                                       */
/* ------------------------------------------------------------------ */
const TOC = [
  {
    group: 'Read the market',
    items: [
      { tag: 'Algorithm 1', kind: 'Classification', color: C.accent, page: 1,
        name: 'NIFTY next-day direction classifier',
        blurb: 'Will tomorrow close higher? A probability, not a guess.' },
      { tag: 'Algorithm 2', kind: 'Unsupervised', color: C.violet, page: 2,
        name: 'Market regime detection',
        blurb: 'Decide which strategy is allowed to trade today.' },
    ],
  },
  {
    group: 'Trade the edge',
    items: [
      { tag: 'Algorithm 3', kind: 'Stat-arb', color: C.blue, page: 3,
        name: 'Pairs trading with cointegration',
        blurb: 'Trade the spread between two related stocks.' },
      { tag: 'Validation', kind: 'Method', color: C.amber, page: 4,
        name: 'Walk-forward testing',
        blurb: 'The test that keeps every recipe honest, plus the metrics.' },
    ],
  },
  {
    group: 'Modern AI',
    items: [
      { tag: 'Algorithm 4', kind: 'Deep learning', color: C.violet, page: 5,
        name: 'LSTM volatility forecaster',
        blurb: 'Forecast 5-day volatility and compare it with implied vol.' },
      { tag: 'Algorithm 5', kind: 'Generative AI', color: C.blue, page: 6,
        name: 'Announcement sentiment as a feature',
        blurb: 'Turn NSE filings into scored, auditable model inputs.' },
      { tag: 'Algorithm 6', kind: 'Agentic AI', color: C.amber, page: 7,
        name: 'Pre-market brief agent',
        blurb: 'A read-only agent that drafts the morning plan.' },
    ],
  },
];

const TAPE_CLIP =
  'polygon(0 8%, 6% 0, 12% 8%, 18% 0, 24% 8%, 30% 0, 36% 8%, 42% 0, 48% 8%, 54% 0, 60% 8%, 66% 0, 72% 8%, 78% 0, 84% 8%, 90% 0, 96% 8%, 100% 0, 100% 92%, 94% 100%, 88% 92%, 82% 100%, 76% 92%, 70% 100%, 64% 92%, 58% 100%, 52% 92%, 46% 100%, 40% 92%, 34% 100%, 28% 92%, 22% 100%, 16% 92%, 10% 100%, 4% 92%, 0 100%)';

/* ------------------------------------------------------------------ */
/* Notebook pages                                                      */
/* Index 0 is the contents page; the rest are numbered 1–7.            */
/* Each page is one half of a spread on desktop, a full page on mobile. */
/* ------------------------------------------------------------------ */
const PAGES = [
  {
    eyebrow: 'Field notes',
    title: 'Contents',
    body: ({ jump }) => (
      <div>
        {/* Sticky note, taped on */}
        <div className="relative mb-6 ml-1 max-w-[18rem] -rotate-1 rounded-sm bg-[#fde68a] px-4 pb-3 pt-4 text-[#5b4a14] shadow-[0_6px_14px_rgba(0,0,0,0.25)]">
          <Tape className="-top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2" />
          <p className="text-lg leading-5">
            Six recipes on Indian market data, plus the test that keeps them honest.
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-base font-bold">
            Tap a line to turn to it
            <svg viewBox="0 0 28 12" width="28" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 7 C8 2 15 11 25 6 M20 2 L25 6 L19 10" />
            </svg>
          </p>
        </div>

        {/* Groups */}
        <div className="space-y-5">
          {TOC.map(({ group, items }) => (
            <section key={group}>
              <Scribble>{group}</Scribble>

              <ul className="mt-1">
                {items.map((it) => (
                  <li key={it.name}>
                    <button
                      type="button"
                      onClick={() => jump(it.page)}
                      className="group block w-full rounded-lg py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      {/* tag line */}
                      <span className="flex items-center gap-2">
                        <span className="font-sans text-[10px] font-bold uppercase tracking-wider" style={{ color: it.color }}>
                          {it.tag}
                        </span>
                        <span
                          className="rounded-full px-2 py-px font-sans text-[10px] font-semibold"
                          style={{ background: tint(it.color, 16), color: it.color }}
                        >
                          {it.kind}
                        </span>
                        {it.page === 1 && (
                          <span className="ml-auto -rotate-3 text-xl text-[var(--accent-strong)]">
                            start here ↘
                          </span>
                        )}
                      </span>

                      {/* title · dot leader · page stamp */}
                      <span className="mt-0.5 flex items-end gap-2">
                        <span className="min-w-0 text-xl font-bold leading-6 text-[var(--text-primary)] sm:text-2xl">
                          <span
                            className="transition-[background-size] duration-300 ease-out [background-size:0%_100%] group-hover:[background-size:100%_100%] group-focus-visible:[background-size:100%_100%] motion-reduce:transition-none [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
                            style={{
                              backgroundImage: `linear-gradient(transparent 55%, ${tint(it.color, 38)} 55%)`,
                              backgroundRepeat: 'no-repeat',
                              backgroundPosition: '0 0',
                            }}
                          >
                            {it.name}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="mb-2 min-w-4 flex-1 border-b-2 border-dotted border-[var(--text-muted)]/50"
                        />
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-dashed bg-[var(--surface)] font-mono text-xs font-bold tabular-nums text-[var(--text-primary)] transition duration-200 group-hover:-rotate-6 group-hover:border-solid group-hover:bg-[var(--stamp)] group-hover:text-white group-focus-visible:-rotate-6 group-focus-visible:border-solid group-focus-visible:bg-[var(--stamp)] group-focus-visible:text-white motion-reduce:transition-none"
                          style={{ borderColor: it.color, '--stamp': it.color }}
                        >
                          {it.page}
                        </span>
                      </span>

                      {/* blurb */}
                      <span className="mt-0.5 block pr-9 text-lg leading-5 text-[var(--text-secondary)]">
                        {it.blurb}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Rubber stamp */}
        <div className="mt-6 inline-block -rotate-2 rounded-md border-2 border-dashed border-[var(--accent)]/60 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-strong)]/80">
          6 recipes · 1 test method · 7 pages
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 1 · Classification',
    title: 'NIFTY next-day direction classifier',
    body: () => (
      <div className="space-y-6">
        <div>
          <Scribble>The recipe</Scribble>
          <div className="mt-2"><StepList steps={classifierSteps} /></div>
        </div>
        <div>
          <Scribble>In code</Scribble>
          <CodeBlock code={classifierCode} note="Tune inside walk-forward windows only." />
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 2 · Unsupervised learning',
    title: 'Market regime detection',
    body: () => (
      <div className="space-y-6">
        <div>
          <Scribble>Feed it, every day</Scribble>
          <InkList items={regimeInputs} />
        </div>

        {/* arrow into a hand-circled model name */}
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 48 40" width="48" height="40" className="shrink-0 text-[var(--accent)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 4 C6 24 18 32 40 30 M33 23 L41 30 L32 36" />
          </svg>
          <div
            className="-rotate-1 border-[3px] border-[var(--accent)] px-6 py-2 text-center"
            style={{ borderRadius: '50% 45% 52% 48% / 55% 50% 50% 45%' }}
          >
            <p className="text-3xl font-bold leading-8 text-[var(--text-primary)]">HMM or K-Means</p>
            <p className="text-lg leading-6 text-[var(--text-secondary)]">3 states · retrained monthly</p>
          </div>
        </div>

        <div>
          <Scribble>Three moods of the market</Scribble>
          <ul className="mt-1">
            {regimes.map(([title, copy, color]) => (
              <li key={title} className="flex flex-wrap items-baseline gap-x-3 border-b border-dashed border-[var(--border-soft)] py-2 last:border-b-0">
                <span className="text-2xl font-bold leading-8 text-[var(--text-primary)]"><Hl color={color}>{title}</Hl></span>
                <span className="text-xl leading-7 text-[var(--text-secondary)]">→ {copy}</span>
              </li>
            ))}
          </ul>
        </div>

        <MarginNote>
          Most strategies work in one regime and bleed in another. <strong>The regime model decides which strategy may trade today.</strong>
        </MarginNote>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 3 · Statistical arbitrage',
    title: 'Pairs trading with cointegration',
    body: () => (
      <div className="space-y-6">
        <Figure
          title="The spread z-score"
          caption="Enter at ±2, exit at 0, stop beyond ±3.5"
          legend={[
            { label: 'Short the spread', color: '#f59e0b' },
            { label: 'Long the spread', color: '#3b82f6' },
            { label: 'Exit at 0', color: 'var(--accent)' },
          ]}
        >
          <PairsChart />
        </Figure>
        <div>
          <Scribble>The recipe</Scribble>
          <div className="mt-2"><StepList steps={pairsSteps} /></div>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Module · Validation',
    title: 'Walk-forward testing',
    body: () => (
      <div className="space-y-6">
        <Figure
          title="Train → Test → Roll"
          legend={[
            { label: 'Train (past only)', color: 'var(--accent)' },
            { label: 'Test (unseen)', color: '#f59e0b' },
          ]}
        >
          <WalkForwardFolds />
        </Figure>
        <MetricTable />
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 4 · Deep learning',
    title: 'LSTM volatility forecaster',
    body: () => (
      <div className="space-y-6">
        <div>
          <Scribble>The pipeline</Scribble>
          <ol className="mt-2">
            {lstmCards.map(([title, text, color], i) => (
              <li key={title}>
                <p className="text-2xl font-bold leading-8 text-[var(--text-primary)]"><Hl color={color}>{title}</Hl></p>
                <p className="text-xl leading-7 text-[var(--text-secondary)]">{text}</p>
                {i < lstmCards.length - 1 && <DownArrow color={color} />}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Scribble>In code</Scribble>
          <CodeBlock code={lstmCode} />
        </div>
        <div>
          <Scribble>Decision rule</Scribble>
          <InkList
            items={[
              'IV well above forecast → sell defined-risk premium (iron condor).',
              'IV well below forecast → buy straddle / strangle.',
            ]}
          />
          <Aside>Skip RBI / Budget / results days. Cap loss per trade.</Aside>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 5 · Generative AI',
    title: 'Announcement sentiment as a feature',
    body: () => (
      <div className="space-y-6">
        <div>
          <Scribble>The flow</Scribble>
          <div className="mt-2"><StepList steps={sentimentSteps} /></div>
        </div>
        <div>
          <Scribble>Prompt and answer</Scribble>
          <CodeBlock code={sentimentCode} />
        </div>
        <div>
          <Scribble>Rules that keep it honest</Scribble>
          <InkList items={sentimentRules} />
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Algorithm 6 · Agentic AI',
    title: 'Pre-market brief agent',
    body: () => (
      <div className="space-y-6">
        <div>
          <Scribble>The morning timeline</Scribble>
          <ol className="relative ml-2 mt-3 space-y-3 border-l-2 border-dashed border-[var(--accent)]/50 pl-5">
            {agentSchedule.map(([time, task, detail]) => (
              <li key={time} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-2.5 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--surface)]"
                />
                <p className="flex flex-wrap items-baseline gap-x-2 text-2xl font-bold leading-8 text-[var(--text-primary)]">
                  <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent-strong)]">{time}</span>
                  <Hl>{task}</Hl>
                </p>
                <p className="text-xl leading-6 text-[var(--text-secondary)]">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <MarginNote label="Boundary" color="#ef4444">
          The agent prepares; humans decide. Its tools are read-only — it never places orders.
        </MarginNote>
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

const GRID = {
  backgroundImage:
    'repeating-linear-gradient(to right, transparent 0, transparent 23px, rgba(120,130,150,0.12) 23px, rgba(120,130,150,0.12) 24px), repeating-linear-gradient(to bottom, transparent 0, transparent 23px, rgba(120,130,150,0.12) 23px, rgba(120,130,150,0.12) 24px)',
};

function Paper({ index, side, jump }) {
  const page = PAGES[index];
  const single = side === 'single';
  const paperStyle = single ? GRID : RULED;

  // Empty back cover when the book has an odd number of pages
  if (!page) {
    return (
      <div
        className={`relative w-full min-w-0 bg-[var(--surface)] ${side === 'left' ? 'rounded-l-xl' : 'rounded-r-xl'}`}
        style={paperStyle}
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
    <div className={`relative flex w-full min-w-0 flex-col overflow-hidden bg-[var(--surface)] ${corners} ${single ? 'pt-7' : ''}`}>
      {/* ruled lines + red margin */}
      <div className="pointer-events-none absolute inset-0" style={paperStyle} />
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
        <h2
          className="mt-1 break-words text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl"
          style={{ fontFamily: HAND }}
        >
          {page.title}
        </h2>
      </header>

      {/* body (grows with its content, no inner scrolling) */}
      <div className={`relative z-[5] min-w-0 flex-1 py-4 sm:py-5 ${pad}`} style={{ fontFamily: HAND }}>
        {page.body({ jump })}
      </div>

      {/* page number */}
      {index > 0 && (
        <footer
          style={{ fontFamily: HAND }}
          className={`relative z-[5] flex px-4 pb-3 pt-1 text-base tabular-nums text-[var(--text-muted)] sm:px-6 ${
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
  const audioContextRef = useRef(null);
  const flipBufferRef = useRef(null);

  const spread = Math.floor(pos / 2);
  const last = desktop ? TOTAL_SPREADS - 1 : TOTAL_PAGES - 1;
  const current = desktop ? spread : pos;

  useEffect(() => () => {
    clearTimeout(timer.current);
    audioContextRef.current?.close();
  }, []);

  const prepareFlipAudio = () => {
    if (typeof window === 'undefined') return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContextClass();
    }

    return audioContextRef.current;
  };

  const playFlipSound = () => {
    const context = prepareFlipAudio();
    if (!context) return;

    if (context.state === 'suspended') context.resume();

    if (!flipBufferRef.current) {
      const duration = 0.38;
      const buffer = context.createBuffer(1, Math.floor(context.sampleRate * duration), context.sampleRate);
      const samples = buffer.getChannelData(0);
      let previousNoise = 0;
      let roughness = 0.8;
      let roughnessTarget = 0.8;
      let roughnessStep = 0;
      let nextRoughnessChange = 0;
      for (let i = 0; i < samples.length; i += 1) {
        const progress = i / samples.length;
        const firstStroke = progress > 0.015 && progress < 0.23
          ? Math.sin(Math.PI * (progress - 0.015) / 0.215) * 0.72
          : 0;
        const secondStroke = progress > 0.17 && progress < 0.38
          ? Math.sin(Math.PI * (progress - 0.17) / 0.21)
          : 0;
        if (i >= nextRoughnessChange) {
          roughnessTarget = 0.45 + Math.random() * 0.55;
          const changeLength = context.sampleRate * (0.004 + Math.random() * 0.012);
          roughnessStep = (roughnessTarget - roughness) / changeLength;
          nextRoughnessChange = i + changeLength;
        }
        roughness += roughnessStep;
        const whiteNoise = Math.random() * 2 - 1;
        const texturedNoise = whiteNoise * 0.82 + previousNoise * 0.18;
        previousNoise = whiteNoise;
        samples[i] = texturedNoise * Math.max(firstStroke, secondStroke) * roughness;
      }
      flipBufferRef.current = buffer;
    }

    const now = context.currentTime;
    const source = context.createBufferSource();
    const highPass = context.createBiquadFilter();
    const lowPass = context.createBiquadFilter();
    const volume = context.createGain();
    source.buffer = flipBufferRef.current;
    highPass.type = 'highpass';
    highPass.frequency.setValueAtTime(420, now);
    lowPass.type = 'lowpass';
    lowPass.frequency.setValueAtTime(6200, now);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.08, now + 0.045);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    source.connect(highPass);
    highPass.connect(lowPass);
    lowPass.connect(volume);
    volume.connect(context.destination);
    source.start(now);
    source.stop(now + 0.39);
  };

  const goTo = useCallback(
    (target) => {
      if (flip) return;
      if (!desktop) {
        const to = Math.max(0, Math.min(target, TOTAL_PAGES - 1));
        if (to === pos) return;
        playFlipSound();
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
      playFlipSound();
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
    const context = prepareFlipAudio();
    if (context?.state === 'suspended') context.resume();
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
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&display=swap');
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
                className="pointer-events-none absolute -top-2 left-4 right-4 z-40 flex justify-between px-2"
              >
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-6 w-3 rounded-b-full border-x-2 border-b-2 border-[#c7c3b9] shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                    style={{ background: 'linear-gradient(to right, #77766f, #e6e2d8 45%, #8d8a82)' }}
                  />
                ))}
              </div>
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