import { cp, mkdir, readdir, readFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const entryFiles = ['index.html', 'mcu.html', 'manifest.webmanifest', 'icon.svg', 'sw.js', 'src'];

for (const entry of await readdir(new URL('src/', root))) {
    if (entry.endsWith('.mjs')) {
        execFileSync(process.execPath, ['--check', fileURLToPath(new URL('src/' + entry, root))]);
    }
}
execFileSync(process.execPath, ['--check', fileURLToPath(new URL('sw.js', root))]);
JSON.parse(await readFile(new URL('manifest.webmanifest', root), 'utf8'));

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of entryFiles) {
    await cp(new URL(entry, root), new URL(entry, output), { recursive: true });
}
console.log('Static build ready: frontend/dist');
