import { useState, useMemo } from 'react';
import display from '../data/display.json';
import { memo } from '../content';

const periods = [
  ['Full history', '1962-01', '9999-12'],
  ['Early 1980s', '1977-01', '1985-12'],
  ['2001 & 2008', '1998-01', '2010-12'],
  ['2020 onward', '2020-01', '9999-12'],
];
const month = (date) =>
  new Date(date + '-01T00:00:00Z').toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
const signed = (v) => (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toFixed(2);
const y = (v) => (5 - v) * 12.5;

function geometry(spread, recessions) {
  const x = (i) => (i * 1000) / (spread.length - 1);
  const pts = spread.map(([, v], i) => [x(i), y(v)]);
  const line = pts.map(([a, b], i) => (i ? 'L' : 'M') + a.toFixed(2) + ',' + b.toFixed(2)).join('');
  const ticks = [],
    bands = [];
  // Shade whole monthly cells including both end months.
  const step = spread.length > 240 ? 10 : spread.length > 100 ? 2 : 1;
  spread.forEach(([date], i) => {
    const year = +date.slice(0, 4);
    if (date.endsWith('01') && year % step === 0 && x(i) < 978)
      ticks.push({ year, left: x(i) / 10, small: year % (2 * step) === 0 });
  });
  for (const [a, b] of recessions) {
    const start = spread.findIndex(([d]) => d >= a && d <= b);
    if (start === -1) continue;
    const end = spread.findLastIndex(([d]) => d <= b);
    const left = Math.max(0, x(start - 0.5));
    bands.push({ left, width: Math.min(1000, x(end + 0.5)) - left });
  }
  return { line, bands, ticks };
}

export default function Horizon({ explorer = false, sample = display }) {
  const [period, setPeriod] = useState(0);
  const [index, setIndex] = useState(null);
  const { spread, line, bands, ticks } = useMemo(() => {
    const [, start, end] = periods[period];
    const spread = sample.spread.filter(([d]) => d >= start && d <= end);
    return { spread, ...geometry(spread, sample.recessions) };
  }, [period, sample]);
  const last = spread.length - 1;
  const active = index ?? last;
  const [date, value] = spread[active];
  const recession = sample.recessions.some(([a, b]) => a <= date && date <= b);
  const status = [value < 0 && 'inverted', recession && 'recession'].filter(Boolean).join(', ');
  const move = (i) => setIndex(Math.max(0, Math.min(last, i)));
  function pick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    move(Math.round(((e.clientX - rect.left) / rect.width) * last));
  }
  function key(e) {
    const step = e.shiftKey ? 12 : 1;
    const jump = {
      ArrowLeft: -step,
      ArrowDown: -step,
      ArrowRight: step,
      ArrowUp: step,
      PageDown: -12,
      PageUp: 12,
      Home: -last,
      End: last,
    };
    if (!Object.hasOwn(jump, e.key)) return;
    e.preventDefault();
    move(active + jump[e.key]);
  }
  return (
    <figure className={'horizon' + (explorer ? ' explorer' : '')}>
      {explorer && (
        <div className="periods">
          {periods.map(([label], i) => (
            <button
              key={label}
              aria-pressed={i === period}
              onClick={() => {
                setIndex(null);
                setPeriod(i);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="chart-head">
        <div>
          <h2>U.S. Treasury spread</h2>
          <p>10-year minus 3-month rate, percentage points</p>
        </div>
        <div className={'reading' + (value < 0 ? ' negative' : '')}>
          <span>
            {month(date)}
            {status && <em> {status}</em>}
          </span>
          <strong>
            {signed(value)} <small>pp</small>
          </strong>
        </div>
      </div>
      <div
        className="plot"
        role="slider"
        tabIndex={0}
        aria-label="Monthly Treasury spread. Arrow keys step by month, Shift and arrow by year."
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active}
        aria-valuetext={month(date) + ', ' + signed(value) + ' percentage points ' + status}
        onPointerMove={pick}
        onPointerDown={pick}
        onKeyDown={key}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && !e.currentTarget.matches(':focus-visible')) setIndex(null);
        }}
      >
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id="below">
              <rect y={y(0)} width="1000" height={100 - y(0)} />
            </clipPath>
          </defs>
          {bands.map(({ left, width }) => (
            <rect key={left} x={left} width={width} height="100" className="band" />
          ))}
          {[-2, 0, 2, 4].map((v) => (
            <line key={v} y1={y(v)} y2={y(v)} x2="1000" className={v ? 'grid' : 'zero'} />
          ))}
          <path d={line + 'L1000,62.5L0,62.5Z'} clipPath="url(#below)" className="inversion" />
          <path d={line} className="series" />
        </svg>
        {[-2, 0, 2, 4].map((v) => (
          <span key={v} className="ytick" style={{ top: y(v) + '%' }}>
            {v === -2 ? '−2' : v}
          </span>
        ))}
        {ticks.map((t) => (
          <span key={t.year} className={'xtick' + (t.small ? ' major' : '')} style={{ left: t.left + '%' }}>
            {t.year}
          </span>
        ))}
        <span
          className={'cursor' + (index === null ? ' resting' : '')}
          style={{ left: (100 * active) / last + '%' }}
        >
          <i style={{ top: y(value) + '%' }} />
        </span>
      </div>
      <figcaption>
        <div className="legend">
          <span>
            {month(spread[0][0])} – {month(spread[last][0])}
          </span>
          <span>
            <i className="blue" /> Inversion
          </span>
          <span>
            <i /> NBER recession
          </span>
          {!explorer && <a href="/lab/yield-curve">Explore the data →</a>}
        </div>
        {explorer && (
          <div className="stepper">
            <button onClick={() => move(active - 1)} disabled={active === 0}>
              ← Previous
            </button>
            <output>
              {month(date)} · {signed(value)} pp
            </output>
            <button onClick={() => move(active + 1)} disabled={active === last}>
              Next →
            </button>
          </div>
        )}
        <p>
          {explorer
            ? 'Drag or use the arrow keys to inspect a month. Hold Shift to move a year.'
            : 'Below zero, the 3-month rate exceeds the 10-year rate. An inversion can precede a recession, but doesn’t guarantee one.'}
        </p>
        <p>
          Source · FRED{' '}
          {['GS10', 'TB3MS', 'USREC'].map((id) => (
            <a key={id} href={'https://fred.stlouisfed.org/series/' + id}>
              {id}
            </a>
          ))}{' '}
          <a href={memo.href}>Research memo (PDF)</a>
        </p>
      </figcaption>
    </figure>
  );
}
