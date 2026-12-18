import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { info, loadPage } from './routes';
import { legacy, person } from './content';
import '@fontsource/stix-two-text/latin-400.css';
import '@fontsource/stix-two-text/latin-400-italic.css';
import '@fontsource/stix-two-text/latin-600.css';
import '@fontsource/stix-two-math/latin-400.css';
import './index.css';

const path = location.pathname.replace(/\/$/, '') || '/';
function oldHash() {
  const key = location.hash.slice(1).replace(/-h$/, '');
  return path === '/' && Object.hasOwn(legacy, key) && legacy[key];
}
const redirect = path === '/blogs' ? '/writing' : path === '/cv' ? person.cv : oldHash();
if (redirect) location.replace(redirect);
else {
  addEventListener('hashchange', () => {
    if (oldHash()) location.replace(oldHash());
  });
  loadPage(path).then((Page) => {
    const root = document.getElementById('root');
    const app = <App Page={Page} path={path} />;
    if (root.hasChildNodes() && root.dataset.path === path) hydrateRoot(root, app);
    else {
      document.title = info(path).title;
      createRoot(root).render(app);
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    }
  });
}
