import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { build } = require('esbuild');
const { createCanvas, loadImage } = require('@napi-rs/canvas');

const root = new URL('./', import.meta.url);
const license = await readFile(new URL('LICENSE', root), 'utf8');
const icon = await loadImage(fileURLToPath(new URL('web/public/icon.png', root)));
const size = 48;
const canvas = createCanvas(size, size);
const context = canvas.getContext('2d');
context.imageSmoothingQuality = 'high';
context.drawImage(icon, 0, 0, size, size);
const iconDataUri = `data:image/png;base64,${canvas.toBuffer('image/png').toString('base64')}`;

const outputPath = '../registry/dist/components/video/player/a5fx-player.js';
const result = await build({
  absWorkingDir: fileURLToPath(new URL('component/', root)),
  entryPoints: ['src/index.js'],
  outfile: outputPath,
  bundle: true,
  write: false,
  metafile: true,
  platform: 'browser',
  format: 'iife',
  globalName: 'entry',
  target: 'chrome120',
  charset: 'utf8',
  loader: { '.css': 'text', '.html': 'text' },
  // BE resolves free identifiers through a proxy. Call Web APIs with their Window receiver.
  define: {
    A5FX_ICON: JSON.stringify(iconDataUri),
    setTimeout: 'window.setTimeout',
    clearTimeout: 'window.clearTimeout',
    requestAnimationFrame: 'window.requestAnimationFrame',
    cancelAnimationFrame: 'window.cancelAnimationFrame',
    queueMicrotask: 'window.queueMicrotask',
  },
});

const externalImport = Object.values(result.metafile.outputs)
  .flatMap(output => output.imports)
  .find(imported => imported.external);
if (externalImport) {
  throw new Error(`External import in component bundle: ${externalImport.path}`);
}

// BE uses the value of the expression as the feature metadata.
const [bundle] = result.outputFiles;
const featureCode = `/*!\n${license}\n*/\n(() => {\n${bundle.text}\nreturn entry.default;\n})()\n`;
await mkdir(new URL('.', new URL(outputPath, root)), { recursive: true });
await writeFile(new URL(outputPath, root), featureCode);
