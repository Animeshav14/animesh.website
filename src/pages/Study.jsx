import EventTime from '../components/EventTime';
import { Header, Materials } from '../components/Editorial';
import { IndexArt, EventEquation } from '../components/Equations';
import Poster from '../components/Poster';
import Horizon from '../components/Horizon';
import * as sample from '../data/yieldSpread';
import { studies, did, memo, repo } from '../content';

function Trade() {
  return (
    <>
      <h2>Following firms across borders</h2>
      <p>
        Employment and investment abroad can change even when tariffs stay the same. To study what changes
        around a U.S. free trade agreement, we need a credible path for multinational activity in its absence.
      </p>
      <p>
        As a research assistant, I assembled a 46-country panel from the World Bank, OECD, FRED and the Bureau
        of Economic Analysis (BEA). The project also examined foreign aid and cross-border capital flows. For
        U.S. multinational enterprises, I built a country-by-year-by-industry panel covering employment, sales
        and capital expenditures.
      </p>
      <h2>When the industry columns moved</h2>
      <p>
        Around 2009, the layout of the BEA tables changed. Reading the same column position each year could
        silently assign one industry’s activity to another. I rebuilt the extraction around the industry
        headers, checked the reconstructed panel against published figures and reran the specifications.
      </p>
      <h2>Agreements take effect in different years</h2>
      <p>
        I aligned each country’s observations to the year its agreement took effect and estimated event
        studies in R and Stata. A conventional two-way fixed effects regression controls for stable country
        differences and common year shocks. With staggered adoption it can use already-treated countries as
        comparisons, which complicates interpretation when effects vary across groups or over time.
      </p>
      <EventTime />
      <details>
        <summary>Compare the two methods</summary>
        <p>
          In a conventional event study, country <i>i</i> enters in year <i>E</i>
          <sub>i</sub>. The year before entry is the reference period.
        </p>
        <div className="equation" tabIndex={0} role="region" aria-label="Two-way fixed effects equation">
          <EventEquation />
        </div>
        <p>
          The country and year effects are α and λ. The coefficients β index time relative to entry. For
          never-treated countries all event indicators are zero.
        </p>
        <p>
          In contrast, the Callaway and Sant’Anna approach first targets the average effect in calendar year{' '}
          <i>t</i> for countries first treated in year <i>g</i>. With <i>Y</i>(∞) denoting the outcome without
          an agreement, this is
        </p>
        <div className="equation">
          <i>ATT</i>(<i>g</i>, <i>t</i>) = E[<i>Y</i>
          <sub>t</sub>(<i>g</i>) − <i>Y</i>
          <sub>t</sub>(∞) | <i>G</i> = <i>g</i>].
        </div>
        <p>
          Under appropriate parallel trends and no anticipation, comparisons can use never-treated or eligible
          not-yet-treated countries. Aggregating cohort effects at the same event time <i>t − g</i> traces a
          dynamic response.
        </p>
      </details>
      <p>
        I used group-time estimates and examined how allowing firms to respond before implementation changed
        the comparison window. With HonestDiD, I checked how inference depended on restrictions on departures
        from parallel trends.
      </p>
      <p>
        Try changing the underlying trends in the <a href={did}>two-group simulation</a>. It uses simulated
        observations, separate from the faculty project.
      </p>
      <h3>Methods</h3>
      <Materials
        links={[
          ['Callaway and Sant’Anna', 'https://bcallaway11.github.io/did/articles/multi-period-did.html'],
          ['Rambachan and Roth · HonestDiD', 'https://github.com/asheshrambachan/HonestDiD'],
        ]}
      />
    </>
  );
}

