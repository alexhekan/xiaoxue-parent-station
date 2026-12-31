#!/usr/bin/env python3
"""
Build src/data/textbook-data.js and assets/audio/manifest.json directly from
the clean-room MIT-compatible CSV table (`data/curriculum_g1s_g1x_g2s.csv`).

Zero dependency on any CC BY-NC-SA 4.0 dataset.
"""
import csv
import hashlib
import json
import pathlib
from collections import OrderedDict

REPO_DIR = pathlib.Path(__file__).resolve().parent.parent
SRC_CSV = REPO_DIR / "data" / "curriculum_g1s_g1x_g2s.csv"


def audio_slug(char, py, prompt):
    h = hashlib.sha1(f"{char}|{py}|{prompt}".encode("utf-8")).hexdigest()[:10]
    return f"c_{h}"


def main():
    if not SRC_CSV.exists():
        raise FileNotFoundError(f"Missing clean-room CSV: {SRC_CSV}")

    vol_lessons = OrderedDict()
    vol_meta = {}
    with SRC_CSV.open("r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            vid = row["volume_id"].strip()
            lid = row["lesson_id"].strip()
            vol_meta[vid] = row["edition"].strip()
            lessons = vol_lessons.setdefault(vid, OrderedDict())
            if lid not in lessons:
                lessons[lid] = {
                    "id": lid,
                    "unit": row["unit"].strip(),
                    "title": f"{row['lesson_title'].strip()}（{row['category'].strip()}）",
                    "lessonTitle": row["lesson_title"].strip(),
                    "category": row["category"].strip(),
                    "items": [],
                }
            char = row["char"].strip()
            py = row["pinyin"].strip()
            phrase = row["phrase"].strip()
            prompt = row["prompt"].strip()
            slug = audio_slug(char, py, prompt)
            lessons[lid]["items"].append({
                "char": char,
                "pinyin": py,
                "phrase": phrase,
                "prompt": prompt,
                "audio": f"assets/audio/{slug}.mp3",
            })

    source_short = "统编版（2016通行版）写字表/识字表（索引参考 feischi/panda-strokes MIT，组词独立编写并核对）"

    def make_verified(vid, label, note):
        lessons = list(vol_lessons[vid].values())
        w_cnt = sum(len(l["items"]) for l in lessons if l["category"] == "会写字")
        r_cnt = sum(len(l["items"]) for l in lessons if l["category"] == "会认字")
        summary = f"写字表 {w_cnt} 字" + (f" + 识字1 会认字 {r_cnt} 字" if r_cnt else "")
        return {
            "id": vid,
            "label": label,
            "edition": vol_meta[vid],
            "status": "verified",
            "writingCount": w_cnt,
            "recognitionCount": r_cnt,
            "lessonCount": len(lessons),
            "charTypeSummary": f"{summary}（{len(lessons)} 课/园地）",
            "source": source_short,
            "editionNote": note,
            "lessons": lessons,
        }

    volumes = [
        make_verified(
            "g1s",
            "一年级上册",
            "统编版 2016 通行版课序（如《口耳目》《日月水火》）；2024 秋新版课序略有调整，请以孩子手中教材为准。",
        ),
        make_verified(
            "g1x",
            "一年级下册",
            "收录写字表全部 200 字，组词与听写提示均为独立编写。",
        ),
        make_verified(
            "g2s",
            "二年级上册",
            "收录写字表全部 250 字，组词与听写提示均为独立编写。",
        ),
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
        volumes.append({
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
        })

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
 * 小学生家长减负工作台 · 同步教材字库数据（可商用 MIT 兼容版）
 *
 * 来源与许可说明：
 * - 源表：data/curriculum_g1s_g1x_g2s.csv（构建脚本 scripts/build-textbook-data.py）
 * - 课程与字表索引参考：feischi/panda-strokes（MIT License，统编版 2016 通行版）
 * - 听写组词与语境提示：本项目独立编写与核对（核对日期：2026-12-31），
 *   不包含任何原课文句子、插图、扫描件或非商业许可数据集内容。
 * - 本文件随项目遵循 MIT License，详见根目录 LICENSE 与 THIRD_PARTY_NOTICES.md。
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
    data_out.write_text(header + json.dumps(volumes, ensure_ascii=False, indent=2) + footer, encoding="utf-8")

    manifest_out = REPO_DIR / "assets" / "audio" / "manifest.json"
    manifest_out.write_text(json.dumps(list(manifest.values()), ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"WROTE {data_out} ({data_out.stat().st_size} bytes)")
    print(f"UNIQUE_AUDIO_ENTRIES: {len(manifest)}")
    for v in volumes:
        if v["status"] == "verified":
            print(f"  {v['id']} {v['label']}: {v['lessonCount']} lessons | write={v['writingCount']} | recog={v['recognitionCount']}")


if __name__ == "__main__":
    main()
