# Third-Party Notices & Licenses

This file lists all third-party data, fonts, libraries, icons, and audio tools
bundled with or used to build **小学生家长减负工作台**.

Note the distinction between:
- **Project source code**: MIT License (see [`LICENSE`](LICENSE))
- **Current built-in textbook data (`src/data/textbook-data.js`)**: **CC BY-NC-SA 4.0** (non-commercial, ShareAlike)

---

## 1. Built-in Textbook Character & Phrase Data (Non-Commercial)

- **Source**: 吉娜教育 / Milo Ding：《小学语文识字与写字知识库》（`primary-chinese-kb`）
- **Repository**: https://github.com/miloding/primary-chinese-kb
- **Version**: `V1.4_20261204`
- **License**: **CC BY-NC-SA 4.0** (Attribution-NonCommercial-ShareAlike 4.0 International)
- **Full license & notice**: [`assets/data/LICENSE-DATA.txt`](assets/data/LICENSE-DATA.txt), [`assets/data/NOTICE-miloding.md`](assets/data/NOTICE-miloding.md)
- **Scope**: Applies to `src/data/textbook-data.js`, `assets/audio/manifest.json`, and the phrase text read in `assets/audio/*.mp3`. Does NOT cover original textbook prose, illustrations, or scans.
- **Commercial release requirement**: Must be replaced with an independently compiled dataset before any commercial monetization (see [`docs/DATA_REBUILD_PLAN.md`](docs/DATA_REBUILD_PLAN.md)).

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
- **Local patch**: `src/pdf-exporter.js` wraps `@pdf-lib/fontkit` at runtime (`wrapFontkitWithAlignedSubset`) to align odd-length `glyf` buffers to 2-byte boundaries during subset embedding.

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

Full ISC Notice:
> Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.
> THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS.

---

## 6. Offline Mandarin Dictation Audio (`assets/audio/*.mp3`)

- **Synthesis Engine**: `sherpa-onnx` (`v2.0.4`, https://github.com/k2-fsa/sherpa-onnx)
  - Copyright (c) Xiaomi Corporation / Next-gen Kaldi authors
  - License: **Apache License, Version 2.0**
- **Acoustic Model**: `vits-melo-tts-zh_en` (derived from MyShell MeloTTS, https://github.com/myshell-ai/MeloTTS)
  - Copyright (c) 2024 MyShell.ai
  - License: **MIT License**
- **Full notice**: [`assets/audio/LICENSE.txt`](assets/audio/LICENSE.txt)
- **Reproducibility**: Synthesized locally offline via `scripts/generate-audio.py` with no paid API and no Microsoft Edge Read Aloud service.
