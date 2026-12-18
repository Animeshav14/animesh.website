import { useState } from 'react';
import { Header } from '../components/Editorial';
import { controls, defaults, simulate } from '../data/did';

function num(n, sign = false) {
  if (Math.abs(n) < 0.005) return '0.00';
  return (n < 0 ? '−' : sign ? '+' : '') + Math.abs(n).toFixed(2);
}
const series = [
  ['control', 'Comparison'],
  ['untreated', 'True untreated'],
  ['predicted', 'Estimated untreated'],
  ['treated', 'Treated'],
];

function Paths({ rows, start }) {
  const values = rows.flatMap((r) => series.map(([key]) => r[key]));
  const step = Math.max(...values) - Math.min(...values) > 32 ? 10 : 5;
  const lo = Math.floor((Math.min(...values) - 1) / step) * step;
  const hi = Math.ceil((Math.max(...values) + 1) / step) * step;
  const x = (t) => 5 + (t - 1) * 10;
  const y = (v) => ((hi - v) * 100) / (hi - lo);
  return (
    <figure className="paths">
      <div className="legend">
        {series.map(([key, label]) => (
          <span key={key}>
            <i className={key} />
            {label}
          </span>
        ))}
      </div>
      <div
        className="plot"
        role="img"
        aria-label={
          'Mean outcomes by period. Treatment begins in period ' +
          start +
          '. The period table below gives all four series.'
        }
      >
        <span className="intervention" style={{ left: x(start - 0.5) + '%' }}>
          <span style={start >= 7 ? { right: 5 } : { left: 5 }}>Policy starts</span>
        </span>
        {Array.from({ length: 1 + (hi - lo) / step }, (_, i) => lo + i * step).map((v) => (
          <span key={v} className="guide" style={{ top: y(v) + '%' }}>
            <span className="ytick">{v}</span>
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {series.map(([key]) => (
            <polyline
              key={key}
              className={key}
              points={rows
                .filter((r) => key !== 'predicted' || r.time >= start - 1)
                .map((r) => x(r.time) + ',' + y(r[key]))
                .join(' ')}
            />
          ))}
        </svg>
        {rows.map((r) => (
          <div key={r.time}>
            <span className="xtick" style={{ left: x(r.time) + '%' }}>
              {r.time}
            </span>
            {series.map(
              ([key]) =>
                ((key !== 'untreated' && key !== 'predicted') || r.time >= start) && (
                  <i
                    className={'point ' + key}
                    key={key}
                    style={{ left: x(r.time) + '%', top: y(r[key]) + '%' }}
                  />
                ),
            )}
          </div>
        ))}
      </div>
      <figcaption>
        Simulated mean outcome by period. Diamonds mark the true untreated outcome after the policy. The
        dashed estimate can overlap it.
      </figcaption>
    </figure>
  );
}
export default function Simulator() {
  const [settings, set] = useState(defaults);
  const { effect, start, noise, seed, differential } = settings;
  const { rows, control, treated, estimate, bias, sampling } = simulate(settings);
  const change = (patch) => set({ ...settings, ...patch });
  return (
    <>
      <Header back="Lab" title="Difference-in-differences">
        <p className="lead">
          Suppose a policy affects one group. Can we use the change in a second group to learn what would have
          happened without it?
        </p>
      </Header>
      <section className="experiment" aria-label="Simulated experiment">
        <div>
          <div className="results" aria-live="polite" aria-atomic="true">
            <div>
              DiD estimate<strong>{num(estimate, true)}</strong>
            </div>
            <div>
              True effect<strong>{num(effect, true)}</strong>
            </div>
            <div>
              Difference<strong>{num(estimate - effect, true)}</strong>
            </div>
          </div>
          <Paths rows={rows} start={start} />
        </div>
        <div className="controls">
          <div className="actions">
            <button onClick={() => set(defaults)}>Reset</button>
            <button
              aria-pressed={differential !== 0}
              onClick={() => change({ differential: differential ? 0 : 1 })}
            >
              {differential ? 'Restore parallel trends' : 'Break parallel trends'}
            </button>
          </div>
          {controls.map(([key, label, min, max, step]) => (
            <div key={key}>
              <label htmlFor={key}>
                {label}
                <span>{settings[key]}</span>
              </label>
              <input
                type="range"
                id={key}
                min={min}
                max={max}
                step={step}
                value={settings[key]}
                onChange={(e) => change({ [key]: +e.target.value })}
              />
            </div>
          ))}
          <div className="actions">
            <span>Seed {seed}</span>
            <button disabled={!noise} onClick={() => change({ seed: seed + 1 })}>
              New sample
            </button>
          </div>
        </div>
      </section>
      <section className="prose secondary">
        <h2>Recover the estimate</h2>
        <p>
          Take the average outcome in each group before the policy and again from period {start} onward. Every
          period in a window receives equal weight.
        </p>
        <div className="scroll">
          <table>
            <caption>Observed group means</caption>
            <thead>
              <tr>
                <th>Group</th>
                <th>
                  Pre
                  <br />
                  {start === 2 ? '1' : '1–' + (start - 1)}
                </th>
                <th>
                  Post
                  <br />
                  {start === 10 ? '10' : start + '–10'}
                </th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Treated', treated],
                ['Comparison', control],
              ].map(([label, g]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{num(g.pre)}</td>
                  <td>{num(g.post)}</td>
                  <td>{num(g.change, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="calculation">
          <p>DiD = (Treated post − Treated pre) − (Comparison post − Comparison pre)</p>
          <p>
            ({num(treated.post)} − {num(treated.pre)}) − ({num(control.post)} − {num(control.pre)}) ={' '}
            <strong>{num(estimate, true)}</strong>
          </p>
        </div>
        <p>
          Displayed values are rounded. The dashed path adds the average pre-policy gap to each comparison
          outcome. Its post-policy mean is {num(treated.pre + control.change)}. Subtracting this from the
          observed treated mean gives {num(estimate, true)}.
        </p>
        <h2>Where does the error come from?</h2>
        <p>
          Changing the initial gap shifts both treated means by the same amount, so it cancels in the
          subtraction. Parallel trends mean the two groups would have had the same <em>expected change</em>{' '}
          without treatment.
        </p>
        <p>
          <strong>Trend bias {num(bias, true)}.</strong> The centers of these two windows are always five
          periods apart. An extra untreated trend of {differential} per period shifts the estimate by 5 ×{' '}
          {differential} = {num(bias, true)}, even in a very large sample.
        </p>
        <p>
          <strong>Sampling error {num(sampling, true)}.</strong>{' '}
          {noise
            ? 'The random shocks also move the observed means. Increase the sample size or draw another sample to see how this part changes.'
            : 'With noise set to zero, there is no sampling variation. Increase noise to enable a new sample.'}
        </p>
        <details>
          <summary>Simulation assumptions and period values</summary>
          <p>
            The comparison group starts at 40. The treated group starts at 40 plus the chosen gap. Common and
            extra trends are linear. The effect is constant from the intervention onward. Independent normal
            shocks have standard deviation equal to individual noise divided by the square root of the group
            size. The treated group has the same shock in both potential outcomes.
          </p>
          <div className="scroll" tabIndex={0} role="region" aria-label="Simulated period values">
            <table>
              <thead>
                <tr>
                  <th>Period</th>
                  {series.map(([key, label]) => (
                    <th key={key}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.time}>
                    <th>{r.time}</th>
                    {series.map(([key]) => (
                      <td key={key}>{key === 'predicted' && r.time < start ? '—' : num(r[key])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <p>
          This example has one intervention date. My <a href="/research/trade">trade research</a> involves
          agreements taking effect in different years.
        </p>
      </section>
    </>
  );
}
