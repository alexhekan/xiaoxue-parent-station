# Third-Party Notices & Licenses

All components bundled in **小学生家长减负工作台** permit free redistribution
and commercial use under permissive / open-font licenses (no CC BY-NC-SA or
non-commercial data remains in this repository).

---

## 1. Curriculum Index Reference (`data/curriculum_g1s_g1x_g2s.csv`, `src/data/textbook-data.js`)

- **Reference Source**: `feischi/panda-strokes` (`server/seed/curriculum.json`, 统编版 2016 通行版课序与字表索引)
- **Repository**: https://github.com/feischi/panda-strokes
- **Copyright**: Copyright (c) 2026 feischi
- **License**: **MIT License**
- **Local Authorship**: All dictation phrases, polyphone disambiguation overrides, and context prompts (`phrase` / `prompt`) are independently authored, reviewed, and maintained in `data/curriculum_g1s_g1x_g2s.csv` (verified `2026-12-31`). No original textbook prose, illustrations, scans, or third-party non-commercial datasets are included.

---

## 2. Subset KaiTi Font (`assets/fonts/ParentStationKai-Regular.ttf`)

- **Derived Name**: `ParentStationKai` (renamed in compliance with SIL OFL 1.1 Reserved Font Name conditions; reserved names `霞鹜`, `霞鶩`, `落霞孤鹜`, `落霞孤鶩`, and `LXGW` are removed from font metadata)
- **Upstream Original**: `LXGW WenKai GB Lite` (`v1.530`, https://github.com/lxgw/LxgwWenkaiGB-Lite), derived from `Klee` (https://github.com/fontworks-fonts/Klee)
- **Copyright**:
  - Copyright 2024-2026 LXGW
  - Copyright 2020 The Klee Project Authors
- **License**: **SIL Open Font License, Version 1.1**
- **Full license**: [`assets/fonts/OFL-ParentStationKai.txt`](assets/fonts/OFL-ParentStationKai.txt)

---

## 3. PDF Generation Library (`assets/vendor/pdf-lib.min.js`)

- **Component**: `pdf-lib` (`v1.17.1`)
- **Upstream**: https://github.com/Hopding/pdf-lib
- **Copyright**: Copyright (c) 2019 Andrew Dillon
- **License**: **MIT License**
- **Full license**: [`assets/vendor/pdf-lib-LICENSE.md`](assets/vendor/pdf-lib-LICENSE.md)
- **Local runtime patch**: `src/pdf-exporter.js` wraps `@pdf-lib/fontkit` (`wrapFontkitWithAlignedSubset`) to align odd-length `glyf` buffers to 2-byte boundaries during subset embedding.

---

## 4. Font Subsetting & Parsing Library (`assets/vendor/fontkit.umd.min.js`)

- **Component**: `@pdf-lib/fontkit` (`v1.1.1`)
- **Upstream**: https://github.com/Hopding/fontkit (original: https://github.com/foliojs/fontkit)
- **Copyright**: Copyright (c) 2014-present Devon Govett; Copyright (c) Andrew Dillon
- **License**: **MIT License**
- **Full license**: [`assets/vendor/fontkit-LICENSE.md`](assets/vendor/fontkit-LICENSE.md)

---

## 5. Inline SVG Icons (`assets/js/icons.js`)

- **Component**: Lucide Icons
- **Upstream**: https://github.com/lucide-icons/lucide
- **Copyright**: Copyright (c) 2026 Lucide Icons and Contributors
- **License**: **ISC License** (portions derived from Feather Icons, Copyright (c) 2013-2023 Cole Bemis, **MIT License**)

---

## 6. Offline Mandarin Dictation Audio (`assets/audio/*.mp3`)

- **Synthesis Engine**: `sherpa-onnx` (`v2.0.4`, https://github.com/k2-fsa/sherpa-onnx)
  - Copyright (c) Xiaomi Corporation / Next-gen Kaldi authors
  - License: **Apache License, Version 2.0**
- **Acoustic Model**: `vits-melo-tts-zh_en` (derived from MyShell MeloTTS, https://github.com/myshell-ai/MeloTTS)
  - Copyright (c) 2024 MyShell.ai
  - License: **MIT License**
- **Spoken Text**: Independently authored prompts from `data/curriculum_g1s_g1x_g2s.csv` (MIT License).
- **Full notice**: [`assets/audio/LICENSE.txt`](assets/audio/LICENSE.txt)
- **Reproducibility**: Generated offline via `scripts/generate-audio.py` with no paid API and no Microsoft Edge Read Aloud service.
