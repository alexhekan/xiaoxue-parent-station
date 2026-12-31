#!/usr/bin/env python3
"""
Build src/data/textbook-data.js and audio manifest from verified CSV tables.

Data source attribution (CC BY-NC-SA 4.0):
  吉娜教育 / Milo Ding：小学语文识字与写字知识库 (primary-chinese-kb)
  https://github.com/miloding/primary-chinese-kb
  See assets/data/LICENSE-DATA.txt and assets/data/NOTICE-miloding.md.
"""
import csv
import hashlib
import json
import pathlib
from collections import OrderedDict

REF_DIR = pathlib.Path(
    r"C:\Users\hekan\.gemini\antigravity\brain\08f742f1-1cdf-436c-91f7-71055a21dd63\scratch\curriculum_ref"
)
REPO_DIR = pathlib.Path(
    r"C:\Users\hekan\.gemini\antigravity\scratch\xiaoxue-parent-station"
)

# Careful, kid-friendly prompts for the 5 particles/classifiers in 2A where
# miloding intentionally leaves word_1 empty so no fake 2-char word is invented.
CURATED_FALLBACK_PHRASES = {
    ("吗", "ma"): ("好吗", "是吗、好吗的吗", "句末疑问助词，读轻声"),
    ("啊", "a"): ("真好啊", "真好啊的啊", "句末感叹语气词，读轻声"),
    ("呀", "ya"): ("快呀", "快呀的呀", "句末感叹语气词，读轻声"),
    ("棵", "kē"): ("一棵树", "一棵树的棵", "植物量词"),
    ("吧", "ba"): ("走吧", "走吧、好吧的吧", "句末商量语气词，读轻声"),
}

# Kid-friendly prompt overrides for clarity in dictation
PROMPT_OVERRIDES = {
    ("只", "zhī"): ("一只鸟", "一只鸟的只"),
    ("本", "běn"): ("课本", "课本的本"),
}


def pick_phrase(row):
    char = row["character"].strip()
    py = row["pronunciation"].strip()
    if (char, py) in PROMPT_OVERRIDES:
        ph, pr = PROMPT_OVERRIDES[(char, py)]
        return ph, pr, False
    w1 = row["word_1"].strip()
    w1_tp = row["word_1_target_pronunciation"].strip()
    w2 = row["word_2"].strip()
    w2_tp = row["word_2_target_pronunciation"].strip()

    # Prefer a compound word whose target pronunciation matches the lesson
    # pronunciation exactly (avoids neutral-tone confusion like 句子 zi vs 子 zǐ).
    if w1 and char in w1 and w1_tp == py:
        return w1, f"{w1}的{char}", False
    if w2 and char in w2 and w2_tp == py:
        return w2, f"{w2}的{char}", False
    if w1 and char in w1:
        return w1, f"{w1}的{char}", False
    if w2 and char in w2:
        return w2, f"{w2}的{char}", False

    key = (char, py)
    if key in CURATED_FALLBACK_PHRASES:
        phrase, prompt, _note = CURATED_FALLBACK_PHRASES[key]
        return phrase, prompt, True

    raise ValueError(f"Missing phrase for {row['entry_id']}: {char} ({py})")


def audio_slug(char, py, prompt):
    h = hashlib.sha1(f"{char}|{py}|{prompt}".encode("utf-8")).hexdigest()[:10]
    return f"c_{h}"


