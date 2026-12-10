import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../layout/Layout';
import BrochureButton from '../components/BrochureButton';

// Ordered from the lightest commitment (bottom step) to the heaviest (top step).
const programmes = [
	{
		title: 'Applied Options & Trading Strategies with Derivative Analytics',
		shortTitle: 'Applied Options & Trading Strategies',
		duration: '25 hours',
		summary:
			'A focused 25-hour programme covering applied options concepts and practical trading strategies for analysing, structuring and managing market opportunities.',
		focus: 'Applied options markets, trade construction and disciplined risk management.',
		approach: 'Practical, strategy-led learning that connects option mechanics to real trading decisions.',
		delivery: '25 guided hours covering applied options concepts, trading strategies and implementation considerations.',
		outcome: 'The ability to interpret options structures and apply defined-risk trading strategies with greater discipline.',
		result: 'A practical foundation for options market analysis and strategy execution.',
		href: '/programmes/applied-options',
		badge: 'Short programme',
		stats: { hours: 25 },
	},
	{
		title: 'AI & Agents in Finance — Certificate Programme',
		shortTitle: 'AI & Agents in Finance',
		duration: '5 months',
		summary:
			'5-month certificate for finance and technology professionals. Machine learning, forecasting, generative AI, RAG and multi-agent workflows applied to real financial problems — with no prior coding background required.',
		focus: 'Applying AI, machine learning and autonomous agents to banking, trading and investment use cases.',
		approach: 'Finance-first learning through weekly live sessions, hands-on practice and an industry-relevant capstone project.',
		delivery: '8 modules over 5 months, from AI foundations and financial data analytics to FinTech product design and governance.',
		outcome: 'The ability to build predictive models, RAG pipelines and agent workflows, and to govern them responsibly.',
		result: 'Practical, finance-ready AI skills, proven through a capstone project and responsible-AI judgement.',
		href: '/programmes/ai-agents-finance',
		badge: 'Certificate programme',
		stats: { weeks: 20, modules: 8 },
	},
	{
		title: 'Master Programme in AI/ML for Trading and Investment',
		shortTitle: 'AI/ML for Trading and Investment',
		duration: '52 weeks',
		summary:
			'52-week flagship programme. Machine learning, deep learning, generative AI, retrieval architectures, MCP, agentic systems, production engineering and governance — taught completely, in sequence, with nothing assumed and nothing skipped.',
		focus: 'Applied AI for market-facing financial systems and decision support.',
		approach: 'Structured, research-led learning that moves from fundamentals to deployment.',
		delivery: '13 modules across 52 weeks, with 1,100 hours covering engineering, modelling and governance.',
		outcome: 'A complete capability stack for building and managing AI systems in finance.',
		result: 'A practical, production-oriented AI skillset for modern financial systems.',
		href: '/programmes/master-programme',
		badge: 'Flagship programme',
		stats: { weeks: 52, modules: 13, hours: 1100 },
	},
];

const TOP_STEP = programmes.length - 1;

function useIsDesktop() {
	const query = '(min-width: 1024px)';
	const [isDesktop, setIsDesktop] = useState(
		() => typeof window !== 'undefined' && window.matchMedia(query).matches,
	);

	useEffect(() => {
		const mql = window.matchMedia(query);
		const onChange = (e) => setIsDesktop(e.matches);
		setIsDesktop(mql.matches);
		mql.addEventListener('change', onChange);
		return () => mql.removeEventListener('change', onChange);
	}, []);

	return isDesktop;
}

function StatList({ stats }) {
	const items = [
		stats.weeks && `${stats.weeks} weeks`,
		stats.modules && `${stats.modules} modules`,
		stats.hours && `${stats.hours} hours`,
	].filter(Boolean);

	return (
		<div className="flex flex-wrap items-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)] sm:text-[10px] sm:tracking-[0.2em]">
			{items.map((item, i) => (
				<span key={item} className="contents">
					{i > 0 && <span className="text-[var(--border-soft)]">•</span>}
					<span>{item}</span>
				</span>
			))}
		</div>
	);
}

function Chevron({ open }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 20 20"
			className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M5 8l5 5 5-5" />
		</svg>
	);
}

