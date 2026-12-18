import { Marked } from 'marked';
import footnotes from 'marked-footnote';
import { readFileSync } from 'node:fs';
import { writing } from '../src/content.js';

// Only reviewed, repository-owned Markdown. Raw HTML supports MathML and figures.
export function renderNote(source) {
  const html = new Marked(footnotes()).parse(source);
  if (/<h1\b/i.test(html)) throw new Error('The article template supplies the h1. Start sections with ##.');
  return html
    .replaceAll('<table>', '<div class="scroll" role="region" aria-label="Table" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>');
}

export function notesPlugin() {
  return {
    name: 'reviewed-notes',
    resolveId(id) {
      if (id === 'virtual:notes') return '\0virtual:notes';
    },
    load(id) {
      if (id !== '\0virtual:notes') return;
      const notes = {};
      for (const { href } of writing.filter((w) => w.href.startsWith('/writing/'))) {
        if (!/^\/writing\/[a-z0-9-]+$/.test(href)) throw new Error('Invalid note URL ' + href);
        const file = 'src' + href + '.md';
        this.addWatchFile(file);
        notes[href] = renderNote(readFileSync(file, 'utf8'));
      }
      return 'export default ' + JSON.stringify(notes);
    },
  };
}
