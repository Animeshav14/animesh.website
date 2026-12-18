import { useState, useEffect } from 'react';
import { person, navigation } from '../content';
import { currentTheme, toggleTheme } from '../theme';

export default function Navigation({ path }) {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const update = () => setTheme(currentTheme());
    update();
    window.addEventListener('themechange', update);
    return () => window.removeEventListener('themechange', update);
  }, []);
  return (
    <header className="frame mast">
      <a className="brand" href="/">
        {person.name}
      </a>
      <nav aria-label="Main">
        {navigation.map((label) => {
          const href = '/' + label.toLowerCase();
          return (
            <a
              key={href}
              href={href}
              aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'true' : undefined}
            >
              {label}
            </a>
          );
        })}
      </nav>
      <a className="cv" href={person.cv} aria-label="CV (PDF)">
        CV <span aria-hidden="true">↗</span>
      </a>
      <button
        className="theme"
        onClick={toggleTheme}
        aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}
      >
        <span aria-hidden="true">◐</span>
        <span className="to-dark">Dark</span>
        <span className="to-light">Light</span>
      </button>
    </header>
  );
}
