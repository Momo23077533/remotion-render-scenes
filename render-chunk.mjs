import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'fs';
const chunk = Number(process.argv[2]);
if (!Number.isInteger(chunk) || chunk < 0 || chunk > 9) throw new Error('bad chunk');
const FRAMES_PER_CHUNK = 240; // 10s at 24fps; 6 chunks = 60s test
const t0 = Date.now();
const serveUrl = await bundle({entryPoint: new URL('./src/index.ts', import.meta.url).pathname});
console.log('bundle_sec', ((Date.now()-t0)/1000).toFixed(1));
const browser = await openBrowser('chrome');
const comp = await selectComposition({serveUrl, id:'Test', puppeteerInstance: browser});
fs.mkdirSync('out', {recursive:true});
const t1 = Date.now();
await renderMedia({composition: comp, serveUrl, codec:'h264',
  outputLocation: `out/chunk-${chunk}.mp4`, puppeteerInstance: browser,
  frameRange: [chunk*FRAMES_PER_CHUNK, (chunk+1)*FRAMES_PER_CHUNK-1],
  concurrency: 3, imageFormat:'jpeg', jpegQuality: 95,
  offthreadVideoCacheSizeInBytes: 1024*1024*1024,
  forSeamlessAacConcatenation: true});
console.log('render_sec', ((Date.now()-t1)/1000).toFixed(1));
await browser.close({silent:true});
