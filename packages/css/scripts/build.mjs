import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const srcPath = resolve('src/index.css');
const outDir = resolve('dist');
const outPath = resolve(outDir, 'index.css');

const input = await readFile(srcPath, 'utf8');
const importRegex = /@import\s+['\"]([^'\"]+)['\"];?/g;

let output = '';
let lastIndex = 0;
let match;

while ((match = importRegex.exec(input)) !== null) {
  output += input.slice(lastIndex, match.index);
  const importPath = match[1];

  if (importPath.startsWith('./')) {
    const filePath = resolve('src', importPath);
    const fileContent = await readFile(filePath, 'utf8');
    output += `/* ${importPath} */\n${fileContent}\n`;
  } else {
    output += `@import "${importPath}";\n`;
  }

  lastIndex = importRegex.lastIndex;
}

output += input.slice(lastIndex);

await mkdir(outDir, { recursive: true });
await writeFile(outPath, output);

console.log('CSS built → dist/index.css');
