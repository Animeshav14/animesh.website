import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderNote } from '../scripts/markdown.mjs';
test('Notes preserve math, footnotes, tables and selectable code', () => {
  const html = renderNote(
    '## A\n\nText[^1]\n\n<math><mi>x</mi></math>\n\n|x|y|\n|-|-|\n|1|2|\n\n    a = 1\n\n[^1]: Source',
  );
  for (const token of ['<math>', 'footnote', 'class="scroll"', '<pre><code>'])
    assert.ok(html.includes(token), token);
  assert.throws(() => renderNote('# Second heading'));
});
