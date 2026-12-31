# 字库、字体、图标与音频数据来源说明（v2.2 可商用 MIT 版）

本文件记录「小学生家长减负工作台」使用的全部数据、字体、前端库与音频的来源、版本与许可证。

> 本项目已**彻底移除**对 `miloding/primary-chinese-kb`（CC BY-NC-SA 4.0）及其旧音频的依赖；当前全部代码、独立整理字库与本地合成音频均遵循宽松/开源许可，**无非商业限制**。

---

## 1. 同步教材字库（`data/curriculum_g1s_g1x_g2s.csv` → `src/data/textbook-data.js`）

- **课程与字表索引参考**：`feischi/panda-strokes`（`server/seed/curriculum.json`，https://github.com/feischi/panda-strokes）
  - 许可证：**MIT License**（Copyright (c) 2026 feischi）
  - 教材版次：**统编版（2016 通行版）**
- **听写组词与语境提示**：由本项目独立编写与核对（**未复制任何 CC BY-NC-SA 数据集的 `word_1`、`word_2`、`meaning` 或 `usage_note`**），全部人工核定多音字与轻声读音（例如 `只 zhī` → `一只鸟 / 一只鸟的只`，`本 běn` → `课本 / 课本的本`，`了 le` → `走了 / 走了、好了的了`，`哄 hǒng` → `哄孩子 / 哄孩子的哄`，`扎 zā` → `扎风筝 / 扎风筝的扎`）。
- **核对记录**：源表 `data/curriculum_g1s_g1x_g2s.csv` 中每条记录均保留 `source_ref`、`verified_by`（`project-maintainer (clean-room audit)`）与 `verified_date`（`2026-12-31`）。
- **构建脚本**：`scripts/generate-clean-csv.py` → `scripts/build-textbook-data.py`

### 本轮各册实际覆盖情况

| 册次 ID | 册次名称 | 教材版本 | 状态 | 课/园地数 | 写字表（会写字） | 识字表（会认字） | 说明 |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| `g1s` | 一年级上册 | 统编版（2016通行版） | 已核对 | 27 | 100 | 6 | 全部 26 个有写字表的课/园地（100 字）+ 识字1《天地人》（会认字 6 字）。与 2024 秋新版在部分课序/篇目上存在差异，请以孩子手中教材为准。 |
| `g1x` | 一年级下册 | 统编版（2016通行版） | 已核对 | 29 | 200 | 0 | 写字表全部 200 字，组词独立编写核对。 |
| `g2s` | 二年级上册 | 统编版（2016通行版） | 已核对 | 28 | 250 | 0 | 写字表全部 250 字，组词独立编写核对。 |
| `g2x`–`g6x` | 二下至六下 | 统编版（待核验） | 筹备中 | 0 | 0 | 0 | 未放入未核验占位数据，界面灰显标注「筹备中」。 |

- **合计（已核对册次）**：3 / 12 册，**84 课/园地**，**550 写字表 + 6 会认字 = 556 条记录**（去重后 **552 条独立听写音频**）。

---

## 2. 楷体字体（`assets/fonts/ParentStationKai-Regular.ttf`）

- **衍生名称**：`ParentStationKai`（约 **1.75 MB**，**3,967** 个字形：GB2312 一级字表 3,755 字 + 全部内置字/拼音/UI/数学符号，0 缺失）
- **上游来源**：`LXGW WenKai GB Lite v1.530`（派生自 `Klee`）
- **许可证**：**SIL Open Font License 1.1**（已移除 `霞鹜`/`落霞孤鹜`/`LXGW` 保留名，原文见 `assets/fonts/OFL-ParentStationKai.txt`）

---

## 3. 内置普通话听写音频（`assets/audio/*.mp3`）

- **推理引擎**：`sherpa-onnx v2.0.4`（Apache License 2.0）
- **声学模型**：`vits-melo-tts-zh_en`（源自 MyShell MeloTTS，MIT License）
- **合成文本**：全部来自本项目独立核对的 `data/curriculum_g1s_g1x_g2s.csv`（MIT License）；旧版 CC BY-NC-SA 派生音频已全部删除替换。
- **合成参数**：两段式慢速（词组 `0.80` → `0.34s` 停顿 → `的+单字` `0.78`，首尾留白 `0.08s`/`0.40s`），RMS 归一化 `-16 dBFS`（峰值上限 `-2 dBFS` 防削波），`22050 Hz` 单声道 `24 kbps` MP3。
- **复现脚本**：`scripts/generate-audio.py`

---

## 4. 本地前端依赖库

| 文件 | 组件与版本 | 许可证 | 用途 |
| --- | --- | --- | --- |
| `assets/vendor/pdf-lib.min.js` | `pdf-lib` `1.17.1` | MIT | 本地生成标准 A4 纵向矢量 PDF（含运行时 `glyf` 2 字节对齐补丁） |
| `assets/vendor/fontkit.umd.min.js` | `@pdf-lib/fontkit` `1.1.1` | MIT | 解析并子集嵌入本地 TTF 楷体字体 |
| `assets/js/icons.js` | 内联 SVG 图标（Lucide Icons） | ISC（部分 Feather MIT） | 替代 `unpkg.com/lucide@latest` |
| `assets/css/styles.css` | 项目自编写样式表 | MIT | 替代 `cdn.tailwindcss.com` 与 Google Fonts |
