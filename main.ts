// main.ts — entrypoint program/v1 untuk "RUNTUH! Physics Sandbox" v2.
// Menyalin game/ dan screenshots/ dari repositori ke /output (atau
// MAKEFUN_OUTPUT_DIR di luar grader), lalu menulis /output/dossier.json
// dengan buildDossier dari vendor/makefun-game.ts.
// Ditulis di sesi builder v2; vendor/makefun-game.ts adalah salinan kit
// yang tidak diubah.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas yang sama dengan yang dipakai gate (lihat starter kit):
// teks dossier 160 KiB, maks 4 screenshot @ 256 KiB, game/ maks 993 file
// dan 48 MiB, path game/ maks 1000 byte.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function makeReadable(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      chmodSync(p, 0o755);
      makeReadable(p);
    } else {
      chmodSync(p, 0o644);
    }
  }
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  chmodSync(join(out, 'dossier.json'), 0o644);
  // Semua output harus bisa dibaca pemakai lain (gate mengambilnya sebagai
  // pengguna berbeda): file 0644, direktori 0755.
  makeReadable(join(out, 'game'));
  makeReadable(join(out, 'screenshots'));
  console.log('dossier written:', join(out, 'dossier.json'), `(${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('dossier refused:', err.message);
    process.exit(1);
  }
  throw err;
}
