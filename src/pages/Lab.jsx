import { Header } from '../components/Editorial';
import { did } from '../content';
export default function Lab() {
  return (
    <>
      <Header title="Economics lab" />
      <article className="row entry">
        <p className="margin">Simulated data</p>
        <div>
          <h2>
            <a href={did}>Difference-in-differences</a>
          </h2>
          <p>
            Give two groups different starting points and the same trend. Then change just one slope. How much
            of the estimated policy effect survives?
          </p>
          <a href={did}>Run the simulation →</a>
        </div>
      </article>
      <article className="row entry">
        <p className="margin">Historical data</p>
        <div>
          <h2>
            <a href="/lab/yield-curve">The Treasury yield curve</a>
          </h2>
          <p>
            Compare the inversions around the 2008 recession and the pandemic with the long inversion that
            began in 2022.
          </p>
          <a href="/lab/yield-curve">Inspect the spread →</a>
        </div>
      </article>
    </>
  );
}
