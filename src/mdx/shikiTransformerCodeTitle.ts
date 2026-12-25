import type { ShikiTransformer } from 'shiki';
import parseTitle from './parseTitle.ts';

export default function shikiTransformerCodeTitle(): ShikiTransformer {
  return {
    name: 'code-title',
    pre(node) {
      const raw = this.options.meta?.__raw;
      const title = parseTitle(raw);
      if (!title) {
        return;
      }

      node.properties ??= {};
      node.properties['data-title'] = title;
    },
  };
}
