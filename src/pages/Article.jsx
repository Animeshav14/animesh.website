import notes from 'virtual:notes';
import { writing } from '../content';
import { Header } from '../components/Editorial';

export default function Article({ path }) {
  const entry = writing.find((w) => w.href === path);
  return (
    <article>
      <Header title={entry.title} back="Writing">
        <p>
          {entry.when} · {entry.venue}
        </p>
      </Header>
      <div className="prose secondary" dangerouslySetInnerHTML={{ __html: notes[path] }} />
    </article>
  );
}
