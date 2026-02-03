import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const srcJsonPath = resolve('src/tokens.json');
const outDir = resolve('dist');
await mkdir(outDir, { recursive: true });

const raw = await readFile(srcJsonPath, 'utf8');
const json = JSON.parse(raw);

const toKebab = (input) =>
  input
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .replace(/_/g, '-')
    .toLowerCase();

const refToVar = (ref) => {
  const path = ref.split('.').map(toKebab).join('-');
  return `var(--${path})`;
};

const formatValue = (value, type) => {
  if (typeof value === 'string') {
    const replaced = value.replace(/\{([^}]+)\}/g, (_, ref) => refToVar(ref));
    if (type === 'string') {
      const escaped = replaced.replace(/"/g, '\\"');
      return `"${escaped}"`;
    }
    return replaced;
  }
  return String(value);
};

const lines = [];

const walk = (node, path = []) => {
  if (!node || typeof node !== 'object') return;

  const isToken = 'value' in node && 'type' in node;
  if (isToken) {
    const name = path.map(toKebab).join('-');
    const value = formatValue(node.value, node.type);
    lines.push(`  --${name}: ${value};`);
    return;
  }

  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    walk(value, [...path, key]);
  }
};

walk(json);
lines.sort();

const css = `:root\n{\n${lines.join('\n')}\n}\n`;

await writeFile(resolve('src/tokens.css'), css);
await writeFile(resolve(outDir, 'tokens.json'), raw);
await writeFile(resolve(outDir, 'tokens.css'), css);

console.log('Tokens built → dist/tokens.json, dist/tokens.css');
