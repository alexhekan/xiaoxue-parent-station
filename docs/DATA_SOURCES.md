# 字库、字体、图标与音频数据来源说明

本文件记录「小学生家长减负工作台」使用的全部数据、字体、前端库与音频的来源、版本、许可证及需人工复核的条目。

> 本项目代码采用 MIT License；**改编的同步教材字库数据单独遵循 CC BY-NC-SA 4.0**（署名-非商业性使用-相同方式共享），详见 [`assets/data/LICENSE-DATA.txt`](../assets/data/LICENSE-DATA.txt)。

---

## 1. 同步教材字库（`src/data/textbook-data.js`）

### 数据来源与版本
- **上游数据集**：吉娜教育 / Milo Ding：《小学语文识字与写字知识库》（`primary-chinese-kb`）
  - 仓库地址：https://github.com/miloding/primary-chinese-kb
  - 数据版本：`V1.4_20261204`
  - 许可证：**CC BY-NC-SA 4.0**（见 `assets/data/LICENSE-DATA.txt` 与 `assets/data/NOTICE-miloding.md`）
  - 边界声明：不含教材原文、整页扫描件、插图、页码或原版音频。
- **构建脚本**：`scripts/build-textbook-data.py`
  - 优先选用 `word_1_target_pronunciation === pronunciation`（否则 `word_2`）的组词作为听写语境提示，以尽量避免多音字和轻声混淆（例如区分 `子 zǐ` 与轻声 `句子 zi`、`知识 shi` 与 `学识 shí`）。

### 本轮各册实际覆盖情况

| 册次 ID | 册次名称 | 教材版本 | 状态 | 课/园地数 | 写字表（会写字） | 识字表（会认字） | 说明 |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| `g1s` | 一年级上册 | 统编版（2024年秋季修订新版） | 已核对 | 26 | 100 | 6 | 收录全部 25 个有写字表的课/园地（100 字）+ 识字1《天地人》（会认字 6 字，单独标注）；已按 2024 新版课序（如《日月山川》《对韵歌》《两件宝》）区分于 2016 版。 |
| `g1x` | 一年级下册 | 统编版（2025年春季修订版） | 已核对 | 36 | 200 | 0 | 收录写字表全部 200 字，暂未导入全册识字表（419 字）。 |
| `g2s` | 二年级上册 | 统编版（2025年秋季修订版） | 已核对 | 35 | 250 | 0 | 收录写字表全部 250 字，暂未导入全册识字表（482 字）。 |
| `g2x`–`g6x` | 二下至六下 | 统编版（待核验） | 筹备中 | 0 | 0 | 0 | 当前未录入任何未核验占位数据，界面显示「筹备中」。 |

- **合计（已核对册次）**：3 / 12 册，97 课/园地，550 个写字表字次 + 6 个识字表字次（去重后共 552 条独立听写音频）。

### 需人工复核的条目清单
以下 5 条来自二年级上册（`g2s`）写字表，因原上游库刻意不给轻声语气词/量词硬凑双字词，`word_1` 留空；本工作台补充了适龄语境提示词用于听写辨音，请家长/复核人核对：

| 条目 ID | 课次 | 汉字 | 拼音 | 补充组词/语境提示 | 原说明 |
| --- | --- | --- | --- | --- | --- |
| `2A-W-0068` | 第4课《彩虹》 | 吗 | `ma` | 好吗 / 是吗、好吗的吗 | 句末疑问助词，读轻声 |
| `2A-W-0073` | 第4课《彩虹》 | 啊 | `a` | 真好啊 / 真好啊的啊 | 句末感叹语气词，读轻声 |
| `2A-W-0135` | 第11课《坐井观天》 | 呀 | `ya` | 快呀 / 快呀的呀 | 句末感叹语气词，读轻声 |
| `2A-W-0150` | 第13课《我要的是葫芦》 | 棵 | `kē` | 一棵树 / 一棵树的棵 | 植物量词 |
| `2A-W-0156` | 第13课《我要的是葫芦》 | 吧 | `ba` | 走吧 / 走吧、好吧的吧 | 句末商量语气词，读轻声 |

