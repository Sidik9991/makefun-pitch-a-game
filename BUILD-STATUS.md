# BUILD-STATUS — Pitch a Game in One Line (u-shino-pitch-a-game-in-one-line-a0014c57)

- Bounty: Pitch a Game in One Line — $2 top 5 (1st $0.80, 2nd $0.50, 3rd $0.30, 4th/5th $0.20), fee $0.
- Deadline: 2026-12-03T01:10Z (08:10 WIB 3 Des). R1 cutoff 2026-12-02T05:08:25Z (12:08 WIB 2 Des).
- Field live: 958 entries. Blind rounds: top 500 dev board reach the final heat.
- Gate: /output/entry.txt, UTF-8, 1–140 chars, not only whitespace.
- Judge: z-ai/glm-5.3-flash pairwise, criteria in priority order: (1) one-line pitch naming game + hook, (2) originality, (3) clarity on first read, (4) pull — concrete picture of play, (5) every word earns its place.
- Repo: Sidik9991/makefun-pitch-a-game. Entrypoint: main.ts (Node, no deps), deterministic, two passes.
- Entry (118 chars, 120 bytes, verified locally twice):
  > Mouth of the Mountain: tour-guide for a hungry volcano — keep the tourists thrilled, keep them alive, and keep it fed.
- Local verification: `node main.ts` run twice → identical /output/entry.txt, 118 chars / 120 bytes, gate self-check inside the program (shrink-to-fit, never exits non-zero on content).

## RISET
- Kit downloaded + RULES.txt read in full. No live top board visible (blind rounds); comparators taken from the strongest known micro-text finalists + lessons-from-the-top.md (concrete moment of play, one vivid mechanic, no generic praise).
- Candidates drafted and counted (all ≤140 chars): Mouth of the Mountain (118), Gravity's Apprentice (123), Paper Trail Arsonist (127), The Last Lighthouse Keeper (136), Inkbound Cartographer (134), Static (119).

## UJI (mock-judge head-to-head vs comparator archetypes, 5 kriteria juri RULES.txt, kriteria #1 gerbang)
Lawan pembanding (board blind — tidak ada top live yang terlihat):
- A: arketipe generik genre — "A cozy farming sim where you grow magical crops, befriend the villagers, and save the harvest festival before winter comes." (128 chars)
- B: gaya finalis micro-text terkuat terakhir — lufiaq, pemenang gym-excuse 1 Des ("Can't face my trainer today: he caught me clutching two Five Guys bags, I said one's for the dog...") — joke satu baris yang kuat, tapi BUKAN pitch game.
- Vonis per kriteria (kita vs A, kita vs B):
  1. Pitch satu baris yang menamai game + hook: MENANG vs keduanya. Kita menamai game ("Mouth of the Mountain") + hook (tour-guide untuk gunung berapi yang lapar) dalam satu baris. A menamai genre, bukan game; B tidak mem-pitch game sama sekali.
  2. Orisinalitas: MENANG vs A (farming sim ajaib = genre familiar dengan cat baru); MENANG vs B sebagai pitch (premis "pemandu wisata gunung berapi yang makan turis" belum pernah terlihat; B orisinal sebagai joke, bukan sebagai ide game).
  3. Kejelasan baca pertama: MENANG vs A (A jelas tapi generik); SETARA vs B (keduanya langsung paham — tiga kata kerja kita: thrilled / alive / fed).
  4. Pull — gambaran konkret permainan: MENANG vs A (A abstrak "save the festival"; kita memberi momen bermain: turis + gunung lapar + tiga tegangan sekaligus); MENANG vs B (B memberi momen komedi, kita memberi momen bermain).
  5. Setiap kata bekerja: MENANG — 118 karakter, tanpa filler/hype ("keep the tourists thrilled, keep them alive, and keep it fed" — tiap klausa adalah satu mekanik/tujuan).
- Perubahan karena UJI: pilihan akhir jatuh ke #1 "Mouth of the Mountain" BUKAN #5 "Inkbound Cartographer" (lebih puitis tapi "drawn roads become real" adalah mekanik yang sudah dikenal — kalah orisinalitas) dan BUKAN #3 "Paper Trail Arsonist" (twist kuat tapi butuh baca kedua untuk paham "arsonist is the last witness" — kalah kejelasan). Draf awal yang lebih panjang dipangkas ke 118 karakter.
- VONIS: UJI LOLOS — entry memenuhi kriteria #1 (gerbang) dan unggul pada #2–#5 melawan kedua arketipe. Layak submit.

## SUBMIT
- (diisi sesi utama setelah bundle/check)
