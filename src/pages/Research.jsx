import { Header, ResearchList } from '../components/Editorial';
import { person, penn } from '../content';

export default function Research() {
  return (
    <>
      <Header title="Research" />
      <ResearchList />
      <section id="projects" className="prose secondary">
        <h2>Other research and projects</h2>
        <h3 id="pmg">Macroeconomic regimes</h3>
        <p>
          For Georgia State’s student-managed Portfolio Management Group, I built a{' '}
          <a href={person.github + '/PMG-Econ'}>Python model</a> to compare current economic conditions with
          earlier periods. I use principal components to summarize growth, inflation and policy indicators,
          then group similar periods with k-means. I present the classifications to the investment team as
          context for portfolio decisions.
        </p>
        <h3 id="mental-models">Mental models and health behavior</h3>
        <p>
          During <a href={penn.profile}>Penn’s SUMR program</a>, I worked with Divya Pandey on a scoping
          review of how people’s beliefs about health shape their behavior. I screened studies, extracted
          evidence and helped draft the manuscript.
        </p>
        <h3>Programming archive</h3>
        <p className="links">
          <a id="monte-carlo" href={person.github + '/MonteCarlo_Simulation'}>
            Retirement portfolio simulation
          </a>
          <a id="debt-relief" href={person.github + '/Debt-Relief'}>
            Debt-Relief · HackGT
          </a>
        </p>
      </section>
    </>
  );
}