def load_lessons(csv_path, category, lesson_filter=None):
    groups = OrderedDict()
    curated_items = []
    with csv_path.open("r", encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            lid = row["lesson_id"].strip()
            if lesson_filter and lid not in lesson_filter:
                continue
            unit = row["unit"].strip()
            lesson_name = row["lesson"].strip()
            lesson_title = row["lesson_title"].strip()
            full_title = (
                lesson_title
                if lesson_name == lesson_title
                else f"{lesson_name}：{lesson_title}"
            )
            key = lid
            if key not in groups:
                groups[key] = {
                    "id": f"{lid}-{'R' if category == '会认字' else 'W'}",
                    "unit": f"第{unit}单元",
                    "title": f"{full_title}（{category}）",
                    "lessonTitle": full_title,
                    "category": category,
                    "items": [],
                }
            char = row["character"].strip()
            py = row["pronunciation"].strip()
            phrase, prompt, is_curated = pick_phrase(row)
            slug = audio_slug(char, py, prompt)
            item = {
                "char": char,
                "pinyin": py,
                "phrase": phrase,
                "prompt": prompt,
                "audio": f"assets/audio/{slug}.mp3",
            }
            if is_curated:
                item["phraseNote"] = CURATED_FALLBACK_PHRASES[(char, py)][2]
                curated_items.append((row["entry_id"], char, py, phrase, prompt))
            groups[key]["items"].append(item)
    return list(groups.values()), curated_items


def main():
    g1s_r, c1 = load_lessons(
        REF_DIR / "recognition_1A.csv", "会认字", lesson_filter={"1A-L01"}
    )
    g1s_w, c2 = load_lessons(REF_DIR / "writing_1A.csv", "会写字")
    g1x_w, c3 = load_lessons(REF_DIR / "writing_1B.csv", "会写字")
    g2s_w, c4 = load_lessons(REF_DIR / "writing_2A.csv", "会写字")

    # Insert 识字1 (会认字) before 识字2 in g1s
    g1s_lessons = g1s_r + g1s_w

    source_short = "国家中小学智慧教育平台统编版教材目录（经 primary-chinese-kb V1.4_20261204 核对整理）"

    volumes = [
        {
            "id": "g1s",
            "label": "一年级上册",
            "edition": "统编版（2024年秋季修订新版）",
            "status": "verified",
            "writingCount": sum(len(l["items"]) for l in g1s_w),
            "recognitionCount": sum(len(l["items"]) for l in g1s_r),
            "lessonCount": len(g1s_lessons),
            "charTypeSummary": "写字表 100 字（25 课/园地）+ 识字1 会认字 6 字",
            "source": source_short,
            "editionNote": "2024新版已调整课序（如《日月山川》《对韵歌》《两件宝》），与2016版不同。",
            "lessons": g1s_lessons,
        },
        {
            "id": "g1x",
            "label": "一年级下册",
            "edition": "统编版（2025年春季修订版）",
            "status": "verified",
            "writingCount": sum(len(l["items"]) for l in g1x_w),
            "recognitionCount": 0,
            "lessonCount": len(g1x_w),
            "charTypeSummary": "写字表 200 字（36 课/园地）",
            "source": source_short,
            "editionNote": "仅收录写字表（会写字）；与早期2016版可能存在个别课次差异。",
            "lessons": g1x_w,
        },
        {
            "id": "g2s",
            "label": "二年级上册",
            "edition": "统编版（2025年秋季修订版）",
            "status": "verified",
            "writingCount": sum(len(l["items"]) for l in g2s_w),
            "recognitionCount": 0,
            "lessonCount": len(g2s_w),
            "charTypeSummary": "写字表 250 字（35 课/园地）",
            "source": source_short,
            "editionNote": "仅收录写字表（会写字）；其中5个语气词/量词无双字词，已补充语境提示。",
            "lessons": g2s_w,
        },
    ]

    for vid, vlabel in [
        ("g2x", "二年级下册"),
        ("g3s", "三年级上册"),
        ("g3x", "三年级下册"),
        ("g4s", "四年级上册"),
        ("g4x", "四年级下册"),
        ("g5s", "五年级上册"),
        ("g5x", "五年级下册"),
        ("g6s", "六年级上册"),
        ("g6x", "六年级下册"),
    ]:
        volumes.append(
            {
                "id": vid,
                "label": vlabel,
                "edition": "统编版（待核验）",
                "status": "coming_soon",
                "writingCount": 0,
                "recognitionCount": 0,
                "lessonCount": 0,
                "charTypeSummary": "筹备中（尚未核验录入）",
                "source": "筹备中",
                "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
                "lessons": [],
            }
        )

    # Deduplicated audio manifest
    manifest = OrderedDict()
    for v in volumes:
        for lesson in v["lessons"]:
            for item in lesson["items"]:
                slug = item["audio"].split("/")[-1].replace(".mp3", "")
                if slug not in manifest:
                    manifest[slug] = {
                        "slug": slug,
                        "file": item["audio"],
                        "char": item["char"],
                        "pinyin": item["pinyin"],
                        "phrase": item["phrase"],
                        "prompt": item["prompt"],
                        "refs": [],
                    }
                manifest[slug]["refs"].append(f"{v['id']}:{lesson['id']}")

    data_out = REPO_DIR / "src" / "data" / "textbook-data.js"
    data_out.parent.mkdir(parents=True, exist_ok=True)
    header = """/**
 * 小学生家长减负工作台 · 同步教材字库数据
 *
 * 数据许可说明（重要）：
 * - 本文件整理自「吉娜教育 / Milo Ding：小学语文识字与写字知识库」
 *   https://github.com/miloding/primary-chinese-kb (data_version: V1.4_20261204)
 * - 改编数据部分遵循 CC BY-NC-SA 4.0（署名-非商业性使用-相同方式共享），
 *   详见 assets/data/LICENSE-DATA.txt 与 assets/data/NOTICE-miloding.md。
 * - 不包含教材原文、插图、扫描件或原版音频。
 * - 仅将已核验的册次标记为 status: "verified"；未核验册次标记为 "coming_soon"。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var api = factory();
    root.TEXTBOOK_VOLUMES = api.TEXTBOOK_VOLUMES;
    root.TEXTBOOK_DATA = api.TEXTBOOK_DATA;
    root.TEXTBOOK_HELPERS = api.TEXTBOOK_HELPERS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var TEXTBOOK_VOLUMES = """

    footer = """;

  var TEXTBOOK_DATA = {};
  TEXTBOOK_VOLUMES.forEach(function (v) {
    TEXTBOOK_DATA[v.id] = v.lessons;
  });

  var TEXTBOOK_HELPERS = {
    getVolumeById: function (id) {
      for (var i = 0; i < TEXTBOOK_VOLUMES.length; i++) {
        if (TEXTBOOK_VOLUMES[i].id === id) return TEXTBOOK_VOLUMES[i];
      }
      return null;
    },
    getVerifiedVolumes: function () {
      return TEXTBOOK_VOLUMES.filter(function (v) { return v.status === 'verified'; });
    },
    getLessonsByVolume: function (id) {
      var v = this.getVolumeById(id);
      return v ? v.lessons : [];
    },
    getSummary: function () {
      var verifiedVolumes = 0;
      var totalLessons = 0;
      var totalWritingChars = 0;
      var totalRecognitionChars = 0;
      TEXTBOOK_VOLUMES.forEach(function (v) {
        if (v.status === 'verified') {
          verifiedVolumes += 1;
          totalLessons += v.lessonCount;
          totalWritingChars += v.writingCount;
          totalRecognitionChars += v.recognitionCount;
        }
      });
      return {
        verifiedVolumes: verifiedVolumes,
        totalVolumes: TEXTBOOK_VOLUMES.length,
        totalLessons: totalLessons,
        totalWritingChars: totalWritingChars,
        totalRecognitionChars: totalRecognitionChars
      };
    }
  };

  return {
    TEXTBOOK_VOLUMES: TEXTBOOK_VOLUMES,
    TEXTBOOK_DATA: TEXTBOOK_DATA,
    TEXTBOOK_HELPERS: TEXTBOOK_HELPERS
  };
});
"""
    js_body = json.dumps(volumes, ensure_ascii=False, indent=2)
    data_out.write_text(header + js_body + footer, encoding="utf-8")

    manifest_out = REPO_DIR / "assets" / "audio" / "manifest.json"
    manifest_out.parent.mkdir(parents=True, exist_ok=True)
    manifest_out.write_text(
        json.dumps(list(manifest.values()), ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print(f"Wrote {data_out} ({data_out.stat().st_size} bytes)")
    print(f"Unique audio entries: {len(manifest)}")
    for v in volumes:
        if v["status"] == "verified":
            print(
                f"  {v['id']} {v['label']}: {v['lessonCount']} lessons | write={v['writingCount']} | recog={v['recognitionCount']}"
            )
    print("Curated fallback prompts:", c1 + c2 + c3 + c4)


if __name__ == "__main__":
    main()
