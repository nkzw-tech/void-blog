import type { Options } from '@mdx-js/rollup';
import codeFences from './codeFences.ts';
import { headings, syntax } from './plugins.ts';

const options: Options = {
  rehypePlugins: [codeFences, ...headings],
  remarkPlugins: syntax,
};

export default options;
