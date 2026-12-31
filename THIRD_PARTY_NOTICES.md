# Third-Party Notices & Licenses

All components bundled in **小学生家长减负工作台** permit free redistribution
and commercial use under permissive / open-font licenses. Zero non-commercial
data and zero legacy 2016 third-party word lists remain in this repository.

---

## 1. Curriculum Data (`data/curriculum_g1s_g3x.csv`, `src/data/textbook-data.js`)

- **Factual Reference**: 国家中小学智慧教育平台（`basic.smartedu.cn`）统编版《义务教育教科书·语文》（根据2022年版课程标准修订）书末《写字表》/《识字表》：
  - `g1s` 一年级上册（2024秋修订版，ISBN `978-7-107-38300-7`，contentId `1c73b348-e8b6-47d6-84b0-6dbacbe28268`）
  - `g1x` 一年级下册（2025春修订版，contentId `b87e153f-a64c-451a-aa6c-6ed9ac7d6821`）
  - `g2s` 二年级上册（2025秋修订版，ISBN `978-7-107-39753-0`，contentId `2ce8f153-7bff-4c97-b6db-9aac414fea19`）
  - `g2x` 二年级下册（2026春修订版，ISBN `978-7-107-40602-7`，contentId `0f93b83e-b3c2-4a5d-8acd-ea460ab962d4`）
  - `g3s` 三年级上册（2025秋修订版，ISBN `978-7-107-39754-7`，contentId `837f368e-fd4e-404a-ae3f-342d75bc0227`）
  - `g3x` 三年级下册（2026春修订版，ISBN `978-7-107-40597-6`，contentId `8e107655-5128-451f-84e5-d158725c537b`）
- **Original Authorship**: All dictation phrases, polyphone disambiguation overrides, and context prompts (`phrase` / `prompt`) are 100% independently authored for this project under **MIT License**.
- **Verification Status**: `ai-transcribed-from-smartedu-pdf (pending human spot-check)` (`2026-12-31`).
- **Exclusions**: Textbook prose, illustrations, page scans, official recordings, legacy 2016 third-party word lists, and non-commercial datasets are NOT included.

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
- **Spoken Text**: 100% independently authored prompts from `data/curriculum_g1s_g3x.csv` (MIT License).
- **Full notice**: [`assets/audio/LICENSE.txt`](assets/audio/LICENSE.txt)
- **Reproducibility**: Generated offline via `scripts/generate-audio.py` with no paid API and no Microsoft Edge Read Aloud service.
