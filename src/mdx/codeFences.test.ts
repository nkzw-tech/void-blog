import type { Element, Root } from 'hast';
import { expect, test } from 'vite-plus/test';
import codeFences from './codeFences.ts';

test('delivers the original code, filename and metadata to the renderer', () => {
  const pre: Element = {
    children: [
      {
        children: [
          { type: 'text', value: 'const view = (\n  <Example />\n);\n' },
        ],
        data: { meta: "{2} title='main view.tsx'" },
        properties: { className: ['language-tsx'] },
        tagName: 'code',
        type: 'element',
      },
    ],
    properties: {},
    tagName: 'pre',
    type: 'element',
  };
  const tree: Root = { children: [pre], type: 'root' };
  codeFences()(tree);
  expect(pre.properties).toEqual({
    code: 'const view = (\n  <Example />\n);',
    language: 'tsx',
    meta: "{2} title='main view.tsx'",
    name: 'main view.tsx',
  });
  expect(pre.children).toEqual([]);
});
