import { useState } from 'react';

const partners = [
  ['El Salvador', 'Mar', 2006],
  ['Honduras and Nicaragua', 'Apr', 2006],
  ['Guatemala', 'Jul', 2006],
  ['Dominican Republic', 'Mar', 2007],
  ['Costa Rica', 'Jan', 2009],
];

export default function EventTime() {
  const [year, setYear] = useState(2007);
  return (
    <figure className="event-time">
      <h3>One agreement, three entry years</h3>
      <p>
        Under CAFTA-DR, the same calendar year can be a year after entry for one partner and two years before
        entry for another. Move the year to see each partner’s event time.
      </p>
      <label htmlFor="year">
        Calendar year <output>{year}</output>
      </label>
      <input
        id="year"
        type="range"
        min="2004"
        max="2011"
        value={year}
        onChange={(e) => setYear(+e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Partner</th>
            <th>Entry date</th>
            <th>Event time</th>
          </tr>
        </thead>
        <tbody>
          {partners.map(([country, month, start]) => (
            <tr key={country}>
              <th scope="row">{country}</th>
              <td>
                {month} 1, {start}
              </td>
              <td className={year === start ? 'at-entry' : ''}>
                {year === start ? '0 (entry)' : year > start ? '+' + (year - start) : '−' + (start - year)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        Event time is the selected year minus the entry year. This illustration uses{' '}
        <a href="https://www.ustr.gov/countries-regions/western-hemisphere/costa-rica">
          public U.S. Trade Representative dates
        </a>{' '}
        only.
      </figcaption>
    </figure>
  );
}
