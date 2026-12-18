import { studies } from '../content';

export function Header({ title, children, back }) {
  return (
    <header className="page-head">
      {back && (
        <a className="back" href={'/' + back.toLowerCase()}>
          ← {back}
        </a>
      )}
      <h1>{title}</h1>
      {children}
    </header>
  );
}

export function Materials({ links }) {
  return (
    <div className="links">
      {links.map(([label, url]) => (
        <a key={label} href={url}>
          {label}
        </a>
      ))}
    </div>
  );
}

export function ResearchList({ selected = false }) {
  const Heading = selected ? 'h3' : 'h2';
  return studies.slice(0, selected ? 3 : studies.length).map((s) => {
    const href = '/research/' + s.slug;
    return (
      <article key={s.slug} className="row entry">
        <div className="margin">
          {s.role}
          <br />
          {s.mentor ? 'With ' + s.mentor : s.context}
        </div>
        <div>
          <Heading>
            <a href={href}>{s.title}</a>
          </Heading>
          <p className="question">{s.question}</p>
          {selected ? (
            <p>{s.contribution}</p>
          ) : (
            <p>
              {s.mentor && s.context + ' · '}
              {s.method}
            </p>
          )}
          <Materials links={[['Research details', href], ...s.links]} />
        </div>
      </article>
    );
  });
}

export function Writings({ entries, compact = false, subsection = false }) {
  const Heading = compact || subsection ? 'h3' : 'h2';
  return entries.map((w) => (
    <article className="row essay" key={w.title}>
      <div className="margin">
        {w.when}
        <br />
        {w.venue}
      </div>
      <div>
        <Heading>
          <a href={w.href}>
            {w.title} <small>{w.kind} ↗</small>
          </a>
        </Heading>
        {!compact && w.summary && <p>{w.summary}</p>}
      </div>
    </article>
  ));
}