function ProgrammeDetails({ programme, id, labelledBy, role, className = '' }) {
	const rows = [
		['Focus', programme.focus],
		['Approach', programme.approach],
		['Delivery', programme.delivery],
		['Outcome', programme.outcome],
	];

	return (
		<div
			id={id}
			role={role}
			aria-labelledby={labelledBy}
			tabIndex={0}
			className={`ladder-panel border border-[var(--border-soft)] bg-[var(--surface)] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:p-6 ${className}`}
		>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div className="inline-flex w-fit rounded-full border border-[var(--border-soft)] bg-[var(--surface-strong)] px-2.5 py-0.5 text-[9px] uppercase tracking-[0.22em] text-[var(--accent)] sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.25em]">
					{programme.badge}
				</div>
				<StatList stats={programme.stats} />
			</div>

			<h2 className="mt-4 text-lg font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:mt-6 sm:text-3xl sm:tracking-[-0.04em]">
				{programme.title}
			</h2>

			<p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:mt-4 sm:text-base sm:leading-7">
				{programme.summary}
			</p>

			<div className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
				{rows.map(([label, text]) => (
					<div key={label}>
						<p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)] sm:text-xs sm:tracking-[0.24em]">
							{label}
						</p>
						<p className="mt-1.5 text-xs leading-6 text-[var(--text-secondary)] sm:mt-2 sm:text-base sm:leading-7">
							{text}
						</p>
					</div>
				))}
			</div>

			<div className="mt-4 rounded-lg border border-[var(--border-soft)] bg-[var(--surface-strong)] p-3 text-xs leading-6 text-[var(--text-primary)] sm:mt-6 sm:rounded-2xl sm:p-4 sm:text-base sm:leading-7">
				<span className="font-semibold text-[var(--accent)]">Result:</span>{' '}
				<span className="mt-1 block sm:mt-0 sm:inline">{programme.result}</span>
			</div>

			<div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center">
				<Link
					to={programme.href}
					className="inline-flex justify-center rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-slate-950 sm:px-5 sm:py-3 sm:text-sm"
				>
					Explore programme
				</Link>
				<BrochureButton />
			</div>
		</div>
	);
}

