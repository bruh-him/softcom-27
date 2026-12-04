// App icons from the sketch: a white brain on coral. Uses sharp (installed by Next.js) and lucide.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Brain } from 'lucide-react';
import sharp from 'sharp';

const brain = renderToStaticMarkup(createElement(Brain, { size: 320, color: '#ffffff', strokeWidth: 1.5, x: 96, y: 96 }));
const icon = (scale) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#ff6352"/><g transform="translate(256 256) scale(${scale}) translate(-256 -256)">${brain}</g></svg>`);
for (const [name, size, scale] of [['icon-192', 192, 1.1], ['icon-512', 512, 1.1], ['icon-maskable-512', 512, 0.9]]) {
  await sharp(icon(scale)).resize(size, size).png().toFile(`public/icons/${name}.png`);
}
