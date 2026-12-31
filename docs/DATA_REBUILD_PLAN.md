# 独立可商用字库重建方案（Clean-Room Plan）

## 背景与合规原则
当前仓库 `src/data/textbook-data.js` 及据此生成的组词音频（`assets/audio/*.mp3`）整理自开源知识库 `miloding/primary-chinese-kb`（`V1.4_20261204`），适用 **CC BY-NC-SA 4.0**（署名-非商业性使用-相同方式共享）。

- **当前允许范围**：免费、非商业公益分享与内部评审复核（必须保留署名与许可证声明）。
- **禁止行为**：**不得**将现有 CC BY-NC-SA 数据改格式、换变量名或删署名后当作可商用数据发布。
- **公开发布及后续合规变现前置条件**：独立从官方教材附录重新录入并自编组词，完全替换 `src/data/textbook-data.js` 并重新运行 `scripts/generate-audio.py` 生成音频。

---

## 独立重建流程（Clean-Room 步骤）

1. **依据来源（只参考客观课标事实，不复制第三方整理表或课文正文）**
   - 教育部「国家中小学智慧教育平台」公开发布的统编版小学语文电子教材书末附录：
     - 《识字表》（会认字）
     - 《写字表》（会写字）
     - 《词语表》（如适用）
   - 同步核对纸质实体教材，标明具体版次（如：2024 年秋季修订新版 / 2025 年春季修订版）。

2. **独立录入与自编组词**
   - 使用模板 [`scripts/templates/independent_curriculum_template.csv`](../scripts/templates/independent_curriculum_template.csv)。
   - **严禁参考或复制** `miloding/primary-chinese-kb` 的 `word_1`、`word_2`、`meaning`、`usage_note` 字段。
   - 每个汉字的 `phrase` 与 `prompt` 由项目维护者独立编写，优先保证：
     - 低年级孩子耳熟能详（例如 `只 zhī` → `一只鸟 / 一只鸟的只`）。
     - 多音字、轻声字的读音与本课严格一致。
     - 句末语气词/量词用自然短语呈现（如 `好吗 / 好吗的吗`、`一棵树 / 一棵树的棵`）。
   - 记录核对人（`verified_by`）与核对日期（`verified_date`）。

3. **双人交叉核验（建议）**
   - 核对课次数量、每课汉字顺序、拼音声调（尤其 `ü`/`u`、轻声、多音字）、`会认字` vs `会写字` 分类。
   - 跑自动化校验脚本确认无空字段、无重字漏字、无 `char not in phrase`。

4. **替换与重新生成音频**
   - 用独立核验后的 CSV 生成全新的 `src/data/textbook-data.js`。
   - **清空**旧的 `assets/audio/c_*.mp3`，使用开源 MIT/Apache-2.0 栈（`sherpa-onnx` + `vits-melo-tts-zh_en`）运行 `scripts/generate-audio.py` 重新离线合成全部音频。
   - 同步更新 `LICENSE`、`THIRD_PARTY_NOTICES.md`、`index.html` 页脚/帮助弹窗及 `docs/DATA_SOURCES.md`，移除 `primary-chinese-kb` 的 CC BY-NC-SA 4.0 声明。

5. **打包验证**
   - 运行 `npm test` + `scripts/package-release.py`（检查压缩包与未压缩总大小均 < 10,000,000 字节）。
   - 执行 PDF 全页渲染与双端离线 E2E 实测。

---

## 分阶段推进优先级

| 阶段 | 册次 | 目标 | 预估工作量 |
| --- | --- | --- | --- |
| P0 | 一上 (`g1s`)、一下 (`g1x`)、二上 (`g2s`) | 写字表独立录入 550 字 + 自编组词 + 双人核对 | 约 1~2 天 |
| P1 | 二下 (`g2x`)、三上 (`g3s`)、三下 (`g3x`) | 写字表独立录入 + 核对 2024/2025 新版差异 | 约 2~3 天 |
| P2 | 四上–六下 (`g4s`–`g6x`) | 逐册补齐写字表，按需补齐会认字表可选模式 | 逐册迭代 |

> 注：本轮优先解决 PDF 缺字、听写防泄题与试听卡死、离线包 < 10 MB 和音频质量问题，**保留现有来源署名及 CC BY-NC-SA 4.0 声明不变**；待本方案完成独立录入核对后再执行整体替换。
