import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'fs';
import {fileURLToPath} from 'url';
import path from 'path';

// chunks.json: {"composition":"Test","chunks":[{"frameRange":[0,239],"inputProps":{}}, ...]}
// Chunks are balanced by total frames (greedy bin-packing), not scene count.
const chunk = Number(process.argv[2]);
if (!Number.isInteger(chunk) || chunk < 0 || chunk > 9) throw new Error('bad chunk');
const here = path.dirname(fileURLToPath(import.meta.url));
const plan = JSON.parse(fs.readFileSync(path.join(here, 'chunks.json'), 'utf8'));
const spec = plan.chunks[chunk];
if (!spec) throw new Error(`chunk ${chunk} not in chunks.json`);
const t0 = Date.now();
const serveUrl = await bundle({entryPoint: path.join(here, 'src/index.ts')});
console.log('bundle_sec', ((Date.now() - t0) / 1000).toFixed(1));
const browser = await openBrowser('chrome');
try {
  const comp = await selectComposition({serveUrl, id: plan.composition,
    inputProps: spec.inputProps ?? {}, puppeteerInstance: browser});
  fs.mkdirSync(path.join(here, 'out'), {recursive: true});
  const t1 = Date.now();
  await renderMedia({composition: comp, serveUrl, codec: 'h264', muted: true,
    outputLocation: path.join(here, `out/chunk-${chunk}.mp4`),
    inputProps: spec.inputProps ?? {}, puppeteerInstance: browser,
    frameRange: spec.frameRange, concurrency: 3,
    imageFormat: 'jpeg', jpegQuality: 95,
    offthreadVideoCacheSizeInBytes: 1024 * 1024 * 1024});
  console.log('render_sec', ((Date.now() - t1) / 1000).toFixed(1));
} finally {
  await browser.close({silent: true});
}
