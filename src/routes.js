import { studies, person, did, writing } from './content.js';

export const origin = 'https://www.animeshshrestha.com';
export const routes = {
  '/': [
    'Home',
    'Economics and Mathematics at Georgia State University',
    'Animesh Shrestha studies economics and mathematics at Georgia State University. Research on international trade, health care prices and recession forecasting.',
  ],
  '/research': [
    'Research',
    'Research',
    'Faculty research, independent work and public materials on trade, health care, migration and macroeconomics.',
  ],
  ...Object.fromEntries(studies.map((s) => ['/research/' + s.slug, ['Study', s.title, s.question]])),
  '/lab': [
    'Lab',
    'Economics lab',
    'Experiment with parallel trends or inspect monthly Treasury spreads and U.S. recessions.',
  ],
  [did]: [
    'Simulator',
    'Difference-in-differences simulator',
    'Change trends, treatment timing and sampling noise to see how a difference-in-differences estimate compares with a known effect.',
  ],
  '/lab/yield-curve': [
    'Explorer',
    'Treasury yield curve explorer',
    'Inspect the monthly spread between 10-year and 3-month U.S. Treasury rates alongside NBER recessions.',
  ],
  '/writing': [
    'Writing',
    'Writing and presentations',
    'Research memos, essays, policy writing and presentations by Animesh Shrestha.',
  ],
  ...Object.fromEntries(
    writing
      .filter((w) => w.href.startsWith('/writing/'))
      .map((w) => [w.href, ['Article', w.title, w.summary]]),
  ),
  '/about': [
    'About',
    'About',
    'Animesh Shrestha’s background in Nepal, education in Atlanta, research, teaching and student leadership.',
  ],
};
export function info(path) {
  const [page, heading, description] = routes[path] ?? [
    'NotFound',
    'Page not found',
    'Return to the homepage of Animesh Shrestha.',
  ];
  return {
    page,
    heading,
    description,
    title: path === '/' ? person.name + ' | ' + heading : heading + ' · ' + person.name,
  };
}
export async function loadPage(path) {
  const pages = import.meta.glob('./pages/*.jsx');
  return (await pages['./pages/' + info(path).page + '.jsx']()).default;
}
