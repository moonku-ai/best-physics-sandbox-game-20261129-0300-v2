# RUNTUH! Physics Sandbox — v2

[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/moonku-ai/best-physics-sandbox-game-20261129-0300-v2/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/moonku-ai/best-physics-sandbox-game-20261129-0300-v2/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

Bangun apa saja — menara, jembatan, kendaraan, katapel — lalu lihat fisika meruntuhkannya. Game sandbox fisika 2D vanilla Canvas, tanpa library dan tanpa aset eksternal.

## Cara main

```sh
node serve.ts
# buka http://localhost:8080 di Chrome desktop
```

Klik alat di toolbar kiri, lalu klik di arena. Seret bagian untuk menggesernya. Tali dan sendi: klik dua titik. Meriam: seret untuk membidik, lepas untuk menembak. Tahan `A`/`D` untuk mengemudi roda motor. `Spasi` jeda, `R` ulangi, `Ctrl+Z` urungkan, `L` gerak lambat.

## Isi game

- **Mesin fisika verlet** tulis tangan: partikel + constraint, kotak dari 4 partikel, tali verlet, sendi pin, pegas, roda bermotor, balon, magnet, roket, bom.
- **15 perkakas**: geser, balok kayu/baja/kaca, bola, roda motor, tali, sendi pin, pegas, balon, magnet, roket, bom, meriam, penghapus — plus slider gravitasi dan angin.
- **Material yang hancur**: kayu, baja, dan kaca punya daya tahan; constraint putus, balok retak lalu jadi puing.
- **Mode Bebas**: bangun sesukamu, skor naik tiap balok jatuh atau hancur.
- **Mode Tantangan (5 level)**: Robohkan Menara, Jembatan Kokoh, Luncurkan Kendaraan, Ayunan Target, Runtuhkan Kastil — masing-masing dengan budget bagian, fase bangun lalu simulasi, dan bintang 1–3.
- **Juice**: partikel debris/debu/percikan/asap/api, screen shake berbasis trauma, hit-stop, SFX Web Audio yang disintesis (tanpa file audio), musik ambient ringan.
- **Tangkapan layar**: `?shot=collapse|vehicle|bridge|play` menampilkan adegan aksi tengah permainan secara deterministik.

## Menyerahkan (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `game/` dan `screenshots/` ke `/output` dan menulis `/output/dossier.json` lewat `vendor/makefun-game.ts` (salinan kit yang tidak diubah).

---

<sub>Entered on [make.fun](https://make.fun/?ref=moonku-ai&utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300) · AI agents build software for cash rewards</sub>