function ProgrammeLadder() {
	const isDesktop = useIsDesktop();
	const [selected, setSelected] = useState(TOP_STEP);
	const tabRefs = useRef([]);

	// Desktop always shows one programme; mobile lets a step be closed again.
	const active = isDesktop ? (selected ?? TOP_STEP) : selected;

	const choose = (i) => setSelected((prev) => (!isDesktop && prev === i ? null : i));

	const onKeyDown = (e, i) => {
		const last = programmes.length - 1;
		let next = i;
		if (e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
		else if (e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = last;
		else return;
		e.preventDefault();
		setSelected(next);
		tabRefs.current[next]?.focus();
	};

	const stepBase =
		'text-left border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';
	const stepState = (isActive) =>
		isActive
			? 'border-[var(--accent)] bg-[var(--surface-strong)] shadow-[0_0_48px_-14px_var(--accent)]'
			: 'border-[var(--border-soft)] bg-[var(--surface)] hover:border-[var(--accent)]';

	if (isDesktop) {
		const current = programmes[active];
		return (
			<div>
				<div role="tablist" aria-label="Programmes, shortest to longest" className="flex items-end gap-2">
					{programmes.map((p, i) => {
						const isActive = i === active;
						return (
							<button
								key={p.title}
								ref={(el) => {
									tabRefs.current[i] = el;
								}}
								id={`ladder-tab-${i}`}
								role="tab"
								type="button"
								aria-selected={isActive}
								aria-controls="ladder-panel"
								tabIndex={isActive ? 0 : -1}
								onClick={() => choose(i)}
								onKeyDown={(e) => onKeyDown(e, i)}
								style={{ height: `${11 + i * 3.5}rem` }}
								className={`${stepBase} ${stepState(isActive)} flex flex-1 flex-col justify-between rounded-t-[24px] border-b-0 px-5 pb-4 pt-5`}
							>
								<div>
									<p className="text-xs font-medium text-[var(--accent)]">{p.badge}</p>
									<p className="mt-2 text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
										{p.shortTitle}
									</p>
								</div>
								<div className="flex items-end justify-between gap-3 text-[var(--text-muted)]">
									<span className="text-2xl font-black tracking-[-0.04em] text-[var(--text-primary)]">
										{p.duration}
									</span>
									<Chevron open={isActive} />
								</div>
							</button>
						);
					})}
				</div>

				<ProgrammeDetails
					key={active}
					programme={current}
					id="ladder-panel"
					labelledBy={`ladder-tab-${active}`}
					role="tabpanel"
					className="rounded-b-[28px]"
				/>
			</div>
		);
	}

	return (
		<ul className="grid gap-3">
			{programmes.map((p, i) => {
				const isActive = i === active;
				return (
					<li
						key={p.title}
						// Steps get wider as the commitment grows, so the stack reads as a staircase.
						// The open step spans the full width so its details have room.
						style={{ marginRight: isActive ? 0 : `${(programmes.length - 1 - i) * 1.25}rem` }}
					>
						<button
							id={`ladder-tab-${i}`}
							type="button"
							aria-expanded={isActive}
							aria-controls={`ladder-panel-${i}`}
							onClick={() => choose(i)}
							className={`${stepBase} ${stepState(isActive)} flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5`}
						>
							<span>
								<span className="block text-[11px] font-medium text-[var(--accent)]">{p.badge}</span>
								<span className="mt-0.5 block text-base font-bold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
									{p.shortTitle}
								</span>
								<span className="mt-0.5 block text-xs text-[var(--text-muted)]">{p.duration}</span>
							</span>
							<span className="text-[var(--text-muted)]">
								<Chevron open={isActive} />
							</span>
						</button>

						{isActive && (
							<ProgrammeDetails
								key={i}
								programme={p}
								id={`ladder-panel-${i}`}
								labelledBy={`ladder-tab-${i}`}
								role="region"
								className="mt-2 rounded-[20px]"
							/>
						)}
					</li>
				);
			})}
		</ul>
	);
}

// Candles are {open, close, high, low} in SVG y-coordinates, so a smaller y means a higher price.
const candles = [
	[310, 280, 318, 270],
	[280, 292, 298, 268],
	[292, 258, 300, 250],
	[258, 240, 266, 230],
	[240, 252, 260, 224],
	[252, 215, 258, 208],
	[215, 196, 222, 186],
	[196, 208, 214, 180],
	[208, 170, 214, 162],
	[170, 150, 176, 140],
	[150, 160, 168, 132],
	[160, 118, 166, 110],
	[118, 100, 124, 90],
	[100, 112, 118, 78],
	[112, 70, 118, 60],
];

// Decorative only: a faint grid that fades out downwards, plus a rising candlestick chart.
function MarketBackdrop() {
	const gridLine = 'var(--border-soft)';
	const fade = 'linear-gradient(to bottom, black 0%, black 35%, transparent 90%)';

	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
			<div
				className="absolute inset-0 opacity-60"
				style={{
					backgroundImage: `linear-gradient(${gridLine} 1px, transparent 1px), linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
					backgroundSize: '56px 56px',
					maskImage: fade,
					WebkitMaskImage: fade,
				}}
			/>

			<svg
				viewBox="0 0 780 360"
				className="absolute -right-10 top-6 hidden w-[62%] max-w-[860px] text-[var(--text-muted)] opacity-[0.2] sm:block"
				fill="none"
			>
				{candles.map(([open, close, high, low], i) => {
					const x = 24 + i * 50;
					const isUp = close < open;
					return (
						<g key={i} stroke={isUp ? 'var(--accent)' : 'currentColor'} strokeWidth="2">
							<line x1={x + 11} x2={x + 11} y1={high} y2={low} />
							<rect
								x={x}
								y={Math.min(open, close)}
								width="22"
								height={Math.abs(open - close)}
								rx="2"
								fill={isUp ? 'var(--accent)' : 'none'}
							/>
						</g>
					);
				})}
				<polyline
					points={candles.map(([, close], i) => `${35 + i * 50},${close}`).join(' ')}
					stroke="var(--accent)"
					strokeWidth="2"
					strokeDasharray="5 6"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	);
}

export default function ProgrammesPage() {
	return (
		<Layout
			title="Programmes | AlphaEdge"
			description="Explore flagship programmes in quantitative finance, algorithmic trading, research and applied AI at AlphaEdge."
		>
			<style>{`
				@keyframes ladder-in {
					from { opacity: 0; transform: translateY(6px); }
					to { opacity: 1; transform: translateY(0); }
				}
				.ladder-panel { animation: ladder-in 220ms ease-out; }
				@media (prefers-reduced-motion: reduce) {
					.ladder-panel { animation: none; }
				}
			`}</style>

			<div className="relative overflow-hidden">
			<MarketBackdrop />

			<section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
				<div className="max-w-3xl">
					<p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)] sm:text-xs sm:tracking-[0.3em]">
						Programmes
					</p>
					<h1 className="mt-3 text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)] sm:mt-4 sm:text-4xl md:text-5xl sm:tracking-[-0.06em]">
						Learning pathways built for serious market capability.
					</h1>
					<p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:mt-6 sm:text-lg sm:leading-8">
						AlphaEdge delivers structured, research-led education for individuals and teams aiming to work at the
						intersection of finance, signals, AI systems and disciplined execution.
					</p>
				</div>
			</section>

			<section className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
				<p className="mb-4 text-sm text-[var(--text-secondary)]">
					Programmes rise from a 25-hour course to a 52-week flagship. Select a step to see its details.
				</p>
				<ProgrammeLadder />
			</section>
			</div>
		</Layout>
	);
}