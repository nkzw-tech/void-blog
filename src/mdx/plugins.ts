import type { Options } from '@mdx-js/rollup';
import rehypeExtractToc from '@stefanprobst/rehype-extract-toc';
import withTocExport from '@stefanprobst/rehype-extract-toc/mdx';
import rehypeSlug from 'rehype-slug';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import smartypants from 'remark-smartypants';
import remarkInlineNotes from './remarkInlineNotes.ts';

export const headings: NonNullable<Options['rehypePlugins']> = [
  rehypeSlug,
  rehypeExtractToc,
  withTocExport,
];

export const syntax: NonNullable<Options['remarkPlugins']> = [
  remarkInlineNotes,
  smartypants,
  remarkGfm,
  remarkFrontmatter,
  remarkMdxFrontmatter,
];
