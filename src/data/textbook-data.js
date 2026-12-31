/**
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
  var TEXTBOOK_VOLUMES = [
  {
    "id": "g1s",
    "label": "一年级上册",
    "edition": "统编版（2016通行版）",
    "status": "verified",
    "writingCount": 100,
    "recognitionCount": 6,
    "lessonCount": 27,
    "charTypeSummary": "写字表 100 字 + 识字1 会认字 6 字（27 课/园地）",
    "source": "统编版（2016通行版）写字表/识字表（索引参考 feischi/panda-strokes MIT，组词独立编写并核对）",
    "editionNote": "统编版 2016 通行版课序（如《口耳目》《日月水火》）；2024 秋新版课序略有调整，请以孩子手中教材为准。",
    "lessons": [
      {
        "id": "1a-s1-R",
        "unit": "第1单元",
        "title": "识字1：天地人（会认字）",
        "lessonTitle": "识字1：天地人",
        "category": "会认字",
        "items": [
          {
            "char": "天",
            "pinyin": "tiān",
            "phrase": "天空",
            "prompt": "天空的天",
            "audio": "assets/audio/c_aa97e6964f.mp3"
          },
          {
            "char": "地",
            "pinyin": "dì",
            "phrase": "田地",
            "prompt": "田地的地",
            "audio": "assets/audio/c_29e028f49e.mp3"
          },
          {
            "char": "人",
            "pinyin": "rén",
            "phrase": "人们",
            "prompt": "人们的人",
            "audio": "assets/audio/c_ae942e9e74.mp3"
          },
          {
            "char": "你",
            "pinyin": "nǐ",
            "phrase": "你们",
            "prompt": "你们的你",
            "audio": "assets/audio/c_17691a328c.mp3"
          },
          {
            "char": "我",
            "pinyin": "wǒ",
            "phrase": "我们",
            "prompt": "我们的我",
            "audio": "assets/audio/c_3cb75618df.mp3"
          },
          {
            "char": "他",
            "pinyin": "tā",
            "phrase": "他们",
            "prompt": "他们的他",
            "audio": "assets/audio/c_6a95e0a641.mp3"
          }
        ]
      },
      {
        "id": "1a-s2-W",
        "unit": "第1单元",
        "title": "识字2：金木水火土（会写字）",
        "lessonTitle": "识字2：金木水火土",
        "category": "会写字",
        "items": [
          {
            "char": "一",
            "pinyin": "yī",
            "phrase": "一同",
            "prompt": "一同的一",
            "audio": "assets/audio/c_dd8551b292.mp3"
          },
          {
            "char": "二",
            "pinyin": "èr",
            "phrase": "二月",
            "prompt": "二月的二",
            "audio": "assets/audio/c_e49028c077.mp3"
          },
          {
            "char": "三",
            "pinyin": "sān",
            "phrase": "三个",
            "prompt": "三个的三",
            "audio": "assets/audio/c_13402a1eba.mp3"
          },
          {
            "char": "上",
            "pinyin": "shàng",
            "phrase": "上升",
            "prompt": "上升的上",
            "audio": "assets/audio/c_d36af535cb.mp3"
          }
        ]
      },
      {
        "id": "1a-s3-W",
        "unit": "第1单元",
        "title": "识字3：口耳目（会写字）",
        "lessonTitle": "识字3：口耳目",
        "category": "会写字",
        "items": [
          {
            "char": "口",
            "pinyin": "kǒu",
            "phrase": "口渴",
            "prompt": "口渴的口",
            "audio": "assets/audio/c_dbf77a0073.mp3"
          },
          {
            "char": "目",
            "pinyin": "mù",
            "phrase": "目光",
            "prompt": "目光的目",
            "audio": "assets/audio/c_46a4b75990.mp3"
          },
          {
            "char": "耳",
            "pinyin": "ěr",
            "phrase": "苍耳",
            "prompt": "苍耳的耳",
            "audio": "assets/audio/c_e9ca8c621c.mp3"
          },
          {
            "char": "手",
            "pinyin": "shǒu",
            "phrase": "手掌",
            "prompt": "手掌的手",
            "audio": "assets/audio/c_a71cb35464.mp3"
          }
        ]
      },
      {
        "id": "1a-s4-W",
        "unit": "第1单元",
        "title": "识字4：日月水火（会写字）",
        "lessonTitle": "识字4：日月水火",
        "category": "会写字",
        "items": [
          {
            "char": "日",
            "pinyin": "rì",
            "phrase": "节日",
            "prompt": "节日的日",
            "audio": "assets/audio/c_fbd78ab62e.mp3"
          },
          {
            "char": "田",
            "pinyin": "tián",
            "phrase": "田地",
            "prompt": "田地的田",
            "audio": "assets/audio/c_1520bed52b.mp3"
          },
          {
            "char": "禾",
            "pinyin": "hé",
            "phrase": "禾苗",
            "prompt": "禾苗的禾",
            "audio": "assets/audio/c_ac0e55415f.mp3"
          },
          {
            "char": "火",
            "pinyin": "huǒ",
            "phrase": "火星",
            "prompt": "火星的火",
            "audio": "assets/audio/c_ffc7b238a9.mp3"
          }
        ]
      },
      {
        "id": "1a-s5-W",
        "unit": "第1单元",
        "title": "识字5：对韵歌（会写字）",
        "lessonTitle": "识字5：对韵歌",
        "category": "会写字",
        "items": [
          {
            "char": "虫",
            "pinyin": "chóng",
            "phrase": "毛虫",
            "prompt": "毛虫的虫",
            "audio": "assets/audio/c_245b447643.mp3"
          },
          {
            "char": "云",
            "pinyin": "yún",
            "phrase": "云海",
            "prompt": "云海的云",
            "audio": "assets/audio/c_41faf576de.mp3"
          },
          {
            "char": "山",
            "pinyin": "shān",
            "phrase": "黄山",
            "prompt": "黄山的山",
            "audio": "assets/audio/c_52b4cc1264.mp3"
          }
        ]
      },
      {
        "id": "1a-g1-W",
        "unit": "第1单元",
        "title": "语文园地一（会写字）",
        "lessonTitle": "语文园地一",
        "category": "会写字",
        "items": [
          {
            "char": "八",
            "pinyin": "bā",
            "phrase": "八角楼",
            "prompt": "八角楼的八",
            "audio": "assets/audio/c_1afa0347f0.mp3"
          },
          {
            "char": "十",
            "pinyin": "shí",
            "phrase": "十年",
            "prompt": "十年的十",
            "audio": "assets/audio/c_6acb56695c.mp3"
          }
        ]
      },
      {
        "id": "1a-k1-W",
        "unit": "第4单元",
        "title": "第1课：秋天（会写字）",
        "lessonTitle": "第1课：秋天",
        "category": "会写字",
        "items": [
          {
            "char": "了",
            "pinyin": "le",
            "phrase": "走了",
            "prompt": "走了、好了的了",
            "audio": "assets/audio/c_fedfc656ee.mp3"
          },
          {
            "char": "子",
            "pinyin": "zǐ",
            "phrase": "子女",
            "prompt": "子女的子",
            "audio": "assets/audio/c_b975bfa60f.mp3"
          },
          {
            "char": "人",
            "pinyin": "rén",
            "phrase": "人们",
            "prompt": "人们的人",
            "audio": "assets/audio/c_ae942e9e74.mp3"
          },
          {
            "char": "大",
            "pinyin": "dà",
            "phrase": "大人",
            "prompt": "大人的大",
            "audio": "assets/audio/c_420dc413cd.mp3"
          }
        ]
      },
      {
        "id": "1a-k2-W",
        "unit": "第4单元",
        "title": "第2课：小小的船（会写字）",
        "lessonTitle": "第2课：小小的船",
        "category": "会写字",
        "items": [
          {
            "char": "月",
            "pinyin": "yuè",
            "phrase": "月光",
            "prompt": "月光的月",
            "audio": "assets/audio/c_2677bafc0f.mp3"
          },
          {
            "char": "儿",
            "pinyin": "ér",
            "phrase": "儿子",
            "prompt": "儿子的儿",
            "audio": "assets/audio/c_abff8c55a6.mp3"
          },
          {
            "char": "头",
            "pinyin": "tóu",
            "phrase": "头顶",
            "prompt": "头顶的头",
            "audio": "assets/audio/c_a265e45872.mp3"
          },
          {
            "char": "里",
            "pinyin": "lǐ",
            "phrase": "哪里",
            "prompt": "哪里的里",
            "audio": "assets/audio/c_df3a774efc.mp3"
          }
        ]
      },
      {
        "id": "1a-k3-W",
        "unit": "第4单元",
        "title": "第3课：江南（会写字）",
        "lessonTitle": "第3课：江南",
        "category": "会写字",
        "items": [
          {
            "char": "可",
            "pinyin": "kě",
            "phrase": "可爱",
            "prompt": "可爱的可",
            "audio": "assets/audio/c_a2c25c06d3.mp3"
          },
          {
            "char": "东",
            "pinyin": "dōng",
            "phrase": "东北",
            "prompt": "东北的东",
            "audio": "assets/audio/c_1ad48e3933.mp3"
          },
          {
            "char": "西",
            "pinyin": "xī",
            "phrase": "东西",
            "prompt": "东西的西",
            "audio": "assets/audio/c_c28ac56fd0.mp3"
          }
        ]
      },
      {
        "id": "1a-k4-W",
        "unit": "第4单元",
        "title": "第4课：四季（会写字）",
        "lessonTitle": "第4课：四季",
        "category": "会写字",
        "items": [
          {
            "char": "天",
            "pinyin": "tiān",
            "phrase": "蓝天",
            "prompt": "蓝天的天",
            "audio": "assets/audio/c_90e07bdae5.mp3"
          },
          {
            "char": "四",
            "pinyin": "sì",
            "phrase": "四季",
            "prompt": "四季的四",
            "audio": "assets/audio/c_ca8eb774ee.mp3"
          },
          {
            "char": "是",
            "pinyin": "shì",
            "phrase": "于是",
            "prompt": "于是的是",
            "audio": "assets/audio/c_4f31a91a83.mp3"
          }
        ]
      },
      {
        "id": "1a-g4-W",
        "unit": "第4单元",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "女",
            "pinyin": "nǚ",
            "phrase": "女人",
            "prompt": "女人的女",
            "audio": "assets/audio/c_f5f459ed84.mp3"
          },
          {
            "char": "开",
            "pinyin": "kāi",
            "phrase": "开心",
            "prompt": "开心的开",
            "audio": "assets/audio/c_d4d0101168.mp3"
          }
        ]
      },
      {
        "id": "1a-s6-W",
        "unit": "第5单元",
        "title": "识字6：画（会写字）",
        "lessonTitle": "识字6：画",
        "category": "会写字",
        "items": [
          {
            "char": "水",
            "pinyin": "shuǐ",
            "phrase": "水杉",
            "prompt": "水杉的水",
            "audio": "assets/audio/c_59cbce206e.mp3"
          },
          {
            "char": "去",
            "pinyin": "qù",
            "phrase": "过去",
            "prompt": "过去的去",
            "audio": "assets/audio/c_3b9e14a85a.mp3"
          },
          {
            "char": "来",
            "pinyin": "lái",
            "phrase": "出来",
            "prompt": "出来的来",
            "audio": "assets/audio/c_44f4f9f5dc.mp3"
          },
          {
            "char": "不",
            "pinyin": "bù",
            "phrase": "不久",
            "prompt": "不久的不",
            "audio": "assets/audio/c_da32b3b0be.mp3"
          }
        ]
      },
      {
        "id": "1a-s7-W",
        "unit": "第5单元",
        "title": "识字7：大小多少（会写字）",
        "lessonTitle": "识字7：大小多少",
        "category": "会写字",
        "items": [
          {
            "char": "小",
            "pinyin": "xiǎo",
            "phrase": "小心",
            "prompt": "小心的小",
            "audio": "assets/audio/c_94570ec40f.mp3"
          },
          {
            "char": "少",
            "pinyin": "shǎo",
            "phrase": "少见",
            "prompt": "多少的少",
            "audio": "assets/audio/c_56c3c308b3.mp3"
          },
          {
            "char": "牛",
            "pinyin": "niú",
            "phrase": "牛奶",
            "prompt": "牛奶的牛",
            "audio": "assets/audio/c_f10fbde984.mp3"
          },
          {
            "char": "果",
            "pinyin": "guǒ",
            "phrase": "如果",
            "prompt": "如果的果",
            "audio": "assets/audio/c_04ae281521.mp3"
          },
          {
            "char": "鸟",
            "pinyin": "niǎo",
            "phrase": "翠鸟",
            "prompt": "翠鸟的鸟",
            "audio": "assets/audio/c_137c9f5678.mp3"
          }
        ]
      },
      {
        "id": "1a-s8-W",
        "unit": "第5单元",
        "title": "识字8：小书包（会写字）",
        "lessonTitle": "识字8：小书包",
        "category": "会写字",
        "items": [
          {
            "char": "早",
            "pinyin": "zǎo",
            "phrase": "清早",
            "prompt": "清早的早",
            "audio": "assets/audio/c_e8e41d3a96.mp3"
          },
          {
            "char": "书",
            "pinyin": "shū",
            "phrase": "书刊",
            "prompt": "书刊的书",
            "audio": "assets/audio/c_eedc923470.mp3"
          },
          {
            "char": "刀",
            "pinyin": "dāo",
            "phrase": "刀剑",
            "prompt": "刀剑的刀",
            "audio": "assets/audio/c_e645def6a1.mp3"
          },
          {
            "char": "尺",
            "pinyin": "chǐ",
            "phrase": "四尺",
            "prompt": "四尺的尺",
            "audio": "assets/audio/c_f6cb0ebba5.mp3"
          },
          {
            "char": "本",
            "pinyin": "běn",
            "phrase": "课本",
            "prompt": "课本的本",
            "audio": "assets/audio/c_87cd5a5270.mp3"
          }
        ]
      },
      {
        "id": "1a-s9-W",
        "unit": "第5单元",
        "title": "识字9：日月明（会写字）",
        "lessonTitle": "识字9：日月明",
        "category": "会写字",
        "items": [
          {
            "char": "木",
            "pinyin": "mù",
            "phrase": "木棉",
            "prompt": "木棉的木",
            "audio": "assets/audio/c_b03eb18ea4.mp3"
          },
          {
            "char": "林",
            "pinyin": "lín",
            "phrase": "丛林",
            "prompt": "丛林的林",
            "audio": "assets/audio/c_f7ada393eb.mp3"
          },
          {
            "char": "土",
            "pinyin": "tǔ",
            "phrase": "尘土",
            "prompt": "尘土的土",
            "audio": "assets/audio/c_7a8e396b47.mp3"
          },
          {
            "char": "力",
            "pinyin": "lì",
            "phrase": "力气",
            "prompt": "力气的力",
            "audio": "assets/audio/c_5b4f7f6d20.mp3"
          },
          {
            "char": "心",
            "pinyin": "xīn",
            "phrase": "开心",
            "prompt": "开心的心",
            "audio": "assets/audio/c_603ebea1bc.mp3"
          }
        ]
      },
      {
        "id": "1a-s10-W",
        "unit": "第5单元",
        "title": "识字10：升国旗（会写字）",
        "lessonTitle": "识字10：升国旗",
        "category": "会写字",
        "items": [
          {
            "char": "中",
            "pinyin": "zhōng",
            "phrase": "中国",
            "prompt": "中国的中",
            "audio": "assets/audio/c_acfc7f3d50.mp3"
          },
          {
            "char": "五",
            "pinyin": "wǔ",
            "phrase": "五个",
            "prompt": "五个的五",
            "audio": "assets/audio/c_2ecded2237.mp3"
          },
          {
            "char": "立",
            "pinyin": "lì",
            "phrase": "立刻",
            "prompt": "立刻的立",
            "audio": "assets/audio/c_8e46c66193.mp3"
          },
          {
            "char": "正",
            "pinyin": "zhèng",
            "phrase": "正好",
            "prompt": "正好的正",
            "audio": "assets/audio/c_3928a52e38.mp3"
          }
        ]
      },
      {
        "id": "1a-k5-W",
        "unit": "第6单元",
        "title": "第5课：影子（会写字）",
        "lessonTitle": "第5课：影子",
        "category": "会写字",
        "items": [
          {
            "char": "在",
            "pinyin": "zài",
            "phrase": "现在",
            "prompt": "现在的在",
            "audio": "assets/audio/c_608d20d8de.mp3"
          },
          {
            "char": "后",
            "pinyin": "hòu",
            "phrase": "身后",
            "prompt": "身后的后",
            "audio": "assets/audio/c_05756f8906.mp3"
          },
          {
            "char": "我",
            "pinyin": "wǒ",
            "phrase": "我们",
            "prompt": "我们的我",
            "audio": "assets/audio/c_3cb75618df.mp3"
          },
          {
            "char": "好",
            "pinyin": "hǎo",
            "phrase": "好朋友",
            "prompt": "好朋友的好",
            "audio": "assets/audio/c_35a3ff9d38.mp3"
          }
        ]
      },
      {
        "id": "1a-k6-W",
        "unit": "第6单元",
        "title": "第6课：比尾巴（会写字）",
        "lessonTitle": "第6课：比尾巴",
        "category": "会写字",
        "items": [
          {
            "char": "长",
            "pinyin": "cháng",
            "phrase": "很长",
            "prompt": "长短的长",
            "audio": "assets/audio/c_9ad070f681.mp3"
          },
          {
            "char": "比",
            "pinyin": "bǐ",
            "phrase": "比如",
            "prompt": "比如的比",
            "audio": "assets/audio/c_1b8c17bdf5.mp3"
          },
          {
            "char": "巴",
            "pinyin": "bā",
            "phrase": "下巴",
            "prompt": "下巴的巴",
            "audio": "assets/audio/c_902050a9b9.mp3"
          },
          {
            "char": "把",
            "pinyin": "bǎ",
            "phrase": "一把伞",
            "prompt": "一把伞的把",
            "audio": "assets/audio/c_5c6abbae97.mp3"
          }
        ]
      },
      {
        "id": "1a-k7-W",
        "unit": "第6单元",
        "title": "第7课：青蛙写诗（会写字）",
        "lessonTitle": "第7课：青蛙写诗",
        "category": "会写字",
        "items": [
          {
            "char": "下",
            "pinyin": "xià",
            "phrase": "下降",
            "prompt": "下降的下",
            "audio": "assets/audio/c_4344a0a04d.mp3"
          },
          {
            "char": "个",
            "pinyin": "gè",
            "phrase": "两个",
            "prompt": "两个的个",
            "audio": "assets/audio/c_6c092b690d.mp3"
          },
          {
            "char": "雨",
            "pinyin": "yǔ",
            "phrase": "雷雨",
            "prompt": "雷雨的雨",
            "audio": "assets/audio/c_a90498a912.mp3"
          },
          {
            "char": "们",
            "pinyin": "men",
            "phrase": "人们",
            "prompt": "人们的们",
            "audio": "assets/audio/c_b6e55bb1c1.mp3"
          }
        ]
      },
      {
        "id": "1a-k8-W",
        "unit": "第6单元",
        "title": "第8课：雨点儿（会写字）",
        "lessonTitle": "第8课：雨点儿",
        "category": "会写字",
        "items": [
          {
            "char": "问",
            "pinyin": "wèn",
            "phrase": "访问",
            "prompt": "访问的问",
            "audio": "assets/audio/c_36b12c98e2.mp3"
          },
          {
            "char": "有",
            "pinyin": "yǒu",
            "phrase": "还有",
            "prompt": "还有的有",
            "audio": "assets/audio/c_b9d9d4e2c4.mp3"
          },
          {
            "char": "半",
            "pinyin": "bàn",
            "phrase": "一半",
            "prompt": "一半的半",
            "audio": "assets/audio/c_5f4d382f2e.mp3"
          },
          {
            "char": "从",
            "pinyin": "cóng",
            "phrase": "从前",
            "prompt": "从前的从",
            "audio": "assets/audio/c_206705c0d0.mp3"
          },
          {
            "char": "你",
            "pinyin": "nǐ",
            "phrase": "你们",
            "prompt": "你们的你",
            "audio": "assets/audio/c_17691a328c.mp3"
          }
        ]
      },
      {
        "id": "1a-k9-W",
        "unit": "第7单元",
        "title": "第9课：明天要远足（会写字）",
        "lessonTitle": "第9课：明天要远足",
        "category": "会写字",
        "items": [
          {
            "char": "才",
            "pinyin": "cái",
            "phrase": "才干",
            "prompt": "才干的才",
            "audio": "assets/audio/c_303cfa0358.mp3"
          },
          {
            "char": "明",
            "pinyin": "míng",
            "phrase": "明亮",
            "prompt": "明亮的明",
            "audio": "assets/audio/c_79eb098821.mp3"
          },
          {
            "char": "同",
            "pinyin": "tóng",
            "phrase": "一同",
            "prompt": "一同的同",
            "audio": "assets/audio/c_f1d89935ef.mp3"
          },
          {
            "char": "学",
            "pinyin": "xué",
            "phrase": "同学",
            "prompt": "同学的学",
            "audio": "assets/audio/c_f26b09fb42.mp3"
          }
        ]
      },
      {
        "id": "1a-k10-W",
        "unit": "第7单元",
        "title": "第10课：大还是小（会写字）",
        "lessonTitle": "第10课：大还是小",
        "category": "会写字",
        "items": [
          {
            "char": "自",
            "pinyin": "zì",
            "phrase": "自己",
            "prompt": "自己的自",
            "audio": "assets/audio/c_768c8bf265.mp3"
          },
          {
            "char": "己",
            "pinyin": "jǐ",
            "phrase": "自己",
            "prompt": "自己的己",
            "audio": "assets/audio/c_9e31424f38.mp3"
          },
          {
            "char": "门",
            "pinyin": "mén",
            "phrase": "门板",
            "prompt": "门板的门",
            "audio": "assets/audio/c_e8b54fd453.mp3"
          },
          {
            "char": "衣",
            "pinyin": "yī",
            "phrase": "棉衣",
            "prompt": "棉衣的衣",
            "audio": "assets/audio/c_77cd5455e5.mp3"
          }
        ]
      },
      {
        "id": "1a-k11-W",
        "unit": "第7单元",
        "title": "第11课：项链（会写字）",
        "lessonTitle": "第11课：项链",
        "category": "会写字",
        "items": [
          {
            "char": "白",
            "pinyin": "bái",
            "phrase": "雪白",
            "prompt": "雪白的白",
            "audio": "assets/audio/c_bcc7cfbfd3.mp3"
          },
          {
            "char": "的",
            "pinyin": "de",
            "phrase": "红色的",
            "prompt": "红色的的",
            "audio": "assets/audio/c_8ef7424484.mp3"
          },
          {
            "char": "又",
            "pinyin": "yòu",
            "phrase": "又名",
            "prompt": "又名的又",
            "audio": "assets/audio/c_736307b4ce.mp3"
          },
          {
            "char": "和",
            "pinyin": "hé",
            "phrase": "我和你",
            "prompt": "我和你的和",
            "audio": "assets/audio/c_dd0c823c69.mp3"
          }
        ]
      },
      {
        "id": "1a-k12-W",
        "unit": "第8单元",
        "title": "第12课：雪地里的小画家（会写字）",
        "lessonTitle": "第12课：雪地里的小画家",
        "category": "会写字",
        "items": [
          {
            "char": "竹",
            "pinyin": "zhú",
            "phrase": "竹林",
            "prompt": "竹林的竹",
            "audio": "assets/audio/c_ae7c0f98a5.mp3"
          },
          {
            "char": "牙",
            "pinyin": "yá",
            "phrase": "牙齿",
            "prompt": "牙齿的牙",
            "audio": "assets/audio/c_7107ab224a.mp3"
          },
          {
            "char": "马",
            "pinyin": "mǎ",
            "phrase": "骏马",
            "prompt": "骏马的马",
            "audio": "assets/audio/c_05b0a5bbed.mp3"
          },
          {
            "char": "用",
            "pinyin": "yòng",
            "phrase": "使用",
            "prompt": "使用的用",
            "audio": "assets/audio/c_caf6164045.mp3"
          },
          {
            "char": "几",
            "pinyin": "jǐ",
            "phrase": "几个",
            "prompt": "几个的几",
            "audio": "assets/audio/c_4da947d9d9.mp3"
          }
        ]
      },
      {
        "id": "1a-k13-W",
        "unit": "第8单元",
        "title": "第13课：乌鸦喝水（会写字）",
        "lessonTitle": "第13课：乌鸦喝水",
        "category": "会写字",
        "items": [
          {
            "char": "只",
            "pinyin": "zhī",
            "phrase": "一只鸟",
            "prompt": "一只鸟的只",
            "audio": "assets/audio/c_15a209f013.mp3"
          },
          {
            "char": "石",
            "pinyin": "shí",
            "phrase": "石桥",
            "prompt": "石桥的石",
            "audio": "assets/audio/c_48500e0cc2.mp3"
          },
          {
            "char": "出",
            "pinyin": "chū",
            "phrase": "出来",
            "prompt": "出来的出",
            "audio": "assets/audio/c_65304091a6.mp3"
          },
          {
            "char": "见",
            "pinyin": "jiàn",
            "phrase": "看见",
            "prompt": "看见的见",
            "audio": "assets/audio/c_224a91b7d2.mp3"
          }
        ]
      },
      {
        "id": "1a-k14-W",
        "unit": "第8单元",
        "title": "第14课：小蜗牛（会写字）",
        "lessonTitle": "第14课：小蜗牛",
        "category": "会写字",
        "items": [
          {
            "char": "对",
            "pinyin": "duì",
            "phrase": "对岸",
            "prompt": "对岸的对",
            "audio": "assets/audio/c_8d728cc464.mp3"
          },
          {
            "char": "妈",
            "pinyin": "mā",
            "phrase": "妈妈",
            "prompt": "妈妈的妈",
            "audio": "assets/audio/c_56fe66fa2f.mp3"
          },
          {
            "char": "全",
            "pinyin": "quán",
            "phrase": "全国",
            "prompt": "全国的全",
            "audio": "assets/audio/c_1b0050b870.mp3"
          },
          {
            "char": "回",
            "pinyin": "huí",
            "phrase": "回答",
            "prompt": "回答的回",
            "audio": "assets/audio/c_331036c18f.mp3"
          }
        ]
      },
      {
        "id": "1a-g8-W",
        "unit": "第8单元",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "工",
            "pinyin": "gōng",
            "phrase": "工作",
            "prompt": "工作的工",
            "audio": "assets/audio/c_72884673d4.mp3"
          },
          {
            "char": "厂",
            "pinyin": "chǎng",
            "phrase": "工厂",
            "prompt": "工厂的厂",
            "audio": "assets/audio/c_d27ef6b5ec.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g1x",
    "label": "一年级下册",
    "edition": "统编版（2016通行版）",
    "status": "verified",
    "writingCount": 200,
    "recognitionCount": 0,
    "lessonCount": 29,
    "charTypeSummary": "写字表 200 字（29 课/园地）",
    "source": "统编版（2016通行版）写字表/识字表（索引参考 feischi/panda-strokes MIT，组词独立编写并核对）",
    "editionNote": "收录写字表全部 200 字，组词与听写提示均为独立编写。",
    "lessons": [
      {
        "id": "1b-s1-W",
        "unit": "第1单元",
        "title": "识字1：春夏秋冬（会写字）",
        "lessonTitle": "识字1：春夏秋冬",
        "category": "会写字",
        "items": [
          {
            "char": "春",
            "pinyin": "chūn",
            "phrase": "春天",
            "prompt": "春天的春",
            "audio": "assets/audio/c_bc39cb8f17.mp3"
          },
          {
            "char": "冬",
            "pinyin": "dōng",
            "phrase": "冬天",
            "prompt": "冬天的冬",
            "audio": "assets/audio/c_45522dbd9c.mp3"
          },
          {
            "char": "风",
            "pinyin": "fēng",
            "phrase": "风光",
            "prompt": "风光的风",
            "audio": "assets/audio/c_d6e8134d39.mp3"
          },
          {
            "char": "雪",
            "pinyin": "xuě",
            "phrase": "雪白",
            "prompt": "雪白的雪",
            "audio": "assets/audio/c_1d5d264ad0.mp3"
          },
          {
            "char": "花",
            "pinyin": "huā",
            "phrase": "花朵",
            "prompt": "花朵的花",
            "audio": "assets/audio/c_6f87fb877f.mp3"
          },
          {
            "char": "飞",
            "pinyin": "fēi",
            "phrase": "飞快",
            "prompt": "飞快的飞",
            "audio": "assets/audio/c_ac079447f7.mp3"
          },
          {
            "char": "入",
            "pinyin": "rù",
            "phrase": "加入",
            "prompt": "加入的入",
            "audio": "assets/audio/c_5c0adab35c.mp3"
          }
        ]
      },
      {
        "id": "1b-s2-W",
        "unit": "第1单元",
        "title": "识字2：姓氏歌（会写字）",
        "lessonTitle": "识字2：姓氏歌",
        "category": "会写字",
        "items": [
          {
            "char": "姓",
            "pinyin": "xìng",
            "phrase": "姓氏",
            "prompt": "姓氏的姓",
            "audio": "assets/audio/c_574d1edf44.mp3"
          },
          {
            "char": "什",
            "pinyin": "shén",
            "phrase": "什么",
            "prompt": "什么的什",
            "audio": "assets/audio/c_f80ae10dde.mp3"
          },
          {
            "char": "么",
            "pinyin": "me",
            "phrase": "什么",
            "prompt": "什么的么",
            "audio": "assets/audio/c_6a66cfcbe3.mp3"
          },
          {
            "char": "双",
            "pinyin": "shuāng",
            "phrase": "双臂",
            "prompt": "双臂的双",
            "audio": "assets/audio/c_595ec3a484.mp3"
          },
          {
            "char": "国",
            "pinyin": "guó",
            "phrase": "出国",
            "prompt": "出国的国",
            "audio": "assets/audio/c_70b50fabf7.mp3"
          },
          {
            "char": "王",
            "pinyin": "wáng",
            "phrase": "国王",
            "prompt": "国王的王",
            "audio": "assets/audio/c_b1407c34cc.mp3"
          },
          {
            "char": "方",
            "pinyin": "fāng",
            "phrase": "地方",
            "prompt": "地方的方",
            "audio": "assets/audio/c_fc8fdb35d4.mp3"
          }
        ]
      },
      {
        "id": "1b-s3-W",
        "unit": "第1单元",
        "title": "识字3：小青蛙（会写字）",
        "lessonTitle": "识字3：小青蛙",
        "category": "会写字",
        "items": [
          {
            "char": "青",
            "pinyin": "qīng",
            "phrase": "青草",
            "prompt": "青草的青",
            "audio": "assets/audio/c_5e98bf8954.mp3"
          },
          {
            "char": "清",
            "pinyin": "qīng",
            "phrase": "清水",
            "prompt": "清水的清",
            "audio": "assets/audio/c_c602fb2c27.mp3"
          },
          {
            "char": "气",
            "pinyin": "qì",
            "phrase": "力气",
            "prompt": "力气的气",
            "audio": "assets/audio/c_f320fcf42c.mp3"
          },
          {
            "char": "晴",
            "pinyin": "qíng",
            "phrase": "晴天",
            "prompt": "晴天的晴",
            "audio": "assets/audio/c_f570f64c47.mp3"
          },
          {
            "char": "情",
            "pinyin": "qíng",
            "phrase": "心情",
            "prompt": "心情的情",
            "audio": "assets/audio/c_5f75e8ccea.mp3"
          },
          {
            "char": "请",
            "pinyin": "qǐng",
            "phrase": "请问",
            "prompt": "请问的请",
            "audio": "assets/audio/c_2bd46c111b.mp3"
          },
          {
            "char": "生",
            "pinyin": "shēng",
            "phrase": "生气",
            "prompt": "生气的生",
            "audio": "assets/audio/c_3370b5e98e.mp3"
          }
        ]
      },
      {
        "id": "1b-s4-W",
        "unit": "第1单元",
        "title": "识字4：猜字谜（会写字）",
        "lessonTitle": "识字4：猜字谜",
        "category": "会写字",
        "items": [
          {
            "char": "字",
            "pinyin": "zì",
            "phrase": "写字",
            "prompt": "写字的字",
            "audio": "assets/audio/c_92de6a3de2.mp3"
          },
          {
            "char": "左",
            "pinyin": "zuǒ",
            "phrase": "左右",
            "prompt": "左右的左",
            "audio": "assets/audio/c_9738b72cf1.mp3"
          },
          {
            "char": "右",
            "pinyin": "yòu",
            "phrase": "左右",
            "prompt": "左右的右",
            "audio": "assets/audio/c_122df86fb3.mp3"
          },
          {
            "char": "红",
            "pinyin": "hóng",
            "phrase": "红军",
            "prompt": "红军的红",
            "audio": "assets/audio/c_c383e3b513.mp3"
          },
          {
            "char": "时",
            "pinyin": "shí",
            "phrase": "时间",
            "prompt": "时间的时",
            "audio": "assets/audio/c_89ddd130f5.mp3"
          },
          {
            "char": "动",
            "pinyin": "dòng",
            "phrase": "劳动",
            "prompt": "劳动的动",
            "audio": "assets/audio/c_7346c3d9ef.mp3"
          },
          {
            "char": "万",
            "pinyin": "wàn",
            "phrase": "万物",
            "prompt": "万物的万",
            "audio": "assets/audio/c_3e80248120.mp3"
          }
        ]
      },
      {
        "id": "1b-k1-W",
        "unit": "第2单元",
        "title": "第1课：吃水不忘挖井人（会写字）",
        "lessonTitle": "第1课：吃水不忘挖井人",
        "category": "会写字",
        "items": [
          {
            "char": "吃",
            "pinyin": "chī",
            "phrase": "吃惊",
            "prompt": "吃惊的吃",
            "audio": "assets/audio/c_9e6187f927.mp3"
          },
          {
            "char": "叫",
            "pinyin": "jiào",
            "phrase": "尖叫",
            "prompt": "尖叫的叫",
            "audio": "assets/audio/c_8951845a75.mp3"
          },
          {
            "char": "主",
            "pinyin": "zhǔ",
            "phrase": "公主",
            "prompt": "公主的主",
            "audio": "assets/audio/c_7d468e20cd.mp3"
          },
          {
            "char": "江",
            "pinyin": "jiāng",
            "phrase": "江河",
            "prompt": "江河的江",
            "audio": "assets/audio/c_e751333dc1.mp3"
          },
          {
            "char": "住",
            "pinyin": "zhù",
            "phrase": "不住",
            "prompt": "不住的住",
            "audio": "assets/audio/c_956ec3395f.mp3"
          },
          {
            "char": "没",
            "pinyin": "méi",
            "phrase": "没有",
            "prompt": "没有的没",
            "audio": "assets/audio/c_dad9c0e26a.mp3"
          },
          {
            "char": "以",
            "pinyin": "yǐ",
            "phrase": "以前",
            "prompt": "以前的以",
            "audio": "assets/audio/c_64a855db3c.mp3"
          }
        ]
      },
      {
        "id": "1b-k2-W",
        "unit": "第2单元",
        "title": "第2课：我多想去看看（会写字）",
        "lessonTitle": "第2课：我多想去看看",
        "category": "会写字",
        "items": [
          {
            "char": "多",
            "pinyin": "duō",
            "phrase": "多么",
            "prompt": "多么的多",
            "audio": "assets/audio/c_1d434dea69.mp3"
          },
          {
            "char": "会",
            "pinyin": "huì",
            "phrase": "会师",
            "prompt": "会师的会",
            "audio": "assets/audio/c_574a85b26f.mp3"
          },
          {
            "char": "走",
            "pinyin": "zǒu",
            "phrase": "走廊",
            "prompt": "走廊的走",
            "audio": "assets/audio/c_7a8043361b.mp3"
          },
          {
            "char": "北",
            "pinyin": "běi",
            "phrase": "东北",
            "prompt": "东北的北",
            "audio": "assets/audio/c_bb7836fac0.mp3"
          },
          {
            "char": "京",
            "pinyin": "jīng",
            "phrase": "京剧",
            "prompt": "京剧的京",
            "audio": "assets/audio/c_bd6146a961.mp3"
          },
          {
            "char": "广",
            "pinyin": "guǎng",
            "phrase": "广场",
            "prompt": "广场的广",
            "audio": "assets/audio/c_18dbcb5d58.mp3"
          }
        ]
      },
      {
        "id": "1b-k3-W",
        "unit": "第2单元",
        "title": "第3课：一个接一个（会写字）",
        "lessonTitle": "第3课：一个接一个",
        "category": "会写字",
        "items": [
          {
            "char": "过",
            "pinyin": "guò",
            "phrase": "难过",
            "prompt": "难过的过",
            "audio": "assets/audio/c_9228fc9ac3.mp3"
          },
          {
            "char": "各",
            "pinyin": "gè",
            "phrase": "各自",
            "prompt": "各自的各",
            "audio": "assets/audio/c_cb1a857ac8.mp3"
          },
          {
            "char": "种",
            "pinyin": "zhǒng",
            "phrase": "种子",
            "prompt": "种子的种",
            "audio": "assets/audio/c_0142ef78b8.mp3"
          },
          {
            "char": "样",
            "pinyin": "yàng",
            "phrase": "样子",
            "prompt": "样子的样",
            "audio": "assets/audio/c_5d2480dfdb.mp3"
          },
          {
            "char": "伙",
            "pinyin": "huǒ",
            "phrase": "伙伴",
            "prompt": "伙伴的伙",
            "audio": "assets/audio/c_a4f0180bc0.mp3"
          },
          {
            "char": "伴",
            "pinyin": "bàn",
            "phrase": "伙伴",
            "prompt": "伙伴的伴",
            "audio": "assets/audio/c_51c94c3f0b.mp3"
          },
          {
            "char": "这",
            "pinyin": "zhè",
            "phrase": "这时",
            "prompt": "这时的这",
            "audio": "assets/audio/c_d05f5e0d5e.mp3"
          }
        ]
      },
      {
        "id": "1b-k4-W",
        "unit": "第2单元",
        "title": "第4课：四个太阳（会写字）",
        "lessonTitle": "第4课：四个太阳",
        "category": "会写字",
        "items": [
          {
            "char": "太",
            "pinyin": "tài",
            "phrase": "太太",
            "prompt": "太太的太",
            "audio": "assets/audio/c_668683e00f.mp3"
          },
          {
            "char": "阳",
            "pinyin": "yáng",
            "phrase": "阳光",
            "prompt": "阳光的阳",
            "audio": "assets/audio/c_41f2a09995.mp3"
          },
          {
            "char": "校",
            "pinyin": "xiào",
            "phrase": "学校",
            "prompt": "学校的校",
            "audio": "assets/audio/c_ae2c91431a.mp3"
          },
          {
            "char": "金",
            "pinyin": "jīn",
            "phrase": "金桂",
            "prompt": "金桂的金",
            "audio": "assets/audio/c_2a99ee4091.mp3"
          },
          {
            "char": "秋",
            "pinyin": "qiū",
            "phrase": "秋千",
            "prompt": "秋千的秋",
            "audio": "assets/audio/c_db001fcfd0.mp3"
          },
          {
            "char": "因",
            "pinyin": "yīn",
            "phrase": "因此",
            "prompt": "因此的因",
            "audio": "assets/audio/c_93bf1cc6b3.mp3"
          },
          {
            "char": "为",
            "pinyin": "wèi",
            "phrase": "为什么",
            "prompt": "为什么的为",
            "audio": "assets/audio/c_383379abf1.mp3"
          }
        ]
      },
      {
        "id": "1b-k5-W",
        "unit": "第3单元",
        "title": "第5课：小公鸡和小鸭子（会写字）",
        "lessonTitle": "第5课：小公鸡和小鸭子",
        "category": "会写字",
        "items": [
          {
            "char": "他",
            "pinyin": "tā",
            "phrase": "他们",
            "prompt": "他们的他",
            "audio": "assets/audio/c_6a95e0a641.mp3"
          },
          {
            "char": "地",
            "pinyin": "dì",
            "phrase": "土地",
            "prompt": "土地的地",
            "audio": "assets/audio/c_5175548a3f.mp3"
          },
          {
            "char": "河",
            "pinyin": "hé",
            "phrase": "江河",
            "prompt": "江河的河",
            "audio": "assets/audio/c_0f28a779f5.mp3"
          },
          {
            "char": "说",
            "pinyin": "shuō",
            "phrase": "说话",
            "prompt": "说话的说",
            "audio": "assets/audio/c_c69ab9b706.mp3"
          },
          {
            "char": "也",
            "pinyin": "yě",
            "phrase": "也许",
            "prompt": "也许的也",
            "audio": "assets/audio/c_971c5dfba5.mp3"
          },
          {
            "char": "听",
            "pinyin": "tīng",
            "phrase": "听见",
            "prompt": "听见的听",
            "audio": "assets/audio/c_e1f74d2e36.mp3"
          },
          {
            "char": "哥",
            "pinyin": "gē",
            "phrase": "哥哥",
            "prompt": "哥哥的哥",
            "audio": "assets/audio/c_00418b0723.mp3"
          }
        ]
      },
      {
        "id": "1b-k6-W",
        "unit": "第3单元",
        "title": "第6课：树和喜鹊（会写字）",
        "lessonTitle": "第6课：树和喜鹊",
        "category": "会写字",
        "items": [
          {
            "char": "单",
            "pinyin": "dān",
            "phrase": "单独",
            "prompt": "单独的单",
            "audio": "assets/audio/c_700162423f.mp3"
          },
          {
            "char": "居",
            "pinyin": "jū",
            "phrase": "邻居",
            "prompt": "邻居的居",
            "audio": "assets/audio/c_c0a6f78192.mp3"
          },
          {
            "char": "招",
            "pinyin": "zhāo",
            "phrase": "招引",
            "prompt": "招引的招",
            "audio": "assets/audio/c_e67053dcff.mp3"
          },
          {
            "char": "呼",
            "pinyin": "hū",
            "phrase": "欢呼",
            "prompt": "欢呼的呼",
            "audio": "assets/audio/c_06be3ccb97.mp3"
          },
          {
            "char": "快",
            "pinyin": "kuài",
            "phrase": "赶快",
            "prompt": "赶快的快",
            "audio": "assets/audio/c_720e02a253.mp3"
          },
          {
            "char": "乐",
            "pinyin": "lè",
            "phrase": "快乐",
            "prompt": "快乐的乐",
            "audio": "assets/audio/c_d4d3e26800.mp3"
          }
        ]
      },
      {
        "id": "1b-k7-W",
        "unit": "第3单元",
        "title": "第7课：怎么都快乐（会写字）",
        "lessonTitle": "第7课：怎么都快乐",
        "category": "会写字",
        "items": [
          {
            "char": "玩",
            "pinyin": "wán",
            "phrase": "玩耍",
            "prompt": "玩耍的玩",
            "audio": "assets/audio/c_ac7be3c760.mp3"
          },
          {
            "char": "很",
            "pinyin": "hěn",
            "phrase": "很多",
            "prompt": "很多的很",
            "audio": "assets/audio/c_d42fcc7b94.mp3"
          },
          {
            "char": "当",
            "pinyin": "dāng",
            "phrase": "当然",
            "prompt": "当然的当",
            "audio": "assets/audio/c_753b9e0e15.mp3"
          },
          {
            "char": "音",
            "pinyin": "yīn",
            "phrase": "声音",
            "prompt": "声音的音",
            "audio": "assets/audio/c_43d4787501.mp3"
          },
          {
            "char": "讲",
            "pinyin": "jiǎng",
            "phrase": "讲桌",
            "prompt": "讲桌的讲",
            "audio": "assets/audio/c_f2b8038fb4.mp3"
          },
          {
            "char": "行",
            "pinyin": "xíng",
            "phrase": "行走",
            "prompt": "行走的行",
            "audio": "assets/audio/c_1646072f77.mp3"
          },
          {
            "char": "许",
            "pinyin": "xǔ",
            "phrase": "也许",
            "prompt": "也许的许",
            "audio": "assets/audio/c_5c40b84212.mp3"
          }
        ]
      },
      {
        "id": "1b-k8-W",
        "unit": "第4单元",
        "title": "第8课：静夜思（会写字）",
        "lessonTitle": "第8课：静夜思",
        "category": "会写字",
        "items": [
          {
            "char": "思",
            "pinyin": "sī",
            "phrase": "沉思",
            "prompt": "沉思的思",
            "audio": "assets/audio/c_321bc24b08.mp3"
          },
          {
            "char": "床",
            "pinyin": "chuáng",
            "phrase": "河床",
            "prompt": "河床的床",
            "audio": "assets/audio/c_0a21886abc.mp3"
          },
          {
            "char": "前",
            "pinyin": "qián",
            "phrase": "以前",
            "prompt": "以前的前",
            "audio": "assets/audio/c_03288b7aba.mp3"
          },
          {
            "char": "光",
            "pinyin": "guāng",
            "phrase": "月光",
            "prompt": "月光的光",
            "audio": "assets/audio/c_4c36e4798a.mp3"
          },
          {
            "char": "低",
            "pinyin": "dī",
            "phrase": "低头",
            "prompt": "低头的低",
            "audio": "assets/audio/c_c1ef5c70e8.mp3"
          },
          {
            "char": "故",
            "pinyin": "gù",
            "phrase": "故事",
            "prompt": "故事的故",
            "audio": "assets/audio/c_9da6c3ec65.mp3"
          },
          {
            "char": "乡",
            "pinyin": "xiāng",
            "phrase": "老乡",
            "prompt": "老乡的乡",
            "audio": "assets/audio/c_5266e5ab66.mp3"
          }
        ]
      },
      {
        "id": "1b-k9-W",
        "unit": "第4单元",
        "title": "第9课：夜色（会写字）",
        "lessonTitle": "第9课：夜色",
        "category": "会写字",
        "items": [
          {
            "char": "色",
            "pinyin": "sè",
            "phrase": "出色",
            "prompt": "出色的色",
            "audio": "assets/audio/c_a1268fbe78.mp3"
          },
          {
            "char": "外",
            "pinyin": "wài",
            "phrase": "窗外",
            "prompt": "窗外的外",
            "audio": "assets/audio/c_75e9c076f7.mp3"
          },
          {
            "char": "看",
            "pinyin": "kàn",
            "phrase": "看见",
            "prompt": "看见的看",
            "audio": "assets/audio/c_cb585a9af4.mp3"
          },
          {
            "char": "爸",
            "pinyin": "bà",
            "phrase": "爸爸",
            "prompt": "爸爸的爸",
            "audio": "assets/audio/c_3fac7e0acb.mp3"
          },
          {
            "char": "晚",
            "pinyin": "wǎn",
            "phrase": "傍晚",
            "prompt": "傍晚的晚",
            "audio": "assets/audio/c_4cc8cebba9.mp3"
          },
          {
            "char": "笑",
            "pinyin": "xiào",
            "phrase": "欢笑",
            "prompt": "欢笑的笑",
            "audio": "assets/audio/c_7ecdccce74.mp3"
          },
          {
            "char": "再",
            "pinyin": "zài",
            "phrase": "再说",
            "prompt": "再说的再",
            "audio": "assets/audio/c_68de6a08a6.mp3"
          }
        ]
      },
      {
        "id": "1b-k10-W",
        "unit": "第4单元",
        "title": "第10课：端午粽（会写字）",
        "lessonTitle": "第10课：端午粽",
        "category": "会写字",
        "items": [
          {
            "char": "午",
            "pinyin": "wǔ",
            "phrase": "中午",
            "prompt": "中午的午",
            "audio": "assets/audio/c_1ee14d54af.mp3"
          },
          {
            "char": "节",
            "pinyin": "jié",
            "phrase": "节日",
            "prompt": "节日的节",
            "audio": "assets/audio/c_061ce1883d.mp3"
          },
          {
            "char": "叶",
            "pinyin": "yè",
            "phrase": "树叶",
            "prompt": "树叶的叶",
            "audio": "assets/audio/c_d2db23b890.mp3"
          },
          {
            "char": "米",
            "pinyin": "mǐ",
            "phrase": "纳米",
            "prompt": "纳米的米",
            "audio": "assets/audio/c_a581abca9d.mp3"
          },
          {
            "char": "真",
            "pinyin": "zhēn",
            "phrase": "认真",
            "prompt": "认真的真",
            "audio": "assets/audio/c_99fc0be0b7.mp3"
          },
          {
            "char": "分",
            "pinyin": "fēn",
            "phrase": "分开",
            "prompt": "分开的分",
            "audio": "assets/audio/c_6e4ec7c509.mp3"
          },
          {
            "char": "豆",
            "pinyin": "dòu",
            "phrase": "豌豆",
            "prompt": "豌豆的豆",
            "audio": "assets/audio/c_e16e94b49f.mp3"
          }
        ]
      },
      {
        "id": "1b-k11-W",
        "unit": "第4单元",
        "title": "第11课：彩虹（会写字）",
        "lessonTitle": "第11课：彩虹",
        "category": "会写字",
        "items": [
          {
            "char": "那",
            "pinyin": "nà",
            "phrase": "那边",
            "prompt": "那边的那",
            "audio": "assets/audio/c_36e1fe525c.mp3"
          },
          {
            "char": "着",
            "pinyin": "zhe",
            "phrase": "看着",
            "prompt": "看着的着",
            "audio": "assets/audio/c_f5e4960520.mp3"
          },
          {
            "char": "到",
            "pinyin": "dào",
            "phrase": "到底",
            "prompt": "到底的到",
            "audio": "assets/audio/c_992c5e9576.mp3"
          },
          {
            "char": "高",
            "pinyin": "gāo",
            "phrase": "高兴",
            "prompt": "高兴的高",
            "audio": "assets/audio/c_98266d5233.mp3"
          },
          {
            "char": "兴",
            "pinyin": "xìng",
            "phrase": "高兴",
            "prompt": "高兴的兴",
            "audio": "assets/audio/c_09d7d2f593.mp3"
          },
          {
            "char": "千",
            "pinyin": "qiān",
            "phrase": "秋千",
            "prompt": "秋千的千",
            "audio": "assets/audio/c_2902e6e779.mp3"
          },
          {
            "char": "成",
            "pinyin": "chéng",
            "phrase": "成功",
            "prompt": "成功的成",
            "audio": "assets/audio/c_ceaaac56a6.mp3"
          }
        ]
      },
      {
        "id": "1b-s5-W",
        "unit": "第5单元",
        "title": "识字5：动物儿歌（会写字）",
        "lessonTitle": "识字5：动物儿歌",
        "category": "会写字",
        "items": [
          {
            "char": "间",
            "pinyin": "jiān",
            "phrase": "中间",
            "prompt": "中间的间",
            "audio": "assets/audio/c_f2720b0311.mp3"
          },
          {
            "char": "迷",
            "pinyin": "mí",
            "phrase": "迷路",
            "prompt": "迷路的迷",
            "audio": "assets/audio/c_34cb88d77e.mp3"
          },
          {
            "char": "造",
            "pinyin": "zào",
            "phrase": "创造",
            "prompt": "创造的造",
            "audio": "assets/audio/c_765ab01828.mp3"
          },
          {
            "char": "运",
            "pinyin": "yùn",
            "phrase": "幸运",
            "prompt": "幸运的运",
            "audio": "assets/audio/c_1096f17d17.mp3"
          },
          {
            "char": "池",
            "pinyin": "chí",
            "phrase": "池塘",
            "prompt": "池塘的池",
            "audio": "assets/audio/c_244d074a18.mp3"
          },
          {
            "char": "欢",
            "pinyin": "huān",
            "phrase": "欢笑",
            "prompt": "欢笑的欢",
            "audio": "assets/audio/c_6040db1af9.mp3"
          },
          {
            "char": "网",
            "pinyin": "wǎng",
            "phrase": "网球",
            "prompt": "网球的网",
            "audio": "assets/audio/c_0c8faa89ad.mp3"
          }
        ]
      },
      {
        "id": "1b-s6-W",
        "unit": "第5单元",
        "title": "识字6：古对今（会写字）",
        "lessonTitle": "识字6：古对今",
        "category": "会写字",
        "items": [
          {
            "char": "古",
            "pinyin": "gǔ",
            "phrase": "古代",
            "prompt": "古代的古",
            "audio": "assets/audio/c_05241a2069.mp3"
          },
          {
            "char": "凉",
            "pinyin": "liáng",
            "phrase": "清凉",
            "prompt": "清凉的凉",
            "audio": "assets/audio/c_dee6428579.mp3"
          },
          {
            "char": "细",
            "pinyin": "xì",
            "phrase": "仔细",
            "prompt": "仔细的细",
            "audio": "assets/audio/c_8db686b791.mp3"
          },
          {
            "char": "夕",
            "pinyin": "xī",
            "phrase": "夕阳",
            "prompt": "夕阳的夕",
            "audio": "assets/audio/c_49294fc472.mp3"
          },
          {
            "char": "李",
            "pinyin": "lǐ",
            "phrase": "李白",
            "prompt": "李白的李",
            "audio": "assets/audio/c_5ed443eb89.mp3"
          },
          {
            "char": "语",
            "pinyin": "yǔ",
            "phrase": "语调",
            "prompt": "语调的语",
            "audio": "assets/audio/c_774ce9d622.mp3"
          },
          {
            "char": "香",
            "pinyin": "xiāng",
            "phrase": "香甜",
            "prompt": "香甜的香",
            "audio": "assets/audio/c_6d19a80525.mp3"
          }
        ]
      },
      {
        "id": "1b-s7-W",
        "unit": "第5单元",
        "title": "识字7：操场上（会写字）",
        "lessonTitle": "识字7：操场上",
        "category": "会写字",
        "items": [
          {
            "char": "打",
            "pinyin": "dǎ",
            "phrase": "打扮",
            "prompt": "打扮的打",
            "audio": "assets/audio/c_d9d3ca8c63.mp3"
          },
          {
            "char": "拍",
            "pinyin": "pāi",
            "phrase": "拍打",
            "prompt": "拍打的拍",
            "audio": "assets/audio/c_42e75bf9dd.mp3"
          },
          {
            "char": "跑",
            "pinyin": "pǎo",
            "phrase": "赛跑",
            "prompt": "赛跑的跑",
            "audio": "assets/audio/c_9092ed4a00.mp3"
          },
          {
            "char": "足",
            "pinyin": "zú",
            "phrase": "足迹",
            "prompt": "足迹的足",
            "audio": "assets/audio/c_103c4dd665.mp3"
          },
          {
            "char": "声",
            "pinyin": "shēng",
            "phrase": "歌声",
            "prompt": "歌声的声",
            "audio": "assets/audio/c_65b38f502a.mp3"
          },
          {
            "char": "身",
            "pinyin": "shēn",
            "phrase": "船身",
            "prompt": "船身的身",
            "audio": "assets/audio/c_d19c2a0226.mp3"
          },
          {
            "char": "体",
            "pinyin": "tǐ",
            "phrase": "身体",
            "prompt": "身体的体",
            "audio": "assets/audio/c_2d6e632533.mp3"
          }
        ]
      },
      {
        "id": "1b-s8-W",
        "unit": "第5单元",
        "title": "识字8：人之初（会写字）",
        "lessonTitle": "识字8：人之初",
        "category": "会写字",
        "items": [
          {
            "char": "之",
            "pinyin": "zhī",
            "phrase": "总之",
            "prompt": "总之的之",
            "audio": "assets/audio/c_798be3cf3f.mp3"
          },
          {
            "char": "相",
            "pinyin": "xiāng",
            "phrase": "互相",
            "prompt": "互相的相",
            "audio": "assets/audio/c_d059423b68.mp3"
          },
          {
            "char": "近",
            "pinyin": "jìn",
            "phrase": "将近",
            "prompt": "将近的近",
            "audio": "assets/audio/c_dde351b702.mp3"
          },
          {
            "char": "习",
            "pinyin": "xí",
            "phrase": "学习",
            "prompt": "学习的习",
            "audio": "assets/audio/c_b80fd7e3f0.mp3"
          },
          {
            "char": "远",
            "pinyin": "yuǎn",
            "phrase": "永远",
            "prompt": "永远的远",
            "audio": "assets/audio/c_cba150f4c1.mp3"
          },
          {
            "char": "玉",
            "pinyin": "yù",
            "phrase": "玉米",
            "prompt": "玉米的玉",
            "audio": "assets/audio/c_1a21e0ba7b.mp3"
          },
          {
            "char": "义",
            "pinyin": "yì",
            "phrase": "意义",
            "prompt": "意义的义",
            "audio": "assets/audio/c_02db4e26fa.mp3"
          }
        ]
      },
      {
        "id": "1b-k12-W",
        "unit": "第6单元",
        "title": "第12课：古诗二首（会写字）",
        "lessonTitle": "第12课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "首",
            "pinyin": "shǒu",
            "phrase": "昂首",
            "prompt": "昂首的首",
            "audio": "assets/audio/c_8f3f278ffa.mp3"
          },
          {
            "char": "采",
            "pinyin": "cǎi",
            "phrase": "采用",
            "prompt": "采用的采",
            "audio": "assets/audio/c_5ea91b8306.mp3"
          },
          {
            "char": "无",
            "pinyin": "wú",
            "phrase": "无论",
            "prompt": "无论的无",
            "audio": "assets/audio/c_e5b9784fd8.mp3"
          },
          {
            "char": "树",
            "pinyin": "shù",
            "phrase": "杨树",
            "prompt": "杨树的树",
            "audio": "assets/audio/c_f491c1a683.mp3"
          },
          {
            "char": "爱",
            "pinyin": "ài",
            "phrase": "可爱",
            "prompt": "可爱的爱",
            "audio": "assets/audio/c_3bb88c1879.mp3"
          },
          {
            "char": "尖",
            "pinyin": "jiān",
            "phrase": "脚尖",
            "prompt": "脚尖的尖",
            "audio": "assets/audio/c_2cb7ba112c.mp3"
          },
          {
            "char": "角",
            "pinyin": "jiǎo",
            "phrase": "尖角",
            "prompt": "尖角的角",
            "audio": "assets/audio/c_4dec1d30a2.mp3"
          }
        ]
      },
      {
        "id": "1b-k13-W",
        "unit": "第6单元",
        "title": "第13课：荷叶圆圆（会写字）",
        "lessonTitle": "第13课：荷叶圆圆",
        "category": "会写字",
        "items": [
          {
            "char": "亮",
            "pinyin": "liàng",
            "phrase": "明亮",
            "prompt": "明亮的亮",
            "audio": "assets/audio/c_e7656242c8.mp3"
          },
          {
            "char": "机",
            "pinyin": "jī",
            "phrase": "飞机",
            "prompt": "飞机的机",
            "audio": "assets/audio/c_004ff0fc05.mp3"
          },
          {
            "char": "台",
            "pinyin": "tái",
            "phrase": "台灯",
            "prompt": "台灯的台",
            "audio": "assets/audio/c_601f5d04ec.mp3"
          },
          {
            "char": "放",
            "pinyin": "fàng",
            "phrase": "放假",
            "prompt": "放假的放",
            "audio": "assets/audio/c_ed17288d03.mp3"
          },
          {
            "char": "鱼",
            "pinyin": "yú",
            "phrase": "捕鱼",
            "prompt": "捕鱼的鱼",
            "audio": "assets/audio/c_38f5bec3a1.mp3"
          },
          {
            "char": "朵",
            "pinyin": "duǒ",
            "phrase": "花朵",
            "prompt": "花朵的朵",
            "audio": "assets/audio/c_9b90ee7214.mp3"
          },
          {
            "char": "美",
            "pinyin": "měi",
            "phrase": "美丽",
            "prompt": "美丽的美",
            "audio": "assets/audio/c_751eba2530.mp3"
          }
        ]
      },
      {
        "id": "1b-k14-W",
        "unit": "第6单元",
        "title": "第14课：要下雨了（会写字）",
        "lessonTitle": "第14课：要下雨了",
        "category": "会写字",
        "items": [
          {
            "char": "直",
            "pinyin": "zhí",
            "phrase": "笔直",
            "prompt": "笔直的直",
            "audio": "assets/audio/c_603655fa8e.mp3"
          },
          {
            "char": "呀",
            "pinyin": "ya",
            "phrase": "快呀",
            "prompt": "快呀的呀",
            "audio": "assets/audio/c_c8d9a3ca9d.mp3"
          },
          {
            "char": "边",
            "pinyin": "biān",
            "phrase": "那边",
            "prompt": "那边的边",
            "audio": "assets/audio/c_1d0bea5621.mp3"
          },
          {
            "char": "呢",
            "pinyin": "ne",
            "phrase": "你呢",
            "prompt": "你呢的呢",
            "audio": "assets/audio/c_80ce0f2749.mp3"
          },
          {
            "char": "吗",
            "pinyin": "ma",
            "phrase": "好吗",
            "prompt": "好吗的吗",
            "audio": "assets/audio/c_5c1ea2b1ab.mp3"
          },
          {
            "char": "吧",
            "pinyin": "ba",
            "phrase": "走吧",
            "prompt": "走吧的吧",
            "audio": "assets/audio/c_7462ba1c56.mp3"
          },
          {
            "char": "加",
            "pinyin": "jiā",
            "phrase": "加工",
            "prompt": "加工的加",
            "audio": "assets/audio/c_4a91f39772.mp3"
          }
        ]
      },
      {
        "id": "1b-k15-W",
        "unit": "第7单元",
        "title": "第15课：文具的家（会写字）",
        "lessonTitle": "第15课：文具的家",
        "category": "会写字",
        "items": [
          {
            "char": "文",
            "pinyin": "wén",
            "phrase": "文艺",
            "prompt": "文艺的文",
            "audio": "assets/audio/c_1a0dc170ac.mp3"
          },
          {
            "char": "次",
            "pinyin": "cì",
            "phrase": "次序",
            "prompt": "次序的次",
            "audio": "assets/audio/c_d1ce8dada5.mp3"
          },
          {
            "char": "找",
            "pinyin": "zhǎo",
            "phrase": "寻找",
            "prompt": "寻找的找",
            "audio": "assets/audio/c_ad49c98d44.mp3"
          },
          {
            "char": "平",
            "pinyin": "píng",
            "phrase": "平常",
            "prompt": "平常的平",
            "audio": "assets/audio/c_bb3f31bc40.mp3"
          },
          {
            "char": "办",
            "pinyin": "bàn",
            "phrase": "办法",
            "prompt": "办法的办",
            "audio": "assets/audio/c_c6ce520501.mp3"
          },
          {
            "char": "让",
            "pinyin": "ràng",
            "phrase": "就让",
            "prompt": "就让的让",
            "audio": "assets/audio/c_eaba8208a0.mp3"
          },
          {
            "char": "包",
            "pinyin": "bāo",
            "phrase": "包括",
            "prompt": "包括的包",
            "audio": "assets/audio/c_6e318bed23.mp3"
          }
        ]
      },
      {
        "id": "1b-k16-W",
        "unit": "第7单元",
        "title": "第16课：一分钟（会写字）",
        "lessonTitle": "第16课：一分钟",
        "category": "会写字",
        "items": [
          {
            "char": "钟",
            "pinyin": "zhōng",
            "phrase": "钟楼",
            "prompt": "钟楼的钟",
            "audio": "assets/audio/c_3494faf6fb.mp3"
          },
          {
            "char": "丁",
            "pinyin": "dīng",
            "phrase": "丁零",
            "prompt": "丁零的丁",
            "audio": "assets/audio/c_d4556eaaf4.mp3"
          },
          {
            "char": "元",
            "pinyin": "yuán",
            "phrase": "单元",
            "prompt": "单元的元",
            "audio": "assets/audio/c_a5245de993.mp3"
          },
          {
            "char": "共",
            "pinyin": "gòng",
            "phrase": "共同",
            "prompt": "共同的共",
            "audio": "assets/audio/c_f37fe4a07d.mp3"
          },
          {
            "char": "已",
            "pinyin": "yǐ",
            "phrase": "已经",
            "prompt": "已经的已",
            "audio": "assets/audio/c_937a1922ff.mp3"
          },
          {
            "char": "经",
            "pinyin": "jīng",
            "phrase": "已经",
            "prompt": "已经的经",
            "audio": "assets/audio/c_ee0f3931ab.mp3"
          },
          {
            "char": "坐",
            "pinyin": "zuò",
            "phrase": "坐在",
            "prompt": "坐在的坐",
            "audio": "assets/audio/c_d19bd36e38.mp3"
          }
        ]
      },
      {
        "id": "1b-k17-W",
        "unit": "第7单元",
        "title": "第17课：动物王国开大会（会写字）",
        "lessonTitle": "第17课：动物王国开大会",
        "category": "会写字",
        "items": [
          {
            "char": "要",
            "pinyin": "yào",
            "phrase": "主要",
            "prompt": "主要的要",
            "audio": "assets/audio/c_d510aa8282.mp3"
          },
          {
            "char": "连",
            "pinyin": "lián",
            "phrase": "连同",
            "prompt": "连同的连",
            "audio": "assets/audio/c_20ac1b865f.mp3"
          },
          {
            "char": "百",
            "pinyin": "bǎi",
            "phrase": "百姓",
            "prompt": "百姓的百",
            "audio": "assets/audio/c_4273065d02.mp3"
          },
          {
            "char": "还",
            "pinyin": "hái",
            "phrase": "还有",
            "prompt": "还有的还",
            "audio": "assets/audio/c_8a7a81c8d0.mp3"
          },
          {
            "char": "舌",
            "pinyin": "shé",
            "phrase": "舌头",
            "prompt": "舌头的舌",
            "audio": "assets/audio/c_030f21398e.mp3"
          },
          {
            "char": "点",
            "pinyin": "diǎn",
            "phrase": "点头",
            "prompt": "点头的点",
            "audio": "assets/audio/c_9992a435af.mp3"
          }
        ]
      },
      {
        "id": "1b-k18-W",
        "unit": "第7单元",
        "title": "第18课：小猴子下山（会写字）",
        "lessonTitle": "第18课：小猴子下山",
        "category": "会写字",
        "items": [
          {
            "char": "块",
            "pinyin": "kuài",
            "phrase": "一块",
            "prompt": "一块的块",
            "audio": "assets/audio/c_15746513df.mp3"
          },
          {
            "char": "非",
            "pinyin": "fēi",
            "phrase": "非常",
            "prompt": "非常的非",
            "audio": "assets/audio/c_811f5ff14f.mp3"
          },
          {
            "char": "常",
            "pinyin": "cháng",
            "phrase": "平常",
            "prompt": "平常的常",
            "audio": "assets/audio/c_bb921a7946.mp3"
          },
          {
            "char": "往",
            "pinyin": "wǎng",
            "phrase": "往常",
            "prompt": "往常的往",
            "audio": "assets/audio/c_25a6b3f0b9.mp3"
          },
          {
            "char": "瓜",
            "pinyin": "guā",
            "phrase": "西瓜",
            "prompt": "西瓜的瓜",
            "audio": "assets/audio/c_d3cf889d3d.mp3"
          },
          {
            "char": "进",
            "pinyin": "jìn",
            "phrase": "行进",
            "prompt": "行进的进",
            "audio": "assets/audio/c_4687380cc1.mp3"
          },
          {
            "char": "空",
            "pinyin": "kōng",
            "phrase": "天空",
            "prompt": "天空的空",
            "audio": "assets/audio/c_159a87b985.mp3"
          }
        ]
      },
      {
        "id": "1b-k19-W",
        "unit": "第8单元",
        "title": "第19课：棉花姑娘（会写字）",
        "lessonTitle": "第19课：棉花姑娘",
        "category": "会写字",
        "items": [
          {
            "char": "病",
            "pinyin": "bìng",
            "phrase": "毛病",
            "prompt": "毛病的病",
            "audio": "assets/audio/c_762d5335b5.mp3"
          },
          {
            "char": "医",
            "pinyin": "yī",
            "phrase": "医生",
            "prompt": "医生的医",
            "audio": "assets/audio/c_0e346a22a1.mp3"
          },
          {
            "char": "别",
            "pinyin": "bié",
            "phrase": "特别",
            "prompt": "特别的别",
            "audio": "assets/audio/c_0f343da6eb.mp3"
          },
          {
            "char": "干",
            "pinyin": "gàn",
            "phrase": "干活",
            "prompt": "干活的干",
            "audio": "assets/audio/c_c94ed56857.mp3"
          },
          {
            "char": "奇",
            "pinyin": "qí",
            "phrase": "奇怪",
            "prompt": "奇怪的奇",
            "audio": "assets/audio/c_fb415b7ffa.mp3"
          },
          {
            "char": "七",
            "pinyin": "qī",
            "phrase": "七月",
            "prompt": "七月的七",
            "audio": "assets/audio/c_9b55c79423.mp3"
          },
          {
            "char": "星",
            "pinyin": "xīng",
            "phrase": "火星",
            "prompt": "火星的星",
            "audio": "assets/audio/c_56d5619b6a.mp3"
          }
        ]
      },
      {
        "id": "1b-k20-W",
        "unit": "第8单元",
        "title": "第20课：咕咚（会写字）",
        "lessonTitle": "第20课：咕咚",
        "category": "会写字",
        "items": [
          {
            "char": "吓",
            "pinyin": "xià",
            "phrase": "吓一跳",
            "prompt": "吓一跳的吓",
            "audio": "assets/audio/c_ce842e2395.mp3"
          },
          {
            "char": "怕",
            "pinyin": "pà",
            "phrase": "害怕",
            "prompt": "害怕的怕",
            "audio": "assets/audio/c_1c440d20a4.mp3"
          },
          {
            "char": "跟",
            "pinyin": "gēn",
            "phrase": "跟前",
            "prompt": "跟前的跟",
            "audio": "assets/audio/c_7402db7a40.mp3"
          },
          {
            "char": "家",
            "pinyin": "jiā",
            "phrase": "回家",
            "prompt": "回家的家",
            "audio": "assets/audio/c_69c42071db.mp3"
          },
          {
            "char": "羊",
            "pinyin": "yáng",
            "phrase": "羊肉",
            "prompt": "羊肉的羊",
            "audio": "assets/audio/c_abb74b1a5d.mp3"
          },
          {
            "char": "象",
            "pinyin": "xiàng",
            "phrase": "大象",
            "prompt": "大象的象",
            "audio": "assets/audio/c_c254d85d04.mp3"
          },
          {
            "char": "都",
            "pinyin": "dōu",
            "phrase": "都是",
            "prompt": "都是的都",
            "audio": "assets/audio/c_15f8ae8896.mp3"
          }
        ]
      },
      {
        "id": "1b-k21-W",
        "unit": "第8单元",
        "title": "第21课：小壁虎借尾巴（会写字）",
        "lessonTitle": "第21课：小壁虎借尾巴",
        "category": "会写字",
        "items": [
          {
            "char": "捉",
            "pinyin": "zhuō",
            "phrase": "捉住",
            "prompt": "捉住的捉",
            "audio": "assets/audio/c_dfad3bc28b.mp3"
          },
          {
            "char": "条",
            "pinyin": "tiáo",
            "phrase": "一条鱼",
            "prompt": "一条鱼的条",
            "audio": "assets/audio/c_eaead89dd4.mp3"
          },
          {
            "char": "爬",
            "pinyin": "pá",
            "phrase": "爬山",
            "prompt": "爬山的爬",
            "audio": "assets/audio/c_c3837b02de.mp3"
          },
          {
            "char": "姐",
            "pinyin": "jiě",
            "phrase": "姐姐",
            "prompt": "姐姐的姐",
            "audio": "assets/audio/c_725f1e19b0.mp3"
          },
          {
            "char": "您",
            "pinyin": "nín",
            "phrase": "您好",
            "prompt": "您好的您",
            "audio": "assets/audio/c_ceecb5099d.mp3"
          },
          {
            "char": "草",
            "pinyin": "cǎo",
            "phrase": "枯草",
            "prompt": "枯草的草",
            "audio": "assets/audio/c_2fd382756c.mp3"
          },
          {
            "char": "房",
            "pinyin": "fáng",
            "phrase": "房屋",
            "prompt": "房屋的房",
            "audio": "assets/audio/c_edb6c9031a.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g2s",
    "label": "二年级上册",
    "edition": "统编版（2016通行版）",
    "status": "verified",
    "writingCount": 250,
    "recognitionCount": 0,
    "lessonCount": 28,
    "charTypeSummary": "写字表 250 字（28 课/园地）",
    "source": "统编版（2016通行版）写字表/识字表（索引参考 feischi/panda-strokes MIT，组词独立编写并核对）",
    "editionNote": "收录写字表全部 250 字，组词与听写提示均为独立编写。",
    "lessons": [
      {
        "id": "2a-k1-W",
        "unit": "第1单元",
        "title": "第1课：小蝌蚪找妈妈（会写字）",
        "lessonTitle": "第1课：小蝌蚪找妈妈",
        "category": "会写字",
        "items": [
          {
            "char": "两",
            "pinyin": "liǎng",
            "phrase": "两个",
            "prompt": "两个的两",
            "audio": "assets/audio/c_718976161d.mp3"
          },
          {
            "char": "哪",
            "pinyin": "nǎ",
            "phrase": "哪里",
            "prompt": "哪里的哪",
            "audio": "assets/audio/c_3448afd4a7.mp3"
          },
          {
            "char": "宽",
            "pinyin": "kuān",
            "phrase": "宽阔",
            "prompt": "宽阔的宽",
            "audio": "assets/audio/c_4c3687a0dd.mp3"
          },
          {
            "char": "顶",
            "pinyin": "dǐng",
            "phrase": "头顶",
            "prompt": "头顶的顶",
            "audio": "assets/audio/c_2f611e1977.mp3"
          },
          {
            "char": "眼",
            "pinyin": "yǎn",
            "phrase": "眼睛",
            "prompt": "眼睛的眼",
            "audio": "assets/audio/c_5ce0efba9c.mp3"
          },
          {
            "char": "睛",
            "pinyin": "jīng",
            "phrase": "眼睛",
            "prompt": "眼睛的睛",
            "audio": "assets/audio/c_29aa6abdab.mp3"
          },
          {
            "char": "肚",
            "pinyin": "dù",
            "phrase": "肚皮",
            "prompt": "肚皮的肚",
            "audio": "assets/audio/c_3d6158fe78.mp3"
          },
          {
            "char": "皮",
            "pinyin": "pí",
            "phrase": "肚皮",
            "prompt": "肚皮的皮",
            "audio": "assets/audio/c_dac46ed211.mp3"
          },
          {
            "char": "孩",
            "pinyin": "hái",
            "phrase": "孩子",
            "prompt": "孩子的孩",
            "audio": "assets/audio/c_eaea6e84e3.mp3"
          },
          {
            "char": "跳",
            "pinyin": "tiào",
            "phrase": "跳舞",
            "prompt": "跳舞的跳",
            "audio": "assets/audio/c_c282514c67.mp3"
          }
        ]
      },
      {
        "id": "2a-k2-W",
        "unit": "第1单元",
        "title": "第2课：我是什么（会写字）",
        "lessonTitle": "第2课：我是什么",
        "category": "会写字",
        "items": [
          {
            "char": "变",
            "pinyin": "biàn",
            "phrase": "变化",
            "prompt": "变化的变",
            "audio": "assets/audio/c_672268d680.mp3"
          },
          {
            "char": "极",
            "pinyin": "jí",
            "phrase": "极了",
            "prompt": "极了的极",
            "audio": "assets/audio/c_4aa1ed1bea.mp3"
          },
          {
            "char": "片",
            "pinyin": "piàn",
            "phrase": "一片",
            "prompt": "一片的片",
            "audio": "assets/audio/c_9fb2ed970d.mp3"
          },
          {
            "char": "傍",
            "pinyin": "bàng",
            "phrase": "傍晚",
            "prompt": "傍晚的傍",
            "audio": "assets/audio/c_43fef0cae3.mp3"
          },
          {
            "char": "海",
            "pinyin": "hǎi",
            "phrase": "海洋",
            "prompt": "海洋的海",
            "audio": "assets/audio/c_f4244a13ac.mp3"
          },
          {
            "char": "洋",
            "pinyin": "yáng",
            "phrase": "海洋",
            "prompt": "海洋的洋",
            "audio": "assets/audio/c_d361f9a6b6.mp3"
          },
          {
            "char": "作",
            "pinyin": "zuò",
            "phrase": "工作",
            "prompt": "工作的作",
            "audio": "assets/audio/c_5865f47966.mp3"
          },
          {
            "char": "坏",
            "pinyin": "huài",
            "phrase": "坏事",
            "prompt": "坏事的坏",
            "audio": "assets/audio/c_f8179f86e9.mp3"
          },
          {
            "char": "给",
            "pinyin": "gěi",
            "phrase": "送给",
            "prompt": "送给的给",
            "audio": "assets/audio/c_6e23973a02.mp3"
          },
          {
            "char": "带",
            "pinyin": "dài",
            "phrase": "带领",
            "prompt": "带领的带",
            "audio": "assets/audio/c_7da50145a8.mp3"
          }
        ]
      },
      {
        "id": "2a-k3-W",
        "unit": "第1单元",
        "title": "第3课：植物妈妈有办法（会写字）",
        "lessonTitle": "第3课：植物妈妈有办法",
        "category": "会写字",
        "items": [
          {
            "char": "法",
            "pinyin": "fǎ",
            "phrase": "办法",
            "prompt": "办法的法",
            "audio": "assets/audio/c_8ec16a3b31.mp3"
          },
          {
            "char": "如",
            "pinyin": "rú",
            "phrase": "如果",
            "prompt": "如果的如",
            "audio": "assets/audio/c_daf9bf54f8.mp3"
          },
          {
            "char": "公",
            "pinyin": "gōng",
            "phrase": "公园",
            "prompt": "公园的公",
            "audio": "assets/audio/c_8bb47c0724.mp3"
          },
          {
            "char": "它",
            "pinyin": "tā",
            "phrase": "它们",
            "prompt": "它们的它",
            "audio": "assets/audio/c_fb3209d936.mp3"
          },
          {
            "char": "娃",
            "pinyin": "wá",
            "phrase": "娃娃",
            "prompt": "娃娃的娃",
            "audio": "assets/audio/c_5812a2d33d.mp3"
          },
          {
            "char": "她",
            "pinyin": "tā",
            "phrase": "她们",
            "prompt": "她们的她",
            "audio": "assets/audio/c_d2cfa086fd.mp3"
          },
          {
            "char": "毛",
            "pinyin": "máo",
            "phrase": "皮毛",
            "prompt": "皮毛的毛",
            "audio": "assets/audio/c_9436e9d0b9.mp3"
          },
          {
            "char": "更",
            "pinyin": "gèng",
            "phrase": "更加",
            "prompt": "更加的更",
            "audio": "assets/audio/c_b0fb03736f.mp3"
          },
          {
            "char": "知",
            "pinyin": "zhī",
            "phrase": "知识",
            "prompt": "知识的知",
            "audio": "assets/audio/c_0fdf8b7ec0.mp3"
          },
          {
            "char": "识",
            "pinyin": "shí",
            "phrase": "认识",
            "prompt": "认识的识",
            "audio": "assets/audio/c_30ab3511ec.mp3"
          }
        ]
      },
      {
        "id": "2a-s1-W",
        "unit": "第2单元",
        "title": "识字1：场景歌（会写字）",
        "lessonTitle": "识字1：场景歌",
        "category": "会写字",
        "items": [
          {
            "char": "处",
            "pinyin": "chù",
            "phrase": "到处",
            "prompt": "到处的处",
            "audio": "assets/audio/c_b1a0e8e6b7.mp3"
          },
          {
            "char": "园",
            "pinyin": "yuán",
            "phrase": "花园",
            "prompt": "花园的园",
            "audio": "assets/audio/c_837f405a6b.mp3"
          },
          {
            "char": "桥",
            "pinyin": "qiáo",
            "phrase": "石桥",
            "prompt": "石桥的桥",
            "audio": "assets/audio/c_ead06eb0a5.mp3"
          },
          {
            "char": "群",
            "pinyin": "qún",
            "phrase": "群山",
            "prompt": "群山的群",
            "audio": "assets/audio/c_407185864c.mp3"
          },
          {
            "char": "队",
            "pinyin": "duì",
            "phrase": "队旗",
            "prompt": "队旗的队",
            "audio": "assets/audio/c_41d5c8bdde.mp3"
          },
          {
            "char": "旗",
            "pinyin": "qí",
            "phrase": "队旗",
            "prompt": "队旗的旗",
            "audio": "assets/audio/c_f4ebd1d7d9.mp3"
          },
          {
            "char": "铜",
            "pinyin": "tóng",
            "phrase": "铜号",
            "prompt": "铜号的铜",
            "audio": "assets/audio/c_a057e36041.mp3"
          },
          {
            "char": "号",
            "pinyin": "hào",
            "phrase": "口号",
            "prompt": "口号的号",
            "audio": "assets/audio/c_bd1d4e013f.mp3"
          },
          {
            "char": "领",
            "pinyin": "lǐng",
            "phrase": "带领",
            "prompt": "带领的领",
            "audio": "assets/audio/c_415dd72502.mp3"
          },
          {
            "char": "巾",
            "pinyin": "jīn",
            "phrase": "围巾",
            "prompt": "围巾的巾",
            "audio": "assets/audio/c_f8021d0bbe.mp3"
          }
        ]
      },
      {
        "id": "2a-s2-W",
        "unit": "第2单元",
        "title": "识字2：树之歌（会写字）",
        "lessonTitle": "识字2：树之歌",
        "category": "会写字",
        "items": [
          {
            "char": "杨",
            "pinyin": "yáng",
            "phrase": "杨树",
            "prompt": "杨树的杨",
            "audio": "assets/audio/c_e9a03c9bfd.mp3"
          },
          {
            "char": "壮",
            "pinyin": "zhuàng",
            "phrase": "粗壮",
            "prompt": "粗壮的壮",
            "audio": "assets/audio/c_93ffd7a4aa.mp3"
          },
          {
            "char": "桐",
            "pinyin": "tóng",
            "phrase": "梧桐",
            "prompt": "梧桐的桐",
            "audio": "assets/audio/c_ed3894b392.mp3"
          },
          {
            "char": "枫",
            "pinyin": "fēng",
            "phrase": "枫树",
            "prompt": "枫树的枫",
            "audio": "assets/audio/c_de0fdcc45c.mp3"
          },
          {
            "char": "松",
            "pinyin": "sōng",
            "phrase": "松柏",
            "prompt": "松柏的松",
            "audio": "assets/audio/c_102cbdf944.mp3"
          },
          {
            "char": "柏",
            "pinyin": "bǎi",
            "phrase": "松柏",
            "prompt": "松柏的柏",
            "audio": "assets/audio/c_9f4dbf4e7c.mp3"
          },
          {
            "char": "棉",
            "pinyin": "mián",
            "phrase": "木棉",
            "prompt": "木棉的棉",
            "audio": "assets/audio/c_81efef9f33.mp3"
          },
          {
            "char": "杉",
            "pinyin": "shān",
            "phrase": "水杉",
            "prompt": "水杉的杉",
            "audio": "assets/audio/c_322a773aa7.mp3"
          },
          {
            "char": "化",
            "pinyin": "huà",
            "phrase": "化石",
            "prompt": "化石的化",
            "audio": "assets/audio/c_f6e44c15b7.mp3"
          },
          {
            "char": "桂",
            "pinyin": "guì",
            "phrase": "金桂",
            "prompt": "金桂的桂",
            "audio": "assets/audio/c_39009b5da2.mp3"
          }
        ]
      },
      {
        "id": "2a-s3-W",
        "unit": "第2单元",
        "title": "识字3：拍手歌（会写字）",
        "lessonTitle": "识字3：拍手歌",
        "category": "会写字",
        "items": [
          {
            "char": "歌",
            "pinyin": "gē",
            "phrase": "唱歌",
            "prompt": "唱歌的歌",
            "audio": "assets/audio/c_0f49d70109.mp3"
          },
          {
            "char": "写",
            "pinyin": "xiě",
            "phrase": "写字",
            "prompt": "写字的写",
            "audio": "assets/audio/c_ab9cfc0778.mp3"
          },
          {
            "char": "丛",
            "pinyin": "cóng",
            "phrase": "丛林",
            "prompt": "丛林的丛",
            "audio": "assets/audio/c_87053d23fd.mp3"
          },
          {
            "char": "深",
            "pinyin": "shēn",
            "phrase": "深处",
            "prompt": "深处的深",
            "audio": "assets/audio/c_dfcf0a455c.mp3"
          },
          {
            "char": "六",
            "pinyin": "liù",
            "phrase": "六月",
            "prompt": "六月的六",
            "audio": "assets/audio/c_d7cc5c6723.mp3"
          },
          {
            "char": "熊",
            "pinyin": "xióng",
            "phrase": "熊猫",
            "prompt": "熊猫的熊",
            "audio": "assets/audio/c_d07866bf85.mp3"
          },
          {
            "char": "猫",
            "pinyin": "māo",
            "phrase": "熊猫",
            "prompt": "熊猫的猫",
            "audio": "assets/audio/c_aa7e212cec.mp3"
          },
          {
            "char": "九",
            "pinyin": "jiǔ",
            "phrase": "九个",
            "prompt": "九个的九",
            "audio": "assets/audio/c_2c8064f4ae.mp3"
          },
          {
            "char": "朋",
            "pinyin": "péng",
            "phrase": "朋友",
            "prompt": "朋友的朋",
            "audio": "assets/audio/c_fcd3ec7266.mp3"
          },
          {
            "char": "友",
            "pinyin": "yǒu",
            "phrase": "朋友",
            "prompt": "朋友的友",
            "audio": "assets/audio/c_ce3141c914.mp3"
          }
        ]
      },
      {
        "id": "2a-s4-W",
        "unit": "第2单元",
        "title": "识字4：田家四季歌（会写字）",
        "lessonTitle": "识字4：田家四季歌",
        "category": "会写字",
        "items": [
          {
            "char": "季",
            "pinyin": "jì",
            "phrase": "四季",
            "prompt": "四季的季",
            "audio": "assets/audio/c_0edd643bcf.mp3"
          },
          {
            "char": "吹",
            "pinyin": "chuī",
            "phrase": "吹拂",
            "prompt": "吹拂的吹",
            "audio": "assets/audio/c_b665871941.mp3"
          },
          {
            "char": "肥",
            "pinyin": "féi",
            "phrase": "肥料",
            "prompt": "肥料的肥",
            "audio": "assets/audio/c_260ffbedef.mp3"
          },
          {
            "char": "农",
            "pinyin": "nóng",
            "phrase": "农事",
            "prompt": "农事的农",
            "audio": "assets/audio/c_7130845cd6.mp3"
          },
          {
            "char": "事",
            "pinyin": "shì",
            "phrase": "农事",
            "prompt": "农事的事",
            "audio": "assets/audio/c_334819cdc2.mp3"
          },
          {
            "char": "忙",
            "pinyin": "máng",
            "phrase": "连忙",
            "prompt": "连忙的忙",
            "audio": "assets/audio/c_83cb5b6d2b.mp3"
          },
          {
            "char": "归",
            "pinyin": "guī",
            "phrase": "归来",
            "prompt": "归来的归",
            "audio": "assets/audio/c_3a1936791b.mp3"
          },
          {
            "char": "戴",
            "pinyin": "dài",
            "phrase": "穿戴",
            "prompt": "穿戴的戴",
            "audio": "assets/audio/c_d2ca867db4.mp3"
          },
          {
            "char": "辛",
            "pinyin": "xīn",
            "phrase": "辛苦",
            "prompt": "辛苦的辛",
            "audio": "assets/audio/c_856cc224b0.mp3"
          },
          {
            "char": "苦",
            "pinyin": "kǔ",
            "phrase": "辛苦",
            "prompt": "辛苦的苦",
            "audio": "assets/audio/c_a96b26afb4.mp3"
          }
        ]
      },
      {
        "id": "2a-k4-W",
        "unit": "第3单元",
        "title": "第4课：曹冲称象（会写字）",
        "lessonTitle": "第4课：曹冲称象",
        "category": "会写字",
        "items": [
          {
            "char": "称",
            "pinyin": "chēng",
            "phrase": "称象",
            "prompt": "称象的称",
            "audio": "assets/audio/c_4cea2baa40.mp3"
          },
          {
            "char": "柱",
            "pinyin": "zhù",
            "phrase": "柱子",
            "prompt": "柱子的柱",
            "audio": "assets/audio/c_4d94663961.mp3"
          },
          {
            "char": "底",
            "pinyin": "dǐ",
            "phrase": "到底",
            "prompt": "到底的底",
            "audio": "assets/audio/c_bef7f10aa7.mp3"
          },
          {
            "char": "杆",
            "pinyin": "gǎn",
            "phrase": "秤杆",
            "prompt": "秤杆的杆",
            "audio": "assets/audio/c_f8dfc1f984.mp3"
          },
          {
            "char": "秤",
            "pinyin": "chèng",
            "phrase": "秤杆",
            "prompt": "秤杆的秤",
            "audio": "assets/audio/c_8cfb313d43.mp3"
          },
          {
            "char": "做",
            "pinyin": "zuò",
            "phrase": "做客",
            "prompt": "做客的做",
            "audio": "assets/audio/c_e45336a12e.mp3"
          },
          {
            "char": "岁",
            "pinyin": "suì",
            "phrase": "岁月",
            "prompt": "岁月的岁",
            "audio": "assets/audio/c_063764574e.mp3"
          },
          {
            "char": "站",
            "pinyin": "zhàn",
            "phrase": "小站",
            "prompt": "小站的站",
            "audio": "assets/audio/c_2e51da2b41.mp3"
          },
          {
            "char": "船",
            "pinyin": "chuán",
            "phrase": "船身",
            "prompt": "船身的船",
            "audio": "assets/audio/c_0b759b8174.mp3"
          },
          {
            "char": "然",
            "pinyin": "rán",
            "phrase": "果然",
            "prompt": "果然的然",
            "audio": "assets/audio/c_87aef45202.mp3"
          }
        ]
      },
      {
        "id": "2a-k5-W",
        "unit": "第3单元",
        "title": "第5课：玲玲的画（会写字）",
        "lessonTitle": "第5课：玲玲的画",
        "category": "会写字",
        "items": [
          {
            "char": "画",
            "pinyin": "huà",
            "phrase": "图画",
            "prompt": "图画的画",
            "audio": "assets/audio/c_c91ea32c21.mp3"
          },
          {
            "char": "幅",
            "pinyin": "fú",
            "phrase": "一幅",
            "prompt": "一幅的幅",
            "audio": "assets/audio/c_60675a5ee3.mp3"
          },
          {
            "char": "评",
            "pinyin": "píng",
            "phrase": "评奖",
            "prompt": "评奖的评",
            "audio": "assets/audio/c_84d730abb7.mp3"
          },
          {
            "char": "奖",
            "pinyin": "jiǎng",
            "phrase": "评奖",
            "prompt": "评奖的奖",
            "audio": "assets/audio/c_62e14ae1a2.mp3"
          },
          {
            "char": "纸",
            "pinyin": "zhǐ",
            "phrase": "报纸",
            "prompt": "报纸的纸",
            "audio": "assets/audio/c_dcf1874402.mp3"
          },
          {
            "char": "报",
            "pinyin": "bào",
            "phrase": "报纸",
            "prompt": "报纸的报",
            "audio": "assets/audio/c_15f8413efa.mp3"
          },
          {
            "char": "另",
            "pinyin": "lìng",
            "phrase": "另外",
            "prompt": "另外的另",
            "audio": "assets/audio/c_b0b59958ae.mp3"
          },
          {
            "char": "及",
            "pinyin": "jí",
            "phrase": "以及",
            "prompt": "以及的及",
            "audio": "assets/audio/c_be036ccd3c.mp3"
          },
          {
            "char": "拿",
            "pinyin": "ná",
            "phrase": "拿出",
            "prompt": "拿出的拿",
            "audio": "assets/audio/c_95afa77858.mp3"
          },
          {
            "char": "并",
            "pinyin": "bìng",
            "phrase": "并且",
            "prompt": "并且的并",
            "audio": "assets/audio/c_ea38e352c3.mp3"
          }
        ]
      },
      {
        "id": "2a-k6-W",
        "unit": "第3单元",
        "title": "第6课：一封信（会写字）",
        "lessonTitle": "第6课：一封信",
        "category": "会写字",
        "items": [
          {
            "char": "封",
            "pinyin": "fēng",
            "phrase": "封面",
            "prompt": "封面的封",
            "audio": "assets/audio/c_5c256f38be.mp3"
          },
          {
            "char": "信",
            "pinyin": "xìn",
            "phrase": "自信",
            "prompt": "自信的信",
            "audio": "assets/audio/c_3d9b218b5c.mp3"
          },
          {
            "char": "今",
            "pinyin": "jīn",
            "phrase": "今天",
            "prompt": "今天的今",
            "audio": "assets/audio/c_376ac8cc03.mp3"
          },
          {
            "char": "支",
            "pinyin": "zhī",
            "phrase": "一支",
            "prompt": "一支的支",
            "audio": "assets/audio/c_d639d6ac50.mp3"
          },
          {
            "char": "圆",
            "pinyin": "yuán",
            "phrase": "团圆",
            "prompt": "团圆的圆",
            "audio": "assets/audio/c_e80eee197f.mp3"
          },
          {
            "char": "珠",
            "pinyin": "zhū",
            "phrase": "汗珠",
            "prompt": "汗珠的珠",
            "audio": "assets/audio/c_a5c861ffb2.mp3"
          },
          {
            "char": "笔",
            "pinyin": "bǐ",
            "phrase": "笔直",
            "prompt": "笔直的笔",
            "audio": "assets/audio/c_65fd475162.mp3"
          },
          {
            "char": "灯",
            "pinyin": "dēng",
            "phrase": "台灯",
            "prompt": "台灯的灯",
            "audio": "assets/audio/c_a9d30d3f1c.mp3"
          },
          {
            "char": "电",
            "pinyin": "diàn",
            "phrase": "电影",
            "prompt": "电影的电",
            "audio": "assets/audio/c_8eca03d250.mp3"
          },
          {
            "char": "影",
            "pinyin": "yǐng",
            "phrase": "电影",
            "prompt": "电影的影",
            "audio": "assets/audio/c_66c8728d06.mp3"
          }
        ]
      },
      {
        "id": "2a-k7-W",
        "unit": "第3单元",
        "title": "第7课：妈妈睡了（会写字）",
        "lessonTitle": "第7课：妈妈睡了",
        "category": "会写字",
        "items": [
          {
            "char": "哄",
            "pinyin": "hǒng",
            "phrase": "哄孩子",
            "prompt": "哄孩子的哄",
            "audio": "assets/audio/c_57f3bfd46a.mp3"
          },
          {
            "char": "先",
            "pinyin": "xiān",
            "phrase": "先生",
            "prompt": "先生的先",
            "audio": "assets/audio/c_c295b1fab1.mp3"
          },
          {
            "char": "闭",
            "pinyin": "bì",
            "phrase": "闭眼",
            "prompt": "闭眼的闭",
            "audio": "assets/audio/c_ee4c508a8b.mp3"
          },
          {
            "char": "脸",
            "pinyin": "liǎn",
            "phrase": "鬼脸",
            "prompt": "鬼脸的脸",
            "audio": "assets/audio/c_3b38946974.mp3"
          },
          {
            "char": "沉",
            "pinyin": "chén",
            "phrase": "沉思",
            "prompt": "沉思的沉",
            "audio": "assets/audio/c_d6f2536e4a.mp3"
          },
          {
            "char": "发",
            "pinyin": "fā",
            "phrase": "出发",
            "prompt": "出发的发",
            "audio": "assets/audio/c_d638b17020.mp3"
          },
          {
            "char": "窗",
            "pinyin": "chuāng",
            "phrase": "窗外",
            "prompt": "窗外的窗",
            "audio": "assets/audio/c_8da2fbe163.mp3"
          },
          {
            "char": "沙",
            "pinyin": "shā",
            "phrase": "沙漠",
            "prompt": "沙漠的沙",
            "audio": "assets/audio/c_b3e06828bd.mp3"
          }
        ]
      },
      {
        "id": "2a-k8-W",
        "unit": "第4单元",
        "title": "第8课：古诗二首（会写字）",
        "lessonTitle": "第8课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "依",
            "pinyin": "yī",
            "phrase": "依旧",
            "prompt": "依旧的依",
            "audio": "assets/audio/c_1779c28a25.mp3"
          },
          {
            "char": "尽",
            "pinyin": "jìn",
            "phrase": "尽头",
            "prompt": "尽头的尽",
            "audio": "assets/audio/c_3c9784a891.mp3"
          },
          {
            "char": "黄",
            "pinyin": "huáng",
            "phrase": "黄山",
            "prompt": "黄山的黄",
            "audio": "assets/audio/c_cee597770e.mp3"
          },
          {
            "char": "层",
            "pinyin": "céng",
            "phrase": "一层",
            "prompt": "一层的层",
            "audio": "assets/audio/c_07e751cb6c.mp3"
          },
          {
            "char": "照",
            "pinyin": "zhào",
            "phrase": "按照",
            "prompt": "按照的照",
            "audio": "assets/audio/c_71506594df.mp3"
          },
          {
            "char": "炉",
            "pinyin": "lú",
            "phrase": "火炉",
            "prompt": "火炉的炉",
            "audio": "assets/audio/c_4dee53bd83.mp3"
          },
          {
            "char": "烟",
            "pinyin": "yān",
            "phrase": "烟雾",
            "prompt": "烟雾的烟",
            "audio": "assets/audio/c_50d7ede83a.mp3"
          },
          {
            "char": "挂",
            "pinyin": "guà",
            "phrase": "挂出",
            "prompt": "挂出的挂",
            "audio": "assets/audio/c_1a309b6ea6.mp3"
          },
          {
            "char": "川",
            "pinyin": "chuān",
            "phrase": "山川",
            "prompt": "山川的川",
            "audio": "assets/audio/c_ae2002d4a0.mp3"
          }
        ]
      },
      {
        "id": "2a-k9-W",
        "unit": "第4单元",
        "title": "第9课：黄山奇石（会写字）",
        "lessonTitle": "第9课：黄山奇石",
        "category": "会写字",
        "items": [
          {
            "char": "南",
            "pinyin": "nán",
            "phrase": "南部",
            "prompt": "南部的南",
            "audio": "assets/audio/c_4a9ee45e32.mp3"
          },
          {
            "char": "部",
            "pinyin": "bù",
            "phrase": "南部",
            "prompt": "南部的部",
            "audio": "assets/audio/c_b36619aadc.mp3"
          },
          {
            "char": "些",
            "pinyin": "xiē",
            "phrase": "那些",
            "prompt": "那些的些",
            "audio": "assets/audio/c_a5805492f3.mp3"
          },
          {
            "char": "巨",
            "pinyin": "jù",
            "phrase": "巨石",
            "prompt": "巨石的巨",
            "audio": "assets/audio/c_fe3b59b769.mp3"
          },
          {
            "char": "位",
            "pinyin": "wèi",
            "phrase": "座位",
            "prompt": "座位的位",
            "audio": "assets/audio/c_b6520ceaed.mp3"
          },
          {
            "char": "向",
            "pinyin": "xiàng",
            "phrase": "方向",
            "prompt": "方向的向",
            "audio": "assets/audio/c_fc6c94b962.mp3"
          },
          {
            "char": "每",
            "pinyin": "měi",
            "phrase": "每当",
            "prompt": "每当的每",
            "audio": "assets/audio/c_16a698cc3f.mp3"
          },
          {
            "char": "升",
            "pinyin": "shēng",
            "phrase": "上升",
            "prompt": "上升的升",
            "audio": "assets/audio/c_c526aade26.mp3"
          },
          {
            "char": "闪",
            "pinyin": "shǎn",
            "phrase": "闪电",
            "prompt": "闪电的闪",
            "audio": "assets/audio/c_125889b3bf.mp3"
          },
          {
            "char": "狗",
            "pinyin": "gǒu",
            "phrase": "小狗",
            "prompt": "小狗的狗",
            "audio": "assets/audio/c_ea49800458.mp3"
          }
        ]
      },
      {
        "id": "2a-k10-W",
        "unit": "第4单元",
        "title": "第10课：日月潭（会写字）",
        "lessonTitle": "第10课：日月潭",
        "category": "会写字",
        "items": [
          {
            "char": "湾",
            "pinyin": "wān",
            "phrase": "台湾",
            "prompt": "台湾的湾",
            "audio": "assets/audio/c_c6a1ef951e.mp3"
          },
          {
            "char": "名",
            "pinyin": "míng",
            "phrase": "名贵",
            "prompt": "名贵的名",
            "audio": "assets/audio/c_79fc8e4c80.mp3"
          },
          {
            "char": "胜",
            "pinyin": "shèng",
            "phrase": "胜利",
            "prompt": "胜利的胜",
            "audio": "assets/audio/c_ab3e7b3f3d.mp3"
          },
          {
            "char": "迹",
            "pinyin": "jì",
            "phrase": "足迹",
            "prompt": "足迹的迹",
            "audio": "assets/audio/c_4b40d614b4.mp3"
          },
          {
            "char": "央",
            "pinyin": "yāng",
            "phrase": "中央",
            "prompt": "中央的央",
            "audio": "assets/audio/c_9c88a233a3.mp3"
          },
          {
            "char": "丽",
            "pinyin": "lì",
            "phrase": "美丽",
            "prompt": "美丽的丽",
            "audio": "assets/audio/c_4b2adb23bc.mp3"
          },
          {
            "char": "展",
            "pinyin": "zhǎn",
            "phrase": "展现",
            "prompt": "展现的展",
            "audio": "assets/audio/c_9e13d327e8.mp3"
          },
          {
            "char": "现",
            "pinyin": "xiàn",
            "phrase": "展现",
            "prompt": "展现的现",
            "audio": "assets/audio/c_6a7c20a7d9.mp3"
          }
        ]
      },
      {
        "id": "2a-k11-W",
        "unit": "第4单元",
        "title": "第11课：葡萄沟（会写字）",
        "lessonTitle": "第11课：葡萄沟",
        "category": "会写字",
        "items": [
          {
            "char": "产",
            "pinyin": "chǎn",
            "phrase": "出产",
            "prompt": "出产的产",
            "audio": "assets/audio/c_1a80651fc5.mp3"
          },
          {
            "char": "份",
            "pinyin": "fèn",
            "phrase": "月份",
            "prompt": "月份的份",
            "audio": "assets/audio/c_de90999e52.mp3"
          },
          {
            "char": "坡",
            "pinyin": "pō",
            "phrase": "山坡",
            "prompt": "山坡的坡",
            "audio": "assets/audio/c_e1d906bc6b.mp3"
          },
          {
            "char": "枝",
            "pinyin": "zhī",
            "phrase": "枝叶",
            "prompt": "枝叶的枝",
            "audio": "assets/audio/c_e79de4a73b.mp3"
          },
          {
            "char": "起",
            "pinyin": "qǐ",
            "phrase": "起来",
            "prompt": "起来的起",
            "audio": "assets/audio/c_1297d77156.mp3"
          },
          {
            "char": "客",
            "pinyin": "kè",
            "phrase": "好客",
            "prompt": "好客的客",
            "audio": "assets/audio/c_28743f43a3.mp3"
          },
          {
            "char": "老",
            "pinyin": "lǎo",
            "phrase": "老乡",
            "prompt": "老乡的老",
            "audio": "assets/audio/c_65a08e35dd.mp3"
          },
          {
            "char": "收",
            "pinyin": "shōu",
            "phrase": "丰收",
            "prompt": "丰收的收",
            "audio": "assets/audio/c_6bef85e579.mp3"
          },
          {
            "char": "城",
            "pinyin": "chéng",
            "phrase": "城市",
            "prompt": "城市的城",
            "audio": "assets/audio/c_189b5d5e29.mp3"
          },
          {
            "char": "市",
            "pinyin": "shì",
            "phrase": "城市",
            "prompt": "城市的市",
            "audio": "assets/audio/c_03fb2d1ba1.mp3"
          }
        ]
      },
      {
        "id": "2a-k12-W",
        "unit": "第5单元",
        "title": "第12课：坐井观天（会写字）",
        "lessonTitle": "第12课：坐井观天",
        "category": "会写字",
        "items": [
          {
            "char": "井",
            "pinyin": "jǐng",
            "phrase": "井沿",
            "prompt": "井沿的井",
            "audio": "assets/audio/c_494178f4d7.mp3"
          },
          {
            "char": "观",
            "pinyin": "guān",
            "phrase": "观察",
            "prompt": "观察的观",
            "audio": "assets/audio/c_51b5e01e6a.mp3"
          },
          {
            "char": "沿",
            "pinyin": "yán",
            "phrase": "井沿",
            "prompt": "井沿的沿",
            "audio": "assets/audio/c_ea423390aa.mp3"
          },
          {
            "char": "答",
            "pinyin": "dá",
            "phrase": "回答",
            "prompt": "回答的答",
            "audio": "assets/audio/c_aa92857edd.mp3"
          },
          {
            "char": "渴",
            "pinyin": "kě",
            "phrase": "口渴",
            "prompt": "口渴的渴",
            "audio": "assets/audio/c_e597771213.mp3"
          },
          {
            "char": "喝",
            "pinyin": "hē",
            "phrase": "喝水",
            "prompt": "喝水的喝",
            "audio": "assets/audio/c_52be795b0a.mp3"
          },
          {
            "char": "话",
            "pinyin": "huà",
            "phrase": "大话",
            "prompt": "大话的话",
            "audio": "assets/audio/c_21cbc5b66c.mp3"
          },
          {
            "char": "际",
            "pinyin": "jì",
            "phrase": "交际",
            "prompt": "交际的际",
            "audio": "assets/audio/c_0bc8b22579.mp3"
          }
        ]
      },
      {
        "id": "2a-k13-W",
        "unit": "第5单元",
        "title": "第13课：寒号鸟（会写字）",
        "lessonTitle": "第13课：寒号鸟",
        "category": "会写字",
        "items": [
          {
            "char": "脚",
            "pinyin": "jiǎo",
            "phrase": "山脚",
            "prompt": "山脚的脚",
            "audio": "assets/audio/c_0be89294fe.mp3"
          },
          {
            "char": "面",
            "pinyin": "miàn",
            "phrase": "前面",
            "prompt": "前面的面",
            "audio": "assets/audio/c_f8853f47f5.mp3"
          },
          {
            "char": "阵",
            "pinyin": "zhèn",
            "phrase": "阵雨",
            "prompt": "阵雨的阵",
            "audio": "assets/audio/c_09abea01cf.mp3"
          },
          {
            "char": "朗",
            "pinyin": "lǎng",
            "phrase": "晴朗",
            "prompt": "晴朗的朗",
            "audio": "assets/audio/c_94493ac4f6.mp3"
          },
          {
            "char": "枯",
            "pinyin": "kū",
            "phrase": "枯草",
            "prompt": "枯草的枯",
            "audio": "assets/audio/c_f56cbf27d2.mp3"
          },
          {
            "char": "却",
            "pinyin": "què",
            "phrase": "忘却",
            "prompt": "忘却的却",
            "audio": "assets/audio/c_a718e6c87c.mp3"
          },
          {
            "char": "第",
            "pinyin": "dì",
            "phrase": "第一",
            "prompt": "第一的第",
            "audio": "assets/audio/c_28c452f466.mp3"
          },
          {
            "char": "将",
            "pinyin": "jiāng",
            "phrase": "将来",
            "prompt": "将来的将",
            "audio": "assets/audio/c_e9437f8d54.mp3"
          },
          {
            "char": "难",
            "pinyin": "nán",
            "phrase": "难过",
            "prompt": "难过的难",
            "audio": "assets/audio/c_046d5eadc4.mp3"
          },
          {
            "char": "纷",
            "pinyin": "fēn",
            "phrase": "纷纷",
            "prompt": "纷纷的纷",
            "audio": "assets/audio/c_b453eacce4.mp3"
          }
        ]
      },
      {
        "id": "2a-k14-W",
        "unit": "第5单元",
        "title": "第14课：我要的是葫芦（会写字）",
        "lessonTitle": "第14课：我要的是葫芦",
        "category": "会写字",
        "items": [
          {
            "char": "棵",
            "pinyin": "kē",
            "phrase": "一棵",
            "prompt": "一棵的棵",
            "audio": "assets/audio/c_19a2a7ce05.mp3"
          },
          {
            "char": "谢",
            "pinyin": "xiè",
            "phrase": "谢谢",
            "prompt": "谢谢的谢",
            "audio": "assets/audio/c_ff09d31bab.mp3"
          },
          {
            "char": "想",
            "pinyin": "xiǎng",
            "phrase": "幻想",
            "prompt": "幻想的想",
            "audio": "assets/audio/c_383b72dfc8.mp3"
          },
          {
            "char": "盯",
            "pinyin": "dīng",
            "phrase": "盯住",
            "prompt": "盯住的盯",
            "audio": "assets/audio/c_774e663a05.mp3"
          },
          {
            "char": "言",
            "pinyin": "yán",
            "phrase": "语言",
            "prompt": "语言的言",
            "audio": "assets/audio/c_f931922f46.mp3"
          },
          {
            "char": "邻",
            "pinyin": "lín",
            "phrase": "邻居",
            "prompt": "邻居的邻",
            "audio": "assets/audio/c_2ddb4d499f.mp3"
          },
          {
            "char": "治",
            "pinyin": "zhì",
            "phrase": "治疗",
            "prompt": "治疗的治",
            "audio": "assets/audio/c_9e61ce490a.mp3"
          },
          {
            "char": "怪",
            "pinyin": "guài",
            "phrase": "奇怪",
            "prompt": "奇怪的怪",
            "audio": "assets/audio/c_b1052ff303.mp3"
          }
        ]
      },
      {
        "id": "2a-k15-W",
        "unit": "第6单元",
        "title": "第15课：八角楼上（会写字）",
        "lessonTitle": "第15课：八角楼上",
        "category": "会写字",
        "items": [
          {
            "char": "楼",
            "pinyin": "lóu",
            "phrase": "楼梯",
            "prompt": "楼梯的楼",
            "audio": "assets/audio/c_81bf6696b8.mp3"
          },
          {
            "char": "年",
            "pinyin": "nián",
            "phrase": "年轻",
            "prompt": "年轻的年",
            "audio": "assets/audio/c_651c169231.mp3"
          },
          {
            "char": "夜",
            "pinyin": "yè",
            "phrase": "深夜",
            "prompt": "深夜的夜",
            "audio": "assets/audio/c_94975dccb9.mp3"
          },
          {
            "char": "披",
            "pinyin": "pī",
            "phrase": "披上",
            "prompt": "披上的披",
            "audio": "assets/audio/c_0d959836aa.mp3"
          },
          {
            "char": "轻",
            "pinyin": "qīng",
            "phrase": "年轻",
            "prompt": "年轻的轻",
            "audio": "assets/audio/c_71b08f8a79.mp3"
          },
          {
            "char": "利",
            "pinyin": "lì",
            "phrase": "胜利",
            "prompt": "胜利的利",
            "audio": "assets/audio/c_1bd7703338.mp3"
          }
        ]
      },
      {
        "id": "2a-k16-W",
        "unit": "第6单元",
        "title": "第16课：朱德的扁担（会写字）",
        "lessonTitle": "第16课：朱德的扁担",
        "category": "会写字",
        "items": [
          {
            "char": "扁",
            "pinyin": "biǎn",
            "phrase": "扁担",
            "prompt": "扁担的扁",
            "audio": "assets/audio/c_e255dda882.mp3"
          },
          {
            "char": "担",
            "pinyin": "dàn",
            "phrase": "扁担",
            "prompt": "扁担的担",
            "audio": "assets/audio/c_0fb531d33a.mp3"
          },
          {
            "char": "志",
            "pinyin": "zhì",
            "phrase": "同志",
            "prompt": "同志的志",
            "audio": "assets/audio/c_b5f230e39d.mp3"
          },
          {
            "char": "伍",
            "pinyin": "wǔ",
            "phrase": "队伍",
            "prompt": "队伍的伍",
            "audio": "assets/audio/c_3d8a373224.mp3"
          },
          {
            "char": "师",
            "pinyin": "shī",
            "phrase": "会师",
            "prompt": "会师的师",
            "audio": "assets/audio/c_0227d2db68.mp3"
          },
          {
            "char": "军",
            "pinyin": "jūn",
            "phrase": "军衣",
            "prompt": "军衣的军",
            "audio": "assets/audio/c_66cb7fe9a3.mp3"
          },
          {
            "char": "战",
            "pinyin": "zhàn",
            "phrase": "战士",
            "prompt": "战士的战",
            "audio": "assets/audio/c_f76d41d465.mp3"
          },
          {
            "char": "士",
            "pinyin": "shì",
            "phrase": "战士",
            "prompt": "战士的士",
            "audio": "assets/audio/c_e8eae0d677.mp3"
          }
        ]
      },
      {
        "id": "2a-k17-W",
        "unit": "第6单元",
        "title": "第17课：难忘的泼水节（会写字）",
        "lessonTitle": "第17课：难忘的泼水节",
        "category": "会写字",
        "items": [
          {
            "char": "忘",
            "pinyin": "wàng",
            "phrase": "难忘",
            "prompt": "难忘的忘",
            "audio": "assets/audio/c_e50eb8de86.mp3"
          },
          {
            "char": "泼",
            "pinyin": "pō",
            "phrase": "活泼",
            "prompt": "活泼的泼",
            "audio": "assets/audio/c_7e6449e61d.mp3"
          },
          {
            "char": "度",
            "pinyin": "dù",
            "phrase": "角度",
            "prompt": "角度的度",
            "audio": "assets/audio/c_e8253c5969.mp3"
          },
          {
            "char": "龙",
            "pinyin": "lóng",
            "phrase": "龙船",
            "prompt": "龙船的龙",
            "audio": "assets/audio/c_0f6e6fb676.mp3"
          },
          {
            "char": "炮",
            "pinyin": "pào",
            "phrase": "花炮",
            "prompt": "花炮的炮",
            "audio": "assets/audio/c_b9efee4c46.mp3"
          },
          {
            "char": "穿",
            "pinyin": "chuān",
            "phrase": "穿戴",
            "prompt": "穿戴的穿",
            "audio": "assets/audio/c_083b61f217.mp3"
          },
          {
            "char": "始",
            "pinyin": "shǐ",
            "phrase": "开始",
            "prompt": "开始的始",
            "audio": "assets/audio/c_bd6ce01452.mp3"
          },
          {
            "char": "令",
            "pinyin": "lìng",
            "phrase": "命令",
            "prompt": "命令的令",
            "audio": "assets/audio/c_cac09cb425.mp3"
          }
        ]
      },
      {
        "id": "2a-k18-W",
        "unit": "第6单元",
        "title": "第18课：刘胡兰（会写字）",
        "lessonTitle": "第18课：刘胡兰",
        "category": "会写字",
        "items": [
          {
            "char": "刘",
            "pinyin": "liú",
            "phrase": "刘备",
            "prompt": "刘备的刘",
            "audio": "assets/audio/c_4881dcdc34.mp3"
          },
          {
            "char": "民",
            "pinyin": "mín",
            "phrase": "民兵",
            "prompt": "民兵的民",
            "audio": "assets/audio/c_4e8109be03.mp3"
          },
          {
            "char": "反",
            "pinyin": "fǎn",
            "phrase": "反面",
            "prompt": "反面的反",
            "audio": "assets/audio/c_c93d21d941.mp3"
          },
          {
            "char": "村",
            "pinyin": "cūn",
            "phrase": "村子",
            "prompt": "村子的村",
            "audio": "assets/audio/c_26a17e4fb8.mp3"
          },
          {
            "char": "被",
            "pinyin": "bèi",
            "phrase": "被子",
            "prompt": "被子的被",
            "audio": "assets/audio/c_05cac8f7dd.mp3"
          },
          {
            "char": "关",
            "pinyin": "guān",
            "phrase": "有关",
            "prompt": "有关的关",
            "audio": "assets/audio/c_0800eab1fb.mp3"
          },
          {
            "char": "道",
            "pinyin": "dào",
            "phrase": "知道",
            "prompt": "知道的道",
            "audio": "assets/audio/c_7ebe808827.mp3"
          },
          {
            "char": "兵",
            "pinyin": "bīng",
            "phrase": "民兵",
            "prompt": "民兵的兵",
            "audio": "assets/audio/c_bfa2e280a2.mp3"
          }
        ]
      },
      {
        "id": "2a-k19-W",
        "unit": "第7单元",
        "title": "第19课：古诗二首（会写字）",
        "lessonTitle": "第19课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "危",
            "pinyin": "wēi",
            "phrase": "危险",
            "prompt": "危险的危",
            "audio": "assets/audio/c_9dee4ddb97.mp3"
          },
          {
            "char": "敢",
            "pinyin": "gǎn",
            "phrase": "勇敢",
            "prompt": "勇敢的敢",
            "audio": "assets/audio/c_d755fcd075.mp3"
          },
          {
            "char": "惊",
            "pinyin": "jīng",
            "phrase": "惊奇",
            "prompt": "惊奇的惊",
            "audio": "assets/audio/c_0c6e055927.mp3"
          },
          {
            "char": "阴",
            "pinyin": "yīn",
            "phrase": "阴暗",
            "prompt": "阴暗的阴",
            "audio": "assets/audio/c_ff8d1d6e0d.mp3"
          },
          {
            "char": "似",
            "pinyin": "sì",
            "phrase": "似乎",
            "prompt": "似乎的似",
            "audio": "assets/audio/c_bc4b752485.mp3"
          },
          {
            "char": "野",
            "pinyin": "yě",
            "phrase": "野猪",
            "prompt": "野猪的野",
            "audio": "assets/audio/c_1f82363bc2.mp3"
          },
          {
            "char": "苍",
            "pinyin": "cāng",
            "phrase": "苍耳",
            "prompt": "苍耳的苍",
            "audio": "assets/audio/c_d393afd04e.mp3"
          },
          {
            "char": "茫",
            "pinyin": "máng",
            "phrase": "茫茫",
            "prompt": "茫茫的茫",
            "audio": "assets/audio/c_16ae2e4c40.mp3"
          }
        ]
      },
      {
        "id": "2a-k20-W",
        "unit": "第7单元",
        "title": "第20课：雾在哪里（会写字）",
        "lessonTitle": "第20课：雾在哪里",
        "category": "会写字",
        "items": [
          {
            "char": "于",
            "pinyin": "yú",
            "phrase": "于是",
            "prompt": "于是的于",
            "audio": "assets/audio/c_5fdf921adb.mp3"
          },
          {
            "char": "论",
            "pinyin": "lùn",
            "phrase": "无论",
            "prompt": "无论的论",
            "audio": "assets/audio/c_3b4f4bb127.mp3"
          },
          {
            "char": "岸",
            "pinyin": "àn",
            "phrase": "岸边",
            "prompt": "岸边的岸",
            "audio": "assets/audio/c_ecc6c75929.mp3"
          },
          {
            "char": "屋",
            "pinyin": "wū",
            "phrase": "房屋",
            "prompt": "房屋的屋",
            "audio": "assets/audio/c_ea43244793.mp3"
          },
          {
            "char": "切",
            "pinyin": "qiè",
            "phrase": "一切",
            "prompt": "一切的切",
            "audio": "assets/audio/c_150b151a30.mp3"
          },
          {
            "char": "久",
            "pinyin": "jiǔ",
            "phrase": "不久",
            "prompt": "不久的久",
            "audio": "assets/audio/c_c237979df5.mp3"
          },
          {
            "char": "散",
            "pinyin": "sàn",
            "phrase": "散步",
            "prompt": "散步的散",
            "audio": "assets/audio/c_32f37192eb.mp3"
          },
          {
            "char": "步",
            "pinyin": "bù",
            "phrase": "散步",
            "prompt": "散步的步",
            "audio": "assets/audio/c_202ee86090.mp3"
          }
        ]
      },
      {
        "id": "2a-k21-W",
        "unit": "第7单元",
        "title": "第21课：雪孩子（会写字）",
        "lessonTitle": "第21课：雪孩子",
        "category": "会写字",
        "items": [
          {
            "char": "唱",
            "pinyin": "chàng",
            "phrase": "唱歌",
            "prompt": "唱歌的唱",
            "audio": "assets/audio/c_cac6ee9f9a.mp3"
          },
          {
            "char": "赶",
            "pinyin": "gǎn",
            "phrase": "赶快",
            "prompt": "赶快的赶",
            "audio": "assets/audio/c_a5fc75c907.mp3"
          },
          {
            "char": "旺",
            "pinyin": "wàng",
            "phrase": "兴旺",
            "prompt": "兴旺的旺",
            "audio": "assets/audio/c_ce2c22b400.mp3"
          },
          {
            "char": "旁",
            "pinyin": "páng",
            "phrase": "旁边",
            "prompt": "旁边的旁",
            "audio": "assets/audio/c_fd6e43bdf9.mp3"
          },
          {
            "char": "浑",
            "pinyin": "hún",
            "phrase": "浑身",
            "prompt": "浑身的浑",
            "audio": "assets/audio/c_9d5e0a7ca4.mp3"
          },
          {
            "char": "候",
            "pinyin": "hòu",
            "phrase": "时候",
            "prompt": "时候的候",
            "audio": "assets/audio/c_b6ec267e7d.mp3"
          },
          {
            "char": "谁",
            "pinyin": "shuí",
            "phrase": "谁家",
            "prompt": "谁家的谁",
            "audio": "assets/audio/c_54a772cd9e.mp3"
          },
          {
            "char": "汽",
            "pinyin": "qì",
            "phrase": "水汽",
            "prompt": "水汽的汽",
            "audio": "assets/audio/c_82db88b1b7.mp3"
          }
        ]
      },
      {
        "id": "2a-k22-W",
        "unit": "第8单元",
        "title": "第22课：狐假虎威（会写字）",
        "lessonTitle": "第22课：狐假虎威",
        "category": "会写字",
        "items": [
          {
            "char": "食",
            "pinyin": "shí",
            "phrase": "食物",
            "prompt": "食物的食",
            "audio": "assets/audio/c_3c15473df1.mp3"
          },
          {
            "char": "物",
            "pinyin": "wù",
            "phrase": "食物",
            "prompt": "食物的物",
            "audio": "assets/audio/c_761570fcc9.mp3"
          },
          {
            "char": "爷",
            "pinyin": "yé",
            "phrase": "爷爷",
            "prompt": "爷爷的爷",
            "audio": "assets/audio/c_a911536c77.mp3"
          },
          {
            "char": "就",
            "pinyin": "jiù",
            "phrase": "就是",
            "prompt": "就是的就",
            "audio": "assets/audio/c_1703a7c60e.mp3"
          },
          {
            "char": "爪",
            "pinyin": "zhuǎ",
            "phrase": "爪子",
            "prompt": "爪子的爪",
            "audio": "assets/audio/c_d5d75886e6.mp3"
          },
          {
            "char": "神",
            "pinyin": "shén",
            "phrase": "神州",
            "prompt": "神州的神",
            "audio": "assets/audio/c_33d83b3969.mp3"
          },
          {
            "char": "活",
            "pinyin": "huó",
            "phrase": "快活",
            "prompt": "快活的活",
            "audio": "assets/audio/c_e283574ac0.mp3"
          },
          {
            "char": "猪",
            "pinyin": "zhū",
            "phrase": "野猪",
            "prompt": "野猪的猪",
            "audio": "assets/audio/c_844d79d6d5.mp3"
          }
        ]
      },
      {
        "id": "2a-k23-W",
        "unit": "第8单元",
        "title": "第23课：纸船和风筝（会写字）",
        "lessonTitle": "第23课：纸船和风筝",
        "category": "会写字",
        "items": [
          {
            "char": "折",
            "pinyin": "zhé",
            "phrase": "折纸",
            "prompt": "折纸的折",
            "audio": "assets/audio/c_99f6089d1d.mp3"
          },
          {
            "char": "张",
            "pinyin": "zhāng",
            "phrase": "一张",
            "prompt": "一张的张",
            "audio": "assets/audio/c_f0843c43bf.mp3"
          },
          {
            "char": "祝",
            "pinyin": "zhù",
            "phrase": "祝福",
            "prompt": "祝福的祝",
            "audio": "assets/audio/c_623b6993da.mp3"
          },
          {
            "char": "扎",
            "pinyin": "zā",
            "phrase": "扎风筝",
            "prompt": "扎风筝的扎",
            "audio": "assets/audio/c_b20b8478ca.mp3"
          },
          {
            "char": "抓",
            "pinyin": "zhuā",
            "phrase": "抓住",
            "prompt": "抓住的抓",
            "audio": "assets/audio/c_3e427987c4.mp3"
          },
          {
            "char": "吵",
            "pinyin": "chǎo",
            "phrase": "吵架",
            "prompt": "吵架的吵",
            "audio": "assets/audio/c_4712678189.mp3"
          },
          {
            "char": "但",
            "pinyin": "dàn",
            "phrase": "但是",
            "prompt": "但是的但",
            "audio": "assets/audio/c_089b4935b5.mp3"
          },
          {
            "char": "哭",
            "pinyin": "kū",
            "phrase": "哭声",
            "prompt": "哭声的哭",
            "audio": "assets/audio/c_8f9e75c9f4.mp3"
          }
        ]
      },
      {
        "id": "2a-k24-W",
        "unit": "第8单元",
        "title": "第24课：风娃娃（会写字）",
        "lessonTitle": "第24课：风娃娃",
        "category": "会写字",
        "items": [
          {
            "char": "车",
            "pinyin": "chē",
            "phrase": "风车",
            "prompt": "风车的车",
            "audio": "assets/audio/c_c4389be5ee.mp3"
          },
          {
            "char": "得",
            "pinyin": "de",
            "phrase": "觉得",
            "prompt": "觉得的得",
            "audio": "assets/audio/c_d8748d87d5.mp3"
          },
          {
            "char": "秧",
            "pinyin": "yāng",
            "phrase": "秧苗",
            "prompt": "秧苗的秧",
            "audio": "assets/audio/c_7a55588d76.mp3"
          },
          {
            "char": "苗",
            "pinyin": "miáo",
            "phrase": "秧苗",
            "prompt": "秧苗的苗",
            "audio": "assets/audio/c_717ae7d8ba.mp3"
          },
          {
            "char": "汗",
            "pinyin": "hàn",
            "phrase": "汗珠",
            "prompt": "汗珠的汗",
            "audio": "assets/audio/c_96b3fbdb6b.mp3"
          },
          {
            "char": "急",
            "pinyin": "jí",
            "phrase": "急忙",
            "prompt": "急忙的急",
            "audio": "assets/audio/c_7c40fb4e4c.mp3"
          },
          {
            "char": "场",
            "pinyin": "chǎng",
            "phrase": "广场",
            "prompt": "广场的场",
            "audio": "assets/audio/c_1be9b6e9f1.mp3"
          },
          {
            "char": "伤",
            "pinyin": "shāng",
            "phrase": "伤心",
            "prompt": "伤心的伤",
            "audio": "assets/audio/c_94b0bf6b55.mp3"
          },
          {
            "char": "路",
            "pinyin": "lù",
            "phrase": "路边",
            "prompt": "路边的路",
            "audio": "assets/audio/c_7675954367.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g2x",
    "label": "二年级下册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g3s",
    "label": "三年级上册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g3x",
    "label": "三年级下册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g4s",
    "label": "四年级上册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g4x",
    "label": "四年级下册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g5s",
    "label": "五年级上册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g5x",
    "label": "五年级下册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g6s",
    "label": "六年级上册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  },
  {
    "id": "g6x",
    "label": "六年级下册",
    "edition": "统编版（待核验）",
    "status": "coming_soon",
    "writingCount": 0,
    "recognitionCount": 0,
    "lessonCount": 0,
    "charTypeSummary": "筹备中（尚未核验录入）",
    "source": "筹备中",
    "editionNote": "后续按年级逐步核对补齐，当前暂不提供未核实数据。",
    "lessons": []
  }
];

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