此外：
- 若孩子学校仍使用 2016/旧版统编教材，课序和部分课文（如一上《日月水火》→《日月山川》、新增《两件宝》）会有差异，请以孩子手中实际教材书末《写字表》为准。
- 后续待办：补齐 `g1s`/`g1x`/`g2s` 的识字表可选模式，并按 `g2x` → `g3s` → `g3x` → `g4s`–`g6x` 顺序逐步核对补全。

---

## 2. 楷体字体（`assets/fonts/`）

- **衍生字体名称**：`ParentStationKai`（`assets/fonts/ParentStationKai-Regular.ttf`，约 **1.75 MB**）
- **子集化与命名合规**：由 `scripts/build-subset-font.py` 基于 `LXGW WenKai GB Lite v1.530` 生成，包含 **3,967** 个字符（GB2312 一级字表 3,755 字 + 全部内置字/拼音/界面与数学符号）。依据 SIL OFL 1.1 保留字体名称（RFN）条款，已将字体元数据名称改为 `ParentStationKai`，不包含 `霞鹜` / `落霞孤鹜` / `LXGW` 等保留字样。
- **上游来源**：https://github.com/lxgw/LxgwWenkaiGB-Lite/releases/tag/v1.530（派生自 Klee）
- **许可证**：SIL Open Font License 1.1，原文见 `assets/fonts/OFL-ParentStationKai.txt`。
- **用途**：网页 `.kaiti-font` 与本地 A4 PDF 导出共用同一份子集字体；导出前自动校验 `src/data/font-charset.js`，遇到未收录的生僻字会明确报错提示，绝不静默缺字。
- **PDF 嵌入修复**：`src/pdf-exporter.js` 内置运行时补丁，修复 `@pdf-lib/fontkit v1.1.1` 在 `subset: true` 且 `indexToLocFormat=0` 时未将奇数长度 `glyf` 数据补齐 2 字节对齐导致 Poppler/PDFium 缺字的 bug。

---

## 3. 内置普通话听写音频（`assets/audio/`）

- **推理引擎**：`sherpa-onnx` `v2.0.4`（https://github.com/k2-fsa/sherpa-onnx）— **Apache License 2.0**
- **声学模型**：`vits-melo-tts-zh_en`（源自 MyShell MeloTTS）— **MIT License**
  - 模型下载来源：https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
  - 上游项目：https://github.com/myshell-ai/MeloTTS
- **生成参数**：本地离线两段式合成（词组 `speed=0.80` → `0.34s` 停顿 → `的+单字` `speed=0.78`，首尾留白 `0.08s`/`0.40s`），RMS 归一化至 `-16 dBFS`（峰值上限 `-2 dBFS` 防削波），`ffmpeg` 转码为 `22050 Hz`、单声道、`24 kbps` MP3；已将一年级上册 `只 zhī` 提示从「只身的只」改为「一只鸟的只」。
- **复现脚本**：`scripts/generate-audio.py`
- **许可证记录**：`assets/audio/LICENSE.txt`（注意：组词文本当前仍源自 CC BY-NC-SA 4.0 数据集，商用前须按 `docs/DATA_REBUILD_PLAN.md` 替换并重新合成）。
- **已知局限**：`vits-melo-tts-zh_en` 为开源轻量中文 TTS，个别多音字/轻声语气词的语调可能与真人教师略有差异；欢迎复核反馈需要调整 `prompt` 的条目。

---

## 4. 本地前端依赖库（`assets/vendor/` & `assets/js/icons.js`）

| 文件 | 组件与版本 | 许可证 | 用途 |
| --- | --- | --- | --- |
| `assets/vendor/pdf-lib.min.js` | `pdf-lib` `1.17.1` | MIT（`pdf-lib-LICENSE.md`） | 浏览器本地生成标准 A4 纵向矢量 PDF |
| `assets/vendor/fontkit.umd.min.js` | `@pdf-lib/fontkit` `1.1.1` | MIT（`fontkit-LICENSE.md`） | 解析并子集嵌入本地 TTF 楷体字体 |
| `assets/js/icons.js` | 内联 SVG 图标（Lucide Icons） | **ISC**（部分派生自 Feather MIT） | 替代 `unpkg.com/lucide@latest` |
| `assets/css/styles.css` | 项目自编写本地样式表 | MIT | 替代 `cdn.tailwindcss.com` 与 Google Fonts |
