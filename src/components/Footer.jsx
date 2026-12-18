import { person } from '../content';

export function Contact({ short = false }) {
  return (
    <div className="links">
      <a href={person.cv}>{short ? 'CV' : 'CV (PDF)'}</a>
      <a href={'mailto:' + person.email}>{short ? 'Email' : person.email}</a>
      <a href={person.github}>GitHub</a>
      <a href={person.linkedin}>LinkedIn</a>
    </div>
  );
}
export default function Footer({ openPalette }) {
  return (
    <footer id="contact">
      <div className="trace" aria-hidden="true" />
      <div className="frame foot">
        <a href="/">{person.name}</a>
        <Contact />
        <button className="link" onClick={openPalette}>
          Command menu <kbd>⌘ K</kbd>
        </button>
      </div>
    </footer>
  );
}
