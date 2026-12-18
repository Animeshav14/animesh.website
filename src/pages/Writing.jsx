import { Header, Writings } from '../components/Editorial';
import { writing, presentations } from '../content';
export default function Writing() {
  return (
    <>
      <Header title="Writing" />
      <Writings entries={writing} />
      <div className="section-title">
        <h2>Presentations</h2>
      </div>
      <Writings entries={presentations} subsection />
    </>
  );
}
