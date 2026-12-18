import Horizon from '../components/Horizon';
import { Header } from '../components/Editorial';
export default function Explorer() {
  return (
    <>
      <Header back="Lab" title="The Treasury yield curve" />
      <Horizon explorer />
      <div className="prose secondary">
        <h2>Reading the spread</h2>
        <p>
          The chart tracks one part of the curve. A spread of +1 means the 10-year rate exceeds the 3-month
          rate by one percentage point. Below zero, the curve is inverted at these maturities.
        </p>
        <p>
          The spread turned negative before the 2008 recession. It also stayed negative from November 2022
          through November 2024 without a recession during that interval. An inversion alone can’t tell us
          when a recession will begin.
        </p>
        <p>
          I used the monthly 10-year constant maturity yield and the 3-month Treasury bill rate quoted on a
          discount basis. These are monthly averages. The shaded months follow the NBER recession indicator in
          FRED.
        </p>
        <a href="/research/yield-curve">How I evaluated the forecasts →</a>
      </div>
    </>
  );
}
