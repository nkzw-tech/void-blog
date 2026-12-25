import type { Options } from '@mdx-js/rollup';
import rehypeShikiFromHighlighter from '@shikijs/rehype/core';
import { transformerMetaHighlight } from '@shikijs/transformers';
import { createHighlighter } from 'shiki';
import { headings, syntax } from './plugins.ts';
import shikiTransformerCodeTitle from './shikiTransformerCodeTitle.ts';
import Dunkel from './themes/dunkel.json' with { type: 'json' };
import Licht from './themes/licht.json' with { type: 'json' };

const highlighter = await createHighlighter({
  langs: ['bash', 'json', 'fish', 'ini', 'css', 'js', 'ts', 'tsx'],
  themes: [
    { ...Licht, type: 'light' },
    { ...Dunkel, type: 'dark' },
  ],
});

const mdxOptions: Options = {
  rehypePlugins: [
    [
      rehypeShikiFromHighlighter,
      highlighter,
      {
        themes: {
          dark: 'Dunkel',
          light: 'Licht',
        },
        transformers: [shikiTransformerCodeTitle(), transformerMetaHighlight()],
      },
    ],
    ...headings,
  ],
  remarkPlugins: syntax,
};

export default mdxOptions;
