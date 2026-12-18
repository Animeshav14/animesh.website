import { Header } from '../components/Editorial';
import Portrait from '../components/Portrait';
import { penn, person } from '../content';

export default function About() {
  return (
    <>
      <Header title="About me" />
      <section className="bio" id="education">
        <div className="prose">
          <p className="lead">
            I’m from Nepal and live in Atlanta, where I study economics and mathematics at Georgia State
            University.
          </p>
          <p>
            I’m a Presidential Scholar in the Honors College. I’ve completed graduate microeconomics and have
            been admitted to Georgia State’s accelerated master’s program in economics. I hope to pursue a PhD
            in economics.
          </p>
          <p>
            One of my first research projects here took me back to a question about home. Using Census
            microdata, I studied the education and occupations of{' '}
            <a href="/research/nepali-diaspora">Nepali immigrants in the United States</a>.
          </p>
          <p className="links">
            <a href={person.cv}>Curriculum vitae (PDF)</a>
            <a href={'mailto:' + person.email}>{person.email}</a>
          </p>
        </div>
        <Portrait />
      </section>
      <section id="experience">
        <div className="section-title">
          <h2>Research and teaching</h2>
        </div>
        <div className="row">
          <p className="margin">Summer 2026</p>
          <p>
            At the University of Pennsylvania, I spent the summer with{' '}
            <a href={penn.profile}>Penn LDI and Wharton’s SUMR program</a>. I worked with Claudio Lucarelli on
            health economics and Divya Pandey on health behavior.
          </p>
        </div>
        <div className="row">
          <p className="margin">2025–26</p>
          <p>
            In Georgia State’s economics department, I assisted Soojin Kim with{' '}
            <a href="/research/trade">research on trade agreements</a>. I also led supplemental instruction
            sessions for Calculus I.
          </p>
        </div>
        <div className="row">
          <p className="margin">2024–25</p>
          <p>
            I worked with Yichuan Zhao in Mathematics and Statistics through RIMMES and the University
            Assistantship Program. In the Math Lab, I tutored college algebra and precalculus.
          </p>
        </div>
        <div className="row">
          <p className="margin">2023</p>
          <p>
            As a research and policy intern at the Nepal Economic Forum in Kathmandu, I wrote about{' '}
            <a href="/writing">digital payments in Nepal</a> and tracked growth, inflation and fiscal policy.
          </p>
        </div>
      </section>
      <section className="prose secondary">
        <h2 id="leadership">Outside the classroom</h2>
        <p>
          I served as Opportunities Director of the Economics Club before becoming president in May 2026. I
          help organize speaker events and career sessions. As Chief Economist of our student-managed
          Portfolio Management Group, I present{' '}
          <a href="/research#pmg">my analysis of macroeconomic conditions</a> to the investment team.
        </p>
        <p id="skills">
          I work mainly in R, Stata and Python. My <a href={person.github}>GitHub</a> includes my independent
          projects and work for the fund.
        </p>
        <h3 id="news">University profiles</h3>
        <p className="links">
          <a href={penn.profile}>Penn LDI</a>
          <a href="https://news.gsu.edu/2025/07/14/beyond-expectations-how-georgia-states-top-scholars-thrive-in-the-honors-college/">
            Georgia State Honors College
          </a>
        </p>
      </section>
    </>
  );
}
