// Regenerates the PNG icons. Uses sharp, which Next.js installs.
import sharp from 'sharp';
const icon = (scale) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#1f5c45"/><g transform="translate(256 256) scale(${scale}) translate(-256 -256)" fill="#fbf8f1">
<ellipse cx="196" cy="210" rx="88" ry="52" transform="rotate(35 196 210)"/><ellipse cx="316" cy="170" rx="88" ry="52" transform="rotate(-40 316 170)"/>
<rect x="244" y="190" width="24" height="220" rx="12"/></g></svg>`);
for (const [name, size, scale] of [['icon-192', 192, 1], ['icon-512', 512, 1], ['icon-maskable-512', 512, 0.75]]) {
  await sharp(icon(scale)).resize(size, size).png().toFile(`public/icons/${name}.png`);
}
