// The memo snapshot is immutable. Only replace the separate display data
// after all three monthly series have passed continuity and range checks.
import { readFile, writeFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { spread } from '../src/data/yieldSpread.js';

async function series(id) {
  const folder = process.argv[2];
  let csv;
  if (folder) csv = await readFile(folder + '/' + id + '.csv', 'utf8');
  else {
    const response = await fetch('https://fred.stlouisfed.org/graph/fredgraph.csv?id=' + id);
    if (!response.ok) throw new Error(id + ' ' + response.status);
    csv = await response.text();
  }
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  assert.equal(header, 'observation_date,' + id);
  return new Map(
    rows.map((row) => {
      const [date, value] = row.split(',');
      assert(/^\d{4}-\d\d-01$/.test(date) && value && Number.isFinite(+value), row);
      return [date.slice(0, 7), +value];
    }),
  );
}
const [gs, tb, us] = await Promise.all(['GS10', 'TB3MS', 'USREC'].map(series));
const last = [gs, tb, us].map((s) => [...s.keys()].at(-1)).sort()[0];
assert(last >= spread.at(-1)[0]);
const data = [],
  recessions = [];
let inRecession = false;
for (let i = 0; ; i++) {
  const date = new Date(Date.UTC(1962, i, 1)).toISOString().slice(0, 7);
  if (date > last) break;
  const value = +(gs.get(date) - tb.get(date)).toFixed(2);
  assert(
    value > -3 && value < 5 && [0, 1].includes(us.get(date)),
    'Inspect chart scale or missing data for ' + date,
  );
  data.push([date, value]);
  if (us.get(date)) {
    if (!inRecession) recessions.push([date, date]);
    recessions.at(-1)[1] = date;
  }
  inRecession = Boolean(us.get(date));
}
console.log(
  'Last common month',
  last,
  'Revisions relative to memo chart',
  spread.filter(([d, v], i) => data[i][0] !== d || data[i][1] !== v).length,
);
await writeFile('src/data/display.json', JSON.stringify({ spread: data, recessions }) + '\n');
const path = data
  .map(
    ([, v], i) =>
      (i ? 'L' : 'M') + ((i * 1000) / (data.length - 1)).toFixed(1) + ',' + ((5 - v) * 10).toFixed(1),
  )
  .join('');
await writeFile(
  'public/trace.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 80" preserveAspectRatio="none"><path d="' +
    path +
    '" fill="none" stroke="black" vector-effect="non-scaling-stroke"/></svg>\n',
);
