import { renderToString } from 'react-dom/server';
import { info, loadPage, routes, origin } from './routes';
import { person } from './content';
import App from './App';

export const paths = Object.keys(routes);
export { origin };
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
export async function render(template, path) {
  const { title, description, page } = info(path);
  const Page = await loadPage(path);
  const body = renderToString(<App path={path} Page={Page} />);
  const article = page === 'Study' || path.startsWith('/writing/');
  const schema = {
    '@context': 'https://schema.org',
    '@type': article ? 'Article' : 'WebPage',
    url: origin + path,
    headline: title,
    description,
    author: { '@type': 'Person', name: person.name, url: origin + '/' },
    image: origin + '/og.png',
  };
  return template
    .replaceAll('__TITLE__', escape(title))
    .replaceAll('__DESCRIPTION__', escape(description))
    .replaceAll('__URL__', origin + path)
    .replaceAll('__TYPE__', article ? 'article' : 'website')
    .replace(
      '</head>',
      () =>
        '<script type="application/ld+json">' +
        JSON.stringify(schema).replaceAll('<', '\\u003c') +
        '</script></head>',
    )
    .replace('<div id="root"></div>', () => '<div id="root" data-path="' + path + '">' + body + '</div>');
}
