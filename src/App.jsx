import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';

export default function App({ Page, path }) {
  const [palette, setPalette] = useState(false);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation path={path} />
      <main id="main" className="frame" tabIndex="-1">
        <Page path={path} />
      </main>
      <Footer openPalette={() => setPalette(true)} />
      <CommandPalette open={palette} setOpen={setPalette} />
    </>
  );
}
