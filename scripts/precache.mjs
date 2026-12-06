import { randomUUID } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export function precachePaths(files) {
  return files.filter((path) => path !== 'sw.js' && path !== 'precache.json').sort();
}

async function filesUnder(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const relative = prefix + entry.name;
    return entry.isDirectory() ? filesUnder(join(directory, entry.name), relative + '/') : relative;
  }))).flat();
}

export function offlineShell() {
  return {
    name: 'reflex-offline-shell',
    apply: 'build',
    async writeBundle({ dir }) {
      const manifest = precachePaths(await filesUnder(dir));
      const worker = join(dir, 'sw.js');
      const source = await readFile(worker, 'utf8');
      await writeFile(join(dir, 'precache.json'), JSON.stringify(manifest) + '\n');
      await writeFile(worker, source.replace('__REFLEX_BUILD_VERSION__', randomUUID()));
    },
  };
}
