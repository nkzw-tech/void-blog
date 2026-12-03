import { html } from 'void/html';
import getPostTypeColorName from './lib/getPostTypeColorName.ts';
import type { BlogGeneratedConfig, BlogPost } from './lib/Types.ts';

export function postImageCard(post: BlogPost, config: BlogGeneratedConfig) {
  const theme = getPostTypeColorName(post.type ?? null, config);
  const title = post.title;
  return html`<article
    style="box-sizing:border-box;height:100%;padding:56px;display:grid;grid-template-rows:1fr auto 1fr;
    background:${theme === 'dark' ? '#18212f' : '#fbfaf8'};color:${theme === 'dark' ? '#fff' : '#192332'}"
  >
    <header style="font-size:29px">${config.site.name}</header>
    <h1
      style="margin:0;font-size:${title.length > 75 ? 64 : 84}px;line-height:1.06;letter-spacing:-0.04em;
      text-wrap:balance;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden"
    >
      ${title}
    </h1>
  </article>`;
}
