import type { Root } from 'hast';
import { visit } from 'unist-util-visit';
import parseTitle from './parseTitle.ts';

// Hand raw fences to the site's pre component before any highlighting.
export default function codeFences() {
  return (tree: Root) => {
    visit(tree, 'element', (node) => {
      const [code] = node.children;
      if (
        node.tagName !== 'pre' ||
        code?.type !== 'element' ||
        code.tagName !== 'code'
      ) {
        return;
      }

      const [text] = code.children;
      if (code.children.length > 1 || (text && text.type !== 'text')) {
        return;
      }

      const classes = code.properties.className;
      const language = Array.isArray(classes)
        ? classes.find((item) => String(item).startsWith('language-'))
        : undefined;
      const meta = String(code.data?.meta ?? '');
      const name = parseTitle(meta);

      node.properties.code = (text?.value ?? '').replace(/\n$/, '');
      node.properties.language = language ? String(language).slice(9) : 'text';
      if (name) {
        node.properties.name = name;
      }
      if (meta) {
        node.properties.meta = meta;
      }
      node.children = [];
    });
  };
}
