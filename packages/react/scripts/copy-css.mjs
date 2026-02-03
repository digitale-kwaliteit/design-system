import { mkdir, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const outDir = resolve('dist');
await mkdir(outDir, { recursive: true });

const sourceCss = resolve('../css/dist/index.css');
const targetCss = resolve('dist/styles.css');

await copyFile(sourceCss, targetCss);

console.log('Copied CSS → dist/styles.css');
