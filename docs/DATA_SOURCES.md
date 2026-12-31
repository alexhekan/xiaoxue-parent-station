# 字库、字体、图标与音频数据来源说明（v3.0 现行修订版 · 一上至三下）

> 本项目已彻底移除 `feischi/panda-strokes` 与非商业数据集依赖。全部课表与《写字表》/《识字表》均依据 **国家中小学智慧教育平台现行修订版电子教材（根据2022年版课程标准修订）** 附录转录，全部听写组词与提示语均独立编写。

---

## 1. 同步教材字库（`data/curriculum_g1s_g3x.csv` → `src/data/textbook-data.js`）

- **官方依据**：国家中小学智慧教育平台（`basic.smartedu.cn`）统编版《义务教育教科书·语文》（2022 课标修订版，封面标 `国家教材委员会审核通过 2024`）
- **核对状态（如实披露）**：`verified_by = ai-transcribed-from-smartedu-pdf (pending human spot-check)`，日期 `2026-12-31`。人工抽检完成前不标为已人工核对。

| 册次 ID | 册次 | 教材版本 | ISBN | SmartEdu contentId | 课/园地 | 写字表 | 会认字 |
| --- | --- | --- | --- | --- | ---: | ---: | ---: |
| `g1s` | 一年级上册 | 统编版（2024秋修订版） | `978-7-107-38300-7` | `1c73b348-e8b6-47d6-84b0-6dbacbe28268` | 26 | 100 | 6 |
| `g1x` | 一年级下册 | 统编版（2025春修订版） | （电子版未印） | `b87e153f-a64c-451a-aa6c-6ed9ac7d6821` | 36 | 200 | 0 |
| `g2s` | 二年级上册 | 统编版（2025秋修订版） | `978-7-107-39753-0` | `2ce8f153-7bff-4c97-b6db-9aac414fea19` | 35 | 250 | 0 |
| `g2x` | 二年级下册 | 统编版（2026春修订版） | `978-7-107-40602-7` | `0f93b83e-b3c2-4a5d-8acd-ea460ab962d4` | 36 | 250 | 0 |
| `g3s` | 三年级上册 | 统编版（2025秋修订版） | `978-7-107-39754-7` | `837f368e-fd4e-404a-ae3f-342d75bc0227` | 23 | 250 | 0 |
| `g3x` | 三年级下册 | 统编版（2026春修订版） | `978-7-107-40597-6` | `8e107655-5128-451f-84e5-d158725c537b` | 25 | 250 | 0 |
| `g4s`–`g6x` | 四上至六下 | 统编版（待核验） | — | — | 0 | 0 | 0 |

- **合计**：6 / 12 册，**181 课/园地**，**1,300 写字表 + 6 会认字 = 1,306 条记录（去重 1,299 条音频）**。
- **构建脚本（相对路径，可移植）**：
  - `python scripts/generate-clean-csv.py`（引用 `scripts/lexicon_g2x_g3x.py`）
  - `python scripts/build-textbook-data.py`

---

## 2. 楷体字体（`assets/fonts/ParentStationKai-Regular.ttf`）

- 衍生自 `LXGW WenKai GB Lite v1.530`（**SIL OFL 1.1**，已移除保留字体名，原文见 `assets/fonts/OFL-ParentStationKai.txt`）。
- 覆盖 GB2312 一级字表 3,755 字 + 全部 `g1s`–`g3x` 新增二级字（含 `匕叨吆唠猬瞭羿螃鲨鲫`）+ 拼音/界面/数学符号，对全部运行时字库缺失 `0` 字。

---

## 3. 内置普通话听写音频（`assets/audio/*.mp3`）

- 引擎：`sherpa-onnx v2.0.4`（Apache 2.0）+ `vits-melo-tts-zh_en`（MIT）。
- 参数：两段式慢速（`0.80` / `0.78`，停顿 `0.34s`，首尾留白 `0.08s`/`0.40s`），RMS `-16 dBFS`，峰值上限 `-2.0 dBFS`，`22050 Hz` 单声道 `24 kbps` MP3。
- 复现脚本：`scripts/generate-audio.py`。

---

## 4. 本地前端依赖库

| 文件 | 组件与版本 | 许可证 | 用途 |
| --- | --- | --- | --- |
| `assets/vendor/pdf-lib.min.js` | `pdf-lib` `1.17.1` | MIT | 本地生成标准 A4 纵向矢量 PDF |
| `assets/vendor/fontkit.umd.min.js` | `@pdf-lib/fontkit` `1.1.1` | MIT | 解析并子集嵌入本地 TTF 楷体字体 |
| `assets/js/icons.js` | 内联 SVG 图标（Lucide Icons） | ISC（部分 Feather MIT） | 离线图标 |
| `assets/css/styles.css` | 项目自编写样式表 | MIT | 离线样式与小红书安全区适配 |
