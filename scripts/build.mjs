// Copies index.html into www/ for the Android app, with fonts and the native bridge inside the app.
import {readFileSync as r, writeFileSync as w, mkdirSync, copyFileSync as cp} from 'node:fs';
mkdirSync('www', {recursive: true});
const fonts = [['Dela Gothic One', 'dela-gothic-one', 400], ['Figtree', 'figtree', 500], ['Figtree', 'figtree', 700], ['Figtree', 'figtree', 800]];
const css = fonts.map(([n, p, wt]) => {
  const f = `${p}-latin-${wt}-normal.woff2`;
  cp(`node_modules/@fontsource/${p}/files/${f}`, `www/${f}`);
  return `@font-face{font-family:"${n}";font-weight:${wt};src:url(${f}) format("woff2")}`;
}).join('\n');
cp('node_modules/@capacitor/core/dist/capacitor.js', 'www/capacitor.js');
const html = r('index.html', 'utf8'), link = /<link rel="stylesheet" href="https:\/\/fonts[^>]*>/;
if (!link.test(html)) throw new Error('Font link not found in index.html');
const safe = s => `var(--safe-area-inset-${s},env(safe-area-inset-${s},0px))`;
const pad = `body .screen{padding-top:calc(24px + ${safe('top')});padding-bottom:calc(32px + ${safe('bottom')})}`;
w('www/index.html', html.replace('initial-scale=1"', 'initial-scale=1,viewport-fit=cover"').replace(link, `<style>\n${css}\n${pad}\n</style>\n<script src="capacitor.js"></script>`));
