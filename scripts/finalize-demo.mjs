import { cp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const source = new URL('../dist/demo-build/index.html', import.meta.url);
const target = new URL('../dist/demo.html', import.meta.url);
const tempDirectory = new URL('../dist/demo-build/', import.meta.url);

if (!existsSync(source)) {
  throw new Error('Expected Astro demo build output was not found.');
}

await cp(source, target);
await rm(tempDirectory, { recursive: true, force: true });

console.log('Created dist/demo.html and removed temporary /demo-build/ route.');
