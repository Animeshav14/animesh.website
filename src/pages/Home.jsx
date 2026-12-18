import { Contact } from '../components/Footer';
import { ResearchList, Writings } from '../components/Editorial';
import Horizon from '../components/Horizon';
import { writing } from '../content';

export default function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <h1>
            Animesh
            <br className="desktop" /> Shrestha
          </h1>
          <Contact short />
        </div>
        <div>
          <p>
            I study economics and mathematics at Georgia State University, where I’m a Presidential Scholar.
          </p>
          <p>
            I’m interested in international economics and applied econometrics. I’ve studied U.S. trade
            agreements and multinational activity at Georgia State and compared health care prices across
            countries at the University of Pennsylvania.
          </p>
          <p>I’m looking for a full-time predoctoral research position starting in 2027.</p>
        </div>
      </section>
      <Horizon />
      <section>
        <div className="section-title">
          <h2>Selected research</h2>
          <a href="/research">All research →</a>
        </div>
        <ResearchList selected />
      </section>
      <section>
        <div className="section-title">
          <h2>Recent writing</h2>
          <a href="/writing">All writing →</a>
        </div>
        <Writings entries={writing.slice(0, 2)} compact />
      </section>
    </>
  );
}