function Health() {
  return (
    <>
      <h2>What does a dollar buy?</h2>
      <p>
        Two countries can provide the same number of hospital stays and spend very different amounts.
        Converting both budgets to dollars at market exchange rates leaves those price differences in the
        comparison. A health-specific purchasing power parity (PPP) measures the relative cost of comparable
        care.
      </p>
      <p>
        At Penn, I combined OECD expenditure and utilization data for 26 countries. I calculated bilateral
        price indices, made the comparisons consistent across countries and checked the experimental index
        against published health price measures.
      </p>
      <h2>Whose basket of care?</h2>
      <p>
        To compare prices in country <i>k</i> with prices in <i>j</i>, the Laspeyres index prices the bundle
        used in <i>j</i> at both sets of prices. The Paasche index does the same for the bundle used in{' '}
        <i>k</i>. The Fisher index takes their geometric mean.
      </p>
      <details>
        <summary>Fisher and EKS formulas</summary>
        <IndexArt />
        <p>
          For example, the direct comparison from A to C can differ from going via B. EKS takes the geometric
          mean of the paths through every country, including the endpoints. The resulting ratios are
          transitive. The A-to-B ratio times the B-to-C ratio equals the A-to-C ratio.
        </p>
      </details>
      <p>
        Dividing the spending ratio by the price ratio gives a relative volume measure. Interpreting it still
        depends on how well service definitions and quality match across countries.
      </p>
      <p>
        I presented this work at the SUMR symposium as{' '}
        <i>Prices, Resources, and Redistribution in International Healthcare Comparisons</i>.
      </p>
    </>
  );
}

function Yield() {
  return (
    <>
      <p>
        I used one monthly predictor, the 10-year Treasury yield minus the 3-month bill rate. An inversion
        describes rates today. A forecast concerns what happens later.
      </p>
      <Horizon sample={sample} />
      <p>
        This is the original chart window. The <a href="/lab/yield-curve">lab series</a> extends beyond the
        memo.
      </p>
      <h2>What counts as a recession forecast?</h2>
      <p>
        My November 2025 memo describes predicting the start of a recession within twelve months. That differs
        from asking whether <em>any</em> of the next twelve months is a recession month. A recession that is
        already underway can count for the second question.
      </p>
      <p>
        There’s a further distinction in the{' '}
        <a href={repo + '/blob/main/data/cleaned_data.csv'}>published data</a>. Wherever a full year of
        follow-up is available, the target matches recession status <em>exactly twelve months later</em>. A
        short recession could begin and end before that month.
      </p>
      <h2>How well did the models rank risk?</h2>
      <p>
        The memo reports a test AUC of about 0.64 for logistic regression and 0.66 for a random forest. These
        are modest measures of how often a positive case ranks above a negative one. They don’t measure how
        closely the probabilities match observed frequencies.
      </p>
      <p>
        The project describes a holdout of roughly the final twenty years. The public notebooks are empty, so
        the exact split, treatment of the last twelve months and outcome used for those scores remain
        unverified. Those scores alone can’t establish how well the models predicted the start of a recession.
      </p>
      <p>
        <a href={memo.href}>{memo.title} (PDF)</a>
      </p>
    </>
  );
}

function Diaspora() {
  return (
    <>
      <p>
        Being from Nepal, I wanted to understand who the U.S. data capture when we talk about the Nepali
        diaspora. With Yichuan Zhao, I used birthplace in American Community Survey microdata from IPUMS to
        identify people born in Nepal. This definition leaves out U.S.-born children of Nepali parents.
      </p>
      <h2>Who is in the sample?</h2>
      <p>
        Our 2007–2020 data included 11,249 people born in Nepal. The wider sample of 358,594 immigrants from
        seven South Asian countries includes that group. These counts describe the sample.
      </p>
      <Poster />
      <h2>Education and work</h2>
      <p>
        Nearly half of Nepali-born adults aged 25 or older held at least a bachelor’s degree. Occupations
        ranged from nursing and information technology to retail and food service. Median personal income was
        $43,486 over 2018–2020. We observed a gender gap in income at each education level.
      </p>
      <p>
        These comparisons describe differences across groups. They don’t isolate the effects of education on
        earnings. I presented the poster at Georgia State’s Undergraduate Research Conference in April 2025.
      </p>
    </>
  );
}
const sections = { trade: Trade, 'health-ppp': Health, 'yield-curve': Yield, 'nepali-diaspora': Diaspora };
export default function Study({ path }) {
  const study = studies.find((s) => path === '/research/' + s.slug);
  const Content = sections[study.slug];
  return (
    <article>
      <Header back="Research" title={study.title}>
        <p className="lead">{study.question}</p>
      </Header>
      <div className="row study">
        <aside className="margin">
          {study.role}
          <br />
          {study.context}
          {study.mentor && (
            <>
              <br />
              With {study.mentor}
            </>
          )}
          <Materials links={study.links} />
        </aside>
        <div className="prose">
          <Content />
        </div>
      </div>
    </article>
  );
}
