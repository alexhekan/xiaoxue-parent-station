/**
 * 小学生家长减负工作台 · 同步教材字库数据（v3.0 现行修订版 · 一上至三下 6 册 · MIT 兼容）
 *
 * 来源与许可说明：
 * - 源表：data/curriculum_g1s_g3x.csv（构建脚本 scripts/build-textbook-data.py）
 * - 课表与写字表依据：国家中小学智慧教育平台《义务教育教科书·语文》（2022课标修订版）
 *   一上(2024秋) / 一下(2025春) / 二上(2025秋) / 二下(2026春) / 三上(2025秋) / 三下(2026春)
 * - 听写组词与语境提示：本项目全部独立编写（不含原课文正文、插图或第三方数据集词条）
 * - 核对状态：AI 依据官方电子教材逐页转录校验，待人工抽检复核（2026-12-31）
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
    "edition": "统编版（2024秋修订版）",
    "status": "verified",
    "writingCount": 100,
    "recognitionCount": 6,
    "lessonCount": 26,
    "charTypeSummary": "写字表 100 字 + 识字1 会认字 6 字（26 课/园地）",
    "source": "国家中小学智慧教育平台 2022课标修订版教材附录（AI辅助转录，待人工抽检复核；组词独立编写）",
    "editionNote": "根据2022年版课标修订（2024秋新版，ISBN 978-7-107-38300-7）；写字表 100 字 + 识字1《天地人》会认字 6 字，含《口耳目手足》《日月山川》《两件宝》。",
    "lessons": [
      {
        "id": "s1-R",
        "unit": "第一单元·识字",
        "title": "识字1：天地人（会认字）",
        "lessonTitle": "识字1：天地人",
        "category": "会认字",
        "items": [
          {
            "char": "天",
            "pinyin": "tiān",
            "phrase": "蓝天",
            "prompt": "蓝天的天",
            "audio": "assets/audio/c_90e07bdae5.mp3"
          },
          {
            "char": "地",
            "pinyin": "dì",
            "phrase": "土地",
            "prompt": "土地的地",
            "audio": "assets/audio/c_5175548a3f.mp3"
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
            "phrase": "你好",
            "prompt": "你好的你",
            "audio": "assets/audio/c_d5edbae604.mp3"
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
        "id": "s2-W",
        "unit": "第一单元·识字",
        "title": "识字2：金木水火土（会写字）",
        "lessonTitle": "识字2：金木水火土",
        "category": "会写字",
        "items": [
          {
            "char": "一",
            "pinyin": "yī",
            "phrase": "一个",
            "prompt": "一个的一",
            "audio": "assets/audio/c_4e968d245d.mp3"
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
            "phrase": "三天",
            "prompt": "三天的三",
            "audio": "assets/audio/c_8f7b45b366.mp3"
          },
          {
            "char": "上",
            "pinyin": "shàng",
            "phrase": "上面",
            "prompt": "上面的上",
            "audio": "assets/audio/c_fa9480a9f5.mp3"
          }
        ]
      },
      {
        "id": "s3-W",
        "unit": "第一单元·识字",
        "title": "识字3：口耳目手足（会写字）",
        "lessonTitle": "识字3：口耳目手足",
        "category": "会写字",
        "items": [
          {
            "char": "口",
            "pinyin": "kǒu",
            "phrase": "门口",
            "prompt": "门口的口",
            "audio": "assets/audio/c_6af044f30a.mp3"
          },
          {
            "char": "耳",
            "pinyin": "ěr",
            "phrase": "耳朵",
            "prompt": "耳朵的耳",
            "audio": "assets/audio/c_daf6b0d56a.mp3"
          },
          {
            "char": "目",
            "pinyin": "mù",
            "phrase": "目光",
            "prompt": "目光的目",
            "audio": "assets/audio/c_46a4b75990.mp3"
          },
          {
            "char": "手",
            "pinyin": "shǒu",
            "phrase": "双手",
            "prompt": "双手的手",
            "audio": "assets/audio/c_08ba8416ab.mp3"
          }
        ]
      },
      {
        "id": "s4-W",
        "unit": "第一单元·识字",
        "title": "识字4：日月山川（会写字）",
        "lessonTitle": "识字4：日月山川",
        "category": "会写字",
        "items": [
          {
            "char": "日",
            "pinyin": "rì",
            "phrase": "日光",
            "prompt": "日光的日",
            "audio": "assets/audio/c_f6262dac55.mp3"
          },
          {
            "char": "火",
            "pinyin": "huǒ",
            "phrase": "火苗",
            "prompt": "火苗的火",
            "audio": "assets/audio/c_3d59faa716.mp3"
          },
          {
            "char": "田",
            "pinyin": "tián",
            "phrase": "水田",
            "prompt": "水田的田",
            "audio": "assets/audio/c_18f2642bd5.mp3"
          },
          {
            "char": "禾",
            "pinyin": "hé",
            "phrase": "禾苗",
            "prompt": "禾苗的禾",
            "audio": "assets/audio/c_ac0e55415f.mp3"
          }
        ]
      },
      {
        "id": "y1-W",
        "unit": "第一单元·识字",
        "title": "语文园地一（会写字）",
        "lessonTitle": "语文园地一",
        "category": "会写字",
        "items": [
          {
            "char": "六",
            "pinyin": "liù",
            "phrase": "六朵",
            "prompt": "六朵的六",
            "audio": "assets/audio/c_f2f32f3859.mp3"
          },
          {
            "char": "七",
            "pinyin": "qī",
            "phrase": "七天",
            "prompt": "七天的七",
            "audio": "assets/audio/c_1cdaa8bdc7.mp3"
          },
          {
            "char": "八",
            "pinyin": "bā",
            "phrase": "八月",
            "prompt": "八月的八",
            "audio": "assets/audio/c_9ffdffa9c3.mp3"
          },
          {
            "char": "十",
            "pinyin": "shí",
            "phrase": "十个",
            "prompt": "十个的十",
            "audio": "assets/audio/c_5efdc3a37d.mp3"
          }
        ]
      },
      {
        "id": "y2-W",
        "unit": "第二单元·汉语拼音",
        "title": "语文园地二（会写字）",
        "lessonTitle": "语文园地二",
        "category": "会写字",
        "items": [
          {
            "char": "九",
            "pinyin": "jiǔ",
            "phrase": "九月",
            "prompt": "九月的九",
            "audio": "assets/audio/c_2c039033ee.mp3"
          },
          {
            "char": "王",
            "pinyin": "wáng",
            "phrase": "大王",
            "prompt": "大王的王",
            "audio": "assets/audio/c_4d529637be.mp3"
          }
        ]
      },
      {
        "id": "y3-W",
        "unit": "第三单元·汉语拼音",
        "title": "语文园地三（会写字）",
        "lessonTitle": "语文园地三",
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
            "char": "下",
            "pinyin": "xià",
            "phrase": "下面",
            "prompt": "下面的下",
            "audio": "assets/audio/c_723112d1c6.mp3"
          }
        ]
      },
      {
        "id": "y4-W",
        "unit": "第四单元·汉语拼音",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "个",
            "pinyin": "gè",
            "phrase": "个体",
            "prompt": "个体的个",
            "audio": "assets/audio/c_a07b6017af.mp3"
          },
          {
            "char": "去",
            "pinyin": "qù",
            "phrase": "来去",
            "prompt": "来去的去",
            "audio": "assets/audio/c_48437f1b93.mp3"
          }
        ]
      },
      {
        "id": "k1-W",
        "unit": "第五单元·阅读",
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
            "char": "大",
            "pinyin": "dà",
            "phrase": "大人",
            "prompt": "大人的大",
            "audio": "assets/audio/c_420dc413cd.mp3"
          },
          {
            "char": "人",
            "pinyin": "rén",
            "phrase": "人们",
            "prompt": "人们的人",
            "audio": "assets/audio/c_ae942e9e74.mp3"
          }
        ]
      },
      {
        "id": "k2-W",
        "unit": "第五单元·阅读",
        "title": "第2课：江南（会写字）",
        "lessonTitle": "第2课：江南",
        "category": "会写字",
        "items": [
          {
            "char": "可",
            "pinyin": "kě",
            "phrase": "可以",
            "prompt": "可以的可",
            "audio": "assets/audio/c_8acf8c4d4f.mp3"
          },
          {
            "char": "叶",
            "pinyin": "yè",
            "phrase": "树叶",
            "prompt": "树叶的叶",
            "audio": "assets/audio/c_d2db23b890.mp3"
          },
          {
            "char": "东",
            "pinyin": "dōng",
            "phrase": "东边",
            "prompt": "东边的东",
            "audio": "assets/audio/c_e207e31461.mp3"
          },
          {
            "char": "西",
            "pinyin": "xī",
            "phrase": "西边",
            "prompt": "西边的西",
            "audio": "assets/audio/c_7312a00cfd.mp3"
          }
        ]
      },
      {
        "id": "k3-W",
        "unit": "第五单元·阅读",
        "title": "第3课：雪地里的小画家（会写字）",
        "lessonTitle": "第3课：雪地里的小画家",
        "category": "会写字",
        "items": [
          {
            "char": "竹",
            "pinyin": "zhú",
            "phrase": "竹子",
            "prompt": "竹子的竹",
            "audio": "assets/audio/c_8f95385d6b.mp3"
          },
          {
            "char": "马",
            "pinyin": "mǎ",
            "phrase": "小马",
            "prompt": "小马的马",
            "audio": "assets/audio/c_15bb75639e.mp3"
          },
          {
            "char": "牙",
            "pinyin": "yá",
            "phrase": "牙齿",
            "prompt": "牙齿的牙",
            "audio": "assets/audio/c_7107ab224a.mp3"
          },
          {
            "char": "用",
            "pinyin": "yòng",
            "phrase": "用力",
            "prompt": "用力的用",
            "audio": "assets/audio/c_8938029c93.mp3"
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
        "id": "k4-W",
        "unit": "第五单元·阅读",
        "title": "第4课：四季（会写字）",
        "lessonTitle": "第4课：四季",
        "category": "会写字",
        "items": [
          {
            "char": "四",
            "pinyin": "sì",
            "phrase": "四季",
            "prompt": "四季的四",
            "audio": "assets/audio/c_ca8eb774ee.mp3"
          },
          {
            "char": "小",
            "pinyin": "xiǎo",
            "phrase": "小花",
            "prompt": "小花的小",
            "audio": "assets/audio/c_62247e7dea.mp3"
          },
          {
            "char": "鸟",
            "pinyin": "niǎo",
            "phrase": "小鸟",
            "prompt": "小鸟的鸟",
            "audio": "assets/audio/c_d0df554d19.mp3"
          },
          {
            "char": "是",
            "pinyin": "shì",
            "phrase": "是的",
            "prompt": "是不是的是",
            "audio": "assets/audio/c_05c1a9217c.mp3"
          },
          {
            "char": "天",
            "pinyin": "tiān",
            "phrase": "蓝天",
            "prompt": "蓝天的天",
            "audio": "assets/audio/c_90e07bdae5.mp3"
          }
        ]
      },
      {
        "id": "y5-W",
        "unit": "第五单元·阅读",
        "title": "语文园地五（会写字）",
        "lessonTitle": "语文园地五",
        "category": "会写字",
        "items": [
          {
            "char": "女",
            "pinyin": "nǚ",
            "phrase": "女孩",
            "prompt": "女孩的女",
            "audio": "assets/audio/c_38fb76f35b.mp3"
          },
          {
            "char": "开",
            "pinyin": "kāi",
            "phrase": "开门",
            "prompt": "开门的开",
            "audio": "assets/audio/c_0787d816e2.mp3"
          },
          {
            "char": "关",
            "pinyin": "guān",
            "phrase": "关门",
            "prompt": "关门的关",
            "audio": "assets/audio/c_540d44f7aa.mp3"
          },
          {
            "char": "先",
            "pinyin": "xiān",
            "phrase": "先后",
            "prompt": "先后的先",
            "audio": "assets/audio/c_9c0094fedb.mp3"
          }
        ]
      },
      {
        "id": "s5-W",
        "unit": "第六单元·识字",
        "title": "识字5：对韵歌（会写字）",
        "lessonTitle": "识字5：对韵歌",
        "category": "会写字",
        "items": [
          {
            "char": "云",
            "pinyin": "yún",
            "phrase": "白云",
            "prompt": "白云的云",
            "audio": "assets/audio/c_de2a2e70a5.mp3"
          },
          {
            "char": "雨",
            "pinyin": "yǔ",
            "phrase": "下雨",
            "prompt": "下雨的雨",
            "audio": "assets/audio/c_1ca464399b.mp3"
          },
          {
            "char": "虫",
            "pinyin": "chóng",
            "phrase": "小虫",
            "prompt": "小虫的虫",
            "audio": "assets/audio/c_f11c7de13a.mp3"
          },
          {
            "char": "山",
            "pinyin": "shān",
            "phrase": "大山",
            "prompt": "大山的山",
            "audio": "assets/audio/c_8d38e1f1b4.mp3"
          },
          {
            "char": "水",
            "pinyin": "shuǐ",
            "phrase": "清水",
            "prompt": "清水的水",
            "audio": "assets/audio/c_ad754aa00e.mp3"
          }
        ]
      },
      {
        "id": "s6-W",
        "unit": "第六单元·识字",
        "title": "识字6：日月明（会写字）",
        "lessonTitle": "识字6：日月明",
        "category": "会写字",
        "items": [
          {
            "char": "力",
            "pinyin": "lì",
            "phrase": "力气",
            "prompt": "力气的力",
            "audio": "assets/audio/c_5b4f7f6d20.mp3"
          },
          {
            "char": "男",
            "pinyin": "nán",
            "phrase": "男孩",
            "prompt": "男孩的男",
            "audio": "assets/audio/c_1d80925650.mp3"
          },
          {
            "char": "土",
            "pinyin": "tǔ",
            "phrase": "泥土",
            "prompt": "泥土的土",
            "audio": "assets/audio/c_cd63223099.mp3"
          },
          {
            "char": "木",
            "pinyin": "mù",
            "phrase": "木头",
            "prompt": "木头的木",
            "audio": "assets/audio/c_36074dbd7b.mp3"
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
        "id": "s7-W",
        "unit": "第六单元·识字",
        "title": "识字7：小书包（会写字）",
        "lessonTitle": "识字7：小书包",
        "category": "会写字",
        "items": [
          {
            "char": "尺",
            "pinyin": "chǐ",
            "phrase": "尺子",
            "prompt": "尺子的尺",
            "audio": "assets/audio/c_2756850846.mp3"
          },
          {
            "char": "本",
            "pinyin": "běn",
            "phrase": "课本",
            "prompt": "课本的本",
            "audio": "assets/audio/c_87cd5a5270.mp3"
          },
          {
            "char": "刀",
            "pinyin": "dāo",
            "phrase": "小刀",
            "prompt": "小刀的刀",
            "audio": "assets/audio/c_6958e180d2.mp3"
          },
          {
            "char": "不",
            "pinyin": "bù",
            "phrase": "不对",
            "prompt": "不对的不",
            "audio": "assets/audio/c_d70a8094c6.mp3"
          },
          {
            "char": "少",
            "pinyin": "shǎo",
            "phrase": "多少",
            "prompt": "多少的少",
            "audio": "assets/audio/c_56c3c308b3.mp3"
          }
        ]
      },
      {
        "id": "s8-W",
        "unit": "第六单元·识字",
        "title": "识字8：升国旗（会写字）",
        "lessonTitle": "识字8：升国旗",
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
            "char": "风",
            "pinyin": "fēng",
            "phrase": "大风",
            "prompt": "大风的风",
            "audio": "assets/audio/c_e7c1ee1414.mp3"
          },
          {
            "char": "立",
            "pinyin": "lì",
            "phrase": "立正",
            "prompt": "立正的立",
            "audio": "assets/audio/c_fae28701c1.mp3"
          },
          {
            "char": "正",
            "pinyin": "zhèng",
            "phrase": "立正",
            "prompt": "立正的正",
            "audio": "assets/audio/c_460e64ab4d.mp3"
          }
        ]
      },
      {
        "id": "y6-W",
        "unit": "第六单元·识字",
        "title": "语文园地六（会写字）",
        "lessonTitle": "语文园地六",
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
          },
          {
            "char": "门",
            "pinyin": "mén",
            "phrase": "大门",
            "prompt": "大门的门",
            "audio": "assets/audio/c_785abcc317.mp3"
          },
          {
            "char": "卫",
            "pinyin": "wèi",
            "phrase": "保卫",
            "prompt": "保卫的卫",
            "audio": "assets/audio/c_37b38415ff.mp3"
          }
        ]
      },
      {
        "id": "k5-W",
        "unit": "第七单元·阅读",
        "title": "第5课：小小的船（会写字）",
        "lessonTitle": "第5课：小小的船",
        "category": "会写字",
        "items": [
          {
            "char": "月",
            "pinyin": "yuè",
            "phrase": "月亮",
            "prompt": "月亮的月",
            "audio": "assets/audio/c_09fec983d9.mp3"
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
            "phrase": "石头",
            "prompt": "石头的头",
            "audio": "assets/audio/c_bb0c0a1881.mp3"
          },
          {
            "char": "里",
            "pinyin": "lǐ",
            "phrase": "里面",
            "prompt": "里面的里",
            "audio": "assets/audio/c_453e9f4399.mp3"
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
        "id": "k6-W",
        "unit": "第七单元·阅读",
        "title": "第6课：影子（会写字）",
        "lessonTitle": "第6课：影子",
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
            "char": "我",
            "pinyin": "wǒ",
            "phrase": "我们",
            "prompt": "我们的我",
            "audio": "assets/audio/c_3cb75618df.mp3"
          },
          {
            "char": "左",
            "pinyin": "zuǒ",
            "phrase": "左边",
            "prompt": "左边的左",
            "audio": "assets/audio/c_bdc30c18db.mp3"
          },
          {
            "char": "右",
            "pinyin": "yòu",
            "phrase": "右边",
            "prompt": "右边的右",
            "audio": "assets/audio/c_43a553d8e3.mp3"
          }
        ]
      },
      {
        "id": "k7-W",
        "unit": "第七单元·阅读",
        "title": "第7课：两件宝（会写字）",
        "lessonTitle": "第7课：两件宝",
        "category": "会写字",
        "items": [
          {
            "char": "和",
            "pinyin": "hé",
            "phrase": "我和你",
            "prompt": "我和你的和",
            "audio": "assets/audio/c_dd0c823c69.mp3"
          },
          {
            "char": "也",
            "pinyin": "yě",
            "phrase": "也是",
            "prompt": "也是的也",
            "audio": "assets/audio/c_159b22faad.mp3"
          },
          {
            "char": "又",
            "pinyin": "yòu",
            "phrase": "又是",
            "prompt": "又是的又",
            "audio": "assets/audio/c_e0332a0d60.mp3"
          },
          {
            "char": "才",
            "pinyin": "cái",
            "phrase": "刚才",
            "prompt": "刚才的才",
            "audio": "assets/audio/c_9f815c80b1.mp3"
          }
        ]
      },
      {
        "id": "y7-W",
        "unit": "第七单元·阅读",
        "title": "语文园地七（会写字）",
        "lessonTitle": "语文园地七",
        "category": "会写字",
        "items": [
          {
            "char": "爸",
            "pinyin": "bà",
            "phrase": "爸爸",
            "prompt": "爸爸的爸",
            "audio": "assets/audio/c_3fac7e0acb.mp3"
          },
          {
            "char": "妈",
            "pinyin": "mā",
            "phrase": "妈妈",
            "prompt": "妈妈的妈",
            "audio": "assets/audio/c_56fe66fa2f.mp3"
          }
        ]
      },
      {
        "id": "k8-W",
        "unit": "第八单元·阅读",
        "title": "第8课：比尾巴（会写字）",
        "lessonTitle": "第8课：比尾巴",
        "category": "会写字",
        "items": [
          {
            "char": "比",
            "pinyin": "bǐ",
            "phrase": "比赛",
            "prompt": "比赛的比",
            "audio": "assets/audio/c_0e86ad355c.mp3"
          },
          {
            "char": "巴",
            "pinyin": "bā",
            "phrase": "下巴",
            "prompt": "下巴的巴",
            "audio": "assets/audio/c_902050a9b9.mp3"
          },
          {
            "char": "长",
            "pinyin": "cháng",
            "phrase": "长短",
            "prompt": "长短的长",
            "audio": "assets/audio/c_9ad070f681.mp3"
          },
          {
            "char": "公",
            "pinyin": "gōng",
            "phrase": "公园",
            "prompt": "公园的公",
            "audio": "assets/audio/c_8bb47c0724.mp3"
          }
        ]
      },
      {
        "id": "k9-W",
        "unit": "第八单元·阅读",
        "title": "第9课：乌鸦喝水（会写字）",
        "lessonTitle": "第9课：乌鸦喝水",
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
            "char": "多",
            "pinyin": "duō",
            "phrase": "很多",
            "prompt": "很多的多",
            "audio": "assets/audio/c_fda114ff45.mp3"
          },
          {
            "char": "办",
            "pinyin": "bàn",
            "phrase": "办法",
            "prompt": "办法的办",
            "audio": "assets/audio/c_c6ce520501.mp3"
          },
          {
            "char": "石",
            "pinyin": "shí",
            "phrase": "石子",
            "prompt": "石子的石",
            "audio": "assets/audio/c_e03dc0ffbf.mp3"
          },
          {
            "char": "出",
            "pinyin": "chū",
            "phrase": "出去",
            "prompt": "出去的出",
            "audio": "assets/audio/c_562a904684.mp3"
          }
        ]
      },
      {
        "id": "k10-W",
        "unit": "第八单元·阅读",
        "title": "第10课：雨点儿（会写字）",
        "lessonTitle": "第10课：雨点儿",
        "category": "会写字",
        "items": [
          {
            "char": "来",
            "pinyin": "lái",
            "phrase": "回来",
            "prompt": "回来的来",
            "audio": "assets/audio/c_1378bf6f1d.mp3"
          },
          {
            "char": "半",
            "pinyin": "bàn",
            "phrase": "一半",
            "prompt": "一半的半",
            "audio": "assets/audio/c_5f4d382f2e.mp3"
          },
          {
            "char": "你",
            "pinyin": "nǐ",
            "phrase": "你好",
            "prompt": "你好的你",
            "audio": "assets/audio/c_d5edbae604.mp3"
          },
          {
            "char": "有",
            "pinyin": "yǒu",
            "phrase": "有用",
            "prompt": "有用的有",
            "audio": "assets/audio/c_a4e3ade1cf.mp3"
          }
        ]
      },
      {
        "id": "y8-W",
        "unit": "第八单元·阅读",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "牛",
            "pinyin": "niú",
            "phrase": "小牛",
            "prompt": "小牛的牛",
            "audio": "assets/audio/c_5d2357e217.mp3"
          },
          {
            "char": "羊",
            "pinyin": "yáng",
            "phrase": "山羊",
            "prompt": "山羊的羊",
            "audio": "assets/audio/c_8961fd16f5.mp3"
          },
          {
            "char": "爪",
            "pinyin": "zhuǎ",
            "phrase": "爪子",
            "prompt": "爪子的爪",
            "audio": "assets/audio/c_d5d75886e6.mp3"
          },
          {
            "char": "白",
            "pinyin": "bái",
            "phrase": "白色",
            "prompt": "白色的白",
            "audio": "assets/audio/c_0d08255aa1.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g1x",
    "label": "一年级下册",
    "edition": "统编版（2025春修订版）",
    "status": "verified",
    "writingCount": 200,
    "recognitionCount": 0,
    "lessonCount": 36,
    "charTypeSummary": "写字表 200 字（36 课/园地）",
    "source": "国家中小学智慧教育平台 2022课标修订版教材附录（AI辅助转录，待人工抽检复核；组词独立编写）",
    "editionNote": "根据2022年版课标修订（2025春新版）；写字表全部 200 字，含《热爱中国共产党》《浪花》。",
    "lessons": [
      {
        "id": "s1-W",
        "unit": "第一单元·识字",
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
            "char": "吹",
            "pinyin": "chuī",
            "phrase": "吹风",
            "prompt": "吹风的吹",
            "audio": "assets/audio/c_b1e8723925.mp3"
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
            "phrase": "飞鸟",
            "prompt": "飞鸟的飞",
            "audio": "assets/audio/c_136c62b0f2.mp3"
          },
          {
            "char": "入",
            "pinyin": "rù",
            "phrase": "进入",
            "prompt": "进入的入",
            "audio": "assets/audio/c_6f7886a923.mp3"
          }
        ]
      },
      {
        "id": "s2-W",
        "unit": "第一单元·识字",
        "title": "识字2：姓氏歌（会写字）",
        "lessonTitle": "识字2：姓氏歌",
        "category": "会写字",
        "items": [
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
            "char": "古",
            "pinyin": "gǔ",
            "phrase": "古诗",
            "prompt": "古诗的古",
            "audio": "assets/audio/c_a3d4b7c679.mp3"
          },
          {
            "char": "胡",
            "pinyin": "hú",
            "phrase": "胡子",
            "prompt": "胡子的胡",
            "audio": "assets/audio/c_351a939db9.mp3"
          },
          {
            "char": "双",
            "pinyin": "shuāng",
            "phrase": "双手",
            "prompt": "双手的双",
            "audio": "assets/audio/c_87971cd64e.mp3"
          },
          {
            "char": "言",
            "pinyin": "yán",
            "phrase": "语言",
            "prompt": "语言的言",
            "audio": "assets/audio/c_f931922f46.mp3"
          }
        ]
      },
      {
        "id": "s3-W",
        "unit": "第一单元·识字",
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
            "char": "晴",
            "pinyin": "qíng",
            "phrase": "晴天",
            "prompt": "晴天的晴",
            "audio": "assets/audio/c_f570f64c47.mp3"
          },
          {
            "char": "苗",
            "pinyin": "miáo",
            "phrase": "禾苗",
            "prompt": "禾苗的苗",
            "audio": "assets/audio/c_87b1e395b0.mp3"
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
            "phrase": "生活",
            "prompt": "生活的生",
            "audio": "assets/audio/c_dc7bf72917.mp3"
          }
        ]
      },
      {
        "id": "s4-W",
        "unit": "第一单元·识字",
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
            "char": "红",
            "pinyin": "hóng",
            "phrase": "红花",
            "prompt": "红花的红",
            "audio": "assets/audio/c_51f8786535.mp3"
          },
          {
            "char": "动",
            "pinyin": "dòng",
            "phrase": "动物",
            "prompt": "动物的动",
            "audio": "assets/audio/c_38a71ec2fa.mp3"
          },
          {
            "char": "万",
            "pinyin": "wàn",
            "phrase": "千万",
            "prompt": "千万的万",
            "audio": "assets/audio/c_d9d16973d6.mp3"
          },
          {
            "char": "无",
            "pinyin": "wú",
            "phrase": "无边",
            "prompt": "无边的无",
            "audio": "assets/audio/c_9a01b3d829.mp3"
          },
          {
            "char": "明",
            "pinyin": "míng",
            "phrase": "明天",
            "prompt": "明天的明",
            "audio": "assets/audio/c_a47d3139b2.mp3"
          }
        ]
      },
      {
        "id": "y1-W",
        "unit": "第一单元·识字",
        "title": "语文园地一（会写字）",
        "lessonTitle": "语文园地一",
        "category": "会写字",
        "items": [
          {
            "char": "文",
            "pinyin": "wén",
            "phrase": "语文",
            "prompt": "语文的文",
            "audio": "assets/audio/c_3f8a25b520.mp3"
          },
          {
            "char": "卡",
            "pinyin": "kǎ",
            "phrase": "卡片",
            "prompt": "卡片的卡",
            "audio": "assets/audio/c_b22f2f9952.mp3"
          },
          {
            "char": "片",
            "pinyin": "piàn",
            "phrase": "一片云",
            "prompt": "一片云的片",
            "audio": "assets/audio/c_3484af2e2c.mp3"
          },
          {
            "char": "合",
            "pinyin": "hé",
            "phrase": "合作",
            "prompt": "合作的合",
            "audio": "assets/audio/c_0e1b8d0ce8.mp3"
          }
        ]
      },
      {
        "id": "k1-W",
        "unit": "第二单元·阅读",
        "title": "第1课：热爱中国共产党（会写字）",
        "lessonTitle": "第1课：热爱中国共产党",
        "category": "会写字",
        "items": [
          {
            "char": "共",
            "pinyin": "gòng",
            "phrase": "一共",
            "prompt": "一共的共",
            "audio": "assets/audio/c_ec0af14050.mp3"
          },
          {
            "char": "产",
            "pinyin": "chǎn",
            "phrase": "生产",
            "prompt": "生产的产",
            "audio": "assets/audio/c_ab59e0755b.mp3"
          },
          {
            "char": "党",
            "pinyin": "dǎng",
            "phrase": "党旗",
            "prompt": "党旗的党",
            "audio": "assets/audio/c_6b1be9fa11.mp3"
          },
          {
            "char": "太",
            "pinyin": "tài",
            "phrase": "太阳",
            "prompt": "太阳的太",
            "audio": "assets/audio/c_aa67c7ea52.mp3"
          },
          {
            "char": "阳",
            "pinyin": "yáng",
            "phrase": "阳光",
            "prompt": "阳光的阳",
            "audio": "assets/audio/c_41f2a09995.mp3"
          },
          {
            "char": "光",
            "pinyin": "guāng",
            "phrase": "光亮",
            "prompt": "光亮的光",
            "audio": "assets/audio/c_236301d096.mp3"
          }
        ]
      },
      {
        "id": "k2-W",
        "unit": "第二单元·阅读",
        "title": "第2课：吃水不忘挖井人（会写字）",
        "lessonTitle": "第2课：吃水不忘挖井人",
        "category": "会写字",
        "items": [
          {
            "char": "井",
            "pinyin": "jǐng",
            "phrase": "水井",
            "prompt": "水井的井",
            "audio": "assets/audio/c_8bac95cc02.mp3"
          },
          {
            "char": "主",
            "pinyin": "zhǔ",
            "phrase": "主人",
            "prompt": "主人的主",
            "audio": "assets/audio/c_bc9bca1f92.mp3"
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
            "phrase": "住下",
            "prompt": "住下的住",
            "audio": "assets/audio/c_7bd818915c.mp3"
          },
          {
            "char": "方",
            "pinyin": "fāng",
            "phrase": "方向",
            "prompt": "方向的方",
            "audio": "assets/audio/c_5c02074deb.mp3"
          },
          {
            "char": "后",
            "pinyin": "hòu",
            "phrase": "后面",
            "prompt": "后面的后",
            "audio": "assets/audio/c_d0cb18bdce.mp3"
          }
        ]
      },
      {
        "id": "k3-W",
        "unit": "第二单元·阅读",
        "title": "第3课：我多想去看看（会写字）",
        "lessonTitle": "第3课：我多想去看看",
        "category": "会写字",
        "items": [
          {
            "char": "告",
            "pinyin": "gào",
            "phrase": "告诉",
            "prompt": "告诉的告",
            "audio": "assets/audio/c_cf6b941430.mp3"
          },
          {
            "char": "的",
            "pinyin": "de",
            "phrase": "我的",
            "prompt": "我的、好的，白勺的",
            "audio": "assets/audio/c_8bc0e6e5b9.mp3"
          },
          {
            "char": "会",
            "pinyin": "huì",
            "phrase": "开会",
            "prompt": "开会的会",
            "audio": "assets/audio/c_91bc4c84ec.mp3"
          },
          {
            "char": "北",
            "pinyin": "běi",
            "phrase": "北边",
            "prompt": "北边的北",
            "audio": "assets/audio/c_22e350bba1.mp3"
          },
          {
            "char": "京",
            "pinyin": "jīng",
            "phrase": "北京",
            "prompt": "北京的京",
            "audio": "assets/audio/c_4432cbed90.mp3"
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
        "id": "y2-W",
        "unit": "第二单元·阅读",
        "title": "语文园地二（会写字）",
        "lessonTitle": "语文园地二",
        "category": "会写字",
        "items": [
          {
            "char": "写",
            "pinyin": "xiě",
            "phrase": "写信",
            "prompt": "写信的写",
            "audio": "assets/audio/c_4f228cd2c7.mp3"
          },
          {
            "char": "认",
            "pinyin": "rèn",
            "phrase": "认真",
            "prompt": "认真的认",
            "audio": "assets/audio/c_2235a0721a.mp3"
          }
        ]
      },
      {
        "id": "k4-W",
        "unit": "第三单元·阅读",
        "title": "第4课：小公鸡和小鸭子（会写字）",
        "lessonTitle": "第4课：小公鸡和小鸭子",
        "category": "会写字",
        "items": [
          {
            "char": "走",
            "pinyin": "zǒu",
            "phrase": "走路",
            "prompt": "走路的走",
            "audio": "assets/audio/c_e7b55afd20.mp3"
          },
          {
            "char": "河",
            "pinyin": "hé",
            "phrase": "小河",
            "prompt": "小河的河",
            "audio": "assets/audio/c_822ff54324.mp3"
          },
          {
            "char": "说",
            "pinyin": "shuō",
            "phrase": "说话",
            "prompt": "说话的说",
            "audio": "assets/audio/c_c69ab9b706.mp3"
          },
          {
            "char": "让",
            "pinyin": "ràng",
            "phrase": "礼让",
            "prompt": "礼让的让",
            "audio": "assets/audio/c_2a97b38931.mp3"
          },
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
          }
        ]
      },
      {
        "id": "k5-W",
        "unit": "第三单元·阅读",
        "title": "第5课：树和喜鹊（会写字）",
        "lessonTitle": "第5课：树和喜鹊",
        "category": "会写字",
        "items": [
          {
            "char": "从",
            "pinyin": "cóng",
            "phrase": "从来",
            "prompt": "从来的从",
            "audio": "assets/audio/c_876c1340b1.mp3"
          },
          {
            "char": "好",
            "pinyin": "hǎo",
            "phrase": "好朋友",
            "prompt": "好朋友的好",
            "audio": "assets/audio/c_35a3ff9d38.mp3"
          },
          {
            "char": "们",
            "pinyin": "men",
            "phrase": "我们",
            "prompt": "我们的们",
            "audio": "assets/audio/c_8e15ad64fd.mp3"
          },
          {
            "char": "叫",
            "pinyin": "jiào",
            "phrase": "叫声",
            "prompt": "叫声的叫",
            "audio": "assets/audio/c_59b526446c.mp3"
          },
          {
            "char": "他",
            "pinyin": "tā",
            "phrase": "他们",
            "prompt": "他们的他",
            "audio": "assets/audio/c_6a95e0a641.mp3"
          },
          {
            "char": "回",
            "pinyin": "huí",
            "phrase": "回家",
            "prompt": "回家的回",
            "audio": "assets/audio/c_f94cd727c9.mp3"
          }
        ]
      },
      {
        "id": "k6-W",
        "unit": "第三单元·阅读",
        "title": "第6课：怎么都快乐（会写字）",
        "lessonTitle": "第6课：怎么都快乐",
        "category": "会写字",
        "items": [
          {
            "char": "快",
            "pinyin": "kuài",
            "phrase": "快乐",
            "prompt": "快乐的快",
            "audio": "assets/audio/c_30b7e55250.mp3"
          },
          {
            "char": "乐",
            "pinyin": "lè",
            "phrase": "快乐",
            "prompt": "快乐的乐",
            "audio": "assets/audio/c_d4d3e26800.mp3"
          },
          {
            "char": "当",
            "pinyin": "dāng",
            "phrase": "当然",
            "prompt": "当然的当",
            "audio": "assets/audio/c_753b9e0e15.mp3"
          },
          {
            "char": "书",
            "pinyin": "shū",
            "phrase": "书本",
            "prompt": "书本的书",
            "audio": "assets/audio/c_3b4da287b2.mp3"
          },
          {
            "char": "画",
            "pinyin": "huà",
            "phrase": "画画",
            "prompt": "画画的画",
            "audio": "assets/audio/c_5c7d35672c.mp3"
          },
          {
            "char": "毛",
            "pinyin": "máo",
            "phrase": "毛巾",
            "prompt": "毛巾的毛",
            "audio": "assets/audio/c_3499efe823.mp3"
          }
        ]
      },
      {
        "id": "y3-W",
        "unit": "第三单元·阅读",
        "title": "语文园地三（会写字）",
        "lessonTitle": "语文园地三",
        "category": "会写字",
        "items": [
          {
            "char": "止",
            "pinyin": "zhǐ",
            "phrase": "停止",
            "prompt": "停止的止",
            "audio": "assets/audio/c_9244826235.mp3"
          },
          {
            "char": "斤",
            "pinyin": "jīn",
            "phrase": "一斤",
            "prompt": "一斤的斤",
            "audio": "assets/audio/c_772e366ee2.mp3"
          },
          {
            "char": "寸",
            "pinyin": "cùn",
            "phrase": "尺寸",
            "prompt": "尺寸的寸",
            "audio": "assets/audio/c_0de033a763.mp3"
          },
          {
            "char": "丁",
            "pinyin": "dīng",
            "phrase": "园丁",
            "prompt": "园丁的丁",
            "audio": "assets/audio/c_7ac5a5d6b8.mp3"
          },
          {
            "char": "千",
            "pinyin": "qiān",
            "phrase": "千万",
            "prompt": "千万的千",
            "audio": "assets/audio/c_559fd87ae3.mp3"
          },
          {
            "char": "旦",
            "pinyin": "dàn",
            "phrase": "元旦",
            "prompt": "元旦的旦",
            "audio": "assets/audio/c_105d6bf553.mp3"
          }
        ]
      },
      {
        "id": "k7-W",
        "unit": "第四单元·阅读",
        "title": "第7课：静夜思（会写字）",
        "lessonTitle": "第7课：静夜思",
        "category": "会写字",
        "items": [
          {
            "char": "思",
            "pinyin": "sī",
            "phrase": "思考",
            "prompt": "思考的思",
            "audio": "assets/audio/c_1f3d3af040.mp3"
          },
          {
            "char": "床",
            "pinyin": "chuáng",
            "phrase": "小床",
            "prompt": "小床的床",
            "audio": "assets/audio/c_206eee9caf.mp3"
          },
          {
            "char": "前",
            "pinyin": "qián",
            "phrase": "前面",
            "prompt": "前面的前",
            "audio": "assets/audio/c_53ca2f38fa.mp3"
          },
          {
            "char": "地",
            "pinyin": "dì",
            "phrase": "土地",
            "prompt": "土地的地",
            "audio": "assets/audio/c_5175548a3f.mp3"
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
            "phrase": "故乡",
            "prompt": "故乡的乡",
            "audio": "assets/audio/c_74841b4572.mp3"
          }
        ]
      },
      {
        "id": "k8-W",
        "unit": "第四单元·阅读",
        "title": "第8课：夜色（会写字）",
        "lessonTitle": "第8课：夜色",
        "category": "会写字",
        "items": [
          {
            "char": "色",
            "pinyin": "sè",
            "phrase": "颜色",
            "prompt": "颜色的色",
            "audio": "assets/audio/c_e118646fc8.mp3"
          },
          {
            "char": "把",
            "pinyin": "bǎ",
            "phrase": "一把伞",
            "prompt": "一把伞的把",
            "audio": "assets/audio/c_5c6abbae97.mp3"
          },
          {
            "char": "讲",
            "pinyin": "jiǎng",
            "phrase": "讲课",
            "prompt": "讲课的讲",
            "audio": "assets/audio/c_315a205046.mp3"
          },
          {
            "char": "样",
            "pinyin": "yàng",
            "phrase": "样子",
            "prompt": "样子的样",
            "audio": "assets/audio/c_5d2480dfdb.mp3"
          },
          {
            "char": "笑",
            "pinyin": "xiào",
            "phrase": "微笑",
            "prompt": "微笑的笑",
            "audio": "assets/audio/c_e86a01861c.mp3"
          },
          {
            "char": "再",
            "pinyin": "zài",
            "phrase": "再见",
            "prompt": "再见的再",
            "audio": "assets/audio/c_bb0245b114.mp3"
          }
        ]
      },
      {
        "id": "k9-W",
        "unit": "第四单元·阅读",
        "title": "第9课：端午粽（会写字）",
        "lessonTitle": "第9课：端午粽",
        "category": "会写字",
        "items": [
          {
            "char": "节",
            "pinyin": "jié",
            "phrase": "节日",
            "prompt": "节日的节",
            "audio": "assets/audio/c_061ce1883d.mp3"
          },
          {
            "char": "米",
            "pinyin": "mǐ",
            "phrase": "大米",
            "prompt": "大米的米",
            "audio": "assets/audio/c_d84d34e173.mp3"
          },
          {
            "char": "间",
            "pinyin": "jiān",
            "phrase": "中间",
            "prompt": "中间的间",
            "audio": "assets/audio/c_f2720b0311.mp3"
          },
          {
            "char": "分",
            "pinyin": "fēn",
            "phrase": "分开",
            "prompt": "分开的分",
            "audio": "assets/audio/c_6e4ec7c509.mp3"
          },
          {
            "char": "吃",
            "pinyin": "chī",
            "phrase": "吃饭",
            "prompt": "吃饭的吃",
            "audio": "assets/audio/c_06533b7c29.mp3"
          },
          {
            "char": "肉",
            "pinyin": "ròu",
            "phrase": "肉丸",
            "prompt": "肉丸的肉",
            "audio": "assets/audio/c_fef12beeb6.mp3"
          }
        ]
      },
      {
        "id": "y4-W",
        "unit": "第四单元·阅读",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "册",
            "pinyin": "cè",
            "phrase": "画册",
            "prompt": "画册的册",
            "audio": "assets/audio/c_847838214b.mp3"
          },
          {
            "char": "支",
            "pinyin": "zhī",
            "phrase": "一支笔",
            "prompt": "一支笔的支",
            "audio": "assets/audio/c_e4b0591eca.mp3"
          },
          {
            "char": "电",
            "pinyin": "diàn",
            "phrase": "闪电",
            "prompt": "闪电的电",
            "audio": "assets/audio/c_e4b7cfc413.mp3"
          },
          {
            "char": "衣",
            "pinyin": "yī",
            "phrase": "上衣",
            "prompt": "上衣的衣",
            "audio": "assets/audio/c_3b9d4ce2ae.mp3"
          }
        ]
      },
      {
        "id": "s5-W",
        "unit": "第五单元·识字",
        "title": "识字5：动物儿歌（会写字）",
        "lessonTitle": "识字5：动物儿歌",
        "category": "会写字",
        "items": [
          {
            "char": "物",
            "pinyin": "wù",
            "phrase": "动物",
            "prompt": "动物的物",
            "audio": "assets/audio/c_fe4430f3c5.mp3"
          },
          {
            "char": "造",
            "pinyin": "zào",
            "phrase": "造句",
            "prompt": "造句的造",
            "audio": "assets/audio/c_eded08da3b.mp3"
          },
          {
            "char": "运",
            "pinyin": "yùn",
            "phrase": "运动",
            "prompt": "运动的运",
            "audio": "assets/audio/c_1e4d79d59e.mp3"
          },
          {
            "char": "欢",
            "pinyin": "huān",
            "phrase": "欢笑",
            "prompt": "欢笑的欢",
            "audio": "assets/audio/c_6040db1af9.mp3"
          },
          {
            "char": "房",
            "pinyin": "fáng",
            "phrase": "房子",
            "prompt": "房子的房",
            "audio": "assets/audio/c_8e55a766d6.mp3"
          },
          {
            "char": "网",
            "pinyin": "wǎng",
            "phrase": "渔网",
            "prompt": "渔网的网",
            "audio": "assets/audio/c_19d25771ec.mp3"
          }
        ]
      },
      {
        "id": "s6-W",
        "unit": "第五单元·识字",
        "title": "识字6：古对今（会写字）",
        "lessonTitle": "识字6：古对今",
        "category": "会写字",
        "items": [
          {
            "char": "对",
            "pinyin": "duì",
            "phrase": "不对",
            "prompt": "不对的对",
            "audio": "assets/audio/c_b6cc1fe161.mp3"
          },
          {
            "char": "今",
            "pinyin": "jīn",
            "phrase": "今天",
            "prompt": "今天的今",
            "audio": "assets/audio/c_376ac8cc03.mp3"
          },
          {
            "char": "雪",
            "pinyin": "xuě",
            "phrase": "雪花",
            "prompt": "雪花的雪",
            "audio": "assets/audio/c_63d0afcaa5.mp3"
          },
          {
            "char": "细",
            "pinyin": "xì",
            "phrase": "细雨",
            "prompt": "细雨的细",
            "audio": "assets/audio/c_449e053ba1.mp3"
          },
          {
            "char": "夕",
            "pinyin": "xī",
            "phrase": "夕阳",
            "prompt": "夕阳的夕",
            "audio": "assets/audio/c_49294fc472.mp3"
          },
          {
            "char": "语",
            "pinyin": "yǔ",
            "phrase": "语文",
            "prompt": "语文的语",
            "audio": "assets/audio/c_0533062ea2.mp3"
          }
        ]
      },
      {
        "id": "s7-W",
        "unit": "第五单元·识字",
        "title": "识字7：操场上（会写字）",
        "lessonTitle": "识字7：操场上",
        "category": "会写字",
        "items": [
          {
            "char": "打",
            "pinyin": "dǎ",
            "phrase": "打球",
            "prompt": "打球的打",
            "audio": "assets/audio/c_105866bb8c.mp3"
          },
          {
            "char": "皮",
            "pinyin": "pí",
            "phrase": "皮球",
            "prompt": "皮球的皮",
            "audio": "assets/audio/c_1b0e4658bb.mp3"
          },
          {
            "char": "跑",
            "pinyin": "pǎo",
            "phrase": "跑步",
            "prompt": "跑步的跑",
            "audio": "assets/audio/c_b61261b50a.mp3"
          },
          {
            "char": "足",
            "pinyin": "zú",
            "phrase": "足球",
            "prompt": "足球的足",
            "audio": "assets/audio/c_0f2fe7bd92.mp3"
          },
          {
            "char": "沙",
            "pinyin": "shā",
            "phrase": "沙子",
            "prompt": "沙子的沙",
            "audio": "assets/audio/c_ba578f83b4.mp3"
          },
          {
            "char": "包",
            "pinyin": "bāo",
            "phrase": "书包",
            "prompt": "书包的包",
            "audio": "assets/audio/c_b67c329642.mp3"
          }
        ]
      },
      {
        "id": "s8-W",
        "unit": "第五单元·识字",
        "title": "识字8：人之初（会写字）",
        "lessonTitle": "识字8：人之初",
        "category": "会写字",
        "items": [
          {
            "char": "近",
            "pinyin": "jìn",
            "phrase": "远近",
            "prompt": "远近的近",
            "audio": "assets/audio/c_0c358cb1f0.mp3"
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
            "phrase": "远方",
            "prompt": "远方的远",
            "audio": "assets/audio/c_4250c9e6bb.mp3"
          },
          {
            "char": "学",
            "pinyin": "xué",
            "phrase": "学生",
            "prompt": "学生的学",
            "audio": "assets/audio/c_c60ab0bb25.mp3"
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
        "id": "y5-W",
        "unit": "第五单元·识字",
        "title": "语文园地五（会写字）",
        "lessonTitle": "语文园地五",
        "category": "会写字",
        "items": [
          {
            "char": "饱",
            "pinyin": "bǎo",
            "phrase": "吃饱",
            "prompt": "吃饱的饱",
            "audio": "assets/audio/c_fb064c5940.mp3"
          },
          {
            "char": "抱",
            "pinyin": "bào",
            "phrase": "拥抱",
            "prompt": "拥抱的抱",
            "audio": "assets/audio/c_80d1694f37.mp3"
          }
        ]
      },
      {
        "id": "k10-W",
        "unit": "第六单元·阅读",
        "title": "第10课：古诗二首（会写字）",
        "lessonTitle": "第10课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "首",
            "pinyin": "shǒu",
            "phrase": "首先",
            "prompt": "首先的首",
            "audio": "assets/audio/c_e4a7d322a2.mp3"
          },
          {
            "char": "池",
            "pinyin": "chí",
            "phrase": "水池",
            "prompt": "水池的池",
            "audio": "assets/audio/c_ef98954ffb.mp3"
          },
          {
            "char": "采",
            "pinyin": "cǎi",
            "phrase": "采花",
            "prompt": "采花的采",
            "audio": "assets/audio/c_4571f86629.mp3"
          },
          {
            "char": "尖",
            "pinyin": "jiān",
            "phrase": "尖角",
            "prompt": "尖角的尖",
            "audio": "assets/audio/c_d21ec5e274.mp3"
          },
          {
            "char": "角",
            "pinyin": "jiǎo",
            "phrase": "尖角",
            "prompt": "尖角的角",
            "audio": "assets/audio/c_4dec1d30a2.mp3"
          },
          {
            "char": "早",
            "pinyin": "zǎo",
            "phrase": "早上",
            "prompt": "早上的早",
            "audio": "assets/audio/c_aea4f9cac2.mp3"
          }
        ]
      },
      {
        "id": "k11-W",
        "unit": "第六单元·阅读",
        "title": "第11课：浪花（会写字）",
        "lessonTitle": "第11课：浪花",
        "category": "会写字",
        "items": [
          {
            "char": "眼",
            "pinyin": "yǎn",
            "phrase": "眼睛",
            "prompt": "眼睛的眼",
            "audio": "assets/audio/c_5ce0efba9c.mp3"
          },
          {
            "char": "泪",
            "pinyin": "lèi",
            "phrase": "眼泪",
            "prompt": "眼泪的泪",
            "audio": "assets/audio/c_174ed9b51f.mp3"
          },
          {
            "char": "它",
            "pinyin": "tā",
            "phrase": "它们",
            "prompt": "它们的它",
            "audio": "assets/audio/c_fb3209d936.mp3"
          },
          {
            "char": "贝",
            "pinyin": "bèi",
            "phrase": "宝贝",
            "prompt": "宝贝的贝",
            "audio": "assets/audio/c_010d19d394.mp3"
          },
          {
            "char": "气",
            "pinyin": "qì",
            "phrase": "空气",
            "prompt": "空气的气",
            "audio": "assets/audio/c_eb08474fcc.mp3"
          },
          {
            "char": "娃",
            "pinyin": "wá",
            "phrase": "娃娃",
            "prompt": "娃娃的娃",
            "audio": "assets/audio/c_5812a2d33d.mp3"
          }
        ]
      },
      {
        "id": "k12-W",
        "unit": "第六单元·阅读",
        "title": "第12课：荷叶圆圆（会写字）",
        "lessonTitle": "第12课：荷叶圆圆",
        "category": "会写字",
        "items": [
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
            "phrase": "讲台",
            "prompt": "讲台的台",
            "audio": "assets/audio/c_fc53673c6f.mp3"
          },
          {
            "char": "唱",
            "pinyin": "chàng",
            "phrase": "唱歌",
            "prompt": "唱歌的唱",
            "audio": "assets/audio/c_cac6ee9f9a.mp3"
          },
          {
            "char": "伞",
            "pinyin": "sǎn",
            "phrase": "雨伞",
            "prompt": "雨伞的伞",
            "audio": "assets/audio/c_e9ab9350b1.mp3"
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
        "id": "k13-W",
        "unit": "第六单元·阅读",
        "title": "第13课：要下雨了（会写字）",
        "lessonTitle": "第13课：要下雨了",
        "category": "会写字",
        "items": [
          {
            "char": "这",
            "pinyin": "zhè",
            "phrase": "这里",
            "prompt": "这里的这",
            "audio": "assets/audio/c_14a0ef420f.mp3"
          },
          {
            "char": "看",
            "pinyin": "kàn",
            "phrase": "看见",
            "prompt": "看见的看",
            "audio": "assets/audio/c_cb585a9af4.mp3"
          },
          {
            "char": "鱼",
            "pinyin": "yú",
            "phrase": "小鱼",
            "prompt": "小鱼的鱼",
            "audio": "assets/audio/c_7619e2dde8.mp3"
          },
          {
            "char": "面",
            "pinyin": "miàn",
            "phrase": "面前",
            "prompt": "面前的面",
            "audio": "assets/audio/c_85dd024f88.mp3"
          },
          {
            "char": "问",
            "pinyin": "wèn",
            "phrase": "问题",
            "prompt": "问题的问",
            "audio": "assets/audio/c_2e85277d6b.mp3"
          },
          {
            "char": "加",
            "pinyin": "jiā",
            "phrase": "加油",
            "prompt": "加油的加",
            "audio": "assets/audio/c_3f4c1eb2e4.mp3"
          }
        ]
      },
      {
        "id": "y6-W",
        "unit": "第六单元·阅读",
        "title": "语文园地六（会写字）",
        "lessonTitle": "语文园地六",
        "category": "会写字",
        "items": [
          {
            "char": "豆",
            "pinyin": "dòu",
            "phrase": "黄豆",
            "prompt": "黄豆的豆",
            "audio": "assets/audio/c_302080e39d.mp3"
          },
          {
            "char": "斗",
            "pinyin": "dǒu",
            "phrase": "北斗",
            "prompt": "北斗星的斗",
            "audio": "assets/audio/c_347fa97ea5.mp3"
          }
        ]
      },
      {
        "id": "k14-W",
        "unit": "第七单元·阅读",
        "title": "第14课：文具的家（会写字）",
        "lessonTitle": "第14课：文具的家",
        "category": "会写字",
        "items": [
          {
            "char": "笔",
            "pinyin": "bǐ",
            "phrase": "铅笔",
            "prompt": "铅笔的笔",
            "audio": "assets/audio/c_239791a094.mp3"
          },
          {
            "char": "知",
            "pinyin": "zhī",
            "phrase": "知道",
            "prompt": "知道的知",
            "audio": "assets/audio/c_82397b6be5.mp3"
          },
          {
            "char": "道",
            "pinyin": "dào",
            "phrase": "道路",
            "prompt": "道路的道",
            "audio": "assets/audio/c_aab3b2fda9.mp3"
          },
          {
            "char": "放",
            "pinyin": "fàng",
            "phrase": "放学",
            "prompt": "放学的放",
            "audio": "assets/audio/c_13113f8923.mp3"
          },
          {
            "char": "平",
            "pinyin": "píng",
            "phrase": "平安",
            "prompt": "平安的平",
            "audio": "assets/audio/c_1f634ad65d.mp3"
          },
          {
            "char": "安",
            "pinyin": "ān",
            "phrase": "安全",
            "prompt": "安全的安",
            "audio": "assets/audio/c_b10f052044.mp3"
          }
        ]
      },
      {
        "id": "k15-W",
        "unit": "第七单元·阅读",
        "title": "第15课：一分钟（会写字）",
        "lessonTitle": "第15课：一分钟",
        "category": "会写字",
        "items": [
          {
            "char": "元",
            "pinyin": "yuán",
            "phrase": "一元",
            "prompt": "一元的元",
            "audio": "assets/audio/c_4709970569.mp3"
          },
          {
            "char": "灯",
            "pinyin": "dēng",
            "phrase": "台灯",
            "prompt": "台灯的灯",
            "audio": "assets/audio/c_a9d30d3f1c.mp3"
          },
          {
            "char": "车",
            "pinyin": "chē",
            "phrase": "汽车",
            "prompt": "汽车的车",
            "audio": "assets/audio/c_901ccb4104.mp3"
          },
          {
            "char": "站",
            "pinyin": "zhàn",
            "phrase": "车站",
            "prompt": "车站的站",
            "audio": "assets/audio/c_66d2264e38.mp3"
          },
          {
            "char": "坐",
            "pinyin": "zuò",
            "phrase": "坐下",
            "prompt": "坐下的坐",
            "audio": "assets/audio/c_2c8427b40b.mp3"
          },
          {
            "char": "老",
            "pinyin": "lǎo",
            "phrase": "老师",
            "prompt": "老师的老",
            "audio": "assets/audio/c_691ef19bc3.mp3"
          },
          {
            "char": "师",
            "pinyin": "shī",
            "phrase": "老师",
            "prompt": "老师的师",
            "audio": "assets/audio/c_48412a82e8.mp3"
          }
        ]
      },
      {
        "id": "k16-W",
        "unit": "第七单元·阅读",
        "title": "第16课：动物王国开大会（会写字）",
        "lessonTitle": "第16课：动物王国开大会",
        "category": "会写字",
        "items": [
          {
            "char": "国",
            "pinyin": "guó",
            "phrase": "国家",
            "prompt": "国家的国",
            "audio": "assets/audio/c_e609b8bd45.mp3"
          },
          {
            "char": "都",
            "pinyin": "dōu",
            "phrase": "都是",
            "prompt": "都是的都",
            "audio": "assets/audio/c_15f8ae8896.mp3"
          },
          {
            "char": "百",
            "pinyin": "bǎi",
            "phrase": "一百",
            "prompt": "一百的百",
            "audio": "assets/audio/c_e871e05caa.mp3"
          },
          {
            "char": "听",
            "pinyin": "tīng",
            "phrase": "听见",
            "prompt": "听见的听",
            "audio": "assets/audio/c_e1f74d2e36.mp3"
          },
          {
            "char": "时",
            "pinyin": "shí",
            "phrase": "时间",
            "prompt": "时间的时",
            "audio": "assets/audio/c_89ddd130f5.mp3"
          },
          {
            "char": "点",
            "pinyin": "diǎn",
            "phrase": "雨点",
            "prompt": "雨点的点",
            "audio": "assets/audio/c_659d3a3d81.mp3"
          },
          {
            "char": "林",
            "pinyin": "lín",
            "phrase": "树林",
            "prompt": "树林的林",
            "audio": "assets/audio/c_71c74f6d04.mp3"
          }
        ]
      },
      {
        "id": "k17-W",
        "unit": "第七单元·阅读",
        "title": "第17课：小猴子下山（会写字）",
        "lessonTitle": "第17课：小猴子下山",
        "category": "会写字",
        "items": [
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
            "char": "着",
            "pinyin": "zhe",
            "phrase": "看着",
            "prompt": "看着的着",
            "audio": "assets/audio/c_f5e4960520.mp3"
          },
          {
            "char": "往",
            "pinyin": "wǎng",
            "phrase": "往返",
            "prompt": "往返的往",
            "audio": "assets/audio/c_92374418cf.mp3"
          },
          {
            "char": "瓜",
            "pinyin": "guā",
            "phrase": "西瓜",
            "prompt": "西瓜的瓜",
            "audio": "assets/audio/c_d3cf889d3d.mp3"
          },
          {
            "char": "兔",
            "pinyin": "tù",
            "phrase": "小兔",
            "prompt": "小兔的兔",
            "audio": "assets/audio/c_00c38e632c.mp3"
          },
          {
            "char": "进",
            "pinyin": "jìn",
            "phrase": "进入",
            "prompt": "进入的进",
            "audio": "assets/audio/c_58c58e8ed8.mp3"
          }
        ]
      },
      {
        "id": "y7-W",
        "unit": "第七单元·阅读",
        "title": "语文园地七（会写字）",
        "lessonTitle": "语文园地七",
        "category": "会写字",
        "items": [
          {
            "char": "巾",
            "pinyin": "jīn",
            "phrase": "毛巾",
            "prompt": "毛巾的巾",
            "audio": "assets/audio/c_7a20fdec15.mp3"
          },
          {
            "char": "洗",
            "pinyin": "xǐ",
            "phrase": "洗手",
            "prompt": "洗手的洗",
            "audio": "assets/audio/c_64b880a803.mp3"
          }
        ]
      },
      {
        "id": "k18-W",
        "unit": "第八单元·阅读",
        "title": "第18课：棉花姑娘（会写字）",
        "lessonTitle": "第18课：棉花姑娘",
        "category": "会写字",
        "items": [
          {
            "char": "她",
            "pinyin": "tā",
            "phrase": "她们",
            "prompt": "她们的她",
            "audio": "assets/audio/c_d2cfa086fd.mp3"
          },
          {
            "char": "空",
            "pinyin": "kōng",
            "phrase": "天空",
            "prompt": "天空的空",
            "audio": "assets/audio/c_159a87b985.mp3"
          },
          {
            "char": "还",
            "pinyin": "hái",
            "phrase": "还有",
            "prompt": "还有的还",
            "audio": "assets/audio/c_8a7a81c8d0.mp3"
          },
          {
            "char": "干",
            "pinyin": "gàn",
            "phrase": "干活",
            "prompt": "干活的干",
            "audio": "assets/audio/c_c94ed56857.mp3"
          },
          {
            "char": "身",
            "pinyin": "shēn",
            "phrase": "身体",
            "prompt": "身体的身",
            "audio": "assets/audio/c_d88c83297b.mp3"
          },
          {
            "char": "星",
            "pinyin": "xīng",
            "phrase": "星星",
            "prompt": "星星的星",
            "audio": "assets/audio/c_99341920d1.mp3"
          },
          {
            "char": "久",
            "pinyin": "jiǔ",
            "phrase": "很久",
            "prompt": "很久的久",
            "audio": "assets/audio/c_2ca8a3d0fc.mp3"
          }
        ]
      },
      {
        "id": "k19-W",
        "unit": "第八单元·阅读",
        "title": "第19课：咕咚（会写字）",
        "lessonTitle": "第19课：咕咚",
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
            "char": "为",
            "pinyin": "wèi",
            "phrase": "为什么",
            "prompt": "为什么的为",
            "audio": "assets/audio/c_383379abf1.mp3"
          },
          {
            "char": "怕",
            "pinyin": "pà",
            "phrase": "害怕",
            "prompt": "害怕的怕",
            "audio": "assets/audio/c_1c440d20a4.mp3"
          },
          {
            "char": "家",
            "pinyin": "jiā",
            "phrase": "家人",
            "prompt": "家人的家",
            "audio": "assets/audio/c_5a6850bc30.mp3"
          },
          {
            "char": "象",
            "pinyin": "xiàng",
            "phrase": "大象",
            "prompt": "大象的象",
            "audio": "assets/audio/c_c254d85d04.mp3"
          },
          {
            "char": "没",
            "pinyin": "méi",
            "phrase": "没有",
            "prompt": "没有的没",
            "audio": "assets/audio/c_dad9c0e26a.mp3"
          },
          {
            "char": "到",
            "pinyin": "dào",
            "phrase": "到达",
            "prompt": "到达的到",
            "audio": "assets/audio/c_55e01b9acc.mp3"
          }
        ]
      },
      {
        "id": "k20-W",
        "unit": "第八单元·阅读",
        "title": "第20课：小壁虎借尾巴（会写字）",
        "lessonTitle": "第20课：小壁虎借尾巴",
        "category": "会写字",
        "items": [
          {
            "char": "向",
            "pinyin": "xiàng",
            "phrase": "方向",
            "prompt": "方向的向",
            "audio": "assets/audio/c_fc6c94b962.mp3"
          },
          {
            "char": "边",
            "pinyin": "biān",
            "phrase": "河边",
            "prompt": "河边的边",
            "audio": "assets/audio/c_2bc1bac899.mp3"
          },
          {
            "char": "行",
            "pinyin": "xíng",
            "phrase": "行走",
            "prompt": "行走的行",
            "audio": "assets/audio/c_1646072f77.mp3"
          },
          {
            "char": "草",
            "pinyin": "cǎo",
            "phrase": "小草",
            "prompt": "小草的草",
            "audio": "assets/audio/c_e6a2f4cf42.mp3"
          },
          {
            "char": "赶",
            "pinyin": "gǎn",
            "phrase": "赶快",
            "prompt": "赶快的赶",
            "audio": "assets/audio/c_a5fc75c907.mp3"
          },
          {
            "char": "过",
            "pinyin": "guò",
            "phrase": "过去",
            "prompt": "过去的过",
            "audio": "assets/audio/c_9dd910107f.mp3"
          },
          {
            "char": "找",
            "pinyin": "zhǎo",
            "phrase": "寻找",
            "prompt": "寻找的找",
            "audio": "assets/audio/c_ad49c98d44.mp3"
          }
        ]
      },
      {
        "id": "y8-W",
        "unit": "第八单元·阅读",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "页",
            "pinyin": "yè",
            "phrase": "书页",
            "prompt": "书页的页",
            "audio": "assets/audio/c_7e205c59c8.mp3"
          },
          {
            "char": "户",
            "pinyin": "hù",
            "phrase": "户口",
            "prompt": "户口的户",
            "audio": "assets/audio/c_60492a798c.mp3"
          },
          {
            "char": "交",
            "pinyin": "jiāo",
            "phrase": "交换",
            "prompt": "交换的交",
            "audio": "assets/audio/c_b3a60fbd87.mp3"
          },
          {
            "char": "父",
            "pinyin": "fù",
            "phrase": "父母",
            "prompt": "父母的父",
            "audio": "assets/audio/c_d6c1b07179.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g2s",
    "label": "二年级上册",
    "edition": "统编版（2025秋修订版）",
    "status": "verified",
    "writingCount": 250,
    "recognitionCount": 0,
    "lessonCount": 35,
    "charTypeSummary": "写字表 250 字（35 课/园地）",
    "source": "国家中小学智慧教育平台 2022课标修订版教材附录（AI辅助转录，待人工抽检复核；组词独立编写）",
    "editionNote": "根据2022年版课标修订（2025秋新版，ISBN 978-7-107-39753-0）；写字表全部 250 字，含《去外婆家》《数星星的孩子》《快乐的小河》。",
    "lessons": [
      {
        "id": "k1-W",
        "unit": "第一单元·阅读",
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
            "char": "条",
            "pinyin": "tiáo",
            "phrase": "一条鱼",
            "prompt": "一条鱼的条",
            "audio": "assets/audio/c_eaead89dd4.mp3"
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
            "phrase": "宽大",
            "prompt": "宽大的宽",
            "audio": "assets/audio/c_9b84ca0666.mp3"
          },
          {
            "char": "那",
            "pinyin": "nà",
            "phrase": "那边",
            "prompt": "那边的那",
            "audio": "assets/audio/c_36e1fe525c.mp3"
          },
          {
            "char": "短",
            "pinyin": "duǎn",
            "phrase": "长短",
            "prompt": "长短的短",
            "audio": "assets/audio/c_daf57f0297.mp3"
          },
          {
            "char": "孩",
            "pinyin": "hái",
            "phrase": "孩子",
            "prompt": "孩子的孩",
            "audio": "assets/audio/c_eaea6e84e3.mp3"
          },
          {
            "char": "成",
            "pinyin": "chéng",
            "phrase": "成长",
            "prompt": "成长的成",
            "audio": "assets/audio/c_48ee4efd99.mp3"
          }
        ]
      },
      {
        "id": "k2-W",
        "unit": "第一单元·阅读",
        "title": "第2课：我是什么（会写字）",
        "lessonTitle": "第2课：我是什么",
        "category": "会写字",
        "items": [
          {
            "char": "升",
            "pinyin": "shēng",
            "phrase": "上升",
            "prompt": "上升的升",
            "audio": "assets/audio/c_c526aade26.mp3"
          },
          {
            "char": "连",
            "pinyin": "lián",
            "phrase": "连接",
            "prompt": "连接的连",
            "audio": "assets/audio/c_46acfce085.mp3"
          },
          {
            "char": "起",
            "pinyin": "qǐ",
            "phrase": "起床",
            "prompt": "起床的起",
            "audio": "assets/audio/c_caa35e948d.mp3"
          },
          {
            "char": "海",
            "pinyin": "hǎi",
            "phrase": "大海",
            "prompt": "大海的海",
            "audio": "assets/audio/c_716edb15c4.mp3"
          },
          {
            "char": "洋",
            "pinyin": "yáng",
            "phrase": "海洋",
            "prompt": "海洋的洋",
            "audio": "assets/audio/c_d361f9a6b6.mp3"
          },
          {
            "char": "许",
            "pinyin": "xǔ",
            "phrase": "许多",
            "prompt": "许多的许",
            "audio": "assets/audio/c_18116e0571.mp3"
          },
          {
            "char": "作",
            "pinyin": "zuò",
            "phrase": "作业",
            "prompt": "作业的作",
            "audio": "assets/audio/c_3197c51d91.mp3"
          },
          {
            "char": "法",
            "pinyin": "fǎ",
            "phrase": "办法",
            "prompt": "办法的法",
            "audio": "assets/audio/c_8ec16a3b31.mp3"
          }
        ]
      },
      {
        "id": "k3-W",
        "unit": "第一单元·阅读",
        "title": "第3课：植物妈妈有办法（会写字）",
        "lessonTitle": "第3课：植物妈妈有办法",
        "category": "会写字",
        "items": [
          {
            "char": "如",
            "pinyin": "rú",
            "phrase": "如果",
            "prompt": "如果的如",
            "audio": "assets/audio/c_daf9bf54f8.mp3"
          },
          {
            "char": "果",
            "pinyin": "guǒ",
            "phrase": "水果",
            "prompt": "水果的果",
            "audio": "assets/audio/c_0b8ab6de36.mp3"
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
            "char": "别",
            "pinyin": "bié",
            "phrase": "别人",
            "prompt": "别人的别",
            "audio": "assets/audio/c_36e8a5039c.mp3"
          },
          {
            "char": "轻",
            "pinyin": "qīng",
            "phrase": "轻重",
            "prompt": "轻重的轻",
            "audio": "assets/audio/c_c473ee06a1.mp3"
          },
          {
            "char": "发",
            "pinyin": "fā",
            "phrase": "出发",
            "prompt": "出发的发",
            "audio": "assets/audio/c_d638b17020.mp3"
          },
          {
            "char": "胆",
            "pinyin": "dǎn",
            "phrase": "胆子",
            "prompt": "胆子的胆",
            "audio": "assets/audio/c_ac8429520c.mp3"
          },
          {
            "char": "肚",
            "pinyin": "dù",
            "phrase": "肚子",
            "prompt": "肚子的肚",
            "audio": "assets/audio/c_bbc5c375c8.mp3"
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
        "id": "y1-W",
        "unit": "第一单元·阅读",
        "title": "语文园地一（会写字）",
        "lessonTitle": "语文园地一",
        "category": "会写字",
        "items": [
          {
            "char": "转",
            "pinyin": "zhuǎn",
            "phrase": "转身",
            "prompt": "转身的转",
            "audio": "assets/audio/c_c640e17387.mp3"
          },
          {
            "char": "夹",
            "pinyin": "jiā",
            "phrase": "夹子",
            "prompt": "夹子的夹",
            "audio": "assets/audio/c_507673ae97.mp3"
          }
        ]
      },
      {
        "id": "s1-W",
        "unit": "第二单元·识字",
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
            "char": "块",
            "pinyin": "kuài",
            "phrase": "一块糖",
            "prompt": "一块糖的块",
            "audio": "assets/audio/c_bb3aeb5aae.mp3"
          },
          {
            "char": "座",
            "pinyin": "zuò",
            "phrase": "座位",
            "prompt": "座位的座",
            "audio": "assets/audio/c_33859fd617.mp3"
          },
          {
            "char": "园",
            "pinyin": "yuán",
            "phrase": "公园",
            "prompt": "公园的园",
            "audio": "assets/audio/c_a2846aafdc.mp3"
          },
          {
            "char": "群",
            "pinyin": "qún",
            "phrase": "人群",
            "prompt": "人群的群",
            "audio": "assets/audio/c_f8301a919b.mp3"
          },
          {
            "char": "队",
            "pinyin": "duì",
            "phrase": "排队",
            "prompt": "排队的队",
            "audio": "assets/audio/c_3b7b44ae05.mp3"
          },
          {
            "char": "领",
            "pinyin": "lǐng",
            "phrase": "带领",
            "prompt": "带领的领",
            "audio": "assets/audio/c_415dd72502.mp3"
          }
        ]
      },
      {
        "id": "s2-W",
        "unit": "第二单元·识字",
        "title": "识字2：树之歌（会写字）",
        "lessonTitle": "识字2：树之歌",
        "category": "会写字",
        "items": [
          {
            "char": "树",
            "pinyin": "shù",
            "phrase": "大树",
            "prompt": "大树的树",
            "audio": "assets/audio/c_483c00d841.mp3"
          },
          {
            "char": "之",
            "pinyin": "zhī",
            "phrase": "之间",
            "prompt": "之间的之",
            "audio": "assets/audio/c_212be3ffde.mp3"
          },
          {
            "char": "杨",
            "pinyin": "yáng",
            "phrase": "杨树",
            "prompt": "杨树的杨",
            "audio": "assets/audio/c_e9a03c9bfd.mp3"
          },
          {
            "char": "松",
            "pinyin": "sōng",
            "phrase": "松树",
            "prompt": "松树的松",
            "audio": "assets/audio/c_a646db85da.mp3"
          },
          {
            "char": "柏",
            "pinyin": "bǎi",
            "phrase": "松柏",
            "prompt": "松柏的柏",
            "audio": "assets/audio/c_9f4dbf4e7c.mp3"
          },
          {
            "char": "化",
            "pinyin": "huà",
            "phrase": "变化",
            "prompt": "变化的化",
            "audio": "assets/audio/c_edb48df374.mp3"
          },
          {
            "char": "金",
            "pinyin": "jīn",
            "phrase": "金色",
            "prompt": "金色的金",
            "audio": "assets/audio/c_361c553ad8.mp3"
          },
          {
            "char": "桂",
            "pinyin": "guì",
            "phrase": "桂花",
            "prompt": "桂花的桂",
            "audio": "assets/audio/c_f5ffcc81e0.mp3"
          }
        ]
      },
      {
        "id": "s3-W",
        "unit": "第二单元·识字",
        "title": "识字3：拍手歌（会写字）",
        "lessonTitle": "识字3：拍手歌",
        "category": "会写字",
        "items": [
          {
            "char": "拍",
            "pinyin": "pāi",
            "phrase": "拍手",
            "prompt": "拍手的拍",
            "audio": "assets/audio/c_d0500c49ac.mp3"
          },
          {
            "char": "世",
            "pinyin": "shì",
            "phrase": "世界",
            "prompt": "世界的世",
            "audio": "assets/audio/c_ce4a1883d7.mp3"
          },
          {
            "char": "界",
            "pinyin": "jiè",
            "phrase": "世界",
            "prompt": "世界的界",
            "audio": "assets/audio/c_1376d081af.mp3"
          },
          {
            "char": "彩",
            "pinyin": "cǎi",
            "phrase": "彩虹",
            "prompt": "彩虹的彩",
            "audio": "assets/audio/c_201e45a7c9.mp3"
          },
          {
            "char": "丛",
            "pinyin": "cóng",
            "phrase": "草丛",
            "prompt": "草丛的丛",
            "audio": "assets/audio/c_feae488acd.mp3"
          },
          {
            "char": "休",
            "pinyin": "xiū",
            "phrase": "休息",
            "prompt": "休息的休",
            "audio": "assets/audio/c_a7fcd8b467.mp3"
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
          },
          {
            "char": "保",
            "pinyin": "bǎo",
            "phrase": "保护",
            "prompt": "保护的保",
            "audio": "assets/audio/c_bc015358d7.mp3"
          },
          {
            "char": "护",
            "pinyin": "hù",
            "phrase": "爱护",
            "prompt": "爱护的护",
            "audio": "assets/audio/c_8bdb58c66e.mp3"
          }
        ]
      },
      {
        "id": "s4-W",
        "unit": "第二单元·识字",
        "title": "识字4：田家四季歌（会写字）",
        "lessonTitle": "识字4：田家四季歌",
        "category": "会写字",
        "items": [
          {
            "char": "季",
            "pinyin": "jì",
            "phrase": "季节",
            "prompt": "季节的季",
            "audio": "assets/audio/c_7a6725d3d2.mp3"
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
            "phrase": "农田",
            "prompt": "农田的农",
            "audio": "assets/audio/c_2b57a2f5b5.mp3"
          },
          {
            "char": "事",
            "pinyin": "shì",
            "phrase": "事情",
            "prompt": "事情的事",
            "audio": "assets/audio/c_50c509545f.mp3"
          },
          {
            "char": "谷",
            "pinyin": "gǔ",
            "phrase": "山谷",
            "prompt": "山谷的谷",
            "audio": "assets/audio/c_b81494305b.mp3"
          },
          {
            "char": "体",
            "pinyin": "tǐ",
            "phrase": "身体",
            "prompt": "身体的体",
            "audio": "assets/audio/c_2d6e632533.mp3"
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
          },
          {
            "char": "初",
            "pinyin": "chū",
            "phrase": "起初",
            "prompt": "起初的初",
            "audio": "assets/audio/c_f209fb1b22.mp3"
          },
          {
            "char": "年",
            "pinyin": "nián",
            "phrase": "过年",
            "prompt": "过年的年",
            "audio": "assets/audio/c_2b516ef988.mp3"
          }
        ]
      },
      {
        "id": "y2-W",
        "unit": "第二单元·识字",
        "title": "语文园地二（会写字）",
        "lessonTitle": "语文园地二",
        "category": "会写字",
        "items": [
          {
            "char": "丑",
            "pinyin": "chǒu",
            "phrase": "小丑",
            "prompt": "小丑的丑",
            "audio": "assets/audio/c_1ecc61d13f.mp3"
          },
          {
            "char": "诚",
            "pinyin": "chéng",
            "phrase": "诚实",
            "prompt": "诚实的诚",
            "audio": "assets/audio/c_94085b01c5.mp3"
          }
        ]
      },
      {
        "id": "k4-W",
        "unit": "第三单元·阅读",
        "title": "第4课：彩虹（会写字）",
        "lessonTitle": "第4课：彩虹",
        "category": "会写字",
        "items": [
          {
            "char": "丽",
            "pinyin": "lì",
            "phrase": "美丽",
            "prompt": "美丽的丽",
            "audio": "assets/audio/c_4b2adb23bc.mp3"
          },
          {
            "char": "提",
            "pinyin": "tí",
            "phrase": "提高",
            "prompt": "提高的提",
            "audio": "assets/audio/c_fe4aea87e4.mp3"
          },
          {
            "char": "吗",
            "pinyin": "ma",
            "phrase": "好吗",
            "prompt": "好吗的吗",
            "audio": "assets/audio/c_5c1ea2b1ab.mp3"
          },
          {
            "char": "圆",
            "pinyin": "yuán",
            "phrase": "圆形",
            "prompt": "圆形的圆",
            "audio": "assets/audio/c_42670b22d1.mp3"
          },
          {
            "char": "哥",
            "pinyin": "gē",
            "phrase": "哥哥",
            "prompt": "哥哥的哥",
            "audio": "assets/audio/c_00418b0723.mp3"
          },
          {
            "char": "秋",
            "pinyin": "qiū",
            "phrase": "秋天",
            "prompt": "秋天的秋",
            "audio": "assets/audio/c_ac801e1f65.mp3"
          },
          {
            "char": "挂",
            "pinyin": "guà",
            "phrase": "挂起",
            "prompt": "挂起的挂",
            "audio": "assets/audio/c_a002ab46ec.mp3"
          },
          {
            "char": "啊",
            "pinyin": "a",
            "phrase": "好啊",
            "prompt": "好啊的啊",
            "audio": "assets/audio/c_cb45f55cd6.mp3"
          }
        ]
      },
      {
        "id": "k5-W",
        "unit": "第三单元·阅读",
        "title": "第5课：去外婆家（会写字）",
        "lessonTitle": "第5课：去外婆家",
        "category": "会写字",
        "items": [
          {
            "char": "宝",
            "pinyin": "bǎo",
            "phrase": "宝贝",
            "prompt": "宝贝的宝",
            "audio": "assets/audio/c_0c0375046e.mp3"
          },
          {
            "char": "玩",
            "pinyin": "wán",
            "phrase": "玩耍",
            "prompt": "玩耍的玩",
            "audio": "assets/audio/c_ac7be3c760.mp3"
          },
          {
            "char": "活",
            "pinyin": "huó",
            "phrase": "生活",
            "prompt": "生活的活",
            "audio": "assets/audio/c_174e5001fa.mp3"
          },
          {
            "char": "些",
            "pinyin": "xiē",
            "phrase": "一些",
            "prompt": "一些的些",
            "audio": "assets/audio/c_06a77aa782.mp3"
          },
          {
            "char": "总",
            "pinyin": "zǒng",
            "phrase": "总是",
            "prompt": "总是的总",
            "audio": "assets/audio/c_e82638f220.mp3"
          },
          {
            "char": "给",
            "pinyin": "gěi",
            "phrase": "送给",
            "prompt": "送给的给",
            "audio": "assets/audio/c_6e23973a02.mp3"
          },
          {
            "char": "诉",
            "pinyin": "sù",
            "phrase": "告诉",
            "prompt": "告诉的诉",
            "audio": "assets/audio/c_408b97ad91.mp3"
          },
          {
            "char": "曲",
            "pinyin": "qǔ",
            "phrase": "歌曲",
            "prompt": "歌曲的曲",
            "audio": "assets/audio/c_a5014067d3.mp3"
          },
          {
            "char": "名",
            "pinyin": "míng",
            "phrase": "名字",
            "prompt": "名字的名",
            "audio": "assets/audio/c_d9e87ac5e4.mp3"
          },
          {
            "char": "香",
            "pinyin": "xiāng",
            "phrase": "香气",
            "prompt": "香气的香",
            "audio": "assets/audio/c_96215f8f73.mp3"
          }
        ]
      },
      {
        "id": "k6-W",
        "unit": "第三单元·阅读",
        "title": "第6课：数星星的孩子（会写字）",
        "lessonTitle": "第6课：数星星的孩子",
        "category": "会写字",
        "items": [
          {
            "char": "数",
            "pinyin": "shǔ",
            "phrase": "数星星",
            "prompt": "数星星的数",
            "audio": "assets/audio/c_af7901c63e.mp3"
          },
          {
            "char": "晚",
            "pinyin": "wǎn",
            "phrase": "晚上",
            "prompt": "晚上的晚",
            "audio": "assets/audio/c_7d68e89ca2.mp3"
          },
          {
            "char": "奶",
            "pinyin": "nǎi",
            "phrase": "奶奶",
            "prompt": "奶奶的奶",
            "audio": "assets/audio/c_484f53570c.mp3"
          },
          {
            "char": "您",
            "pinyin": "nín",
            "phrase": "您好",
            "prompt": "您好的您",
            "audio": "assets/audio/c_ceecb5099d.mp3"
          },
          {
            "char": "爷",
            "pinyin": "yé",
            "phrase": "爷爷",
            "prompt": "爷爷的爷",
            "audio": "assets/audio/c_a911536c77.mp3"
          },
          {
            "char": "很",
            "pinyin": "hěn",
            "phrase": "很多",
            "prompt": "很多的很",
            "audio": "assets/audio/c_d42fcc7b94.mp3"
          },
          {
            "char": "变",
            "pinyin": "biàn",
            "phrase": "变化",
            "prompt": "变化的变",
            "audio": "assets/audio/c_672268d680.mp3"
          },
          {
            "char": "勺",
            "pinyin": "sháo",
            "phrase": "勺子",
            "prompt": "勺子的勺",
            "audio": "assets/audio/c_742aae597d.mp3"
          },
          {
            "char": "张",
            "pinyin": "zhāng",
            "phrase": "一张纸",
            "prompt": "一张纸的张",
            "audio": "assets/audio/c_c7a53eb951.mp3"
          },
          {
            "char": "汉",
            "pinyin": "hàn",
            "phrase": "汉字",
            "prompt": "汉字的汉",
            "audio": "assets/audio/c_4c449b95d4.mp3"
          }
        ]
      },
      {
        "id": "y3-W",
        "unit": "第三单元·阅读",
        "title": "语文园地三（会写字）",
        "lessonTitle": "语文园地三",
        "category": "会写字",
        "items": [
          {
            "char": "图",
            "pinyin": "tú",
            "phrase": "图画",
            "prompt": "图画的图",
            "audio": "assets/audio/c_7fa9c44569.mp3"
          },
          {
            "char": "泥",
            "pinyin": "ní",
            "phrase": "泥土",
            "prompt": "泥土的泥",
            "audio": "assets/audio/c_0993e3a8cb.mp3"
          },
          {
            "char": "铁",
            "pinyin": "tiě",
            "phrase": "铁钉",
            "prompt": "铁钉的铁",
            "audio": "assets/audio/c_2a4b4c4a39.mp3"
          },
          {
            "char": "环",
            "pinyin": "huán",
            "phrase": "圆环",
            "prompt": "圆环的环",
            "audio": "assets/audio/c_2c739dd3f1.mp3"
          }
        ]
      },
      {
        "id": "k7-W",
        "unit": "第四单元·阅读",
        "title": "第7课：古诗二首（会写字）",
        "lessonTitle": "第7课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "依",
            "pinyin": "yī",
            "phrase": "依靠",
            "prompt": "依靠的依",
            "audio": "assets/audio/c_89942108db.mp3"
          },
          {
            "char": "尽",
            "pinyin": "jìn",
            "phrase": "尽头",
            "prompt": "尽头的尽",
            "audio": "assets/audio/c_3c9784a891.mp3"
          },
          {
            "char": "穷",
            "pinyin": "qióng",
            "phrase": "无穷",
            "prompt": "无穷的穷",
            "audio": "assets/audio/c_8d738148b6.mp3"
          },
          {
            "char": "层",
            "pinyin": "céng",
            "phrase": "一层楼",
            "prompt": "一层楼的层",
            "audio": "assets/audio/c_925c67e3f8.mp3"
          },
          {
            "char": "照",
            "pinyin": "zhào",
            "phrase": "照射",
            "prompt": "照射的照",
            "audio": "assets/audio/c_e5ef64d9bb.mp3"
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
            "char": "川",
            "pinyin": "chuān",
            "phrase": "山川",
            "prompt": "山川的川",
            "audio": "assets/audio/c_ae2002d4a0.mp3"
          },
          {
            "char": "直",
            "pinyin": "zhí",
            "phrase": "笔直",
            "prompt": "笔直的直",
            "audio": "assets/audio/c_603655fa8e.mp3"
          },
          {
            "char": "银",
            "pinyin": "yín",
            "phrase": "银白",
            "prompt": "银白的银",
            "audio": "assets/audio/c_d3854f260b.mp3"
          }
        ]
      },
      {
        "id": "k8-W",
        "unit": "第四单元·阅读",
        "title": "第8课：黄山奇石（会写字）",
        "lessonTitle": "第8课：黄山奇石",
        "category": "会写字",
        "items": [
          {
            "char": "仙",
            "pinyin": "xiān",
            "phrase": "仙女",
            "prompt": "仙女的仙",
            "audio": "assets/audio/c_5892f6f53c.mp3"
          },
          {
            "char": "顶",
            "pinyin": "dǐng",
            "phrase": "山顶",
            "prompt": "山顶的顶",
            "audio": "assets/audio/c_fcce936761.mp3"
          },
          {
            "char": "巨",
            "pinyin": "jù",
            "phrase": "巨大",
            "prompt": "巨大的巨",
            "audio": "assets/audio/c_f50ce773b8.mp3"
          },
          {
            "char": "位",
            "pinyin": "wèi",
            "phrase": "座位",
            "prompt": "座位的位",
            "audio": "assets/audio/c_b6520ceaed.mp3"
          },
          {
            "char": "闪",
            "pinyin": "shǎn",
            "phrase": "闪亮",
            "prompt": "闪亮的闪",
            "audio": "assets/audio/c_4a9d3e195f.mp3"
          },
          {
            "char": "狗",
            "pinyin": "gǒu",
            "phrase": "小狗",
            "prompt": "小狗的狗",
            "audio": "assets/audio/c_ea49800458.mp3"
          },
          {
            "char": "形",
            "pinyin": "xíng",
            "phrase": "形状",
            "prompt": "形状的形",
            "audio": "assets/audio/c_621a0417b9.mp3"
          },
          {
            "char": "状",
            "pinyin": "zhuàng",
            "phrase": "形状",
            "prompt": "形状的状",
            "audio": "assets/audio/c_85d050f557.mp3"
          }
        ]
      },
      {
        "id": "k9-W",
        "unit": "第四单元·阅读",
        "title": "第9课：日月潭（会写字）",
        "lessonTitle": "第9课：日月潭",
        "category": "会写字",
        "items": [
          {
            "char": "湖",
            "pinyin": "hú",
            "phrase": "湖水",
            "prompt": "湖水的湖",
            "audio": "assets/audio/c_f658dd1648.mp3"
          },
          {
            "char": "区",
            "pinyin": "qū",
            "phrase": "小区",
            "prompt": "小区的区",
            "audio": "assets/audio/c_898003df11.mp3"
          },
          {
            "char": "胜",
            "pinyin": "shèng",
            "phrase": "胜利",
            "prompt": "胜利的胜",
            "audio": "assets/audio/c_ab3e7b3f3d.mp3"
          },
          {
            "char": "岛",
            "pinyin": "dǎo",
            "phrase": "海岛",
            "prompt": "海岛的岛",
            "audio": "assets/audio/c_6f0e34a559.mp3"
          },
          {
            "char": "弯",
            "pinyin": "wān",
            "phrase": "弯腰",
            "prompt": "弯腰的弯",
            "audio": "assets/audio/c_3437e4160b.mp3"
          },
          {
            "char": "现",
            "pinyin": "xiàn",
            "phrase": "现在",
            "prompt": "现在的现",
            "audio": "assets/audio/c_06c64d2c76.mp3"
          },
          {
            "char": "就",
            "pinyin": "jiù",
            "phrase": "就是",
            "prompt": "就是的就",
            "audio": "assets/audio/c_1703a7c60e.mp3"
          },
          {
            "char": "外",
            "pinyin": "wài",
            "phrase": "外面",
            "prompt": "外面的外",
            "audio": "assets/audio/c_0c72e77d5e.mp3"
          }
        ]
      },
      {
        "id": "k10-W",
        "unit": "第四单元·阅读",
        "title": "第10课：葡萄沟（会写字）",
        "lessonTitle": "第10课：葡萄沟",
        "category": "会写字",
        "items": [
          {
            "char": "份",
            "pinyin": "fèn",
            "phrase": "一份礼",
            "prompt": "一份礼的份",
            "audio": "assets/audio/c_4321e9c833.mp3"
          },
          {
            "char": "枝",
            "pinyin": "zhī",
            "phrase": "树枝",
            "prompt": "树枝的枝",
            "audio": "assets/audio/c_49631daef4.mp3"
          },
          {
            "char": "客",
            "pinyin": "kè",
            "phrase": "客人",
            "prompt": "客人的客",
            "audio": "assets/audio/c_a24d17bdf2.mp3"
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
            "phrase": "市场",
            "prompt": "市场的市",
            "audio": "assets/audio/c_23f66930c9.mp3"
          },
          {
            "char": "孔",
            "pinyin": "kǒng",
            "phrase": "孔雀",
            "prompt": "孔雀的孔",
            "audio": "assets/audio/c_a2ba0fb9e2.mp3"
          },
          {
            "char": "钉",
            "pinyin": "dìng",
            "phrase": "钉住",
            "prompt": "钉住的钉",
            "audio": "assets/audio/c_0e1926b69e.mp3"
          },
          {
            "char": "味",
            "pinyin": "wèi",
            "phrase": "味道",
            "prompt": "味道的味",
            "audio": "assets/audio/c_2c32b5a411.mp3"
          }
        ]
      },
      {
        "id": "y4-W",
        "unit": "第四单元·阅读",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "号",
            "pinyin": "hào",
            "phrase": "口号",
            "prompt": "口号的号",
            "audio": "assets/audio/c_bd1d4e013f.mp3"
          },
          {
            "char": "丰",
            "pinyin": "fēng",
            "phrase": "丰收",
            "prompt": "丰收的丰",
            "audio": "assets/audio/c_49389e5147.mp3"
          }
        ]
      },
      {
        "id": "k11-W",
        "unit": "第五单元·阅读",
        "title": "第11课：坐井观天（会写字）",
        "lessonTitle": "第11课：坐井观天",
        "category": "会写字",
        "items": [
          {
            "char": "观",
            "pinyin": "guān",
            "phrase": "观看",
            "prompt": "观看的观",
            "audio": "assets/audio/c_256e1bcc05.mp3"
          },
          {
            "char": "呀",
            "pinyin": "ya",
            "phrase": "快呀",
            "prompt": "快呀的呀",
            "audio": "assets/audio/c_c8d9a3ca9d.mp3"
          },
          {
            "char": "答",
            "pinyin": "dá",
            "phrase": "回答",
            "prompt": "回答的答",
            "audio": "assets/audio/c_aa92857edd.mp3"
          },
          {
            "char": "话",
            "pinyin": "huà",
            "phrase": "说话",
            "prompt": "说话的话",
            "audio": "assets/audio/c_0f546aedb3.mp3"
          },
          {
            "char": "抬",
            "pinyin": "tái",
            "phrase": "抬头",
            "prompt": "抬头的抬",
            "audio": "assets/audio/c_97968e4035.mp3"
          },
          {
            "char": "能",
            "pinyin": "néng",
            "phrase": "能力",
            "prompt": "能力的能",
            "audio": "assets/audio/c_614bca2127.mp3"
          },
          {
            "char": "信",
            "pinyin": "xìn",
            "phrase": "写信",
            "prompt": "写信的信",
            "audio": "assets/audio/c_89f431728e.mp3"
          }
        ]
      },
      {
        "id": "k12-W",
        "unit": "第五单元·阅读",
        "title": "第12课：寒号鸟（会写字）",
        "lessonTitle": "第12课：寒号鸟",
        "category": "会写字",
        "items": [
          {
            "char": "阵",
            "pinyin": "zhèn",
            "phrase": "阵雨",
            "prompt": "阵雨的阵",
            "audio": "assets/audio/c_09abea01cf.mp3"
          },
          {
            "char": "做",
            "pinyin": "zuò",
            "phrase": "做工",
            "prompt": "做工的做",
            "audio": "assets/audio/c_2771d57d57.mp3"
          },
          {
            "char": "冻",
            "pinyin": "dòng",
            "phrase": "冰冻",
            "prompt": "冰冻的冻",
            "audio": "assets/audio/c_4f78a6a575.mp3"
          },
          {
            "char": "第",
            "pinyin": "dì",
            "phrase": "第一",
            "prompt": "第一的第",
            "audio": "assets/audio/c_28c452f466.mp3"
          },
          {
            "char": "像",
            "pinyin": "xiàng",
            "phrase": "好像",
            "prompt": "好像的像",
            "audio": "assets/audio/c_0ae5927273.mp3"
          },
          {
            "char": "冷",
            "pinyin": "lěng",
            "phrase": "冷水",
            "prompt": "冷水的冷",
            "audio": "assets/audio/c_532a827cc6.mp3"
          },
          {
            "char": "冰",
            "pinyin": "bīng",
            "phrase": "冰块",
            "prompt": "冰块的冰",
            "audio": "assets/audio/c_78f2b400e6.mp3"
          },
          {
            "char": "亮",
            "pinyin": "liàng",
            "phrase": "明亮",
            "prompt": "明亮的亮",
            "audio": "assets/audio/c_e7656242c8.mp3"
          }
        ]
      },
      {
        "id": "k13-W",
        "unit": "第五单元·阅读",
        "title": "第13课：我要的是葫芦（会写字）",
        "lessonTitle": "第13课：我要的是葫芦",
        "category": "会写字",
        "items": [
          {
            "char": "种",
            "pinyin": "zhòng",
            "phrase": "种花",
            "prompt": "种花的种",
            "audio": "assets/audio/c_0eec2f2de1.mp3"
          },
          {
            "char": "棵",
            "pinyin": "kē",
            "phrase": "一棵树",
            "prompt": "一棵树的棵",
            "audio": "assets/audio/c_f906ebc77b.mp3"
          },
          {
            "char": "以",
            "pinyin": "yǐ",
            "phrase": "以后",
            "prompt": "以后的以",
            "audio": "assets/audio/c_644d36288c.mp3"
          },
          {
            "char": "次",
            "pinyin": "cì",
            "phrase": "一次",
            "prompt": "一次的次",
            "audio": "assets/audio/c_180c271276.mp3"
          },
          {
            "char": "想",
            "pinyin": "xiǎng",
            "phrase": "想念",
            "prompt": "想念的想",
            "audio": "assets/audio/c_835a88fef4.mp3"
          },
          {
            "char": "邻",
            "pinyin": "lín",
            "phrase": "邻居",
            "prompt": "邻居的邻",
            "audio": "assets/audio/c_2ddb4d499f.mp3"
          },
          {
            "char": "居",
            "pinyin": "jū",
            "phrase": "居住",
            "prompt": "居住的居",
            "audio": "assets/audio/c_89930faf8a.mp3"
          },
          {
            "char": "吧",
            "pinyin": "ba",
            "phrase": "走吧",
            "prompt": "走吧的吧",
            "audio": "assets/audio/c_7462ba1c56.mp3"
          },
          {
            "char": "奇",
            "pinyin": "qí",
            "phrase": "奇怪",
            "prompt": "奇怪的奇",
            "audio": "assets/audio/c_fb415b7ffa.mp3"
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
        "id": "y5-W",
        "unit": "第五单元·阅读",
        "title": "语文园地五（会写字）",
        "lessonTitle": "语文园地五",
        "category": "会写字",
        "items": [
          {
            "char": "货",
            "pinyin": "huò",
            "phrase": "货物",
            "prompt": "货物的货",
            "audio": "assets/audio/c_566b094ed5.mp3"
          },
          {
            "char": "科",
            "pinyin": "kē",
            "phrase": "科学",
            "prompt": "科学的科",
            "audio": "assets/audio/c_67c70210d3.mp3"
          }
        ]
      },
      {
        "id": "k14-W",
        "unit": "第六单元·阅读",
        "title": "第14课：八角楼上（会写字）",
        "lessonTitle": "第14课：八角楼上",
        "category": "会写字",
        "items": [
          {
            "char": "楼",
            "pinyin": "lóu",
            "phrase": "高楼",
            "prompt": "高楼的楼",
            "audio": "assets/audio/c_403434a763.mp3"
          },
          {
            "char": "代",
            "pinyin": "dài",
            "phrase": "代表",
            "prompt": "代表的代",
            "audio": "assets/audio/c_1f8f1d5080.mp3"
          },
          {
            "char": "穿",
            "pinyin": "chuān",
            "phrase": "穿衣",
            "prompt": "穿衣的穿",
            "audio": "assets/audio/c_3080ce16e5.mp3"
          },
          {
            "char": "视",
            "pinyin": "shì",
            "phrase": "电视",
            "prompt": "电视的视",
            "audio": "assets/audio/c_05959f0ffd.mp3"
          },
          {
            "char": "利",
            "pinyin": "lì",
            "phrase": "胜利",
            "prompt": "胜利的利",
            "audio": "assets/audio/c_1bd7703338.mp3"
          },
          {
            "char": "路",
            "pinyin": "lù",
            "phrase": "走路",
            "prompt": "走路的路",
            "audio": "assets/audio/c_979bf4865e.mp3"
          }
        ]
      },
      {
        "id": "k15-W",
        "unit": "第六单元·阅读",
        "title": "第15课：朱德的扁担（会写字）",
        "lessonTitle": "第15课：朱德的扁担",
        "category": "会写字",
        "items": [
          {
            "char": "同",
            "pinyin": "tóng",
            "phrase": "同学",
            "prompt": "同学的同",
            "audio": "assets/audio/c_4672424f92.mp3"
          },
          {
            "char": "志",
            "pinyin": "zhì",
            "phrase": "志气",
            "prompt": "志气的志",
            "audio": "assets/audio/c_6f66c846cb.mp3"
          },
          {
            "char": "军",
            "pinyin": "jūn",
            "phrase": "军人",
            "prompt": "军人的军",
            "audio": "assets/audio/c_08c7625a1a.mp3"
          },
          {
            "char": "敌",
            "pinyin": "dí",
            "phrase": "敌人",
            "prompt": "敌人的敌",
            "audio": "assets/audio/c_86fb7a3915.mp3"
          },
          {
            "char": "常",
            "pinyin": "cháng",
            "phrase": "经常",
            "prompt": "经常的常",
            "audio": "assets/audio/c_f16bbd2aa8.mp3"
          },
          {
            "char": "非",
            "pinyin": "fēi",
            "phrase": "非常",
            "prompt": "非常的非",
            "audio": "assets/audio/c_811f5ff14f.mp3"
          },
          {
            "char": "每",
            "pinyin": "měi",
            "phrase": "每天",
            "prompt": "每天的每",
            "audio": "assets/audio/c_045ac402f2.mp3"
          },
          {
            "char": "战",
            "pinyin": "zhàn",
            "phrase": "战斗",
            "prompt": "战斗的战",
            "audio": "assets/audio/c_51905641e0.mp3"
          },
          {
            "char": "士",
            "pinyin": "shì",
            "phrase": "战士",
            "prompt": "战士的士",
            "audio": "assets/audio/c_e8eae0d677.mp3"
          },
          {
            "char": "戴",
            "pinyin": "dài",
            "phrase": "戴帽",
            "prompt": "戴帽的戴",
            "audio": "assets/audio/c_401d82fd80.mp3"
          }
        ]
      },
      {
        "id": "k16-W",
        "unit": "第六单元·阅读",
        "title": "第16课：难忘的泼水节（会写字）",
        "lessonTitle": "第16课：难忘的泼水节",
        "category": "会写字",
        "items": [
          {
            "char": "难",
            "pinyin": "nán",
            "phrase": "难忘",
            "prompt": "难忘的难",
            "audio": "assets/audio/c_dff692761a.mp3"
          },
          {
            "char": "忘",
            "pinyin": "wàng",
            "phrase": "忘记",
            "prompt": "忘记的忘",
            "audio": "assets/audio/c_a0fbca44a7.mp3"
          },
          {
            "char": "民",
            "pinyin": "mín",
            "phrase": "人民",
            "prompt": "人民的民",
            "audio": "assets/audio/c_69011a3cb8.mp3"
          },
          {
            "char": "因",
            "pinyin": "yīn",
            "phrase": "因为",
            "prompt": "因为的因",
            "audio": "assets/audio/c_250995bebc.mp3"
          },
          {
            "char": "理",
            "pinyin": "lǐ",
            "phrase": "道理",
            "prompt": "道理的理",
            "audio": "assets/audio/c_02b5853d32.mp3"
          },
          {
            "char": "串",
            "pinyin": "chuàn",
            "phrase": "一串珠",
            "prompt": "一串珠的串",
            "audio": "assets/audio/c_5584d04d65.mp3"
          },
          {
            "char": "裤",
            "pinyin": "kù",
            "phrase": "裤子",
            "prompt": "裤子的裤",
            "audio": "assets/audio/c_7787b33589.mp3"
          },
          {
            "char": "令",
            "pinyin": "lìng",
            "phrase": "口令",
            "prompt": "口令的令",
            "audio": "assets/audio/c_562ffc809d.mp3"
          }
        ]
      },
      {
        "id": "k17-W",
        "unit": "第六单元·阅读",
        "title": "第17课：刘胡兰（会写字）",
        "lessonTitle": "第17课：刘胡兰",
        "category": "会写字",
        "items": [
          {
            "char": "反",
            "pinyin": "fǎn",
            "phrase": "反对",
            "prompt": "反对的反",
            "audio": "assets/audio/c_525b489407.mp3"
          },
          {
            "char": "村",
            "pinyin": "cūn",
            "phrase": "村子",
            "prompt": "村子的村",
            "audio": "assets/audio/c_26a17e4fb8.mp3"
          },
          {
            "char": "由",
            "pinyin": "yóu",
            "phrase": "自由",
            "prompt": "自由的由",
            "audio": "assets/audio/c_df17e28200.mp3"
          },
          {
            "char": "于",
            "pinyin": "yú",
            "phrase": "于是",
            "prompt": "于是的于",
            "audio": "assets/audio/c_5fdf921adb.mp3"
          },
          {
            "char": "员",
            "pinyin": "yuán",
            "phrase": "队员",
            "prompt": "队员的员",
            "audio": "assets/audio/c_2dde44adb6.mp3"
          },
          {
            "char": "被",
            "pinyin": "bèi",
            "phrase": "被子",
            "prompt": "被子的被",
            "audio": "assets/audio/c_05cac8f7dd.mp3"
          },
          {
            "char": "声",
            "pinyin": "shēng",
            "phrase": "声音",
            "prompt": "声音的声",
            "audio": "assets/audio/c_609a1fb885.mp3"
          },
          {
            "char": "岁",
            "pinyin": "suì",
            "phrase": "岁月",
            "prompt": "岁月的岁",
            "audio": "assets/audio/c_063764574e.mp3"
          },
          {
            "char": "消",
            "pinyin": "xiāo",
            "phrase": "消息",
            "prompt": "消息的消",
            "audio": "assets/audio/c_13734ffbde.mp3"
          },
          {
            "char": "息",
            "pinyin": "xī",
            "phrase": "休息",
            "prompt": "休息的息",
            "audio": "assets/audio/c_f33afec875.mp3"
          }
        ]
      },
      {
        "id": "y6-W",
        "unit": "第六单元·阅读",
        "title": "语文园地六（会写字）",
        "lessonTitle": "语文园地六",
        "category": "会写字",
        "items": [
          {
            "char": "抄",
            "pinyin": "chāo",
            "phrase": "抄写",
            "prompt": "抄写的抄",
            "audio": "assets/audio/c_155416869d.mp3"
          },
          {
            "char": "炒",
            "pinyin": "chǎo",
            "phrase": "炒菜",
            "prompt": "炒菜的炒",
            "audio": "assets/audio/c_2738ade001.mp3"
          }
        ]
      },
      {
        "id": "k18-W",
        "unit": "第七单元·阅读",
        "title": "第18课：古诗二首（会写字）",
        "lessonTitle": "第18课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "绝",
            "pinyin": "jué",
            "phrase": "绝句",
            "prompt": "绝句的绝",
            "audio": "assets/audio/c_3b5ca0c8b4.mp3"
          },
          {
            "char": "灭",
            "pinyin": "miè",
            "phrase": "熄灭",
            "prompt": "熄灭的灭",
            "audio": "assets/audio/c_2bfcdb84c5.mp3"
          },
          {
            "char": "舟",
            "pinyin": "zhōu",
            "phrase": "小舟",
            "prompt": "小舟的舟",
            "audio": "assets/audio/c_a096d45426.mp3"
          },
          {
            "char": "独",
            "pinyin": "dú",
            "phrase": "单独",
            "prompt": "单独的独",
            "audio": "assets/audio/c_409eaf74ed.mp3"
          },
          {
            "char": "阴",
            "pinyin": "yīn",
            "phrase": "阴天",
            "prompt": "阴天的阴",
            "audio": "assets/audio/c_49e9231302.mp3"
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
            "phrase": "田野",
            "prompt": "田野的野",
            "audio": "assets/audio/c_3b995479c0.mp3"
          },
          {
            "char": "低",
            "pinyin": "dī",
            "phrase": "高低",
            "prompt": "高低的低",
            "audio": "assets/audio/c_cebe6b0eb4.mp3"
          }
        ]
      },
      {
        "id": "k19-W",
        "unit": "第七单元·阅读",
        "title": "第19课：雾在哪里（会写字）",
        "lessonTitle": "第19课：雾在哪里",
        "category": "会写字",
        "items": [
          {
            "char": "论",
            "pinyin": "lùn",
            "phrase": "讨论",
            "prompt": "讨论的论",
            "audio": "assets/audio/c_2bd6ef6696.mp3"
          },
          {
            "char": "船",
            "pinyin": "chuán",
            "phrase": "小船",
            "prompt": "小船的船",
            "audio": "assets/audio/c_b108d10210.mp3"
          },
          {
            "char": "猫",
            "pinyin": "māo",
            "phrase": "小猫",
            "prompt": "小猫的猫",
            "audio": "assets/audio/c_fdedf90987.mp3"
          },
          {
            "char": "切",
            "pinyin": "qiè",
            "phrase": "一切",
            "prompt": "一切的切",
            "audio": "assets/audio/c_150b151a30.mp3"
          },
          {
            "char": "该",
            "pinyin": "gāi",
            "phrase": "应该",
            "prompt": "应该的该",
            "audio": "assets/audio/c_87edfb0267.mp3"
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
            "phrase": "脚步",
            "prompt": "脚步的步",
            "audio": "assets/audio/c_b8e00572b9.mp3"
          },
          {
            "char": "失",
            "pinyin": "shī",
            "phrase": "丢失",
            "prompt": "丢失的失",
            "audio": "assets/audio/c_47d4838251.mp3"
          }
        ]
      },
      {
        "id": "k20-W",
        "unit": "第七单元·阅读",
        "title": "第20课：雪孩子（会写字）",
        "lessonTitle": "第20课：雪孩子",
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
            "char": "歌",
            "pinyin": "gē",
            "phrase": "唱歌",
            "prompt": "唱歌的歌",
            "audio": "assets/audio/c_0f49d70109.mp3"
          },
          {
            "char": "得",
            "pinyin": "de",
            "phrase": "觉得",
            "prompt": "觉得的得",
            "audio": "assets/audio/c_d8748d87d5.mp3"
          },
          {
            "char": "闭",
            "pinyin": "bì",
            "phrase": "闭眼",
            "prompt": "闭眼的闭",
            "audio": "assets/audio/c_ee4c508a8b.mp3"
          },
          {
            "char": "忙",
            "pinyin": "máng",
            "phrase": "帮忙",
            "prompt": "帮忙的忙",
            "audio": "assets/audio/c_24760960fb.mp3"
          },
          {
            "char": "谁",
            "pinyin": "shuí",
            "phrase": "是谁",
            "prompt": "是谁的谁",
            "audio": "assets/audio/c_7ecdc7dfb8.mp3"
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
        "id": "y7-W",
        "unit": "第七单元·阅读",
        "title": "语文园地七（会写字）",
        "lessonTitle": "语文园地七",
        "category": "会写字",
        "items": [
          {
            "char": "饥",
            "pinyin": "jī",
            "phrase": "饥饿",
            "prompt": "饥饿的饥",
            "audio": "assets/audio/c_822b8dd6f4.mp3"
          },
          {
            "char": "饿",
            "pinyin": "è",
            "phrase": "饥饿",
            "prompt": "饥饿的饿",
            "audio": "assets/audio/c_ab74aa2690.mp3"
          },
          {
            "char": "宁",
            "pinyin": "níng",
            "phrase": "安宁",
            "prompt": "安宁的宁",
            "audio": "assets/audio/c_7a587d05e6.mp3"
          },
          {
            "char": "库",
            "pinyin": "kù",
            "phrase": "水库",
            "prompt": "水库的库",
            "audio": "assets/audio/c_28d1bbed20.mp3"
          }
        ]
      },
      {
        "id": "k21-W",
        "unit": "第八单元·阅读",
        "title": "第21课：称赞（会写字）",
        "lessonTitle": "第21课：称赞",
        "category": "会写字",
        "items": [
          {
            "char": "拿",
            "pinyin": "ná",
            "phrase": "拿起",
            "prompt": "拿起的拿",
            "audio": "assets/audio/c_bdef6936d1.mp3"
          },
          {
            "char": "仔",
            "pinyin": "zǐ",
            "phrase": "仔细",
            "prompt": "仔细的仔",
            "audio": "assets/audio/c_777784a4d3.mp3"
          },
          {
            "char": "极",
            "pinyin": "jí",
            "phrase": "北极",
            "prompt": "北极的极",
            "audio": "assets/audio/c_46cb04308d.mp3"
          },
          {
            "char": "送",
            "pinyin": "sòng",
            "phrase": "送别",
            "prompt": "送别的送",
            "audio": "assets/audio/c_fd0c749c89.mp3"
          },
          {
            "char": "椅",
            "pinyin": "yǐ",
            "phrase": "椅子",
            "prompt": "椅子的椅",
            "audio": "assets/audio/c_719f0cb6e5.mp3"
          },
          {
            "char": "怎",
            "pinyin": "zěn",
            "phrase": "怎么",
            "prompt": "怎么的怎",
            "audio": "assets/audio/c_f846627ad0.mp3"
          },
          {
            "char": "拉",
            "pinyin": "lā",
            "phrase": "拉手",
            "prompt": "拉手的拉",
            "audio": "assets/audio/c_af18f3de73.mp3"
          },
          {
            "char": "收",
            "pinyin": "shōu",
            "phrase": "收起",
            "prompt": "收起的收",
            "audio": "assets/audio/c_63ff711683.mp3"
          },
          {
            "char": "接",
            "pinyin": "jiē",
            "phrase": "迎接",
            "prompt": "迎接的接",
            "audio": "assets/audio/c_472cb7f482.mp3"
          }
        ]
      },
      {
        "id": "k22-W",
        "unit": "第八单元·阅读",
        "title": "第22课：纸船和风筝（会写字）",
        "lessonTitle": "第22课：纸船和风筝",
        "category": "会写字",
        "items": [
          {
            "char": "纸",
            "pinyin": "zhǐ",
            "phrase": "白纸",
            "prompt": "白纸的纸",
            "audio": "assets/audio/c_e6698b7ba4.mp3"
          },
          {
            "char": "抓",
            "pinyin": "zhuā",
            "phrase": "抓住",
            "prompt": "抓住的抓",
            "audio": "assets/audio/c_3e427987c4.mp3"
          },
          {
            "char": "线",
            "pinyin": "xiàn",
            "phrase": "毛线",
            "prompt": "毛线的线",
            "audio": "assets/audio/c_0da3c0e1d4.mp3"
          },
          {
            "char": "吵",
            "pinyin": "chǎo",
            "phrase": "吵闹",
            "prompt": "吵闹的吵",
            "audio": "assets/audio/c_e319623098.mp3"
          },
          {
            "char": "但",
            "pinyin": "dàn",
            "phrase": "但是",
            "prompt": "但是的但",
            "audio": "assets/audio/c_089b4935b5.mp3"
          },
          {
            "char": "受",
            "pinyin": "shòu",
            "phrase": "受伤",
            "prompt": "受伤的受",
            "audio": "assets/audio/c_afa7a6d9aa.mp3"
          },
          {
            "char": "句",
            "pinyin": "jù",
            "phrase": "句子",
            "prompt": "句子的句",
            "audio": "assets/audio/c_b2d927f632.mp3"
          },
          {
            "char": "哭",
            "pinyin": "kū",
            "phrase": "哭泣",
            "prompt": "哭泣的哭",
            "audio": "assets/audio/c_b62fc00d23.mp3"
          }
        ]
      },
      {
        "id": "k23-W",
        "unit": "第八单元·阅读",
        "title": "第23课：快乐的小河（会写字）",
        "lessonTitle": "第23课：快乐的小河",
        "category": "会写字",
        "items": [
          {
            "char": "游",
            "pinyin": "yóu",
            "phrase": "游泳",
            "prompt": "游泳的游",
            "audio": "assets/audio/c_79f24d7db5.mp3"
          },
          {
            "char": "戏",
            "pinyin": "xì",
            "phrase": "游戏",
            "prompt": "游戏的戏",
            "audio": "assets/audio/c_ba64d464eb.mp3"
          },
          {
            "char": "爱",
            "pinyin": "ài",
            "phrase": "爱心",
            "prompt": "爱心的爱",
            "audio": "assets/audio/c_960c1a3bc3.mp3"
          },
          {
            "char": "呢",
            "pinyin": "ne",
            "phrase": "你呢",
            "prompt": "你呢的呢",
            "audio": "assets/audio/c_80ce0f2749.mp3"
          },
          {
            "char": "跳",
            "pinyin": "tiào",
            "phrase": "跳高",
            "prompt": "跳高的跳",
            "audio": "assets/audio/c_222719cfb6.mp3"
          },
          {
            "char": "咱",
            "pinyin": "zán",
            "phrase": "咱们",
            "prompt": "咱们的咱",
            "audio": "assets/audio/c_3c9b5032fc.mp3"
          }
        ]
      },
      {
        "id": "y8-W",
        "unit": "第八单元·阅读",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "狼",
            "pinyin": "láng",
            "phrase": "灰狼",
            "prompt": "灰狼的狼",
            "audio": "assets/audio/c_91ce27ec6c.mp3"
          },
          {
            "char": "蛇",
            "pinyin": "shé",
            "phrase": "小蛇",
            "prompt": "小蛇的蛇",
            "audio": "assets/audio/c_47b784d890.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g2x",
    "label": "二年级下册",
    "edition": "统编版（2026春修订版）",
    "status": "verified",
    "writingCount": 250,
    "recognitionCount": 0,
    "lessonCount": 36,
    "charTypeSummary": "写字表 250 字（36 课/园地）",
    "source": "国家中小学智慧教育平台 2022课标修订版教材附录（AI辅助转录，待人工抽检复核；组词独立编写）",
    "editionNote": "根据2022年版课标修订（2026春新版，ISBN 978-7-107-40602-7）；写字表全部 250 字，含《“贝”的故事》《大禹治水》《黄帝的传说》。",
    "lessons": [
      {
        "id": "k1-W",
        "unit": "第一单元·阅读",
        "title": "第1课：古诗二首（会写字）",
        "lessonTitle": "第1课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "诗",
            "pinyin": "shī",
            "phrase": "古诗",
            "prompt": "古诗的诗",
            "audio": "assets/audio/c_903522aa71.mp3"
          },
          {
            "char": "碧",
            "pinyin": "bì",
            "phrase": "碧绿",
            "prompt": "碧绿的碧",
            "audio": "assets/audio/c_36c6c1160a.mp3"
          },
          {
            "char": "妆",
            "pinyin": "zhuāng",
            "phrase": "化妆",
            "prompt": "化妆的妆",
            "audio": "assets/audio/c_a34bb61367.mp3"
          },
          {
            "char": "绿",
            "pinyin": "lǜ",
            "phrase": "绿色",
            "prompt": "绿色的绿",
            "audio": "assets/audio/c_72ece23828.mp3"
          },
          {
            "char": "丝",
            "pinyin": "sī",
            "phrase": "丝瓜",
            "prompt": "丝瓜的丝",
            "audio": "assets/audio/c_af4dffc131.mp3"
          },
          {
            "char": "剪",
            "pinyin": "jiǎn",
            "phrase": "剪刀",
            "prompt": "剪刀的剪",
            "audio": "assets/audio/c_105a46872d.mp3"
          },
          {
            "char": "童",
            "pinyin": "tóng",
            "phrase": "儿童",
            "prompt": "儿童的童",
            "audio": "assets/audio/c_b3a25e9b7d.mp3"
          },
          {
            "char": "归",
            "pinyin": "guī",
            "phrase": "回归",
            "prompt": "回归的归",
            "audio": "assets/audio/c_7170757791.mp3"
          }
        ]
      },
      {
        "id": "k2-W",
        "unit": "第一单元·阅读",
        "title": "第2课：找春天（会写字）",
        "lessonTitle": "第2课：找春天",
        "category": "会写字",
        "items": [
          {
            "char": "冲",
            "pinyin": "chōng",
            "phrase": "冲出",
            "prompt": "冲出的冲",
            "audio": "assets/audio/c_cd0fef3320.mp3"
          },
          {
            "char": "寻",
            "pinyin": "xún",
            "phrase": "寻找",
            "prompt": "寻找的寻",
            "audio": "assets/audio/c_f9454d392a.mp3"
          },
          {
            "char": "眉",
            "pinyin": "méi",
            "phrase": "眉毛",
            "prompt": "眉毛的眉",
            "audio": "assets/audio/c_b9661f36d5.mp3"
          },
          {
            "char": "吐",
            "pinyin": "tǔ",
            "phrase": "吐出",
            "prompt": "吐出的吐",
            "audio": "assets/audio/c_dabef7b0e0.mp3"
          },
          {
            "char": "闻",
            "pinyin": "wén",
            "phrase": "新闻",
            "prompt": "新闻的闻",
            "audio": "assets/audio/c_5271076b18.mp3"
          },
          {
            "char": "柳",
            "pinyin": "liǔ",
            "phrase": "柳树",
            "prompt": "柳树的柳",
            "audio": "assets/audio/c_a8ef15311e.mp3"
          },
          {
            "char": "荡",
            "pinyin": "dàng",
            "phrase": "飘荡",
            "prompt": "飘荡的荡",
            "audio": "assets/audio/c_560f9a0db6.mp3"
          },
          {
            "char": "桃",
            "pinyin": "táo",
            "phrase": "桃花",
            "prompt": "桃花的桃",
            "audio": "assets/audio/c_774b38548d.mp3"
          }
        ]
      },
      {
        "id": "k3-W",
        "unit": "第一单元·阅读",
        "title": "第3课：开满鲜花的小路（会写字）",
        "lessonTitle": "第3课：开满鲜花的小路",
        "category": "会写字",
        "items": [
          {
            "char": "鲜",
            "pinyin": "xiān",
            "phrase": "新鲜",
            "prompt": "新鲜的鲜",
            "audio": "assets/audio/c_175fc872b4.mp3"
          },
          {
            "char": "原",
            "pinyin": "yuán",
            "phrase": "原来",
            "prompt": "原来的原",
            "audio": "assets/audio/c_e36ae07642.mp3"
          },
          {
            "char": "叔",
            "pinyin": "shū",
            "phrase": "叔叔",
            "prompt": "叔叔的叔",
            "audio": "assets/audio/c_5389820555.mp3"
          },
          {
            "char": "通",
            "pinyin": "tōng",
            "phrase": "通过",
            "prompt": "通过的通",
            "audio": "assets/audio/c_2b73be0baf.mp3"
          },
          {
            "char": "巧",
            "pinyin": "qiǎo",
            "phrase": "灵巧",
            "prompt": "灵巧的巧",
            "audio": "assets/audio/c_040ff14102.mp3"
          },
          {
            "char": "惊",
            "pinyin": "jīng",
            "phrase": "惊喜",
            "prompt": "惊喜的惊",
            "audio": "assets/audio/c_ca8f49b637.mp3"
          },
          {
            "char": "礼",
            "pinyin": "lǐ",
            "phrase": "礼物",
            "prompt": "礼物的礼",
            "audio": "assets/audio/c_25d5dd4b47.mp3"
          }
        ]
      },
      {
        "id": "k4-W",
        "unit": "第一单元·阅读",
        "title": "第4课：邓小平爷爷植树（会写字）",
        "lessonTitle": "第4课：邓小平爷爷植树",
        "category": "会写字",
        "items": [
          {
            "char": "邓",
            "pinyin": "dèng",
            "phrase": "姓邓",
            "prompt": "姓邓的邓",
            "audio": "assets/audio/c_a1b6d559f0.mp3"
          },
          {
            "char": "植",
            "pinyin": "zhí",
            "phrase": "植物",
            "prompt": "植物的植",
            "audio": "assets/audio/c_d1843cc523.mp3"
          },
          {
            "char": "格",
            "pinyin": "gé",
            "phrase": "格子",
            "prompt": "格子的格",
            "audio": "assets/audio/c_47e29d61b9.mp3"
          },
          {
            "char": "引",
            "pinyin": "yǐn",
            "phrase": "引导",
            "prompt": "引导的引",
            "audio": "assets/audio/c_2603cedb37.mp3"
          },
          {
            "char": "注",
            "pinyin": "zhù",
            "phrase": "注意",
            "prompt": "注意的注",
            "audio": "assets/audio/c_15c46e43e8.mp3"
          },
          {
            "char": "满",
            "pinyin": "mǎn",
            "phrase": "满意",
            "prompt": "满意的满",
            "audio": "assets/audio/c_37d669d0e1.mp3"
          }
        ]
      },
      {
        "id": "y1-W",
        "unit": "第一单元·阅读",
        "title": "语文园地一（会写字）",
        "lessonTitle": "语文园地一",
        "category": "会写字",
        "items": [
          {
            "char": "剧",
            "pinyin": "jù",
            "phrase": "剧场",
            "prompt": "剧场的剧",
            "audio": "assets/audio/c_344c6df78c.mp3"
          },
          {
            "char": "场",
            "pinyin": "chǎng",
            "phrase": "剧场",
            "prompt": "剧场的场",
            "audio": "assets/audio/c_5d5e3f01e4.mp3"
          }
        ]
      },
      {
        "id": "k5-W",
        "unit": "第二单元·阅读",
        "title": "第5课：雷锋叔叔，你在哪里（会写字）",
        "lessonTitle": "第5课：雷锋叔叔，你在哪里",
        "category": "会写字",
        "items": [
          {
            "char": "雷",
            "pinyin": "léi",
            "phrase": "雷雨",
            "prompt": "雷雨的雷",
            "audio": "assets/audio/c_1131463db0.mp3"
          },
          {
            "char": "锋",
            "pinyin": "fēng",
            "phrase": "雷锋",
            "prompt": "雷锋的锋",
            "audio": "assets/audio/c_e672729e82.mp3"
          },
          {
            "char": "昨",
            "pinyin": "zuó",
            "phrase": "昨天",
            "prompt": "昨天的昨",
            "audio": "assets/audio/c_985449a272.mp3"
          },
          {
            "char": "背",
            "pinyin": "bēi",
            "phrase": "背着",
            "prompt": "背书包的背",
            "audio": "assets/audio/c_1925858c38.mp3"
          },
          {
            "char": "洒",
            "pinyin": "sǎ",
            "phrase": "洒水",
            "prompt": "洒水的洒",
            "audio": "assets/audio/c_7b2061db3a.mp3"
          },
          {
            "char": "汗",
            "pinyin": "hàn",
            "phrase": "汗水",
            "prompt": "汗水的汗",
            "audio": "assets/audio/c_d6f867ee33.mp3"
          },
          {
            "char": "温",
            "pinyin": "wēn",
            "phrase": "温暖",
            "prompt": "温暖的温",
            "audio": "assets/audio/c_49b4c98a8e.mp3"
          },
          {
            "char": "暖",
            "pinyin": "nuǎn",
            "phrase": "温暖",
            "prompt": "温暖的暖",
            "audio": "assets/audio/c_8d9b89ec24.mp3"
          }
        ]
      },
      {
        "id": "k6-W",
        "unit": "第二单元·阅读",
        "title": "第6课：千人糕（会写字）",
        "lessonTitle": "第6课：千人糕",
        "category": "会写字",
        "items": [
          {
            "char": "桌",
            "pinyin": "zhuō",
            "phrase": "桌子",
            "prompt": "桌子的桌",
            "audio": "assets/audio/c_ba8de768f2.mp3"
          },
          {
            "char": "尝",
            "pinyin": "cháng",
            "phrase": "品尝",
            "prompt": "品尝的尝",
            "audio": "assets/audio/c_2e78a9bd54.mp3"
          },
          {
            "char": "买",
            "pinyin": "mǎi",
            "phrase": "买菜",
            "prompt": "买菜的买",
            "audio": "assets/audio/c_aa8fc1f3e6.mp3"
          },
          {
            "char": "具",
            "pinyin": "jù",
            "phrase": "文具",
            "prompt": "文具的具",
            "audio": "assets/audio/c_4a16030d4c.mp3"
          },
          {
            "char": "甘",
            "pinyin": "gān",
            "phrase": "甘甜",
            "prompt": "甘甜的甘",
            "audio": "assets/audio/c_9a67e5c678.mp3"
          },
          {
            "char": "汁",
            "pinyin": "zhī",
            "phrase": "果汁",
            "prompt": "果汁的汁",
            "audio": "assets/audio/c_ae9511faf6.mp3"
          },
          {
            "char": "甜",
            "pinyin": "tián",
            "phrase": "甜美",
            "prompt": "甜美的甜",
            "audio": "assets/audio/c_e1024d5007.mp3"
          },
          {
            "char": "菜",
            "pinyin": "cài",
            "phrase": "白菜",
            "prompt": "白菜的菜",
            "audio": "assets/audio/c_833c73cd9a.mp3"
          },
          {
            "char": "劳",
            "pinyin": "láo",
            "phrase": "劳动",
            "prompt": "劳动的劳",
            "audio": "assets/audio/c_74d23d6847.mp3"
          },
          {
            "char": "应",
            "pinyin": "yīng",
            "phrase": "应该",
            "prompt": "应该的应",
            "audio": "assets/audio/c_e6175bea36.mp3"
          }
        ]
      },
      {
        "id": "k7-W",
        "unit": "第二单元·阅读",
        "title": "第7课：我不是最弱小的（会写字）",
        "lessonTitle": "第7课：我不是最弱小的",
        "category": "会写字",
        "items": [
          {
            "char": "弱",
            "pinyin": "ruò",
            "phrase": "弱小",
            "prompt": "弱小的弱",
            "audio": "assets/audio/c_91ede046ce.mp3"
          },
          {
            "char": "周",
            "pinyin": "zhōu",
            "phrase": "周围",
            "prompt": "周围的周",
            "audio": "assets/audio/c_99b410abe4.mp3"
          },
          {
            "char": "末",
            "pinyin": "mò",
            "phrase": "周末",
            "prompt": "周末的末",
            "audio": "assets/audio/c_b5f0cc9432.mp3"
          },
          {
            "char": "母",
            "pinyin": "mǔ",
            "phrase": "父母",
            "prompt": "父母的母",
            "audio": "assets/audio/c_0ce2595cf4.mp3"
          },
          {
            "char": "吸",
            "pinyin": "xī",
            "phrase": "呼吸",
            "prompt": "呼吸的吸",
            "audio": "assets/audio/c_7a8ac2ace1.mp3"
          },
          {
            "char": "芬",
            "pinyin": "fēn",
            "phrase": "芬芳",
            "prompt": "芬芳的芬",
            "audio": "assets/audio/c_a690e04d9c.mp3"
          },
          {
            "char": "芳",
            "pinyin": "fāng",
            "phrase": "芬芳",
            "prompt": "芬芳的芳",
            "audio": "assets/audio/c_a03bc1476c.mp3"
          },
          {
            "char": "递",
            "pinyin": "dì",
            "phrase": "传递",
            "prompt": "传递的递",
            "audio": "assets/audio/c_65293d41e8.mp3"
          },
          {
            "char": "勇",
            "pinyin": "yǒng",
            "phrase": "勇敢",
            "prompt": "勇敢的勇",
            "audio": "assets/audio/c_cd35b7cd78.mp3"
          },
          {
            "char": "敢",
            "pinyin": "gǎn",
            "phrase": "勇敢",
            "prompt": "勇敢的敢",
            "audio": "assets/audio/c_d755fcd075.mp3"
          }
        ]
      },
      {
        "id": "y2-W",
        "unit": "第二单元·阅读",
        "title": "语文园地二（会写字）",
        "lessonTitle": "语文园地二",
        "category": "会写字",
        "items": [
          {
            "char": "程",
            "pinyin": "chéng",
            "phrase": "过程",
            "prompt": "过程的程",
            "audio": "assets/audio/c_b3db5e4bd8.mp3"
          },
          {
            "char": "术",
            "pinyin": "shù",
            "phrase": "美术",
            "prompt": "美术的术",
            "audio": "assets/audio/c_fce88e5d62.mp3"
          },
          {
            "char": "服",
            "pinyin": "fú",
            "phrase": "衣服",
            "prompt": "衣服的服",
            "audio": "assets/audio/c_9edd037199.mp3"
          },
          {
            "char": "务",
            "pinyin": "wù",
            "phrase": "服务",
            "prompt": "服务的务",
            "audio": "assets/audio/c_3f74995559.mp3"
          }
        ]
      },
      {
        "id": "s1-W",
        "unit": "第三单元·识字",
        "title": "识字1：神州谣（会写字）",
        "lessonTitle": "识字1：神州谣",
        "category": "会写字",
        "items": [
          {
            "char": "神",
            "pinyin": "shén",
            "phrase": "神气",
            "prompt": "神气的神",
            "audio": "assets/audio/c_19a65bcaca.mp3"
          },
          {
            "char": "州",
            "pinyin": "zhōu",
            "phrase": "神州",
            "prompt": "神州的州",
            "audio": "assets/audio/c_a24f00c4a7.mp3"
          },
          {
            "char": "华",
            "pinyin": "huá",
            "phrase": "中华",
            "prompt": "中华的华",
            "audio": "assets/audio/c_7e62e85e5d.mp3"
          },
          {
            "char": "各",
            "pinyin": "gè",
            "phrase": "各个",
            "prompt": "各个的各",
            "audio": "assets/audio/c_ac09c926cc.mp3"
          },
          {
            "char": "族",
            "pinyin": "zú",
            "phrase": "民族",
            "prompt": "民族的族",
            "audio": "assets/audio/c_fd362840ed.mp3"
          },
          {
            "char": "情",
            "pinyin": "qíng",
            "phrase": "心情",
            "prompt": "心情的情",
            "audio": "assets/audio/c_5f75e8ccea.mp3"
          },
          {
            "char": "谊",
            "pinyin": "yì",
            "phrase": "友谊",
            "prompt": "友谊的谊",
            "audio": "assets/audio/c_11115b91cb.mp3"
          },
          {
            "char": "齐",
            "pinyin": "qí",
            "phrase": "整齐",
            "prompt": "整齐的齐",
            "audio": "assets/audio/c_f450b536fa.mp3"
          }
        ]
      },
      {
        "id": "s2-W",
        "unit": "第三单元·识字",
        "title": "识字2：传统节日（会写字）",
        "lessonTitle": "识字2：传统节日",
        "category": "会写字",
        "items": [
          {
            "char": "传",
            "pinyin": "chuán",
            "phrase": "传统",
            "prompt": "传统的传",
            "audio": "assets/audio/c_0a5a04f0bf.mp3"
          },
          {
            "char": "统",
            "pinyin": "tǒng",
            "phrase": "统一",
            "prompt": "统一的统",
            "audio": "assets/audio/c_1057f9561e.mp3"
          },
          {
            "char": "贴",
            "pinyin": "tiē",
            "phrase": "贴画",
            "prompt": "贴画的贴",
            "audio": "assets/audio/c_d8246bb730.mp3"
          },
          {
            "char": "街",
            "pinyin": "jiē",
            "phrase": "街道",
            "prompt": "街道的街",
            "audio": "assets/audio/c_c4adc86269.mp3"
          },
          {
            "char": "扫",
            "pinyin": "sǎo",
            "phrase": "打扫",
            "prompt": "打扫的扫",
            "audio": "assets/audio/c_200de5ef45.mp3"
          },
          {
            "char": "龙",
            "pinyin": "lóng",
            "phrase": "恐龙",
            "prompt": "恐龙的龙",
            "audio": "assets/audio/c_ad47d976d3.mp3"
          },
          {
            "char": "艾",
            "pinyin": "ài",
            "phrase": "艾草",
            "prompt": "艾草的艾",
            "audio": "assets/audio/c_f690859dd0.mp3"
          },
          {
            "char": "全",
            "pinyin": "quán",
            "phrase": "完全",
            "prompt": "完全的全",
            "audio": "assets/audio/c_6929bd33b3.mp3"
          },
          {
            "char": "团",
            "pinyin": "tuán",
            "phrase": "团结",
            "prompt": "团结的团",
            "audio": "assets/audio/c_767d243e80.mp3"
          },
          {
            "char": "真",
            "pinyin": "zhēn",
            "phrase": "认真",
            "prompt": "认真的真",
            "audio": "assets/audio/c_99fc0be0b7.mp3"
          }
        ]
      },
      {
        "id": "s3-W",
        "unit": "第三单元·识字",
        "title": "识字3：“贝”的故事（会写字）",
        "lessonTitle": "识字3：“贝”的故事",
        "category": "会写字",
        "items": [
          {
            "char": "甲",
            "pinyin": "jiǎ",
            "phrase": "甲虫",
            "prompt": "甲虫的甲",
            "audio": "assets/audio/c_cee49697c0.mp3"
          },
          {
            "char": "骨",
            "pinyin": "gǔ",
            "phrase": "骨头",
            "prompt": "骨头的骨",
            "audio": "assets/audio/c_4dfbfad761.mp3"
          },
          {
            "char": "觉",
            "pinyin": "jué",
            "phrase": "觉得",
            "prompt": "觉得的觉",
            "audio": "assets/audio/c_788356ed2b.mp3"
          },
          {
            "char": "品",
            "pinyin": "pǐn",
            "phrase": "物品",
            "prompt": "物品的品",
            "audio": "assets/audio/c_ebe6242f2d.mp3"
          },
          {
            "char": "钱",
            "pinyin": "qián",
            "phrase": "金钱",
            "prompt": "金钱的钱",
            "audio": "assets/audio/c_ac02534e69.mp3"
          },
          {
            "char": "币",
            "pinyin": "bì",
            "phrase": "硬币",
            "prompt": "硬币的币",
            "audio": "assets/audio/c_9a8da8dbb2.mp3"
          },
          {
            "char": "与",
            "pinyin": "yǔ",
            "phrase": "与其",
            "prompt": "与其的与",
            "audio": "assets/audio/c_fcc7f03bfc.mp3"
          },
          {
            "char": "财",
            "pinyin": "cái",
            "phrase": "财富",
            "prompt": "财富的财",
            "audio": "assets/audio/c_5e8f8bd6d9.mp3"
          }
        ]
      },
      {
        "id": "s4-W",
        "unit": "第三单元·识字",
        "title": "识字4：中国美食（会写字）",
        "lessonTitle": "识字4：中国美食",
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
            "char": "茄",
            "pinyin": "qié",
            "phrase": "茄子",
            "prompt": "茄子的茄",
            "audio": "assets/audio/c_fa239d1471.mp3"
          },
          {
            "char": "烤",
            "pinyin": "kǎo",
            "phrase": "烤肉",
            "prompt": "烤肉的烤",
            "audio": "assets/audio/c_4c5a83eeb6.mp3"
          },
          {
            "char": "鸭",
            "pinyin": "yā",
            "phrase": "小鸭",
            "prompt": "小鸭的鸭",
            "audio": "assets/audio/c_b07d96be3e.mp3"
          },
          {
            "char": "煮",
            "pinyin": "zhǔ",
            "phrase": "煮饭",
            "prompt": "煮饭的煮",
            "audio": "assets/audio/c_0e5dedea09.mp3"
          },
          {
            "char": "鸡",
            "pinyin": "jī",
            "phrase": "小鸡",
            "prompt": "小鸡的鸡",
            "audio": "assets/audio/c_4caaa3285e.mp3"
          },
          {
            "char": "蛋",
            "pinyin": "dàn",
            "phrase": "鸡蛋",
            "prompt": "鸡蛋的蛋",
            "audio": "assets/audio/c_12fda1e445.mp3"
          },
          {
            "char": "饭",
            "pinyin": "fàn",
            "phrase": "米饭",
            "prompt": "米饭的饭",
            "audio": "assets/audio/c_73886bb317.mp3"
          }
        ]
      },
      {
        "id": "y3-W",
        "unit": "第三单元·识字",
        "title": "语文园地三（会写字）",
        "lessonTitle": "语文园地三",
        "category": "会写字",
        "items": [
          {
            "char": "辣",
            "pinyin": "là",
            "phrase": "辣椒",
            "prompt": "辣椒的辣",
            "audio": "assets/audio/c_c1cad8b689.mp3"
          },
          {
            "char": "乎",
            "pinyin": "hū",
            "phrase": "似乎",
            "prompt": "似乎的乎",
            "audio": "assets/audio/c_f8ed8da8d9.mp3"
          }
        ]
      },
      {
        "id": "k8-W",
        "unit": "第四单元·阅读",
        "title": "第8课：彩色的梦（会写字）",
        "lessonTitle": "第8课：彩色的梦",
        "category": "会写字",
        "items": [
          {
            "char": "梦",
            "pinyin": "mèng",
            "phrase": "美梦",
            "prompt": "美梦的梦",
            "audio": "assets/audio/c_ea35e770ca.mp3"
          },
          {
            "char": "硬",
            "pinyin": "yìng",
            "phrase": "坚硬",
            "prompt": "坚硬的硬",
            "audio": "assets/audio/c_885a05da58.mp3"
          },
          {
            "char": "铅",
            "pinyin": "qiān",
            "phrase": "铅笔",
            "prompt": "铅笔的铅",
            "audio": "assets/audio/c_2abe7a7acf.mp3"
          },
          {
            "char": "盒",
            "pinyin": "hé",
            "phrase": "盒子",
            "prompt": "盒子的盒",
            "audio": "assets/audio/c_ca0afead25.mp3"
          },
          {
            "char": "森",
            "pinyin": "sēn",
            "phrase": "森林",
            "prompt": "森林的森",
            "audio": "assets/audio/c_b9f00218ed.mp3"
          },
          {
            "char": "结",
            "pinyin": "jiē",
            "phrase": "结果实",
            "prompt": "结果实的结",
            "audio": "assets/audio/c_9eb39ccce6.mp3"
          },
          {
            "char": "苹",
            "pinyin": "píng",
            "phrase": "苹果",
            "prompt": "苹果的苹",
            "audio": "assets/audio/c_b966f9ff05.mp3"
          },
          {
            "char": "精",
            "pinyin": "jīng",
            "phrase": "精神",
            "prompt": "精神的精",
            "audio": "assets/audio/c_65c997994a.mp3"
          },
          {
            "char": "灵",
            "pinyin": "líng",
            "phrase": "机灵",
            "prompt": "机灵的灵",
            "audio": "assets/audio/c_90dcbe7174.mp3"
          },
          {
            "char": "流",
            "pinyin": "liú",
            "phrase": "水流",
            "prompt": "水流的流",
            "audio": "assets/audio/c_58410db49a.mp3"
          }
        ]
      },
      {
        "id": "k9-W",
        "unit": "第四单元·阅读",
        "title": "第9课：一匹出色的马（会写字）",
        "lessonTitle": "第9课：一匹出色的马",
        "category": "会写字",
        "items": [
          {
            "char": "匹",
            "pinyin": "pǐ",
            "phrase": "一匹马",
            "prompt": "一匹马的匹",
            "audio": "assets/audio/c_34ecd66da9.mp3"
          },
          {
            "char": "妹",
            "pinyin": "mèi",
            "phrase": "妹妹",
            "prompt": "妹妹的妹",
            "audio": "assets/audio/c_2ca94cebf2.mp3"
          },
          {
            "char": "波",
            "pinyin": "bō",
            "phrase": "波浪",
            "prompt": "波浪的波",
            "audio": "assets/audio/c_7cff5d95c5.mp3"
          },
          {
            "char": "纹",
            "pinyin": "wén",
            "phrase": "花纹",
            "prompt": "花纹的纹",
            "audio": "assets/audio/c_8ba95a477e.mp3"
          },
          {
            "char": "恋",
            "pinyin": "liàn",
            "phrase": "留恋",
            "prompt": "留恋的恋",
            "audio": "assets/audio/c_41515e0c00.mp3"
          },
          {
            "char": "舍",
            "pinyin": "shě",
            "phrase": "舍不得",
            "prompt": "舍不得的舍",
            "audio": "assets/audio/c_01d0cdfb73.mp3"
          },
          {
            "char": "求",
            "pinyin": "qiú",
            "phrase": "请求",
            "prompt": "请求的求",
            "audio": "assets/audio/c_739d4dedf8.mp3"
          },
          {
            "char": "奔",
            "pinyin": "bēn",
            "phrase": "奔跑",
            "prompt": "奔跑的奔",
            "audio": "assets/audio/c_22605d11fa.mp3"
          }
        ]
      },
      {
        "id": "k10-W",
        "unit": "第四单元·阅读",
        "title": "第10课：枫树上的喜鹊（会写字）",
        "lessonTitle": "第10课：枫树上的喜鹊",
        "category": "会写字",
        "items": [
          {
            "char": "旁",
            "pinyin": "páng",
            "phrase": "旁边",
            "prompt": "旁边的旁",
            "audio": "assets/audio/c_fd6e43bdf9.mp3"
          },
          {
            "char": "阿",
            "pinyin": "ā",
            "phrase": "阿姨",
            "prompt": "阿姨的阿",
            "audio": "assets/audio/c_bb17105116.mp3"
          },
          {
            "char": "姨",
            "pinyin": "yí",
            "phrase": "阿姨",
            "prompt": "阿姨的姨",
            "audio": "assets/audio/c_12acbb3c53.mp3"
          },
          {
            "char": "弟",
            "pinyin": "dì",
            "phrase": "弟弟",
            "prompt": "弟弟的弟",
            "audio": "assets/audio/c_d942612dd4.mp3"
          },
          {
            "char": "便",
            "pinyin": "biàn",
            "phrase": "方便",
            "prompt": "方便的便",
            "audio": "assets/audio/c_e832f03e9b.mp3"
          },
          {
            "char": "教",
            "pinyin": "jiāo",
            "phrase": "教书",
            "prompt": "教书的教",
            "audio": "assets/audio/c_42dc932515.mp3"
          },
          {
            "char": "拼",
            "pinyin": "pīn",
            "phrase": "拼音",
            "prompt": "拼音的拼",
            "audio": "assets/audio/c_5066e20abd.mp3"
          },
          {
            "char": "音",
            "pinyin": "yīn",
            "phrase": "声音",
            "prompt": "声音的音",
            "audio": "assets/audio/c_43d4787501.mp3"
          }
        ]
      },
      {
        "id": "y4-W",
        "unit": "第四单元·阅读",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "坦",
            "pinyin": "tǎn",
            "phrase": "平坦",
            "prompt": "平坦的坦",
            "audio": "assets/audio/c_66b65a7fc8.mp3"
          },
          {
            "char": "克",
            "pinyin": "kè",
            "phrase": "克服",
            "prompt": "克服的克",
            "audio": "assets/audio/c_36d1c006ae.mp3"
          }
        ]
      },
      {
        "id": "k11-W",
        "unit": "第五单元·阅读",
        "title": "第11课：寓言二则（会写字）",
        "lessonTitle": "第11课：寓言二则",
        "category": "会写字",
        "items": [
          {
            "char": "亡",
            "pinyin": "wáng",
            "phrase": "亡羊",
            "prompt": "亡羊的亡",
            "audio": "assets/audio/c_73e1ce0628.mp3"
          },
          {
            "char": "补",
            "pinyin": "bǔ",
            "phrase": "补充",
            "prompt": "补充的补",
            "audio": "assets/audio/c_3bf16e82f5.mp3"
          },
          {
            "char": "牢",
            "pinyin": "láo",
            "phrase": "牢记",
            "prompt": "牢记的牢",
            "audio": "assets/audio/c_33681666bf.mp3"
          },
          {
            "char": "劝",
            "pinyin": "quàn",
            "phrase": "劝告",
            "prompt": "劝告的劝",
            "audio": "assets/audio/c_8ce059a672.mp3"
          },
          {
            "char": "丢",
            "pinyin": "diū",
            "phrase": "丢失",
            "prompt": "丢失的丢",
            "audio": "assets/audio/c_a693715600.mp3"
          },
          {
            "char": "助",
            "pinyin": "zhù",
            "phrase": "帮助",
            "prompt": "帮助的助",
            "audio": "assets/audio/c_a4d790bc79.mp3"
          },
          {
            "char": "坏",
            "pinyin": "huài",
            "phrase": "坏人",
            "prompt": "坏人的坏",
            "audio": "assets/audio/c_69f58d69e4.mp3"
          },
          {
            "char": "死",
            "pinyin": "sǐ",
            "phrase": "生死",
            "prompt": "生死的死",
            "audio": "assets/audio/c_34bd877d72.mp3"
          }
        ]
      },
      {
        "id": "k12-W",
        "unit": "第五单元·阅读",
        "title": "第12课：画杨桃（会写字）",
        "lessonTitle": "第12课：画杨桃",
        "category": "会写字",
        "items": [
          {
            "char": "室",
            "pinyin": "shì",
            "phrase": "教室",
            "prompt": "教室的室",
            "audio": "assets/audio/c_772d8dc9ba.mp3"
          },
          {
            "char": "排",
            "pinyin": "pái",
            "phrase": "排队",
            "prompt": "排队的排",
            "audio": "assets/audio/c_3ffcd9fd6e.mp3"
          },
          {
            "char": "而",
            "pinyin": "ér",
            "phrase": "而且",
            "prompt": "而且的而",
            "audio": "assets/audio/c_68dd0d157a.mp3"
          },
          {
            "char": "实",
            "pinyin": "shí",
            "phrase": "诚实",
            "prompt": "诚实的实",
            "audio": "assets/audio/c_3b12adc3bd.mp3"
          },
          {
            "char": "候",
            "pinyin": "hòu",
            "phrase": "时候",
            "prompt": "时候的候",
            "audio": "assets/audio/c_b6ec267e7d.mp3"
          },
          {
            "char": "班",
            "pinyin": "bān",
            "phrase": "班级",
            "prompt": "班级的班",
            "audio": "assets/audio/c_98eaa2add1.mp3"
          },
          {
            "char": "哈",
            "pinyin": "hā",
            "phrase": "哈欠",
            "prompt": "哈欠的哈",
            "audio": "assets/audio/c_51f523dd74.mp3"
          },
          {
            "char": "举",
            "pinyin": "jǔ",
            "phrase": "举手",
            "prompt": "举手的举",
            "audio": "assets/audio/c_89d384afa8.mp3"
          }
        ]
      },
      {
        "id": "k13-W",
        "unit": "第五单元·阅读",
        "title": "第13课：小马过河（会写字）",
        "lessonTitle": "第13课：小马过河",
        "category": "会写字",
        "items": [
          {
            "char": "愿",
            "pinyin": "yuàn",
            "phrase": "愿意",
            "prompt": "愿意的愿",
            "audio": "assets/audio/c_7d280a83f7.mp3"
          },
          {
            "char": "意",
            "pinyin": "yì",
            "phrase": "意义",
            "prompt": "意义的意",
            "audio": "assets/audio/c_76e1b93bf5.mp3"
          },
          {
            "char": "麦",
            "pinyin": "mài",
            "phrase": "小麦",
            "prompt": "小麦的麦",
            "audio": "assets/audio/c_14fed9b6bc.mp3"
          },
          {
            "char": "伯",
            "pinyin": "bó",
            "phrase": "伯父",
            "prompt": "伯父的伯",
            "audio": "assets/audio/c_3e1852de18.mp3"
          },
          {
            "char": "刻",
            "pinyin": "kè",
            "phrase": "立刻",
            "prompt": "立刻的刻",
            "audio": "assets/audio/c_aba05c7fcb.mp3"
          },
          {
            "char": "突",
            "pinyin": "tū",
            "phrase": "突然",
            "prompt": "突然的突",
            "audio": "assets/audio/c_d584076439.mp3"
          },
          {
            "char": "然",
            "pinyin": "rán",
            "phrase": "然后",
            "prompt": "然后的然",
            "audio": "assets/audio/c_10a05c25a6.mp3"
          },
          {
            "char": "掉",
            "pinyin": "diào",
            "phrase": "掉下",
            "prompt": "掉下的掉",
            "audio": "assets/audio/c_0a1e66ac30.mp3"
          }
        ]
      },
      {
        "id": "y5-W",
        "unit": "第五单元·阅读",
        "title": "语文园地五（会写字）",
        "lessonTitle": "语文园地五",
        "category": "会写字",
        "items": [
          {
            "char": "商",
            "pinyin": "shāng",
            "phrase": "商店",
            "prompt": "商店的商",
            "audio": "assets/audio/c_0ee690ddee.mp3"
          },
          {
            "char": "厦",
            "pinyin": "shà",
            "phrase": "大厦",
            "prompt": "大厦的厦",
            "audio": "assets/audio/c_81ffc15d31.mp3"
          },
          {
            "char": "洞",
            "pinyin": "dòng",
            "phrase": "山洞",
            "prompt": "山洞的洞",
            "audio": "assets/audio/c_b63bf858d1.mp3"
          },
          {
            "char": "穴",
            "pinyin": "xué",
            "phrase": "洞穴",
            "prompt": "洞穴的穴",
            "audio": "assets/audio/c_e9110ec2a9.mp3"
          }
        ]
      },
      {
        "id": "k14-W",
        "unit": "第六单元·阅读",
        "title": "第14课：古诗二首（会写字）",
        "lessonTitle": "第14课：古诗二首",
        "category": "会写字",
        "items": [
          {
            "char": "窗",
            "pinyin": "chuāng",
            "phrase": "窗户",
            "prompt": "窗户的窗",
            "audio": "assets/audio/c_96fab16ce4.mp3"
          },
          {
            "char": "含",
            "pinyin": "hán",
            "phrase": "包含",
            "prompt": "包含的含",
            "audio": "assets/audio/c_aac08bf32b.mp3"
          },
          {
            "char": "岭",
            "pinyin": "lǐng",
            "phrase": "山岭",
            "prompt": "山岭的岭",
            "audio": "assets/audio/c_00ddbdab9b.mp3"
          },
          {
            "char": "泊",
            "pinyin": "bó",
            "phrase": "停泊",
            "prompt": "停泊的泊",
            "audio": "assets/audio/c_254c029333.mp3"
          },
          {
            "char": "吴",
            "pinyin": "wú",
            "phrase": "姓吴",
            "prompt": "姓吴的吴",
            "audio": "assets/audio/c_2a5a14395f.mp3"
          },
          {
            "char": "净",
            "pinyin": "jìng",
            "phrase": "干净",
            "prompt": "干净的净",
            "audio": "assets/audio/c_f5ca40b741.mp3"
          },
          {
            "char": "莲",
            "pinyin": "lián",
            "phrase": "莲花",
            "prompt": "莲花的莲",
            "audio": "assets/audio/c_8972a8dba9.mp3"
          },
          {
            "char": "映",
            "pinyin": "yìng",
            "phrase": "映照",
            "prompt": "映照的映",
            "audio": "assets/audio/c_a66e61ed44.mp3"
          }
        ]
      },
      {
        "id": "k15-W",
        "unit": "第六单元·阅读",
        "title": "第15课：雷雨（会写字）",
        "lessonTitle": "第15课：雷雨",
        "category": "会写字",
        "items": [
          {
            "char": "乌",
            "pinyin": "wū",
            "phrase": "乌云",
            "prompt": "乌云的乌",
            "audio": "assets/audio/c_672fb9ba1c.mp3"
          },
          {
            "char": "黑",
            "pinyin": "hēi",
            "phrase": "黑色",
            "prompt": "黑色的黑",
            "audio": "assets/audio/c_de8e2e8e6b.mp3"
          },
          {
            "char": "沉",
            "pinyin": "chén",
            "phrase": "下沉",
            "prompt": "下沉的沉",
            "audio": "assets/audio/c_cb9602f2bd.mp3"
          },
          {
            "char": "压",
            "pinyin": "yā",
            "phrase": "压下",
            "prompt": "压下的压",
            "audio": "assets/audio/c_505a104849.mp3"
          },
          {
            "char": "响",
            "pinyin": "xiǎng",
            "phrase": "响亮",
            "prompt": "响亮的响",
            "audio": "assets/audio/c_36ac54a8a4.mp3"
          },
          {
            "char": "新",
            "pinyin": "xīn",
            "phrase": "新鲜",
            "prompt": "新鲜的新",
            "audio": "assets/audio/c_c7ddf7fdc6.mp3"
          },
          {
            "char": "迎",
            "pinyin": "yíng",
            "phrase": "欢迎",
            "prompt": "欢迎的迎",
            "audio": "assets/audio/c_3225f880bd.mp3"
          },
          {
            "char": "扑",
            "pinyin": "pū",
            "phrase": "扑向",
            "prompt": "扑向的扑",
            "audio": "assets/audio/c_cd6780f37f.mp3"
          }
        ]
      },
      {
        "id": "k16-W",
        "unit": "第六单元·阅读",
        "title": "第16课：要是在野外迷了路（会写字）",
        "lessonTitle": "第16课：要是在野外迷了路",
        "category": "会写字",
        "items": [
          {
            "char": "指",
            "pinyin": "zhǐ",
            "phrase": "手指",
            "prompt": "手指的指",
            "audio": "assets/audio/c_fca80f1b7c.mp3"
          },
          {
            "char": "南",
            "pinyin": "nán",
            "phrase": "南方",
            "prompt": "南方的南",
            "audio": "assets/audio/c_dc49d7ae43.mp3"
          },
          {
            "char": "针",
            "pinyin": "zhēn",
            "phrase": "时针",
            "prompt": "时针的针",
            "audio": "assets/audio/c_74fda019f4.mp3"
          },
          {
            "char": "帮",
            "pinyin": "bāng",
            "phrase": "帮忙",
            "prompt": "帮忙的帮",
            "audio": "assets/audio/c_ec6d247663.mp3"
          },
          {
            "char": "忠",
            "pinyin": "zhōng",
            "phrase": "忠实",
            "prompt": "忠实的忠",
            "audio": "assets/audio/c_4f5cc4f376.mp3"
          },
          {
            "char": "导",
            "pinyin": "dǎo",
            "phrase": "向导",
            "prompt": "向导的导",
            "audio": "assets/audio/c_620f35a13f.mp3"
          },
          {
            "char": "永",
            "pinyin": "yǒng",
            "phrase": "永远",
            "prompt": "永远的永",
            "audio": "assets/audio/c_a9927d24cf.mp3"
          },
          {
            "char": "夜",
            "pinyin": "yè",
            "phrase": "夜晚",
            "prompt": "夜晚的夜",
            "audio": "assets/audio/c_9c54b39265.mp3"
          },
          {
            "char": "特",
            "pinyin": "tè",
            "phrase": "特别",
            "prompt": "特别的特",
            "audio": "assets/audio/c_7add94f528.mp3"
          },
          {
            "char": "积",
            "pinyin": "jī",
            "phrase": "积极",
            "prompt": "积极的积",
            "audio": "assets/audio/c_d4c76c659e.mp3"
          }
        ]
      },
      {
        "id": "k17-W",
        "unit": "第六单元·阅读",
        "title": "第17课：太空生活趣事多（会写字）",
        "lessonTitle": "第17课：太空生活趣事多",
        "category": "会写字",
        "items": [
          {
            "char": "航",
            "pinyin": "háng",
            "phrase": "航天",
            "prompt": "航天的航",
            "audio": "assets/audio/c_912f069627.mp3"
          },
          {
            "char": "宇",
            "pinyin": "yǔ",
            "phrase": "宇宙",
            "prompt": "宇宙的宇",
            "audio": "assets/audio/c_83b5b01939.mp3"
          },
          {
            "char": "宙",
            "pinyin": "zhòu",
            "phrase": "宇宙",
            "prompt": "宇宙的宙",
            "audio": "assets/audio/c_cd64e77e58.mp3"
          },
          {
            "char": "或",
            "pinyin": "huò",
            "phrase": "或者",
            "prompt": "或者的或",
            "audio": "assets/audio/c_3943067ab6.mp3"
          },
          {
            "char": "浴",
            "pinyin": "yù",
            "phrase": "淋浴",
            "prompt": "淋浴的浴",
            "audio": "assets/audio/c_ccbd25dc59.mp3"
          },
          {
            "char": "桶",
            "pinyin": "tǒng",
            "phrase": "木桶",
            "prompt": "木桶的桶",
            "audio": "assets/audio/c_b3af9ebf3e.mp3"
          }
        ]
      },
      {
        "id": "y6-W",
        "unit": "第六单元·阅读",
        "title": "语文园地六（会写字）",
        "lessonTitle": "语文园地六",
        "category": "会写字",
        "items": [
          {
            "char": "馆",
            "pinyin": "guǎn",
            "phrase": "饭馆",
            "prompt": "饭馆的馆",
            "audio": "assets/audio/c_c9c8d6be56.mp3"
          },
          {
            "char": "所",
            "pinyin": "suǒ",
            "phrase": "所以",
            "prompt": "所以的所",
            "audio": "assets/audio/c_d77f1f49ad.mp3"
          }
        ]
      },
      {
        "id": "k18-W",
        "unit": "第七单元·阅读",
        "title": "第18课：大象的耳朵（会写字）",
        "lessonTitle": "第18课：大象的耳朵",
        "category": "会写字",
        "items": [
          {
            "char": "扇",
            "pinyin": "shàn",
            "phrase": "扇子",
            "prompt": "扇子的扇",
            "audio": "assets/audio/c_ff9ba1657e.mp3"
          },
          {
            "char": "慢",
            "pinyin": "màn",
            "phrase": "快慢",
            "prompt": "快慢的慢",
            "audio": "assets/audio/c_148c685d50.mp3"
          },
          {
            "char": "遇",
            "pinyin": "yù",
            "phrase": "遇见",
            "prompt": "遇见的遇",
            "audio": "assets/audio/c_85cda90171.mp3"
          },
          {
            "char": "定",
            "pinyin": "dìng",
            "phrase": "一定",
            "prompt": "一定的定",
            "audio": "assets/audio/c_ab5709fa9e.mp3"
          },
          {
            "char": "病",
            "pinyin": "bìng",
            "phrase": "生病",
            "prompt": "生病的病",
            "audio": "assets/audio/c_b308829796.mp3"
          },
          {
            "char": "睡",
            "pinyin": "shuì",
            "phrase": "睡觉",
            "prompt": "睡觉的睡",
            "audio": "assets/audio/c_5b34535bfa.mp3"
          },
          {
            "char": "根",
            "pinyin": "gēn",
            "phrase": "树根",
            "prompt": "树根的根",
            "audio": "assets/audio/c_f009578697.mp3"
          },
          {
            "char": "痛",
            "pinyin": "tòng",
            "phrase": "痛快",
            "prompt": "痛快的痛",
            "audio": "assets/audio/c_4dc326b6e6.mp3"
          }
        ]
      },
      {
        "id": "k19-W",
        "unit": "第七单元·阅读",
        "title": "第19课：蜘蛛开店（会写字）",
        "lessonTitle": "第19课：蜘蛛开店",
        "category": "会写字",
        "items": [
          {
            "char": "店",
            "pinyin": "diàn",
            "phrase": "商店",
            "prompt": "商店的店",
            "audio": "assets/audio/c_6c2ba8f498.mp3"
          },
          {
            "char": "决",
            "pinyin": "jué",
            "phrase": "决定",
            "prompt": "决定的决",
            "audio": "assets/audio/c_38750b23d3.mp3"
          },
          {
            "char": "需",
            "pinyin": "xū",
            "phrase": "需要",
            "prompt": "需要的需",
            "audio": "assets/audio/c_5d69ebf37f.mp3"
          },
          {
            "char": "付",
            "pinyin": "fù",
            "phrase": "付出",
            "prompt": "付出的付",
            "audio": "assets/audio/c_91a02481ff.mp3"
          },
          {
            "char": "夫",
            "pinyin": "fū",
            "phrase": "农夫",
            "prompt": "农夫的夫",
            "audio": "assets/audio/c_0753550266.mp3"
          },
          {
            "char": "终",
            "pinyin": "zhōng",
            "phrase": "终于",
            "prompt": "终于的终",
            "audio": "assets/audio/c_dd8755b42c.mp3"
          },
          {
            "char": "期",
            "pinyin": "qī",
            "phrase": "星期",
            "prompt": "星期的期",
            "audio": "assets/audio/c_50cd65e962.mp3"
          }
        ]
      },
      {
        "id": "k20-W",
        "unit": "第七单元·阅读",
        "title": "第20课：青蛙卖泥塘（会写字）",
        "lessonTitle": "第20课：青蛙卖泥塘",
        "category": "会写字",
        "items": [
          {
            "char": "蛙",
            "pinyin": "wā",
            "phrase": "青蛙",
            "prompt": "青蛙的蛙",
            "audio": "assets/audio/c_ef89ed197f.mp3"
          },
          {
            "char": "卖",
            "pinyin": "mài",
            "phrase": "买卖",
            "prompt": "买卖的卖",
            "audio": "assets/audio/c_840e4ab1e8.mp3"
          },
          {
            "char": "搬",
            "pinyin": "bān",
            "phrase": "搬家",
            "prompt": "搬家的搬",
            "audio": "assets/audio/c_bea7321f72.mp3"
          },
          {
            "char": "倒",
            "pinyin": "dào",
            "phrase": "倒水",
            "prompt": "倒水的倒",
            "audio": "assets/audio/c_2a0950c3e5.mp3"
          },
          {
            "char": "泉",
            "pinyin": "quán",
            "phrase": "泉水",
            "prompt": "泉水的泉",
            "audio": "assets/audio/c_3b3c0937de.mp3"
          },
          {
            "char": "砍",
            "pinyin": "kǎn",
            "phrase": "砍树",
            "prompt": "砍树的砍",
            "audio": "assets/audio/c_e9424c7b14.mp3"
          },
          {
            "char": "破",
            "pinyin": "pò",
            "phrase": "打破",
            "prompt": "打破的破",
            "audio": "assets/audio/c_90fa199243.mp3"
          },
          {
            "char": "泳",
            "pinyin": "yǒng",
            "phrase": "游泳",
            "prompt": "游泳的泳",
            "audio": "assets/audio/c_abbb70daa7.mp3"
          }
        ]
      },
      {
        "id": "k21-W",
        "unit": "第七单元·阅读",
        "title": "第21课：小毛虫（会写字）",
        "lessonTitle": "第21课：小毛虫",
        "category": "会写字",
        "items": [
          {
            "char": "仿",
            "pinyin": "fǎng",
            "phrase": "仿佛",
            "prompt": "仿佛的仿",
            "audio": "assets/audio/c_12f4a58b7c.mp3"
          },
          {
            "char": "佛",
            "pinyin": "fú",
            "phrase": "仿佛",
            "prompt": "仿佛的佛",
            "audio": "assets/audio/c_9fc11336af.mp3"
          },
          {
            "char": "并",
            "pinyin": "bìng",
            "phrase": "并且",
            "prompt": "并且的并",
            "audio": "assets/audio/c_ea38e352c3.mp3"
          },
          {
            "char": "任",
            "pinyin": "rèn",
            "phrase": "任务",
            "prompt": "任务的任",
            "audio": "assets/audio/c_d83ec7735c.mp3"
          },
          {
            "char": "何",
            "pinyin": "hé",
            "phrase": "任何",
            "prompt": "任何的何",
            "audio": "assets/audio/c_e7373a25ed.mp3"
          },
          {
            "char": "纺",
            "pinyin": "fǎng",
            "phrase": "纺织",
            "prompt": "纺织的纺",
            "audio": "assets/audio/c_5f9eb49054.mp3"
          },
          {
            "char": "织",
            "pinyin": "zhī",
            "phrase": "织布",
            "prompt": "织布的织",
            "audio": "assets/audio/c_a0761949a5.mp3"
          },
          {
            "char": "迟",
            "pinyin": "chí",
            "phrase": "迟到",
            "prompt": "迟到的迟",
            "audio": "assets/audio/c_d5a9d44dfc.mp3"
          }
        ]
      },
      {
        "id": "y7-W",
        "unit": "第七单元·阅读",
        "title": "语文园地七（会写字）",
        "lessonTitle": "语文园地七",
        "category": "会写字",
        "items": [
          {
            "char": "校",
            "pinyin": "xiào",
            "phrase": "学校",
            "prompt": "学校的校",
            "audio": "assets/audio/c_ae2c91431a.mp3"
          },
          {
            "char": "内",
            "pinyin": "nèi",
            "phrase": "室内",
            "prompt": "室内的内",
            "audio": "assets/audio/c_0941ee02fc.mp3"
          }
        ]
      },
      {
        "id": "k22-W",
        "unit": "第八单元·阅读",
        "title": "第22课：羿射九日（会写字）",
        "lessonTitle": "第22课：羿射九日",
        "category": "会写字",
        "items": [
          {
            "char": "射",
            "pinyin": "shè",
            "phrase": "射箭",
            "prompt": "射箭的射",
            "audio": "assets/audio/c_b276191466.mp3"
          },
          {
            "char": "最",
            "pinyin": "zuì",
            "phrase": "最后",
            "prompt": "最后的最",
            "audio": "assets/audio/c_e7872e696e.mp3"
          },
          {
            "char": "始",
            "pinyin": "shǐ",
            "phrase": "开始",
            "prompt": "开始的始",
            "audio": "assets/audio/c_bd6ce01452.mp3"
          },
          {
            "char": "换",
            "pinyin": "huàn",
            "phrase": "交换",
            "prompt": "交换的换",
            "audio": "assets/audio/c_94fa513c8b.mp3"
          },
          {
            "char": "值",
            "pinyin": "zhí",
            "phrase": "值日",
            "prompt": "值日的值",
            "audio": "assets/audio/c_3a94aaf252.mp3"
          },
          {
            "char": "弓",
            "pinyin": "gōng",
            "phrase": "拉弓",
            "prompt": "拉弓的弓",
            "audio": "assets/audio/c_5766b21148.mp3"
          },
          {
            "char": "炎",
            "pinyin": "yán",
            "phrase": "炎热",
            "prompt": "炎热的炎",
            "audio": "assets/audio/c_93e3935084.mp3"
          },
          {
            "char": "此",
            "pinyin": "cǐ",
            "phrase": "因此",
            "prompt": "因此的此",
            "audio": "assets/audio/c_4d150052aa.mp3"
          }
        ]
      },
      {
        "id": "k23-W",
        "unit": "第八单元·阅读",
        "title": "第23课：黄帝的传说（会写字）",
        "lessonTitle": "第23课：黄帝的传说",
        "category": "会写字",
        "items": [
          {
            "char": "忽",
            "pinyin": "hū",
            "phrase": "忽然",
            "prompt": "忽然的忽",
            "audio": "assets/audio/c_eaa5a1d622.mp3"
          },
          {
            "char": "件",
            "pinyin": "jiàn",
            "phrase": "一件衣",
            "prompt": "一件衣的件",
            "audio": "assets/audio/c_124bde34d0.mp3"
          },
          {
            "char": "启",
            "pinyin": "qǐ",
            "phrase": "启发",
            "prompt": "启发的启",
            "audio": "assets/audio/c_3a0d9b1e05.mp3"
          },
          {
            "char": "召",
            "pinyin": "zhào",
            "phrase": "召开",
            "prompt": "召开的召",
            "audio": "assets/audio/c_cefd04f7b4.mp3"
          },
          {
            "char": "众",
            "pinyin": "zhòng",
            "phrase": "观众",
            "prompt": "观众的众",
            "audio": "assets/audio/c_12c99dc6e1.mp3"
          },
          {
            "char": "完",
            "pinyin": "wán",
            "phrase": "完成",
            "prompt": "完成的完",
            "audio": "assets/audio/c_89657c1e07.mp3"
          },
          {
            "char": "却",
            "pinyin": "què",
            "phrase": "忘却",
            "prompt": "忘却的却",
            "audio": "assets/audio/c_a718e6c87c.mp3"
          },
          {
            "char": "供",
            "pinyin": "gōng",
            "phrase": "提供",
            "prompt": "提供的供",
            "audio": "assets/audio/c_bf08f6b2e4.mp3"
          }
        ]
      },
      {
        "id": "k24-W",
        "unit": "第八单元·阅读",
        "title": "第24课：大禹治水（会写字）",
        "lessonTitle": "第24课：大禹治水",
        "category": "会写字",
        "items": [
          {
            "char": "治",
            "pinyin": "zhì",
            "phrase": "治水",
            "prompt": "治水的治",
            "audio": "assets/audio/c_a9ff34858f.mp3"
          },
          {
            "char": "洪",
            "pinyin": "hóng",
            "phrase": "洪水",
            "prompt": "洪水的洪",
            "audio": "assets/audio/c_6ae4c7ab1d.mp3"
          },
          {
            "char": "姓",
            "pinyin": "xìng",
            "phrase": "姓名",
            "prompt": "姓名的姓",
            "audio": "assets/audio/c_f1e88d30f5.mp3"
          },
          {
            "char": "带",
            "pinyin": "dài",
            "phrase": "带领",
            "prompt": "带领的带",
            "audio": "assets/audio/c_7da50145a8.mp3"
          },
          {
            "char": "必",
            "pinyin": "bì",
            "phrase": "必须",
            "prompt": "必须的必",
            "audio": "assets/audio/c_83bc1de30d.mp3"
          },
          {
            "char": "须",
            "pinyin": "xū",
            "phrase": "必须",
            "prompt": "必须的须",
            "audio": "assets/audio/c_e49611f666.mp3"
          },
          {
            "char": "仍",
            "pinyin": "réng",
            "phrase": "仍然",
            "prompt": "仍然的仍",
            "audio": "assets/audio/c_890b75814a.mp3"
          },
          {
            "char": "继",
            "pinyin": "jì",
            "phrase": "继续",
            "prompt": "继续的继",
            "audio": "assets/audio/c_1d858eb9f5.mp3"
          },
          {
            "char": "续",
            "pinyin": "xù",
            "phrase": "继续",
            "prompt": "继续的续",
            "audio": "assets/audio/c_dbdfc3e77d.mp3"
          },
          {
            "char": "业",
            "pinyin": "yè",
            "phrase": "作业",
            "prompt": "作业的业",
            "audio": "assets/audio/c_7f5655d6e1.mp3"
          }
        ]
      },
      {
        "id": "y8-W",
        "unit": "第八单元·阅读",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "灿",
            "pinyin": "càn",
            "phrase": "灿烂",
            "prompt": "灿烂的灿",
            "audio": "assets/audio/c_1e569fc03e.mp3"
          },
          {
            "char": "烂",
            "pinyin": "làn",
            "phrase": "灿烂",
            "prompt": "灿烂的烂",
            "audio": "assets/audio/c_c70e5efd87.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g3s",
    "label": "三年级上册",
    "edition": "统编版（2025秋修订版）",
    "status": "verified",
    "writingCount": 250,
    "recognitionCount": 0,
    "lessonCount": 23,
    "charTypeSummary": "写字表 250 字（23 课/园地）",
    "source": "国家中小学智慧教育平台 2022课标修订版教材附录（AI辅助转录，待人工抽检复核；组词独立编写）",
    "editionNote": "根据2022年版课标修订（2025秋新版，ISBN 978-7-107-39754-7）；写字表全部 250 字，含《大青树下的小学》《一定要争气》。",
    "lessons": [
      {
        "id": "k1-W",
        "unit": "第一单元",
        "title": "第1课：大青树下的小学（会写字）",
        "lessonTitle": "第1课：大青树下的小学",
        "category": "会写字",
        "items": [
          {
            "char": "坡",
            "pinyin": "pō",
            "phrase": "山坡",
            "prompt": "山坡的坡",
            "audio": "assets/audio/c_e1d906bc6b.mp3"
          },
          {
            "char": "球",
            "pinyin": "qiú",
            "phrase": "皮球",
            "prompt": "皮球的球",
            "audio": "assets/audio/c_3a57445aec.mp3"
          },
          {
            "char": "招",
            "pinyin": "zhāo",
            "phrase": "招呼",
            "prompt": "招呼的招",
            "audio": "assets/audio/c_60a0b20c69.mp3"
          },
          {
            "char": "呼",
            "pinyin": "hū",
            "phrase": "呼喊",
            "prompt": "呼喊的呼",
            "audio": "assets/audio/c_423c2487e4.mp3"
          },
          {
            "char": "飘",
            "pinyin": "piāo",
            "phrase": "飘落",
            "prompt": "飘落的飘",
            "audio": "assets/audio/c_eb41646dd8.mp3"
          },
          {
            "char": "扬",
            "pinyin": "yáng",
            "phrase": "飞扬",
            "prompt": "飞扬的扬",
            "audio": "assets/audio/c_51ecd510bd.mp3"
          },
          {
            "char": "读",
            "pinyin": "dú",
            "phrase": "读书",
            "prompt": "读书的读",
            "audio": "assets/audio/c_3cf930210b.mp3"
          },
          {
            "char": "热",
            "pinyin": "rè",
            "phrase": "热闹",
            "prompt": "热闹的热",
            "audio": "assets/audio/c_27564b350c.mp3"
          },
          {
            "char": "闹",
            "pinyin": "nào",
            "phrase": "热闹",
            "prompt": "热闹的闹",
            "audio": "assets/audio/c_878f46b450.mp3"
          },
          {
            "char": "粗",
            "pinyin": "cū",
            "phrase": "粗心",
            "prompt": "粗心的粗",
            "audio": "assets/audio/c_b13a712b1b.mp3"
          },
          {
            "char": "壮",
            "pinyin": "zhuàng",
            "phrase": "强壮",
            "prompt": "强壮的壮",
            "audio": "assets/audio/c_786b9e94b4.mp3"
          },
          {
            "char": "洁",
            "pinyin": "jié",
            "phrase": "洁白",
            "prompt": "洁白的洁",
            "audio": "assets/audio/c_80e1c74304.mp3"
          }
        ]
      },
      {
        "id": "k2-W",
        "unit": "第一单元",
        "title": "第2课：花的学校（会写字）",
        "lessonTitle": "第2课：花的学校",
        "category": "会写字",
        "items": [
          {
            "char": "轰",
            "pinyin": "hōng",
            "phrase": "轰鸣",
            "prompt": "轰鸣的轰",
            "audio": "assets/audio/c_636662c5c5.mp3"
          },
          {
            "char": "湿",
            "pinyin": "shī",
            "phrase": "潮湿",
            "prompt": "潮湿的湿",
            "audio": "assets/audio/c_135e61f64f.mp3"
          },
          {
            "char": "润",
            "pinyin": "rùn",
            "phrase": "湿润",
            "prompt": "湿润的润",
            "audio": "assets/audio/c_a0475df0a5.mp3"
          },
          {
            "char": "笛",
            "pinyin": "dí",
            "phrase": "竹笛",
            "prompt": "竹笛的笛",
            "audio": "assets/audio/c_1b453030e8.mp3"
          },
          {
            "char": "狂",
            "pinyin": "kuáng",
            "phrase": "狂风",
            "prompt": "狂风的狂",
            "audio": "assets/audio/c_fbdcbfb365.mp3"
          },
          {
            "char": "功",
            "pinyin": "gōng",
            "phrase": "功课",
            "prompt": "功课的功",
            "audio": "assets/audio/c_5ed4ed9c64.mp3"
          },
          {
            "char": "罚",
            "pinyin": "fá",
            "phrase": "惩罚",
            "prompt": "惩罚的罚",
            "audio": "assets/audio/c_dc79416bb3.mp3"
          },
          {
            "char": "互",
            "pinyin": "hù",
            "phrase": "互相",
            "prompt": "互相的互",
            "audio": "assets/audio/c_299fc5e168.mp3"
          },
          {
            "char": "碰",
            "pinyin": "pèng",
            "phrase": "碰见",
            "prompt": "碰见的碰",
            "audio": "assets/audio/c_8b28845625.mp3"
          },
          {
            "char": "黄",
            "pinyin": "huáng",
            "phrase": "黄色",
            "prompt": "黄色的黄",
            "audio": "assets/audio/c_915029f92b.mp3"
          },
          {
            "char": "急",
            "pinyin": "jí",
            "phrase": "着急",
            "prompt": "着急的急",
            "audio": "assets/audio/c_dcfdc9cca8.mp3"
          }
        ]
      },
      {
        "id": "k4-W",
        "unit": "第二单元",
        "title": "第4课：古诗三首（会写字）",
        "lessonTitle": "第4课：古诗三首",
        "category": "会写字",
        "items": [
          {
            "char": "庭",
            "pinyin": "tíng",
            "phrase": "家庭",
            "prompt": "家庭的庭",
            "audio": "assets/audio/c_505291fbef.mp3"
          },
          {
            "char": "相",
            "pinyin": "xiāng",
            "phrase": "互相",
            "prompt": "互相的相",
            "audio": "assets/audio/c_d059423b68.mp3"
          },
          {
            "char": "未",
            "pinyin": "wèi",
            "phrase": "未来",
            "prompt": "未来的未",
            "audio": "assets/audio/c_a6dfc57618.mp3"
          },
          {
            "char": "寒",
            "pinyin": "hán",
            "phrase": "寒冷",
            "prompt": "寒冷的寒",
            "audio": "assets/audio/c_fe38c29f43.mp3"
          },
          {
            "char": "径",
            "pinyin": "jìng",
            "phrase": "石径",
            "prompt": "石径的径",
            "audio": "assets/audio/c_69c133d429.mp3"
          },
          {
            "char": "斜",
            "pinyin": "xié",
            "phrase": "倾斜",
            "prompt": "倾斜的斜",
            "audio": "assets/audio/c_043b0a0158.mp3"
          },
          {
            "char": "枫",
            "pinyin": "fēng",
            "phrase": "枫树",
            "prompt": "枫树的枫",
            "audio": "assets/audio/c_de0fdcc45c.mp3"
          },
          {
            "char": "霜",
            "pinyin": "shuāng",
            "phrase": "冰霜",
            "prompt": "冰霜的霜",
            "audio": "assets/audio/c_61974aebee.mp3"
          },
          {
            "char": "挑",
            "pinyin": "tiǎo",
            "phrase": "挑灯",
            "prompt": "挑促织的挑",
            "audio": "assets/audio/c_16001e6571.mp3"
          },
          {
            "char": "深",
            "pinyin": "shēn",
            "phrase": "深浅",
            "prompt": "深浅的深",
            "audio": "assets/audio/c_7bfe436272.mp3"
          },
          {
            "char": "落",
            "pinyin": "luò",
            "phrase": "落下",
            "prompt": "落下的落",
            "audio": "assets/audio/c_4df2ea2154.mp3"
          }
        ]
      },
      {
        "id": "k5-W",
        "unit": "第二单元",
        "title": "第5课：铺满金色巴掌的水泥道（会写字）",
        "lessonTitle": "第5课：铺满金色巴掌的水泥道",
        "category": "会写字",
        "items": [
          {
            "char": "朗",
            "pinyin": "lǎng",
            "phrase": "晴朗",
            "prompt": "晴朗的朗",
            "audio": "assets/audio/c_94493ac4f6.mp3"
          },
          {
            "char": "晶",
            "pinyin": "jīng",
            "phrase": "亮晶晶",
            "prompt": "亮晶晶的晶",
            "audio": "assets/audio/c_09948fb9e9.mp3"
          },
          {
            "char": "珠",
            "pinyin": "zhū",
            "phrase": "珍珠",
            "prompt": "珍珠的珠",
            "audio": "assets/audio/c_cfaf0a31e7.mp3"
          },
          {
            "char": "粘",
            "pinyin": "zhān",
            "phrase": "粘贴",
            "prompt": "粘贴的粘",
            "audio": "assets/audio/c_b5260c18d6.mp3"
          },
          {
            "char": "印",
            "pinyin": "yìn",
            "phrase": "印章",
            "prompt": "印章的印",
            "audio": "assets/audio/c_0f1ef13092.mp3"
          },
          {
            "char": "案",
            "pinyin": "àn",
            "phrase": "答案",
            "prompt": "答案的案",
            "audio": "assets/audio/c_62f4f0ac41.mp3"
          },
          {
            "char": "展",
            "pinyin": "zhǎn",
            "phrase": "展示",
            "prompt": "展示的展",
            "audio": "assets/audio/c_4152e86141.mp3"
          },
          {
            "char": "列",
            "pinyin": "liè",
            "phrase": "排列",
            "prompt": "排列的列",
            "audio": "assets/audio/c_38c812bd31.mp3"
          },
          {
            "char": "规",
            "pinyin": "guī",
            "phrase": "规则",
            "prompt": "规则的规",
            "audio": "assets/audio/c_d814feafcb.mp3"
          },
          {
            "char": "则",
            "pinyin": "zé",
            "phrase": "规则",
            "prompt": "规则的则",
            "audio": "assets/audio/c_94bb0a71ff.mp3"
          },
          {
            "char": "凌",
            "pinyin": "líng",
            "phrase": "凌晨",
            "prompt": "凌晨的凌",
            "audio": "assets/audio/c_bedad30fea.mp3"
          },
          {
            "char": "乱",
            "pinyin": "luàn",
            "phrase": "凌乱",
            "prompt": "凌乱的乱",
            "audio": "assets/audio/c_047ccbfb7f.mp3"
          }
        ]
      },
      {
        "id": "k6-W",
        "unit": "第二单元",
        "title": "第6课：秋天的雨（会写字）",
        "lessonTitle": "第6课：秋天的雨",
        "category": "会写字",
        "items": [
          {
            "char": "凉",
            "pinyin": "liáng",
            "phrase": "清凉",
            "prompt": "清凉的凉",
            "audio": "assets/audio/c_dee6428579.mp3"
          },
          {
            "char": "杏",
            "pinyin": "xìng",
            "phrase": "杏花",
            "prompt": "杏花的杏",
            "audio": "assets/audio/c_4beb8bbf70.mp3"
          },
          {
            "char": "枚",
            "pinyin": "méi",
            "phrase": "一枚",
            "prompt": "一枚的枚",
            "audio": "assets/audio/c_cdfb4a367e.mp3"
          },
          {
            "char": "邮",
            "pinyin": "yóu",
            "phrase": "邮票",
            "prompt": "邮票的邮",
            "audio": "assets/audio/c_7a3f555f76.mp3"
          },
          {
            "char": "票",
            "pinyin": "piào",
            "phrase": "车票",
            "prompt": "车票的票",
            "audio": "assets/audio/c_e3ddde7b86.mp3"
          },
          {
            "char": "爽",
            "pinyin": "shuǎng",
            "phrase": "凉爽",
            "prompt": "凉爽的爽",
            "audio": "assets/audio/c_3c8d8e0e73.mp3"
          },
          {
            "char": "挤",
            "pinyin": "jǐ",
            "phrase": "拥挤",
            "prompt": "拥挤的挤",
            "audio": "assets/audio/c_0a9b9b4a20.mp3"
          },
          {
            "char": "争",
            "pinyin": "zhēng",
            "phrase": "争取",
            "prompt": "争取的争",
            "audio": "assets/audio/c_a361b7295a.mp3"
          },
          {
            "char": "菊",
            "pinyin": "jú",
            "phrase": "菊花",
            "prompt": "菊花的菊",
            "audio": "assets/audio/c_aac68cbfb0.mp3"
          },
          {
            "char": "频",
            "pinyin": "pín",
            "phrase": "频率",
            "prompt": "频率的频",
            "audio": "assets/audio/c_833c7f56aa.mp3"
          },
          {
            "char": "勾",
            "pinyin": "gōu",
            "phrase": "勾画",
            "prompt": "勾画的勾",
            "audio": "assets/audio/c_c34805537e.mp3"
          },
          {
            "char": "挖",
            "pinyin": "wā",
            "phrase": "挖井",
            "prompt": "挖井的挖",
            "audio": "assets/audio/c_05777a9b4f.mp3"
          },
          {
            "char": "油",
            "pinyin": "yóu",
            "phrase": "油菜",
            "prompt": "油菜的油",
            "audio": "assets/audio/c_ae9f2aed26.mp3"
          }
        ]
      },
      {
        "id": "k8-W",
        "unit": "第三单元",
        "title": "第8课：总也倒不了的老屋（会写字）",
        "lessonTitle": "第8课：总也倒不了的老屋",
        "category": "会写字",
        "items": [
          {
            "char": "屋",
            "pinyin": "wū",
            "phrase": "屋子",
            "prompt": "屋子的屋",
            "audio": "assets/audio/c_0d7851769c.mp3"
          },
          {
            "char": "板",
            "pinyin": "bǎn",
            "phrase": "木板",
            "prompt": "木板的板",
            "audio": "assets/audio/c_266908f020.mp3"
          },
          {
            "char": "准",
            "pinyin": "zhǔn",
            "phrase": "准备",
            "prompt": "准备的准",
            "audio": "assets/audio/c_0fee369115.mp3"
          },
          {
            "char": "备",
            "pinyin": "bèi",
            "phrase": "准备",
            "prompt": "准备的备",
            "audio": "assets/audio/c_61b6f84aca.mp3"
          },
          {
            "char": "等",
            "pinyin": "děng",
            "phrase": "等待",
            "prompt": "等待的等",
            "audio": "assets/audio/c_c193494ef2.mp3"
          },
          {
            "char": "暴",
            "pinyin": "bào",
            "phrase": "暴雨",
            "prompt": "暴雨的暴",
            "audio": "assets/audio/c_b236897385.mp3"
          },
          {
            "char": "哦",
            "pinyin": "ò",
            "phrase": "哦，明白了",
            "prompt": "明白了，口字旁的哦",
            "audio": "assets/audio/c_0dd824fdcd.mp3"
          },
          {
            "char": "钻",
            "pinyin": "zuān",
            "phrase": "钻进",
            "prompt": "钻研的钻",
            "audio": "assets/audio/c_e88cc64f8d.mp3"
          },
          {
            "char": "爬",
            "pinyin": "pá",
            "phrase": "爬山",
            "prompt": "爬山的爬",
            "audio": "assets/audio/c_c3837b02de.mp3"
          },
          {
            "char": "漂",
            "pinyin": "piào",
            "phrase": "漂亮",
            "prompt": "漂亮的漂",
            "audio": "assets/audio/c_f0ad5c7279.mp3"
          },
          {
            "char": "晒",
            "pinyin": "shài",
            "phrase": "晒太阳",
            "prompt": "晒太阳的晒",
            "audio": "assets/audio/c_6fd515eb5c.mp3"
          }
        ]
      },
      {
        "id": "y3-W",
        "unit": "第三单元",
        "title": "语文园地三（会写字）",
        "lessonTitle": "语文园地三",
        "category": "会写字",
        "items": [
          {
            "char": "恒",
            "pinyin": "héng",
            "phrase": "永恒",
            "prompt": "永恒的恒",
            "audio": "assets/audio/c_6366509e71.mp3"
          },
          {
            "char": "圣",
            "pinyin": "shèng",
            "phrase": "神圣",
            "prompt": "神圣的圣",
            "audio": "assets/audio/c_6d1786e46d.mp3"
          },
          {
            "char": "萌",
            "pinyin": "méng",
            "phrase": "萌芽",
            "prompt": "萌芽的萌",
            "audio": "assets/audio/c_328fe9b917.mp3"
          },
          {
            "char": "妥",
            "pinyin": "tuǒ",
            "phrase": "妥当",
            "prompt": "妥当的妥",
            "audio": "assets/audio/c_7c6a78bd65.mp3"
          },
          {
            "char": "轴",
            "pinyin": "zhóu",
            "phrase": "车轴",
            "prompt": "车轴的轴",
            "audio": "assets/audio/c_3b94e6438f.mp3"
          },
          {
            "char": "阁",
            "pinyin": "gé",
            "phrase": "楼阁",
            "prompt": "楼阁的阁",
            "audio": "assets/audio/c_636497f097.mp3"
          },
          {
            "char": "培",
            "pinyin": "péi",
            "phrase": "培养",
            "prompt": "培养的培",
            "audio": "assets/audio/c_2d5d08d9d7.mp3"
          },
          {
            "char": "厘",
            "pinyin": "lí",
            "phrase": "厘米",
            "prompt": "厘米的厘",
            "audio": "assets/audio/c_6f0a871fdb.mp3"
          }
        ]
      },
      {
        "id": "k11-W",
        "unit": "第四单元",
        "title": "第11课：宝葫芦的秘密（节选）（会写字）",
        "lessonTitle": "第11课：宝葫芦的秘密（节选）",
        "category": "会写字",
        "items": [
          {
            "char": "葫",
            "pinyin": "hú",
            "phrase": "葫芦",
            "prompt": "葫芦的葫",
            "audio": "assets/audio/c_3763f8e4bf.mp3"
          },
          {
            "char": "芦",
            "pinyin": "lú",
            "phrase": "芦苇",
            "prompt": "芦苇的芦",
            "audio": "assets/audio/c_9e98674631.mp3"
          },
          {
            "char": "错",
            "pinyin": "cuò",
            "phrase": "不错",
            "prompt": "不错的错",
            "audio": "assets/audio/c_9fb54f5892.mp3"
          },
          {
            "char": "普",
            "pinyin": "pǔ",
            "phrase": "普通",
            "prompt": "普通的普",
            "audio": "assets/audio/c_960667e0ff.mp3"
          },
          {
            "char": "宫",
            "pinyin": "gōng",
            "phrase": "宫殿",
            "prompt": "宫殿的宫",
            "audio": "assets/audio/c_1f6723fec9.mp3"
          },
          {
            "char": "肯",
            "pinyin": "kěn",
            "phrase": "肯定",
            "prompt": "肯定的肯",
            "audio": "assets/audio/c_de563a2462.mp3"
          },
          {
            "char": "冒",
            "pinyin": "mào",
            "phrase": "冒险",
            "prompt": "冒险的冒",
            "audio": "assets/audio/c_0b94886639.mp3"
          },
          {
            "char": "式",
            "pinyin": "shì",
            "phrase": "方式",
            "prompt": "方式的式",
            "audio": "assets/audio/c_ddd0cc3f39.mp3"
          },
          {
            "char": "怜",
            "pinyin": "lián",
            "phrase": "可怜",
            "prompt": "可怜的怜",
            "audio": "assets/audio/c_80f10a88f2.mp3"
          }
        ]
      },
      {
        "id": "k12-W",
        "unit": "第四单元",
        "title": "第12课：在牛肚子里旅行（会写字）",
        "lessonTitle": "第12课：在牛肚子里旅行",
        "category": "会写字",
        "items": [
          {
            "char": "旅",
            "pinyin": "lǚ",
            "phrase": "旅行",
            "prompt": "旅行的旅",
            "audio": "assets/audio/c_7580d4b01e.mp3"
          },
          {
            "char": "另",
            "pinyin": "lìng",
            "phrase": "另外",
            "prompt": "另外的另",
            "audio": "assets/audio/c_b0b59958ae.mp3"
          },
          {
            "char": "睛",
            "pinyin": "jīng",
            "phrase": "眼睛",
            "prompt": "眼睛的睛",
            "audio": "assets/audio/c_29aa6abdab.mp3"
          },
          {
            "char": "及",
            "pinyin": "jí",
            "phrase": "及时",
            "prompt": "及时的及",
            "audio": "assets/audio/c_30fb7c06fe.mp3"
          },
          {
            "char": "卷",
            "pinyin": "juǎn",
            "phrase": "卷起",
            "prompt": "卷起的卷",
            "audio": "assets/audio/c_f14af3622c.mp3"
          },
          {
            "char": "救",
            "pinyin": "jiù",
            "phrase": "救命",
            "prompt": "救命的救",
            "audio": "assets/audio/c_326404c461.mp3"
          },
          {
            "char": "命",
            "pinyin": "mìng",
            "phrase": "生命",
            "prompt": "生命的命",
            "audio": "assets/audio/c_7ed3399d8c.mp3"
          },
          {
            "char": "尾",
            "pinyin": "wěi",
            "phrase": "尾巴",
            "prompt": "尾巴的尾",
            "audio": "assets/audio/c_e45bb7801b.mp3"
          },
          {
            "char": "齿",
            "pinyin": "chǐ",
            "phrase": "牙齿",
            "prompt": "牙齿的齿",
            "audio": "assets/audio/c_b412abe737.mp3"
          },
          {
            "char": "胃",
            "pinyin": "wèi",
            "phrase": "胃口",
            "prompt": "胃口的胃",
            "audio": "assets/audio/c_e424563a99.mp3"
          },
          {
            "char": "管",
            "pinyin": "guǎn",
            "phrase": "管理",
            "prompt": "管理的管",
            "audio": "assets/audio/c_cd1be43083.mp3"
          },
          {
            "char": "刚",
            "pinyin": "gāng",
            "phrase": "刚才",
            "prompt": "刚才的刚",
            "audio": "assets/audio/c_0b30106cff.mp3"
          },
          {
            "char": "咬",
            "pinyin": "yǎo",
            "phrase": "咬住",
            "prompt": "咬住的咬",
            "audio": "assets/audio/c_7cd3732771.mp3"
          }
        ]
      },
      {
        "id": "y4-W",
        "unit": "第四单元",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "申",
            "pinyin": "shēn",
            "phrase": "申请",
            "prompt": "申请的申",
            "audio": "assets/audio/c_fb41564dfe.mp3"
          },
          {
            "char": "介",
            "pinyin": "jiè",
            "phrase": "介绍",
            "prompt": "介绍的介",
            "audio": "assets/audio/c_aa68b7bf66.mp3"
          },
          {
            "char": "绍",
            "pinyin": "shào",
            "phrase": "介绍",
            "prompt": "介绍的绍",
            "audio": "assets/audio/c_f3ddab1647.mp3"
          },
          {
            "char": "宗",
            "pinyin": "zōng",
            "phrase": "宗旨",
            "prompt": "宗旨的宗",
            "audio": "assets/audio/c_90ed88b08c.mp3"
          },
          {
            "char": "旨",
            "pinyin": "zhǐ",
            "phrase": "宗旨",
            "prompt": "宗旨的旨",
            "audio": "assets/audio/c_4cba740a53.mp3"
          },
          {
            "char": "占",
            "pinyin": "zhàn",
            "phrase": "占领",
            "prompt": "占领的占",
            "audio": "assets/audio/c_31e36f11ef.mp3"
          },
          {
            "char": "乏",
            "pinyin": "fá",
            "phrase": "缺乏",
            "prompt": "缺乏的乏",
            "audio": "assets/audio/c_ee7a883bed.mp3"
          }
        ]
      },
      {
        "id": "k14-W",
        "unit": "第五单元",
        "title": "第14课：搭船的鸟（会写字）",
        "lessonTitle": "第14课：搭船的鸟",
        "category": "会写字",
        "items": [
          {
            "char": "搭",
            "pinyin": "dā",
            "phrase": "搭车",
            "prompt": "搭车的搭",
            "audio": "assets/audio/c_c82fd57844.mp3"
          },
          {
            "char": "亲",
            "pinyin": "qīn",
            "phrase": "亲人",
            "prompt": "亲人的亲",
            "audio": "assets/audio/c_af26d1f696.mp3"
          },
          {
            "char": "祖",
            "pinyin": "zǔ",
            "phrase": "祖国",
            "prompt": "祖国的祖",
            "audio": "assets/audio/c_aa5c8e72aa.mp3"
          },
          {
            "char": "披",
            "pinyin": "pī",
            "phrase": "披风",
            "prompt": "披风的披",
            "audio": "assets/audio/c_7d32efa34b.mp3"
          },
          {
            "char": "摇",
            "pinyin": "yáo",
            "phrase": "摇摆",
            "prompt": "摇摆的摇",
            "audio": "assets/audio/c_39598cd2ab.mp3"
          },
          {
            "char": "停",
            "pinyin": "tíng",
            "phrase": "停止",
            "prompt": "停止的停",
            "audio": "assets/audio/c_f8d1f1330d.mp3"
          },
          {
            "char": "羽",
            "pinyin": "yǔ",
            "phrase": "羽毛",
            "prompt": "羽毛的羽",
            "audio": "assets/audio/c_6c2e075595.mp3"
          },
          {
            "char": "翠",
            "pinyin": "cuì",
            "phrase": "翠绿",
            "prompt": "翠绿的翠",
            "audio": "assets/audio/c_4a839ac487.mp3"
          },
          {
            "char": "蓝",
            "pinyin": "lán",
            "phrase": "蓝色",
            "prompt": "蓝色的蓝",
            "audio": "assets/audio/c_c8972d4b60.mp3"
          },
          {
            "char": "静",
            "pinyin": "jìng",
            "phrase": "安静",
            "prompt": "安静的静",
            "audio": "assets/audio/c_9b6bab6fa7.mp3"
          },
          {
            "char": "悄",
            "pinyin": "qiāo",
            "phrase": "静悄悄",
            "prompt": "静悄悄的悄",
            "audio": "assets/audio/c_567fca6c27.mp3"
          },
          {
            "char": "吞",
            "pinyin": "tūn",
            "phrase": "吞下",
            "prompt": "吞下的吞",
            "audio": "assets/audio/c_e61a9fa9c8.mp3"
          },
          {
            "char": "捕",
            "pinyin": "bǔ",
            "phrase": "捕捉",
            "prompt": "捕捉的捕",
            "audio": "assets/audio/c_73736c65c2.mp3"
          }
        ]
      },
      {
        "id": "k15-W",
        "unit": "第五单元",
        "title": "第15课：金色的草地（会写字）",
        "lessonTitle": "第15课：金色的草地",
        "category": "会写字",
        "items": [
          {
            "char": "蒲",
            "pinyin": "pú",
            "phrase": "蒲公英",
            "prompt": "蒲公英的蒲",
            "audio": "assets/audio/c_a4fe746a35.mp3"
          },
          {
            "char": "英",
            "pinyin": "yīng",
            "phrase": "英雄",
            "prompt": "英雄的英",
            "audio": "assets/audio/c_8f8a7ef7ed.mp3"
          },
          {
            "char": "盛",
            "pinyin": "shèng",
            "phrase": "盛开",
            "prompt": "盛开的盛",
            "audio": "assets/audio/c_5a63ad4691.mp3"
          },
          {
            "char": "耍",
            "pinyin": "shuǎ",
            "phrase": "玩耍",
            "prompt": "玩耍的耍",
            "audio": "assets/audio/c_89e30522c0.mp3"
          },
          {
            "char": "使",
            "pinyin": "shǐ",
            "phrase": "使用",
            "prompt": "使用的使",
            "audio": "assets/audio/c_8abb2315ab.mp3"
          },
          {
            "char": "劲",
            "pinyin": "jìn",
            "phrase": "使劲",
            "prompt": "使劲的劲",
            "audio": "assets/audio/c_0de20f6908.mp3"
          },
          {
            "char": "脸",
            "pinyin": "liǎn",
            "phrase": "笑脸",
            "prompt": "笑脸的脸",
            "audio": "assets/audio/c_fb5db78063.mp3"
          },
          {
            "char": "欠",
            "pinyin": "qiàn",
            "phrase": "哈欠",
            "prompt": "哈欠的欠",
            "audio": "assets/audio/c_5e6e8ee4c9.mp3"
          },
          {
            "char": "朝",
            "pinyin": "cháo",
            "phrase": "朝向",
            "prompt": "朝向的朝",
            "audio": "assets/audio/c_b8801a6a15.mp3"
          },
          {
            "char": "钓",
            "pinyin": "diào",
            "phrase": "钓鱼",
            "prompt": "钓鱼的钓",
            "audio": "assets/audio/c_e83166155f.mp3"
          },
          {
            "char": "察",
            "pinyin": "chá",
            "phrase": "观察",
            "prompt": "观察的察",
            "audio": "assets/audio/c_74887769b1.mp3"
          },
          {
            "char": "拢",
            "pinyin": "lǒng",
            "phrase": "合拢",
            "prompt": "合拢的拢",
            "audio": "assets/audio/c_18a076ecf5.mp3"
          },
          {
            "char": "喜",
            "pinyin": "xǐ",
            "phrase": "喜欢",
            "prompt": "喜欢的喜",
            "audio": "assets/audio/c_6439368b91.mp3"
          }
        ]
      },
      {
        "id": "k16-W",
        "unit": "第六单元",
        "title": "第16课：富饶的西沙群岛（会写字）",
        "lessonTitle": "第16课：富饶的西沙群岛",
        "category": "会写字",
        "items": [
          {
            "char": "景",
            "pinyin": "jǐng",
            "phrase": "风景",
            "prompt": "风景的景",
            "audio": "assets/audio/c_aba7b53ee6.mp3"
          },
          {
            "char": "优",
            "pinyin": "yōu",
            "phrase": "优点",
            "prompt": "优点的优",
            "audio": "assets/audio/c_90dd3f559d.mp3"
          },
          {
            "char": "淡",
            "pinyin": "dàn",
            "phrase": "淡青",
            "prompt": "淡青的淡",
            "audio": "assets/audio/c_ab9229f2dd.mp3"
          },
          {
            "char": "浅",
            "pinyin": "qiǎn",
            "phrase": "深浅",
            "prompt": "深浅的浅",
            "audio": "assets/audio/c_fb598a5c2a.mp3"
          },
          {
            "char": "底",
            "pinyin": "dǐ",
            "phrase": "海底",
            "prompt": "海底的底",
            "audio": "assets/audio/c_630e401f6a.mp3"
          },
          {
            "char": "岩",
            "pinyin": "yán",
            "phrase": "岩石",
            "prompt": "岩石的岩",
            "audio": "assets/audio/c_947cf24211.mp3"
          },
          {
            "char": "鹿",
            "pinyin": "lù",
            "phrase": "小鹿",
            "prompt": "小鹿的鹿",
            "audio": "assets/audio/c_e7ff1b4a2c.mp3"
          },
          {
            "char": "划",
            "pinyin": "huá",
            "phrase": "划船",
            "prompt": "划船的划",
            "audio": "assets/audio/c_418868378f.mp3"
          },
          {
            "char": "布",
            "pinyin": "bù",
            "phrase": "花布",
            "prompt": "花布的布",
            "audio": "assets/audio/c_82faecb42d.mp3"
          },
          {
            "char": "茂",
            "pinyin": "mào",
            "phrase": "茂密",
            "prompt": "茂密的茂",
            "audio": "assets/audio/c_fed25faec1.mp3"
          },
          {
            "char": "密",
            "pinyin": "mì",
            "phrase": "茂密",
            "prompt": "茂密的密",
            "audio": "assets/audio/c_fc48e06555.mp3"
          },
          {
            "char": "厚",
            "pinyin": "hòu",
            "phrase": "厚实",
            "prompt": "厚实的厚",
            "audio": "assets/audio/c_5334ad973b.mp3"
          },
          {
            "char": "料",
            "pinyin": "liào",
            "phrase": "材料",
            "prompt": "材料的料",
            "audio": "assets/audio/c_725d900853.mp3"
          }
        ]
      },
      {
        "id": "k17-W",
        "unit": "第六单元",
        "title": "第17课：海滨小城（会写字）",
        "lessonTitle": "第17课：海滨小城",
        "category": "会写字",
        "items": [
          {
            "char": "滨",
            "pinyin": "bīn",
            "phrase": "海滨",
            "prompt": "海滨的滨",
            "audio": "assets/audio/c_71fa34b6ca.mp3"
          },
          {
            "char": "棕",
            "pinyin": "zōng",
            "phrase": "棕色",
            "prompt": "棕色的棕",
            "audio": "assets/audio/c_62761da9ca.mp3"
          },
          {
            "char": "帆",
            "pinyin": "fān",
            "phrase": "帆船",
            "prompt": "帆船的帆",
            "audio": "assets/audio/c_06302b00e6.mp3"
          },
          {
            "char": "灰",
            "pinyin": "huī",
            "phrase": "灰色",
            "prompt": "灰色的灰",
            "audio": "assets/audio/c_2d56f4cdec.mp3"
          },
          {
            "char": "跟",
            "pinyin": "gēn",
            "phrase": "跟着",
            "prompt": "跟着的跟",
            "audio": "assets/audio/c_580ff3315c.mp3"
          },
          {
            "char": "渔",
            "pinyin": "yú",
            "phrase": "渔民",
            "prompt": "渔民的渔",
            "audio": "assets/audio/c_7b56af4679.mp3"
          },
          {
            "char": "壳",
            "pinyin": "ké",
            "phrase": "贝壳",
            "prompt": "贝壳的壳",
            "audio": "assets/audio/c_0f014be70a.mp3"
          },
          {
            "char": "睬",
            "pinyin": "cǎi",
            "phrase": "理睬",
            "prompt": "理睬的睬",
            "audio": "assets/audio/c_35208f7afe.mp3"
          },
          {
            "char": "院",
            "pinyin": "yuàn",
            "phrase": "院子",
            "prompt": "院子的院",
            "audio": "assets/audio/c_389090042d.mp3"
          },
          {
            "char": "透",
            "pinyin": "tòu",
            "phrase": "透明",
            "prompt": "透明的透",
            "audio": "assets/audio/c_22fa4934cd.mp3"
          },
          {
            "char": "除",
            "pinyin": "chú",
            "phrase": "除了",
            "prompt": "除了的除",
            "audio": "assets/audio/c_14d49e80f4.mp3"
          },
          {
            "char": "踩",
            "pinyin": "cǎi",
            "phrase": "踩到",
            "prompt": "踩到的踩",
            "audio": "assets/audio/c_d1d8c88347.mp3"
          }
        ]
      },
      {
        "id": "k18-W",
        "unit": "第六单元",
        "title": "第18课：美丽的小兴安岭（会写字）",
        "lessonTitle": "第18课：美丽的小兴安岭",
        "category": "会写字",
        "items": [
          {
            "char": "抽",
            "pinyin": "chōu",
            "phrase": "抽芽",
            "prompt": "抽芽的抽",
            "audio": "assets/audio/c_b45f4dcbb4.mp3"
          },
          {
            "char": "封",
            "pinyin": "fēng",
            "phrase": "信封",
            "prompt": "信封的封",
            "audio": "assets/audio/c_49e945099d.mp3"
          },
          {
            "char": "严",
            "pinyin": "yán",
            "phrase": "严寒",
            "prompt": "严寒的严",
            "audio": "assets/audio/c_c201d7f745.mp3"
          },
          {
            "char": "挡",
            "pinyin": "dǎng",
            "phrase": "挡住",
            "prompt": "挡住的挡",
            "audio": "assets/audio/c_c59e951b61.mp3"
          },
          {
            "char": "坛",
            "pinyin": "tán",
            "phrase": "花坛",
            "prompt": "花坛的坛",
            "audio": "assets/audio/c_f10f6968cb.mp3"
          },
          {
            "char": "显",
            "pinyin": "xiǎn",
            "phrase": "明显",
            "prompt": "明显的显",
            "audio": "assets/audio/c_79d78c0477.mp3"
          },
          {
            "char": "苍",
            "pinyin": "cāng",
            "phrase": "苍白",
            "prompt": "苍白的苍",
            "audio": "assets/audio/c_baa576a95b.mp3"
          },
          {
            "char": "药",
            "pinyin": "yào",
            "phrase": "草药",
            "prompt": "草药的药",
            "audio": "assets/audio/c_33240b7747.mp3"
          },
          {
            "char": "材",
            "pinyin": "cái",
            "phrase": "木材",
            "prompt": "木材的材",
            "audio": "assets/audio/c_23fac2b974.mp3"
          },
          {
            "char": "软",
            "pinyin": "ruǎn",
            "phrase": "柔软",
            "prompt": "柔软的软",
            "audio": "assets/audio/c_963cf93470.mp3"
          },
          {
            "char": "刮",
            "pinyin": "guā",
            "phrase": "刮风",
            "prompt": "刮风的刮",
            "audio": "assets/audio/c_ef0ee339de.mp3"
          },
          {
            "char": "捉",
            "pinyin": "zhuō",
            "phrase": "捉虫",
            "prompt": "捉虫的捉",
            "audio": "assets/audio/c_600ac62697.mp3"
          }
        ]
      },
      {
        "id": "k20-W",
        "unit": "第七单元",
        "title": "第20课：古诗三首（会写字）",
        "lessonTitle": "第20课：古诗三首",
        "category": "会写字",
        "items": [
          {
            "char": "返",
            "pinyin": "fǎn",
            "phrase": "返回",
            "prompt": "返回的返",
            "audio": "assets/audio/c_1e2d06bdbf.mp3"
          },
          {
            "char": "望",
            "pinyin": "wàng",
            "phrase": "望远",
            "prompt": "望远的望",
            "audio": "assets/audio/c_df4dd0dce1.mp3"
          },
          {
            "char": "断",
            "pinyin": "duàn",
            "phrase": "断开",
            "prompt": "断开的断",
            "audio": "assets/audio/c_59975828e4.mp3"
          },
          {
            "char": "楚",
            "pinyin": "chǔ",
            "phrase": "清楚",
            "prompt": "清楚的楚",
            "audio": "assets/audio/c_c6bd75c3f5.mp3"
          },
          {
            "char": "至",
            "pinyin": "zhì",
            "phrase": "至少",
            "prompt": "至少的至",
            "audio": "assets/audio/c_57125e458e.mp3"
          },
          {
            "char": "岸",
            "pinyin": "àn",
            "phrase": "河岸",
            "prompt": "河岸的岸",
            "audio": "assets/audio/c_0c6e5ce50d.mp3"
          },
          {
            "char": "孤",
            "pinyin": "gū",
            "phrase": "孤单",
            "prompt": "孤单的孤",
            "audio": "assets/audio/c_bae81868b3.mp3"
          },
          {
            "char": "饮",
            "pinyin": "yǐn",
            "phrase": "饮料",
            "prompt": "饮料的饮",
            "audio": "assets/audio/c_165d97b102.mp3"
          },
          {
            "char": "亦",
            "pinyin": "yì",
            "phrase": "亦然",
            "prompt": "亦然的亦",
            "audio": "assets/audio/c_470849ad38.mp3"
          },
          {
            "char": "欲",
            "pinyin": "yù",
            "phrase": "食欲",
            "prompt": "食欲的欲",
            "audio": "assets/audio/c_3657b0c9a0.mp3"
          },
          {
            "char": "抹",
            "pinyin": "mǒ",
            "phrase": "涂抹",
            "prompt": "涂抹的抹",
            "audio": "assets/audio/c_0abc22e21d.mp3"
          },
          {
            "char": "宜",
            "pinyin": "yí",
            "phrase": "便宜",
            "prompt": "便宜的宜",
            "audio": "assets/audio/c_c790f63c4f.mp3"
          }
        ]
      },
      {
        "id": "k21-W",
        "unit": "第七单元",
        "title": "第21课：大自然的声音（会写字）",
        "lessonTitle": "第21课：大自然的声音",
        "category": "会写字",
        "items": [
          {
            "char": "妙",
            "pinyin": "miào",
            "phrase": "奇妙",
            "prompt": "奇妙的妙",
            "audio": "assets/audio/c_c94e254623.mp3"
          },
          {
            "char": "奏",
            "pinyin": "zòu",
            "phrase": "演奏",
            "prompt": "演奏的奏",
            "audio": "assets/audio/c_c6579993b4.mp3"
          },
          {
            "char": "琴",
            "pinyin": "qín",
            "phrase": "钢琴",
            "prompt": "钢琴的琴",
            "audio": "assets/audio/c_6163019d26.mp3"
          },
          {
            "char": "柔",
            "pinyin": "róu",
            "phrase": "温柔",
            "prompt": "温柔的柔",
            "audio": "assets/audio/c_2601b3bf70.mp3"
          },
          {
            "char": "感",
            "pinyin": "gǎn",
            "phrase": "感谢",
            "prompt": "感谢的感",
            "audio": "assets/audio/c_5659ae2bdb.mp3"
          },
          {
            "char": "充",
            "pinyin": "chōng",
            "phrase": "充满",
            "prompt": "充满的充",
            "audio": "assets/audio/c_eb8079c545.mp3"
          },
          {
            "char": "威",
            "pinyin": "wēi",
            "phrase": "威风",
            "prompt": "威风的威",
            "audio": "assets/audio/c_4f480030cf.mp3"
          },
          {
            "char": "器",
            "pinyin": "qì",
            "phrase": "乐器",
            "prompt": "乐器的器",
            "audio": "assets/audio/c_e01ca14549.mp3"
          },
          {
            "char": "汇",
            "pinyin": "huì",
            "phrase": "汇报",
            "prompt": "汇报的汇",
            "audio": "assets/audio/c_7c12d713e0.mp3"
          },
          {
            "char": "鸣",
            "pinyin": "míng",
            "phrase": "鸣叫",
            "prompt": "鸣叫的鸣",
            "audio": "assets/audio/c_a79af576c4.mp3"
          },
          {
            "char": "塘",
            "pinyin": "táng",
            "phrase": "池塘",
            "prompt": "池塘的塘",
            "audio": "assets/audio/c_b06997377f.mp3"
          }
        ]
      },
      {
        "id": "k22-W",
        "unit": "第七单元",
        "title": "第22课：读不完的大书（会写字）",
        "lessonTitle": "第22课：读不完的大书",
        "category": "会写字",
        "items": [
          {
            "char": "虾",
            "pinyin": "xiā",
            "phrase": "小虾",
            "prompt": "小虾的虾",
            "audio": "assets/audio/c_26669bd328.mp3"
          },
          {
            "char": "昆",
            "pinyin": "kūn",
            "phrase": "昆虫",
            "prompt": "昆虫的昆",
            "audio": "assets/audio/c_9e84989aab.mp3"
          },
          {
            "char": "仅",
            "pinyin": "jǐn",
            "phrase": "不仅",
            "prompt": "不仅的仅",
            "audio": "assets/audio/c_9c2768dc5c.mp3"
          },
          {
            "char": "序",
            "pinyin": "xù",
            "phrase": "顺序",
            "prompt": "顺序的序",
            "audio": "assets/audio/c_19a489262a.mp3"
          },
          {
            "char": "荣",
            "pinyin": "róng",
            "phrase": "光荣",
            "prompt": "光荣的荣",
            "audio": "assets/audio/c_624b8f3a63.mp3"
          },
          {
            "char": "枯",
            "pinyin": "kū",
            "phrase": "枯草",
            "prompt": "枯草的枯",
            "audio": "assets/audio/c_f56cbf27d2.mp3"
          },
          {
            "char": "姿",
            "pinyin": "zī",
            "phrase": "姿态",
            "prompt": "姿态的姿",
            "audio": "assets/audio/c_f555a30c5e.mp3"
          },
          {
            "char": "态",
            "pinyin": "tài",
            "phrase": "态度",
            "prompt": "态度的态",
            "audio": "assets/audio/c_e2fce46b04.mp3"
          },
          {
            "char": "刺",
            "pinyin": "cì",
            "phrase": "刺猬",
            "prompt": "刺猬的刺",
            "audio": "assets/audio/c_a992c961c7.mp3"
          },
          {
            "char": "梨",
            "pinyin": "lí",
            "phrase": "梨子",
            "prompt": "梨子的梨",
            "audio": "assets/audio/c_f2956db606.mp3"
          },
          {
            "char": "部",
            "pinyin": "bù",
            "phrase": "全部",
            "prompt": "全部的部",
            "audio": "assets/audio/c_f97a75086b.mp3"
          },
          {
            "char": "奥",
            "pinyin": "ào",
            "phrase": "奥秘",
            "prompt": "奥秘的奥",
            "audio": "assets/audio/c_be0c543b1c.mp3"
          },
          {
            "char": "秘",
            "pinyin": "mì",
            "phrase": "秘密",
            "prompt": "秘密的秘",
            "audio": "assets/audio/c_d10bd760b8.mp3"
          }
        ]
      },
      {
        "id": "y7-W",
        "unit": "第七单元",
        "title": "语文园地七（会写字）",
        "lessonTitle": "语文园地七",
        "category": "会写字",
        "items": [
          {
            "char": "螺",
            "pinyin": "luó",
            "phrase": "田螺",
            "prompt": "田螺的螺",
            "audio": "assets/audio/c_7d0e04d55d.mp3"
          },
          {
            "char": "螃",
            "pinyin": "páng",
            "phrase": "螃蟹",
            "prompt": "螃蟹的螃",
            "audio": "assets/audio/c_49022c089b.mp3"
          },
          {
            "char": "蟹",
            "pinyin": "xiè",
            "phrase": "螃蟹",
            "prompt": "螃蟹的蟹",
            "audio": "assets/audio/c_31ec751295.mp3"
          },
          {
            "char": "鲤",
            "pinyin": "lǐ",
            "phrase": "鲤鱼",
            "prompt": "鲤鱼的鲤",
            "audio": "assets/audio/c_0a68039c10.mp3"
          },
          {
            "char": "鲫",
            "pinyin": "jì",
            "phrase": "鲫鱼",
            "prompt": "鲫鱼的鲫",
            "audio": "assets/audio/c_6040a777fd.mp3"
          },
          {
            "char": "鲨",
            "pinyin": "shā",
            "phrase": "鲨鱼",
            "prompt": "鲨鱼的鲨",
            "audio": "assets/audio/c_8c03495d05.mp3"
          }
        ]
      },
      {
        "id": "k23-W",
        "unit": "第八单元",
        "title": "第23课：司马光（会写字）",
        "lessonTitle": "第23课：司马光",
        "category": "会写字",
        "items": [
          {
            "char": "司",
            "pinyin": "sī",
            "phrase": "司机",
            "prompt": "司机的司",
            "audio": "assets/audio/c_8c007157c7.mp3"
          },
          {
            "char": "登",
            "pinyin": "dēng",
            "phrase": "登山",
            "prompt": "登山的登",
            "audio": "assets/audio/c_f01a04aebb.mp3"
          },
          {
            "char": "跌",
            "pinyin": "diē",
            "phrase": "跌倒",
            "prompt": "跌倒的跌",
            "audio": "assets/audio/c_f0fb62845d.mp3"
          },
          {
            "char": "皆",
            "pinyin": "jiē",
            "phrase": "皆大欢喜",
            "prompt": "皆大欢喜的皆",
            "audio": "assets/audio/c_14263d6c48.mp3"
          },
          {
            "char": "弃",
            "pinyin": "qì",
            "phrase": "放弃",
            "prompt": "放弃的弃",
            "audio": "assets/audio/c_eb4cb3a1af.mp3"
          },
          {
            "char": "持",
            "pinyin": "chí",
            "phrase": "坚持",
            "prompt": "坚持的持",
            "audio": "assets/audio/c_3ffc1c1e5d.mp3"
          },
          {
            "char": "击",
            "pinyin": "jī",
            "phrase": "打击",
            "prompt": "打击的击",
            "audio": "assets/audio/c_bb2ed7dec7.mp3"
          }
        ]
      },
      {
        "id": "k24-W",
        "unit": "第八单元",
        "title": "第24课：一定要争气（会写字）",
        "lessonTitle": "第24课：一定要争气",
        "category": "会写字",
        "items": [
          {
            "char": "念",
            "pinyin": "niàn",
            "phrase": "思念",
            "prompt": "思念的念",
            "audio": "assets/audio/c_0fbd98a917.mp3"
          },
          {
            "char": "差",
            "pinyin": "chà",
            "phrase": "差一点",
            "prompt": "差一点的差",
            "audio": "assets/audio/c_632f7c6c1f.mp3"
          },
          {
            "char": "考",
            "pinyin": "kǎo",
            "phrase": "考试",
            "prompt": "考试的考",
            "audio": "assets/audio/c_c6ba58bd96.mp3"
          },
          {
            "char": "试",
            "pinyin": "shì",
            "phrase": "考试",
            "prompt": "考试的试",
            "audio": "assets/audio/c_704044e675.mp3"
          },
          {
            "char": "均",
            "pinyin": "jūn",
            "phrase": "平均",
            "prompt": "平均的均",
            "audio": "assets/audio/c_9a40295d82.mp3"
          },
          {
            "char": "退",
            "pinyin": "tuì",
            "phrase": "后退",
            "prompt": "后退的退",
            "audio": "assets/audio/c_87a5304675.mp3"
          },
          {
            "char": "努",
            "pinyin": "nǔ",
            "phrase": "努力",
            "prompt": "努力的努",
            "audio": "assets/audio/c_0c4eb05cd6.mp3"
          },
          {
            "char": "单",
            "pinyin": "dān",
            "phrase": "简单",
            "prompt": "简单的单",
            "audio": "assets/audio/c_d0fe680bda.mp3"
          },
          {
            "char": "留",
            "pinyin": "liú",
            "phrase": "留下",
            "prompt": "留下的留",
            "audio": "assets/audio/c_1c599f809d.mp3"
          },
          {
            "char": "度",
            "pinyin": "dù",
            "phrase": "温度",
            "prompt": "温度的度",
            "audio": "assets/audio/c_c8c95943c2.mp3"
          },
          {
            "char": "奋",
            "pinyin": "fèn",
            "phrase": "奋斗",
            "prompt": "奋斗的奋",
            "audio": "assets/audio/c_d8f82896db.mp3"
          }
        ]
      },
      {
        "id": "k25-W",
        "unit": "第八单元",
        "title": "第25课：手术台就是阵地（会写字）",
        "lessonTitle": "第25课：手术台就是阵地",
        "category": "会写字",
        "items": [
          {
            "char": "棒",
            "pinyin": "bàng",
            "phrase": "真棒",
            "prompt": "真棒的棒",
            "audio": "assets/audio/c_35c7c829ec.mp3"
          },
          {
            "char": "伤",
            "pinyin": "shāng",
            "phrase": "受伤",
            "prompt": "受伤的伤",
            "audio": "assets/audio/c_32b44f87fb.mp3"
          },
          {
            "char": "陆",
            "pinyin": "lù",
            "phrase": "陆地",
            "prompt": "陆地的陆",
            "audio": "assets/audio/c_dc1f2a0981.mp3"
          },
          {
            "char": "血",
            "pinyin": "xuè",
            "phrase": "血液",
            "prompt": "血液的血",
            "audio": "assets/audio/c_8ae7f42887.mp3"
          },
          {
            "char": "取",
            "pinyin": "qǔ",
            "phrase": "争取",
            "prompt": "争取的取",
            "audio": "assets/audio/c_ad85f3dd8b.mp3"
          },
          {
            "char": "盘",
            "pinyin": "pán",
            "phrase": "盘子",
            "prompt": "盘子的盘",
            "audio": "assets/audio/c_8c9ab39485.mp3"
          },
          {
            "char": "匆",
            "pinyin": "cōng",
            "phrase": "匆忙",
            "prompt": "匆忙的匆",
            "audio": "assets/audio/c_0787387134.mp3"
          },
          {
            "char": "医",
            "pinyin": "yī",
            "phrase": "医生",
            "prompt": "医生的医",
            "audio": "assets/audio/c_0e346a22a1.mp3"
          },
          {
            "char": "迅",
            "pinyin": "xùn",
            "phrase": "迅速",
            "prompt": "迅速的迅",
            "audio": "assets/audio/c_56f85f3d41.mp3"
          },
          {
            "char": "速",
            "pinyin": "sù",
            "phrase": "速度",
            "prompt": "速度的速",
            "audio": "assets/audio/c_67f28a1992.mp3"
          },
          {
            "char": "夺",
            "pinyin": "duó",
            "phrase": "夺取",
            "prompt": "夺取的夺",
            "audio": "assets/audio/c_346c7f37d7.mp3"
          },
          {
            "char": "秒",
            "pinyin": "miǎo",
            "phrase": "秒针",
            "prompt": "秒针的秒",
            "audio": "assets/audio/c_9f8aa2be9e.mp3"
          }
        ]
      },
      {
        "id": "y8-W",
        "unit": "第八单元",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "睁",
            "pinyin": "zhēng",
            "phrase": "睁眼",
            "prompt": "睁眼的睁",
            "audio": "assets/audio/c_7210132065.mp3"
          },
          {
            "char": "眨",
            "pinyin": "zhǎ",
            "phrase": "眨眼",
            "prompt": "眨眼的眨",
            "audio": "assets/audio/c_2d1bfe2680.mp3"
          },
          {
            "char": "瞪",
            "pinyin": "dèng",
            "phrase": "瞪眼",
            "prompt": "瞪眼的瞪",
            "audio": "assets/audio/c_da72ec7f40.mp3"
          },
          {
            "char": "瞅",
            "pinyin": "chǒu",
            "phrase": "瞅见",
            "prompt": "瞅见的瞅",
            "audio": "assets/audio/c_0cef38ae43.mp3"
          },
          {
            "char": "怒",
            "pinyin": "nù",
            "phrase": "发怒",
            "prompt": "发怒的怒",
            "audio": "assets/audio/c_7917b7f6f4.mp3"
          },
          {
            "char": "眶",
            "pinyin": "kuàng",
            "phrase": "眼眶",
            "prompt": "眼眶的眶",
            "audio": "assets/audio/c_5efef0e6de.mp3"
          },
          {
            "char": "呆",
            "pinyin": "dāi",
            "phrase": "发呆",
            "prompt": "发呆的呆",
            "audio": "assets/audio/c_b06220a63b.mp3"
          },
          {
            "char": "睹",
            "pinyin": "dǔ",
            "phrase": "目睹",
            "prompt": "目睹的睹",
            "audio": "assets/audio/c_578ea2d395.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g3x",
    "label": "三年级下册",
    "edition": "统编版（2026春修订版）",
    "status": "verified",
    "writingCount": 250,
    "recognitionCount": 0,
    "lessonCount": 25,
    "charTypeSummary": "写字表 250 字（25 课/园地）",
    "source": "国家中小学智慧教育平台 2022课标修订版教材附录（AI辅助转录，待人工抽检复核；组词独立编写）",
    "editionNote": "根据2022年版课标修订（2026春新版，ISBN 978-7-107-40597-6）；写字表全部 250 字，含《石蜂》《会摇尾巴的狼》《暴风雨来临之前》。",
    "lessons": [
      {
        "id": "k1-W",
        "unit": "第一单元",
        "title": "第1课：古诗三首（会写字）",
        "lessonTitle": "第1课：古诗三首",
        "category": "会写字",
        "items": [
          {
            "char": "融",
            "pinyin": "róng",
            "phrase": "融化",
            "prompt": "融化的融",
            "audio": "assets/audio/c_d42fa82d08.mp3"
          },
          {
            "char": "燕",
            "pinyin": "yàn",
            "phrase": "燕子",
            "prompt": "燕子的燕",
            "audio": "assets/audio/c_c2b5ad5eaf.mp3"
          },
          {
            "char": "鸳",
            "pinyin": "yuān",
            "phrase": "鸳鸯",
            "prompt": "鸳鸯的鸳",
            "audio": "assets/audio/c_3d2fe9ee35.mp3"
          },
          {
            "char": "鸯",
            "pinyin": "yāng",
            "phrase": "鸳鸯",
            "prompt": "鸳鸯的鸯",
            "audio": "assets/audio/c_ba83b8d0f4.mp3"
          },
          {
            "char": "惠",
            "pinyin": "huì",
            "phrase": "优惠",
            "prompt": "优惠的惠",
            "audio": "assets/audio/c_d82fd25142.mp3"
          },
          {
            "char": "崇",
            "pinyin": "chóng",
            "phrase": "崇拜",
            "prompt": "崇拜的崇",
            "audio": "assets/audio/c_800b015715.mp3"
          },
          {
            "char": "芽",
            "pinyin": "yá",
            "phrase": "发芽",
            "prompt": "发芽的芽",
            "audio": "assets/audio/c_f48ed39876.mp3"
          },
          {
            "char": "梅",
            "pinyin": "méi",
            "phrase": "梅花",
            "prompt": "梅花的梅",
            "audio": "assets/audio/c_5b7a35fbeb.mp3"
          },
          {
            "char": "泛",
            "pinyin": "fàn",
            "phrase": "广泛",
            "prompt": "广泛的泛",
            "audio": "assets/audio/c_0b91bf282f.mp3"
          },
          {
            "char": "减",
            "pinyin": "jiǎn",
            "phrase": "减法",
            "prompt": "减法的减",
            "audio": "assets/audio/c_333deb3c2a.mp3"
          }
        ]
      },
      {
        "id": "k2-W",
        "unit": "第一单元",
        "title": "第2课：燕子（会写字）",
        "lessonTitle": "第2课：燕子",
        "category": "会写字",
        "items": [
          {
            "char": "凑",
            "pinyin": "còu",
            "phrase": "凑数",
            "prompt": "凑数的凑",
            "audio": "assets/audio/c_ab6e8d3282.mp3"
          },
          {
            "char": "泼",
            "pinyin": "pō",
            "phrase": "泼水",
            "prompt": "泼水的泼",
            "audio": "assets/audio/c_bcda41dd9b.mp3"
          },
          {
            "char": "集",
            "pinyin": "jí",
            "phrase": "集中",
            "prompt": "集中的集",
            "audio": "assets/audio/c_7986c7ed3b.mp3"
          },
          {
            "char": "偶",
            "pinyin": "ǒu",
            "phrase": "偶然",
            "prompt": "偶然的偶",
            "audio": "assets/audio/c_32a403c346.mp3"
          },
          {
            "char": "尔",
            "pinyin": "ěr",
            "phrase": "偶尔",
            "prompt": "偶尔的尔",
            "audio": "assets/audio/c_39dc5360e7.mp3"
          },
          {
            "char": "沾",
            "pinyin": "zhān",
            "phrase": "沾水",
            "prompt": "沾水的沾",
            "audio": "assets/audio/c_7cac770c61.mp3"
          },
          {
            "char": "闲",
            "pinyin": "xián",
            "phrase": "清闲",
            "prompt": "清闲的闲",
            "audio": "assets/audio/c_bc9a15e067.mp3"
          },
          {
            "char": "纤",
            "pinyin": "xiān",
            "phrase": "纤细",
            "prompt": "纤细的纤",
            "audio": "assets/audio/c_bf86cd1f9d.mp3"
          },
          {
            "char": "杆",
            "pinyin": "gān",
            "phrase": "电线杆",
            "prompt": "电线杆的杆",
            "audio": "assets/audio/c_f946fc6c02.mp3"
          }
        ]
      },
      {
        "id": "k3-W",
        "unit": "第一单元",
        "title": "第3课：荷花（会写字）",
        "lessonTitle": "第3课：荷花",
        "category": "会写字",
        "items": [
          {
            "char": "荷",
            "pinyin": "hé",
            "phrase": "荷花",
            "prompt": "荷花的荷",
            "audio": "assets/audio/c_c3cb9353e1.mp3"
          },
          {
            "char": "紧",
            "pinyin": "jǐn",
            "phrase": "紧张",
            "prompt": "紧张的紧",
            "audio": "assets/audio/c_be81b9e9f1.mp3"
          },
          {
            "char": "挨",
            "pinyin": "āi",
            "phrase": "挨着",
            "prompt": "挨着的挨",
            "audio": "assets/audio/c_3c4ed3ac03.mp3"
          },
          {
            "char": "蓬",
            "pinyin": "péng",
            "phrase": "莲蓬",
            "prompt": "莲蓬的蓬",
            "audio": "assets/audio/c_86a0882547.mp3"
          },
          {
            "char": "胀",
            "pinyin": "zhàng",
            "phrase": "发胀",
            "prompt": "发胀的胀",
            "audio": "assets/audio/c_0c46253235.mp3"
          },
          {
            "char": "裂",
            "pinyin": "liè",
            "phrase": "裂开",
            "prompt": "裂开的裂",
            "audio": "assets/audio/c_360b799ff3.mp3"
          },
          {
            "char": "势",
            "pinyin": "shì",
            "phrase": "姿势",
            "prompt": "姿势的势",
            "audio": "assets/audio/c_e7243dd2d1.mp3"
          },
          {
            "char": "微",
            "pinyin": "wēi",
            "phrase": "微笑",
            "prompt": "微笑的微",
            "audio": "assets/audio/c_c79695e730.mp3"
          },
          {
            "char": "记",
            "pinyin": "jì",
            "phrase": "记住",
            "prompt": "记住的记",
            "audio": "assets/audio/c_7663012397.mp3"
          }
        ]
      },
      {
        "id": "y1-W",
        "unit": "第一单元",
        "title": "语文园地一（会写字）",
        "lessonTitle": "语文园地一",
        "category": "会写字",
        "items": [
          {
            "char": "匕",
            "pinyin": "bǐ",
            "phrase": "匕首",
            "prompt": "匕首的匕",
            "audio": "assets/audio/c_a585dea2c4.mp3"
          },
          {
            "char": "忆",
            "pinyin": "yì",
            "phrase": "回忆",
            "prompt": "回忆的忆",
            "audio": "assets/audio/c_d2622d6c6b.mp3"
          },
          {
            "char": "艺",
            "pinyin": "yì",
            "phrase": "艺术",
            "prompt": "艺术的艺",
            "audio": "assets/audio/c_b742635e15.mp3"
          },
          {
            "char": "乙",
            "pinyin": "yǐ",
            "phrase": "甲乙",
            "prompt": "甲乙的乙",
            "audio": "assets/audio/c_39b26a392b.mp3"
          },
          {
            "char": "冗",
            "pinyin": "rǒng",
            "phrase": "冗长",
            "prompt": "冗长的冗",
            "audio": "assets/audio/c_3432d7dd6f.mp3"
          },
          {
            "char": "犬",
            "pinyin": "quǎn",
            "phrase": "猎犬",
            "prompt": "猎犬的犬",
            "audio": "assets/audio/c_e87276c95a.mp3"
          },
          {
            "char": "税",
            "pinyin": "shuì",
            "phrase": "税收",
            "prompt": "税收的税",
            "audio": "assets/audio/c_47b7e220ae.mp3"
          },
          {
            "char": "兑",
            "pinyin": "duì",
            "phrase": "兑换",
            "prompt": "兑换的兑",
            "audio": "assets/audio/c_d31c9a75f9.mp3"
          },
          {
            "char": "执",
            "pinyin": "zhí",
            "phrase": "执着",
            "prompt": "执着的执",
            "audio": "assets/audio/c_ad75b94f73.mp3"
          }
        ]
      },
      {
        "id": "k5-W",
        "unit": "第二单元",
        "title": "第5课：守株待兔（会写字）",
        "lessonTitle": "第5课：守株待兔",
        "category": "会写字",
        "items": [
          {
            "char": "守",
            "pinyin": "shǒu",
            "phrase": "守护",
            "prompt": "守护的守",
            "audio": "assets/audio/c_1a3d30ee29.mp3"
          },
          {
            "char": "株",
            "pinyin": "zhū",
            "phrase": "一株草",
            "prompt": "一株草的株",
            "audio": "assets/audio/c_36fac217ea.mp3"
          },
          {
            "char": "待",
            "pinyin": "dài",
            "phrase": "等待",
            "prompt": "等待的待",
            "audio": "assets/audio/c_93e7383399.mp3"
          },
          {
            "char": "宋",
            "pinyin": "sòng",
            "phrase": "姓宋",
            "prompt": "姓宋的宋",
            "audio": "assets/audio/c_d5ef58de73.mp3"
          },
          {
            "char": "耕",
            "pinyin": "gēng",
            "phrase": "耕地",
            "prompt": "耕地的耕",
            "audio": "assets/audio/c_c866d28db0.mp3"
          },
          {
            "char": "折",
            "pinyin": "zhé",
            "phrase": "折断",
            "prompt": "折断的折",
            "audio": "assets/audio/c_cbdca1dbc6.mp3"
          },
          {
            "char": "颈",
            "pinyin": "jǐng",
            "phrase": "长颈鹿",
            "prompt": "长颈鹿的颈",
            "audio": "assets/audio/c_a26634b3e5.mp3"
          },
          {
            "char": "释",
            "pinyin": "shì",
            "phrase": "解释",
            "prompt": "解释的释",
            "audio": "assets/audio/c_e1d18ba9bb.mp3"
          },
          {
            "char": "其",
            "pinyin": "qí",
            "phrase": "其实",
            "prompt": "其实的其",
            "audio": "assets/audio/c_6946fe96a4.mp3"
          },
          {
            "char": "复",
            "pinyin": "fù",
            "phrase": "复习",
            "prompt": "复习的复",
            "audio": "assets/audio/c_fca702b5a7.mp3"
          }
        ]
      },
      {
        "id": "k6-W",
        "unit": "第二单元",
        "title": "第6课：会摇尾巴的狼（会写字）",
        "lessonTitle": "第6课：会摇尾巴的狼",
        "category": "会写字",
        "items": [
          {
            "char": "装",
            "pinyin": "zhuāng",
            "phrase": "服装",
            "prompt": "服装的装",
            "audio": "assets/audio/c_c6273289ea.mp3"
          },
          {
            "char": "驯",
            "pinyin": "xùn",
            "phrase": "驯服",
            "prompt": "驯服的驯",
            "audio": "assets/audio/c_c6e4459232.mp3"
          },
          {
            "char": "良",
            "pinyin": "liáng",
            "phrase": "善良",
            "prompt": "善良的良",
            "audio": "assets/audio/c_c3c3305dd4.mp3"
          },
          {
            "char": "善",
            "pinyin": "shàn",
            "phrase": "善良",
            "prompt": "善良的善",
            "audio": "assets/audio/c_ba1f02be8d.mp3"
          },
          {
            "char": "伸",
            "pinyin": "shēn",
            "phrase": "伸手",
            "prompt": "伸手的伸",
            "audio": "assets/audio/c_9cbcbd4e55.mp3"
          },
          {
            "char": "谢",
            "pinyin": "xiè",
            "phrase": "谢谢",
            "prompt": "谢谢的谢",
            "audio": "assets/audio/c_ff09d31bab.mp3"
          },
          {
            "char": "尘",
            "pinyin": "chén",
            "phrase": "灰尘",
            "prompt": "灰尘的尘",
            "audio": "assets/audio/c_06c2298dc4.mp3"
          },
          {
            "char": "凶",
            "pinyin": "xiōng",
            "phrase": "凶猛",
            "prompt": "凶猛的凶",
            "audio": "assets/audio/c_d6c22dc28f.mp3"
          },
          {
            "char": "恶",
            "pinyin": "è",
            "phrase": "凶恶",
            "prompt": "凶恶的恶",
            "audio": "assets/audio/c_276b126eca.mp3"
          },
          {
            "char": "狠",
            "pinyin": "hěn",
            "phrase": "凶狠",
            "prompt": "凶狠的狠",
            "audio": "assets/audio/c_8405daa9ac.mp3"
          },
          {
            "char": "猎",
            "pinyin": "liè",
            "phrase": "猎人",
            "prompt": "猎人的猎",
            "audio": "assets/audio/c_deff9d4448.mp3"
          },
          {
            "char": "拾",
            "pinyin": "shí",
            "phrase": "收拾",
            "prompt": "收拾的拾",
            "audio": "assets/audio/c_3526740a99.mp3"
          }
        ]
      },
      {
        "id": "k7-W",
        "unit": "第二单元",
        "title": "第7课：鹿角和鹿腿（会写字）",
        "lessonTitle": "第7课：鹿角和鹿腿",
        "category": "会写字",
        "items": [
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
            "char": "匀",
            "pinyin": "yún",
            "phrase": "均匀",
            "prompt": "均匀的匀",
            "audio": "assets/audio/c_a44a9d3619.mp3"
          },
          {
            "char": "称",
            "pinyin": "chèn",
            "phrase": "匀称",
            "prompt": "匀称的称",
            "audio": "assets/audio/c_e6c83d19b8.mp3"
          },
          {
            "char": "致",
            "pinyin": "zhì",
            "phrase": "细致",
            "prompt": "细致的致",
            "audio": "assets/audio/c_3ac0e6b30e.mp3"
          },
          {
            "char": "束",
            "pinyin": "shù",
            "phrase": "一束花",
            "prompt": "一束花的束",
            "audio": "assets/audio/c_9992468cf3.mp3"
          },
          {
            "char": "配",
            "pinyin": "pèi",
            "phrase": "配合",
            "prompt": "配合的配",
            "audio": "assets/audio/c_4c5217c1b4.mp3"
          },
          {
            "char": "甩",
            "pinyin": "shuǎi",
            "phrase": "甩开",
            "prompt": "甩开的甩",
            "audio": "assets/audio/c_9225424a5c.mp3"
          },
          {
            "char": "丧",
            "pinyin": "sàng",
            "phrase": "丧气",
            "prompt": "丧气的丧",
            "audio": "assets/audio/c_64a6d84cf9.mp3"
          },
          {
            "char": "追",
            "pinyin": "zhuī",
            "phrase": "追赶",
            "prompt": "追赶的追",
            "audio": "assets/audio/c_b291d25313.mp3"
          },
          {
            "char": "扯",
            "pinyin": "chě",
            "phrase": "拉扯",
            "prompt": "拉扯的扯",
            "audio": "assets/audio/c_01252abd12.mp3"
          },
          {
            "char": "叹",
            "pinyin": "tàn",
            "phrase": "叹气",
            "prompt": "叹气的叹",
            "audio": "assets/audio/c_9589c21ac8.mp3"
          },
          {
            "char": "逃",
            "pinyin": "táo",
            "phrase": "逃跑",
            "prompt": "逃跑的逃",
            "audio": "assets/audio/c_ccd2a2e1ab.mp3"
          }
        ]
      },
      {
        "id": "k9-W",
        "unit": "第三单元",
        "title": "第9课：海底世界（会写字）",
        "lessonTitle": "第9课：海底世界",
        "category": "会写字",
        "items": [
          {
            "char": "官",
            "pinyin": "guān",
            "phrase": "器官",
            "prompt": "器官的官",
            "audio": "assets/audio/c_7d3399099b.mp3"
          },
          {
            "char": "否",
            "pinyin": "fǒu",
            "phrase": "否定",
            "prompt": "否定的否",
            "audio": "assets/audio/c_32e53c1e74.mp3"
          },
          {
            "char": "窃",
            "pinyin": "qiè",
            "phrase": "窃窃私语",
            "prompt": "窃窃私语的窃",
            "audio": "assets/audio/c_2920272563.mp3"
          },
          {
            "char": "私",
            "pinyin": "sī",
            "phrase": "无私",
            "prompt": "无私的私",
            "audio": "assets/audio/c_1c67f9b111.mp3"
          },
          {
            "char": "汪",
            "pinyin": "wāng",
            "phrase": "汪洋",
            "prompt": "汪洋的汪",
            "audio": "assets/audio/c_2de1b532ee.mp3"
          },
          {
            "char": "危",
            "pinyin": "wēi",
            "phrase": "危险",
            "prompt": "危险的危",
            "audio": "assets/audio/c_9dee4ddb97.mp3"
          },
          {
            "char": "险",
            "pinyin": "xiǎn",
            "phrase": "危险",
            "prompt": "危险的险",
            "audio": "assets/audio/c_e536e7eb62.mp3"
          },
          {
            "char": "肌",
            "pinyin": "jī",
            "phrase": "肌肉",
            "prompt": "肌肉的肌",
            "audio": "assets/audio/c_830227b300.mp3"
          },
          {
            "char": "攻",
            "pinyin": "gōng",
            "phrase": "进攻",
            "prompt": "进攻的攻",
            "audio": "assets/audio/c_f36a52f3c6.mp3"
          },
          {
            "char": "免",
            "pinyin": "miǎn",
            "phrase": "免费",
            "prompt": "免费的免",
            "audio": "assets/audio/c_9089c5b194.mp3"
          },
          {
            "char": "费",
            "pinyin": "fèi",
            "phrase": "费用",
            "prompt": "费用的费",
            "audio": "assets/audio/c_9f18dbd984.mp3"
          },
          {
            "char": "异",
            "pinyin": "yì",
            "phrase": "奇异",
            "prompt": "奇异的异",
            "audio": "assets/audio/c_0085ff4064.mp3"
          },
          {
            "char": "达",
            "pinyin": "dá",
            "phrase": "到达",
            "prompt": "到达的达",
            "audio": "assets/audio/c_1fb4844f25.mp3"
          }
        ]
      },
      {
        "id": "k10-W",
        "unit": "第三单元",
        "title": "第10课：石蜂（会写字）",
        "lessonTitle": "第10课：石蜂",
        "category": "会写字",
        "items": [
          {
            "char": "验",
            "pinyin": "yàn",
            "phrase": "实验",
            "prompt": "实验的验",
            "audio": "assets/audio/c_3805b2710d.mp3"
          },
          {
            "char": "证",
            "pinyin": "zhèng",
            "phrase": "证明",
            "prompt": "证明的证",
            "audio": "assets/audio/c_452bfe874a.mp3"
          },
          {
            "char": "阻",
            "pinyin": "zǔ",
            "phrase": "阻止",
            "prompt": "阻止的阻",
            "audio": "assets/audio/c_1d966a38a5.mp3"
          },
          {
            "char": "约",
            "pinyin": "yuē",
            "phrase": "大约",
            "prompt": "大约的约",
            "audio": "assets/audio/c_7ce076938d.mp3"
          },
          {
            "char": "括",
            "pinyin": "kuò",
            "phrase": "包括",
            "prompt": "包括的括",
            "audio": "assets/audio/c_920f6ae3c2.mp3"
          },
          {
            "char": "检",
            "pinyin": "jiǎn",
            "phrase": "检查",
            "prompt": "检查的检",
            "audio": "assets/audio/c_e3358e2e48.mp3"
          },
          {
            "char": "查",
            "pinyin": "chá",
            "phrase": "检查",
            "prompt": "检查的查",
            "audio": "assets/audio/c_0d440fe8da.mp3"
          },
          {
            "char": "迷",
            "pinyin": "mí",
            "phrase": "迷路",
            "prompt": "迷路的迷",
            "audio": "assets/audio/c_34cb88d77e.mp3"
          },
          {
            "char": "误",
            "pinyin": "wù",
            "phrase": "错误",
            "prompt": "错误的误",
            "audio": "assets/audio/c_b86ace53a4.mp3"
          },
          {
            "char": "逆",
            "pinyin": "nì",
            "phrase": "逆风",
            "prompt": "逆风的逆",
            "audio": "assets/audio/c_1ca81e3efd.mp3"
          },
          {
            "char": "陌",
            "pinyin": "mò",
            "phrase": "陌生",
            "prompt": "陌生的陌",
            "audio": "assets/audio/c_f766ef3caa.mp3"
          }
        ]
      },
      {
        "id": "k12-W",
        "unit": "第四单元",
        "title": "第12课：古诗三首（会写字）",
        "lessonTitle": "第12课：古诗三首",
        "category": "会写字",
        "items": [
          {
            "char": "旧",
            "pinyin": "jiù",
            "phrase": "旧书",
            "prompt": "旧书的旧",
            "audio": "assets/audio/c_46ed507efa.mp3"
          },
          {
            "char": "符",
            "pinyin": "fú",
            "phrase": "符号",
            "prompt": "符号的符",
            "audio": "assets/audio/c_2f9c43080e.mp3"
          },
          {
            "char": "牧",
            "pinyin": "mù",
            "phrase": "牧童",
            "prompt": "牧童的牧",
            "audio": "assets/audio/c_607106f021.mp3"
          },
          {
            "char": "纷",
            "pinyin": "fēn",
            "phrase": "纷纷",
            "prompt": "纷纷的纷",
            "audio": "assets/audio/c_b453eacce4.mp3"
          },
          {
            "char": "魂",
            "pinyin": "hún",
            "phrase": "灵魂",
            "prompt": "灵魂的魂",
            "audio": "assets/audio/c_067968e6b9.mp3"
          },
          {
            "char": "借",
            "pinyin": "jiè",
            "phrase": "借书",
            "prompt": "借书的借",
            "audio": "assets/audio/c_7a2bfa403f.mp3"
          },
          {
            "char": "酒",
            "pinyin": "jiǔ",
            "phrase": "米酒",
            "prompt": "米酒的酒",
            "audio": "assets/audio/c_ccb0a21eb1.mp3"
          },
          {
            "char": "遥",
            "pinyin": "yáo",
            "phrase": "遥远",
            "prompt": "遥远的遥",
            "audio": "assets/audio/c_b15c3844a8.mp3"
          },
          {
            "char": "兄",
            "pinyin": "xiōng",
            "phrase": "兄弟",
            "prompt": "兄弟的兄",
            "audio": "assets/audio/c_43eec7e30f.mp3"
          },
          {
            "char": "逢",
            "pinyin": "féng",
            "phrase": "相逢",
            "prompt": "相逢的逢",
            "audio": "assets/audio/c_feb88089be.mp3"
          },
          {
            "char": "佳",
            "pinyin": "jiā",
            "phrase": "佳节",
            "prompt": "佳节的佳",
            "audio": "assets/audio/c_1aeefcf74a.mp3"
          },
          {
            "char": "倍",
            "pinyin": "bèi",
            "phrase": "加倍",
            "prompt": "加倍的倍",
            "audio": "assets/audio/c_538297804a.mp3"
          }
        ]
      },
      {
        "id": "k13-W",
        "unit": "第四单元",
        "title": "第13课：纸的发明（会写字）",
        "lessonTitle": "第13课：纸的发明",
        "category": "会写字",
        "items": [
          {
            "char": "伟",
            "pinyin": "wěi",
            "phrase": "伟大",
            "prompt": "伟大的伟",
            "audio": "assets/audio/c_5951f8524b.mp3"
          },
          {
            "char": "贡",
            "pinyin": "gòng",
            "phrase": "贡献",
            "prompt": "贡献的贡",
            "audio": "assets/audio/c_d96b21d7d3.mp3"
          },
          {
            "char": "献",
            "pinyin": "xiàn",
            "phrase": "奉献",
            "prompt": "奉献的献",
            "audio": "assets/audio/c_11131c39b6.mp3"
          },
          {
            "char": "创",
            "pinyin": "chuàng",
            "phrase": "创造",
            "prompt": "创造的创",
            "audio": "assets/audio/c_ed6410597f.mp3"
          },
          {
            "char": "尤",
            "pinyin": "yóu",
            "phrase": "尤其",
            "prompt": "尤其的尤",
            "audio": "assets/audio/c_da352fbca3.mp3"
          },
          {
            "char": "存",
            "pinyin": "cún",
            "phrase": "保存",
            "prompt": "保存的存",
            "audio": "assets/audio/c_ffcb833675.mp3"
          },
          {
            "char": "累",
            "pinyin": "lěi",
            "phrase": "积累",
            "prompt": "积累的累",
            "audio": "assets/audio/c_f329bef864.mp3"
          },
          {
            "char": "改",
            "pinyin": "gǎi",
            "phrase": "改变",
            "prompt": "改变的改",
            "audio": "assets/audio/c_a2b28595c1.mp3"
          },
          {
            "char": "价",
            "pinyin": "jià",
            "phrase": "价格",
            "prompt": "价格的价",
            "audio": "assets/audio/c_08613908bd.mp3"
          },
          {
            "char": "促",
            "pinyin": "cù",
            "phrase": "促进",
            "prompt": "促进的促",
            "audio": "assets/audio/c_08766722b6.mp3"
          },
          {
            "char": "社",
            "pinyin": "shè",
            "phrase": "社区",
            "prompt": "社区的社",
            "audio": "assets/audio/c_688aaf04cf.mp3"
          }
        ]
      },
      {
        "id": "k14-W",
        "unit": "第四单元",
        "title": "第14课：赵州桥（会写字）",
        "lessonTitle": "第14课：赵州桥",
        "category": "会写字",
        "items": [
          {
            "char": "赵",
            "pinyin": "zhào",
            "phrase": "姓赵",
            "prompt": "姓赵的赵",
            "audio": "assets/audio/c_2d36b58061.mp3"
          },
          {
            "char": "桥",
            "pinyin": "qiáo",
            "phrase": "小桥",
            "prompt": "小桥的桥",
            "audio": "assets/audio/c_1b9d4e98da.mp3"
          },
          {
            "char": "拱",
            "pinyin": "gǒng",
            "phrase": "拱桥",
            "prompt": "拱桥的拱",
            "audio": "assets/audio/c_586bfe5ebe.mp3"
          },
          {
            "char": "济",
            "pinyin": "jì",
            "phrase": "经济",
            "prompt": "经济的济",
            "audio": "assets/audio/c_a2774b1f22.mp3"
          },
          {
            "char": "设",
            "pinyin": "shè",
            "phrase": "设计",
            "prompt": "设计的设",
            "audio": "assets/audio/c_e88c035554.mp3"
          },
          {
            "char": "计",
            "pinyin": "jì",
            "phrase": "计算",
            "prompt": "计算的计",
            "audio": "assets/audio/c_107c85db68.mp3"
          },
          {
            "char": "史",
            "pinyin": "shǐ",
            "phrase": "历史",
            "prompt": "历史的史",
            "audio": "assets/audio/c_0d1ca19dde.mp3"
          },
          {
            "char": "坚",
            "pinyin": "jiān",
            "phrase": "坚强",
            "prompt": "坚强的坚",
            "audio": "assets/audio/c_62119e2d60.mp3"
          },
          {
            "char": "固",
            "pinyin": "gù",
            "phrase": "坚固",
            "prompt": "坚固的固",
            "audio": "assets/audio/c_ca59ab0dbc.mp3"
          },
          {
            "char": "且",
            "pinyin": "qiě",
            "phrase": "而且",
            "prompt": "而且的且",
            "audio": "assets/audio/c_e2363cb718.mp3"
          },
          {
            "char": "栏",
            "pinyin": "lán",
            "phrase": "栏杆",
            "prompt": "栏杆的栏",
            "audio": "assets/audio/c_6669276984.mp3"
          },
          {
            "char": "贵",
            "pinyin": "guì",
            "phrase": "宝贵",
            "prompt": "宝贵的贵",
            "audio": "assets/audio/c_5b920ace05.mp3"
          },
          {
            "char": "历",
            "pinyin": "lì",
            "phrase": "历史",
            "prompt": "历史的历",
            "audio": "assets/audio/c_455c0a9f42.mp3"
          }
        ]
      },
      {
        "id": "y4-W",
        "unit": "第四单元",
        "title": "语文园地四（会写字）",
        "lessonTitle": "语文园地四",
        "category": "会写字",
        "items": [
          {
            "char": "援",
            "pinyin": "yuán",
            "phrase": "支援",
            "prompt": "支援的援",
            "audio": "assets/audio/c_115842d23d.mp3"
          },
          {
            "char": "掷",
            "pinyin": "zhì",
            "phrase": "投掷",
            "prompt": "投掷的掷",
            "audio": "assets/audio/c_7ca9f3966f.mp3"
          },
          {
            "char": "投",
            "pinyin": "tóu",
            "phrase": "投入",
            "prompt": "投入的投",
            "audio": "assets/audio/c_f9b080a7dd.mp3"
          },
          {
            "char": "捞",
            "pinyin": "lāo",
            "phrase": "打捞",
            "prompt": "打捞的捞",
            "audio": "assets/audio/c_ec3556b51e.mp3"
          },
          {
            "char": "拆",
            "pinyin": "chāi",
            "phrase": "拆开",
            "prompt": "拆开的拆",
            "audio": "assets/audio/c_8b384f227c.mp3"
          },
          {
            "char": "搅",
            "pinyin": "jiǎo",
            "phrase": "搅拌",
            "prompt": "搅拌的搅",
            "audio": "assets/audio/c_32e6ec05c4.mp3"
          },
          {
            "char": "拓",
            "pinyin": "tuò",
            "phrase": "开拓",
            "prompt": "开拓的拓",
            "audio": "assets/audio/c_329ca0a0d8.mp3"
          }
        ]
      },
      {
        "id": "k16-W",
        "unit": "第五单元",
        "title": "第16课：胡萝卜先生的长胡子（会写字）",
        "lessonTitle": "第16课：胡萝卜先生的长胡子",
        "category": "会写字",
        "items": [
          {
            "char": "萝",
            "pinyin": "luó",
            "phrase": "萝卜",
            "prompt": "萝卜的萝",
            "audio": "assets/audio/c_a9427eb411.mp3"
          },
          {
            "char": "卜",
            "pinyin": "bo",
            "phrase": "萝卜",
            "prompt": "胡萝卜的卜",
            "audio": "assets/audio/c_b308d6983e.mp3"
          },
          {
            "char": "愁",
            "pinyin": "chóu",
            "phrase": "发愁",
            "prompt": "发愁的愁",
            "audio": "assets/audio/c_5f5cb5bb3e.mp3"
          },
          {
            "char": "浓",
            "pinyin": "nóng",
            "phrase": "浓厚",
            "prompt": "浓厚的浓",
            "audio": "assets/audio/c_9937ff896b.mp3"
          },
          {
            "char": "够",
            "pinyin": "gòu",
            "phrase": "足够",
            "prompt": "足够的够",
            "audio": "assets/audio/c_4d84348209.mp3"
          },
          {
            "char": "确",
            "pinyin": "què",
            "phrase": "确定",
            "prompt": "确定的确",
            "audio": "assets/audio/c_17eb69fef7.mp3"
          },
          {
            "char": "段",
            "pinyin": "duàn",
            "phrase": "一段路",
            "prompt": "一段路的段",
            "audio": "assets/audio/c_2bef9a53a8.mp3"
          },
          {
            "char": "系",
            "pinyin": "jì",
            "phrase": "系鞋带",
            "prompt": "系鞋带的系",
            "audio": "assets/audio/c_734b4a2d61.mp3"
          },
          {
            "char": "姐",
            "pinyin": "jiě",
            "phrase": "姐姐",
            "prompt": "姐姐的姐",
            "audio": "assets/audio/c_725f1e19b0.mp3"
          }
        ]
      },
      {
        "id": "k17-W",
        "unit": "第五单元",
        "title": "第17课：我变成了一棵树（会写字）",
        "lessonTitle": "第17课：我变成了一棵树",
        "category": "会写字",
        "items": [
          {
            "char": "希",
            "pinyin": "xī",
            "phrase": "希望",
            "prompt": "希望的希",
            "audio": "assets/audio/c_b94c9477b3.mp3"
          },
          {
            "char": "担",
            "pinyin": "dān",
            "phrase": "担心",
            "prompt": "担心的担",
            "audio": "assets/audio/c_3159703a58.mp3"
          },
          {
            "char": "容",
            "pinyin": "róng",
            "phrase": "容易",
            "prompt": "容易的容",
            "audio": "assets/audio/c_7bdc94ea30.mp3"
          },
          {
            "char": "易",
            "pinyin": "yì",
            "phrase": "容易",
            "prompt": "容易的易",
            "audio": "assets/audio/c_8b235fcd4a.mp3"
          },
          {
            "char": "震",
            "pinyin": "zhèn",
            "phrase": "地震",
            "prompt": "地震的震",
            "audio": "assets/audio/c_8371aba419.mp3"
          },
          {
            "char": "零",
            "pinyin": "líng",
            "phrase": "零件",
            "prompt": "零件的零",
            "audio": "assets/audio/c_a3e7e1642c.mp3"
          },
          {
            "char": "肠",
            "pinyin": "cháng",
            "phrase": "香肠",
            "prompt": "香肠的肠",
            "audio": "assets/audio/c_0ab7ba0d12.mp3"
          },
          {
            "char": "麻",
            "pinyin": "má",
            "phrase": "麻烦",
            "prompt": "麻烦的麻",
            "audio": "assets/audio/c_446af346da.mp3"
          },
          {
            "char": "烦",
            "pinyin": "fán",
            "phrase": "麻烦",
            "prompt": "麻烦的烦",
            "audio": "assets/audio/c_ea0dc9daed.mp3"
          }
        ]
      },
      {
        "id": "k18-W",
        "unit": "第六单元",
        "title": "第18课：童年的水墨画（会写字）",
        "lessonTitle": "第18课：童年的水墨画",
        "category": "会写字",
        "items": [
          {
            "char": "垂",
            "pinyin": "chuí",
            "phrase": "垂下",
            "prompt": "垂下的垂",
            "audio": "assets/audio/c_66df5c5801.mp3"
          },
          {
            "char": "染",
            "pinyin": "rǎn",
            "phrase": "染色",
            "prompt": "染色的染",
            "audio": "assets/audio/c_f2c1eae067.mp3"
          },
          {
            "char": "碎",
            "pinyin": "suì",
            "phrase": "打碎",
            "prompt": "打碎的碎",
            "audio": "assets/audio/c_3d2d1a5949.mp3"
          },
          {
            "char": "翅",
            "pinyin": "chì",
            "phrase": "翅膀",
            "prompt": "翅膀的翅",
            "audio": "assets/audio/c_ca629d0a6f.mp3"
          },
          {
            "char": "膀",
            "pinyin": "bǎng",
            "phrase": "翅膀",
            "prompt": "翅膀的膀",
            "audio": "assets/audio/c_7025e19b3b.mp3"
          },
          {
            "char": "拨",
            "pinyin": "bō",
            "phrase": "拨水",
            "prompt": "拨水的拨",
            "audio": "assets/audio/c_32db4e392e.mp3"
          },
          {
            "char": "浪",
            "pinyin": "làng",
            "phrase": "浪花",
            "prompt": "浪花的浪",
            "audio": "assets/audio/c_797f879769.mp3"
          },
          {
            "char": "抖",
            "pinyin": "dǒu",
            "phrase": "发抖",
            "prompt": "发抖的抖",
            "audio": "assets/audio/c_df3c243841.mp3"
          }
        ]
      },
      {
        "id": "k19-W",
        "unit": "第六单元",
        "title": "第19课：肥皂泡（会写字）",
        "lessonTitle": "第19课：肥皂泡",
        "category": "会写字",
        "items": [
          {
            "char": "皂",
            "pinyin": "zào",
            "phrase": "肥皂",
            "prompt": "肥皂的皂",
            "audio": "assets/audio/c_d636ac1136.mp3"
          },
          {
            "char": "泡",
            "pinyin": "pào",
            "phrase": "泡泡",
            "prompt": "泡泡的泡",
            "audio": "assets/audio/c_e59787a0bb.mp3"
          },
          {
            "char": "类",
            "pinyin": "lèi",
            "phrase": "分类",
            "prompt": "分类的类",
            "audio": "assets/audio/c_3bcc550d57.mp3"
          },
          {
            "char": "弄",
            "pinyin": "nòng",
            "phrase": "弄丢",
            "prompt": "弄丢的弄",
            "audio": "assets/audio/c_a47b68b4bc.mp3"
          },
          {
            "char": "溶",
            "pinyin": "róng",
            "phrase": "溶解",
            "prompt": "溶解的溶",
            "audio": "assets/audio/c_99adfa6fd8.mp3"
          },
          {
            "char": "套",
            "pinyin": "tào",
            "phrase": "手套",
            "prompt": "手套的套",
            "audio": "assets/audio/c_72a0cf1723.mp3"
          },
          {
            "char": "悠",
            "pinyin": "yōu",
            "phrase": "悠闲",
            "prompt": "悠闲的悠",
            "audio": "assets/audio/c_54f824d086.mp3"
          },
          {
            "char": "若",
            "pinyin": "ruò",
            "phrase": "假若",
            "prompt": "假若的若",
            "audio": "assets/audio/c_4ad249c7f3.mp3"
          },
          {
            "char": "骄",
            "pinyin": "jiāo",
            "phrase": "骄傲",
            "prompt": "骄傲的骄",
            "audio": "assets/audio/c_51f6479d26.mp3"
          },
          {
            "char": "傲",
            "pinyin": "ào",
            "phrase": "骄傲",
            "prompt": "骄傲的傲",
            "audio": "assets/audio/c_5c3e9709d5.mp3"
          }
        ]
      },
      {
        "id": "k20-W",
        "unit": "第六单元",
        "title": "第20课：灰雀（会写字）",
        "lessonTitle": "第20课：灰雀",
        "category": "会写字",
        "items": [
          {
            "char": "雀",
            "pinyin": "què",
            "phrase": "麻雀",
            "prompt": "麻雀的雀",
            "audio": "assets/audio/c_28bc2dd0e0.mp3"
          },
          {
            "char": "养",
            "pinyin": "yǎng",
            "phrase": "养花",
            "prompt": "养花的养",
            "audio": "assets/audio/c_be91fb9dbf.mp3"
          },
          {
            "char": "粉",
            "pinyin": "fěn",
            "phrase": "粉红",
            "prompt": "粉红的粉",
            "audio": "assets/audio/c_0ea2271d24.mp3"
          },
          {
            "char": "惹",
            "pinyin": "rě",
            "phrase": "惹人爱",
            "prompt": "惹人爱的惹",
            "audio": "assets/audio/c_fa62f8e4cb.mp3"
          },
          {
            "char": "仰",
            "pinyin": "yǎng",
            "phrase": "仰望",
            "prompt": "仰望的仰",
            "audio": "assets/audio/c_67fe7a4675.mp3"
          },
          {
            "char": "粒",
            "pinyin": "lì",
            "phrase": "一粒米",
            "prompt": "一粒米的粒",
            "audio": "assets/audio/c_67ab945471.mp3"
          },
          {
            "char": "遍",
            "pinyin": "biàn",
            "phrase": "一遍",
            "prompt": "一遍的遍",
            "audio": "assets/audio/c_0903557656.mp3"
          },
          {
            "char": "者",
            "pinyin": "zhě",
            "phrase": "作者",
            "prompt": "作者的者",
            "audio": "assets/audio/c_4eb608aa04.mp3"
          },
          {
            "char": "惜",
            "pinyin": "xī",
            "phrase": "爱惜",
            "prompt": "爱惜的惜",
            "audio": "assets/audio/c_ad62724b5e.mp3"
          }
        ]
      },
      {
        "id": "y6-W",
        "unit": "第六单元",
        "title": "语文园地六（会写字）",
        "lessonTitle": "语文园地六",
        "category": "会写字",
        "items": [
          {
            "char": "旭",
            "pinyin": "xù",
            "phrase": "旭日",
            "prompt": "旭日的旭",
            "audio": "assets/audio/c_fcd17958f3.mp3"
          },
          {
            "char": "屿",
            "pinyin": "yǔ",
            "phrase": "岛屿",
            "prompt": "岛屿的屿",
            "audio": "assets/audio/c_971e27790a.mp3"
          },
          {
            "char": "舰",
            "pinyin": "jiàn",
            "phrase": "军舰",
            "prompt": "军舰的舰",
            "audio": "assets/audio/c_102830eafd.mp3"
          },
          {
            "char": "锚",
            "pinyin": "máo",
            "phrase": "铁锚",
            "prompt": "铁锚的锚",
            "audio": "assets/audio/c_4bd1e637d6.mp3"
          },
          {
            "char": "瞭",
            "pinyin": "liào",
            "phrase": "瞭望",
            "prompt": "瞭望的瞭",
            "audio": "assets/audio/c_6e1527ebf3.mp3"
          },
          {
            "char": "巡",
            "pinyin": "xún",
            "phrase": "巡逻",
            "prompt": "巡逻的巡",
            "audio": "assets/audio/c_f97d3811e8.mp3"
          }
        ]
      },
      {
        "id": "k22-W",
        "unit": "第七单元",
        "title": "第22课：火烧云（会写字）",
        "lessonTitle": "第22课：火烧云",
        "category": "会写字",
        "items": [
          {
            "char": "烧",
            "pinyin": "shāo",
            "phrase": "发烧",
            "prompt": "发烧的烧",
            "audio": "assets/audio/c_20b23ccc86.mp3"
          },
          {
            "char": "盈",
            "pinyin": "yíng",
            "phrase": "轻盈",
            "prompt": "轻盈的盈",
            "audio": "assets/audio/c_01c4213571.mp3"
          },
          {
            "char": "乘",
            "pinyin": "chéng",
            "phrase": "乘法",
            "prompt": "乘法的乘",
            "audio": "assets/audio/c_bf5e9cff9c.mp3"
          },
          {
            "char": "寿",
            "pinyin": "shòu",
            "phrase": "长寿",
            "prompt": "长寿的寿",
            "audio": "assets/audio/c_3c5dfbc5c1.mp3"
          },
          {
            "char": "彤",
            "pinyin": "tóng",
            "phrase": "红彤彤",
            "prompt": "红彤彤的彤",
            "audio": "assets/audio/c_79e255796b.mp3"
          },
          {
            "char": "颜",
            "pinyin": "yán",
            "phrase": "颜色",
            "prompt": "颜色的颜",
            "audio": "assets/audio/c_c61383354d.mp3"
          },
          {
            "char": "钟",
            "pinyin": "zhōng",
            "phrase": "闹钟",
            "prompt": "闹钟的钟",
            "audio": "assets/audio/c_dd61281fba.mp3"
          },
          {
            "char": "武",
            "pinyin": "wǔ",
            "phrase": "武术",
            "prompt": "武术的武",
            "audio": "assets/audio/c_53819be828.mp3"
          },
          {
            "char": "镇",
            "pinyin": "zhèn",
            "phrase": "小镇",
            "prompt": "小镇的镇",
            "audio": "assets/audio/c_20e28c2d5f.mp3"
          },
          {
            "char": "偏",
            "pinyin": "piān",
            "phrase": "偏旁",
            "prompt": "偏旁的偏",
            "audio": "assets/audio/c_0f41024ab3.mp3"
          }
        ]
      },
      {
        "id": "k23-W",
        "unit": "第七单元",
        "title": "第23课：暴风雨来临之前（会写字）",
        "lessonTitle": "第23课：暴风雨来临之前",
        "category": "会写字",
        "items": [
          {
            "char": "临",
            "pinyin": "lín",
            "phrase": "来临",
            "prompt": "来临的临",
            "audio": "assets/audio/c_0d10b50161.mp3"
          },
          {
            "char": "越",
            "pinyin": "yuè",
            "phrase": "飞越",
            "prompt": "飞越的越",
            "audio": "assets/audio/c_09a761e6f2.mp3"
          },
          {
            "char": "闷",
            "pinyin": "mēn",
            "phrase": "闷热",
            "prompt": "闷热的闷",
            "audio": "assets/audio/c_0999d880f5.mp3"
          },
          {
            "char": "昏",
            "pinyin": "hūn",
            "phrase": "黄昏",
            "prompt": "黄昏的昏",
            "audio": "assets/audio/c_6f4fc0642d.mp3"
          },
          {
            "char": "暗",
            "pinyin": "àn",
            "phrase": "黑暗",
            "prompt": "黑暗的暗",
            "audio": "assets/audio/c_4f5870627c.mp3"
          },
          {
            "char": "况",
            "pinyin": "kuàng",
            "phrase": "情况",
            "prompt": "情况的况",
            "audio": "assets/audio/c_a5ec1f767d.mp3"
          },
          {
            "char": "报",
            "pinyin": "bào",
            "phrase": "报告",
            "prompt": "报告的报",
            "audio": "assets/audio/c_a4660f1bc5.mp3"
          },
          {
            "char": "梢",
            "pinyin": "shāo",
            "phrase": "树梢",
            "prompt": "树梢的梢",
            "audio": "assets/audio/c_234bbf7aa5.mp3"
          },
          {
            "char": "隆",
            "pinyin": "lóng",
            "phrase": "隆重",
            "prompt": "隆重的隆",
            "audio": "assets/audio/c_bd38713bda.mp3"
          }
        ]
      },
      {
        "id": "k24-W",
        "unit": "第七单元",
        "title": "第24课：我们奇妙的世界（会写字）",
        "lessonTitle": "第24课：我们奇妙的世界",
        "category": "会写字",
        "items": [
          {
            "char": "呈",
            "pinyin": "chéng",
            "phrase": "呈现",
            "prompt": "呈现的呈",
            "audio": "assets/audio/c_04c3296dfe.mp3"
          },
          {
            "char": "幻",
            "pinyin": "huàn",
            "phrase": "变幻",
            "prompt": "变幻的幻",
            "audio": "assets/audio/c_14c52de378.mp3"
          },
          {
            "char": "李",
            "pinyin": "lǐ",
            "phrase": "李子",
            "prompt": "李子的李",
            "audio": "assets/audio/c_8ffe5dfe01.mp3"
          },
          {
            "char": "夏",
            "pinyin": "xià",
            "phrase": "夏天",
            "prompt": "夏天的夏",
            "audio": "assets/audio/c_51dff49ee1.mp3"
          },
          {
            "char": "辉",
            "pinyin": "huī",
            "phrase": "光辉",
            "prompt": "光辉的辉",
            "audio": "assets/audio/c_b93bd4853e.mp3"
          },
          {
            "char": "芒",
            "pinyin": "máng",
            "phrase": "光芒",
            "prompt": "光芒的芒",
            "audio": "assets/audio/c_ee57b79497.mp3"
          },
          {
            "char": "建",
            "pinyin": "jiàn",
            "phrase": "建设",
            "prompt": "建设的建",
            "audio": "assets/audio/c_a0d79dc2af.mp3"
          },
          {
            "char": "柱",
            "pinyin": "zhù",
            "phrase": "柱子",
            "prompt": "柱子的柱",
            "audio": "assets/audio/c_4d94663961.mp3"
          },
          {
            "char": "剑",
            "pinyin": "jiàn",
            "phrase": "宝剑",
            "prompt": "宝剑的剑",
            "audio": "assets/audio/c_a88c4afc19.mp3"
          }
        ]
      },
      {
        "id": "k25-W",
        "unit": "第八单元",
        "title": "第25课：慢性子裁缝和急性子顾客（会写字）",
        "lessonTitle": "第25课：慢性子裁缝和急性子顾客",
        "category": "会写字",
        "items": [
          {
            "char": "性",
            "pinyin": "xìng",
            "phrase": "性格",
            "prompt": "性格的性",
            "audio": "assets/audio/c_cf1656a3eb.mp3"
          },
          {
            "char": "顾",
            "pinyin": "gù",
            "phrase": "照顾",
            "prompt": "照顾的顾",
            "audio": "assets/audio/c_181783fca4.mp3"
          },
          {
            "char": "夸",
            "pinyin": "kuā",
            "phrase": "夸奖",
            "prompt": "夸奖的夸",
            "audio": "assets/audio/c_4b5b023b7b.mp3"
          },
          {
            "char": "奖",
            "pinyin": "jiǎng",
            "phrase": "奖励",
            "prompt": "奖励的奖",
            "audio": "assets/audio/c_074b2ecfbc.mp3"
          },
          {
            "char": "承",
            "pinyin": "chéng",
            "phrase": "承认",
            "prompt": "承认的承",
            "audio": "assets/audio/c_26d591ee06.mp3"
          },
          {
            "char": "袖",
            "pinyin": "xiù",
            "phrase": "袖子",
            "prompt": "袖子的袖",
            "audio": "assets/audio/c_e98a16c75e.mp3"
          },
          {
            "char": "衬",
            "pinyin": "chèn",
            "phrase": "衬衫",
            "prompt": "衬衫的衬",
            "audio": "assets/audio/c_5ca9ccd214.mp3"
          },
          {
            "char": "衫",
            "pinyin": "shān",
            "phrase": "衬衫",
            "prompt": "衬衫的衫",
            "audio": "assets/audio/c_55943604ae.mp3"
          },
          {
            "char": "负",
            "pinyin": "fù",
            "phrase": "负责",
            "prompt": "负责的负",
            "audio": "assets/audio/c_61afb605ed.mp3"
          },
          {
            "char": "责",
            "pinyin": "zé",
            "phrase": "责任",
            "prompt": "责任的责",
            "audio": "assets/audio/c_78ba51733e.mp3"
          },
          {
            "char": "泄",
            "pinyin": "xiè",
            "phrase": "泄气",
            "prompt": "泄气的泄",
            "audio": "assets/audio/c_9410d09a1f.mp3"
          },
          {
            "char": "恼",
            "pinyin": "nǎo",
            "phrase": "烦恼",
            "prompt": "烦恼的恼",
            "audio": "assets/audio/c_3a90ca6c95.mp3"
          }
        ]
      },
      {
        "id": "k26-W",
        "unit": "第八单元",
        "title": "第26课：漏（会写字）",
        "lessonTitle": "第26课：漏",
        "category": "会写字",
        "items": [
          {
            "char": "漏",
            "pinyin": "lòu",
            "phrase": "漏水",
            "prompt": "漏水的漏",
            "audio": "assets/audio/c_72c0aa3bd9.mp3"
          },
          {
            "char": "胖",
            "pinyin": "pàng",
            "phrase": "胖乎乎",
            "prompt": "胖乎乎的胖",
            "audio": "assets/audio/c_afe3254412.mp3"
          },
          {
            "char": "驴",
            "pinyin": "lǘ",
            "phrase": "毛驴",
            "prompt": "毛驴的驴",
            "audio": "assets/audio/c_32b08c727b.mp3"
          },
          {
            "char": "爪",
            "pinyin": "zhuǎ",
            "phrase": "爪子",
            "prompt": "爪子的爪",
            "audio": "assets/audio/c_d5d75886e6.mp3"
          },
          {
            "char": "莫",
            "pinyin": "mò",
            "phrase": "莫非",
            "prompt": "莫非的莫",
            "audio": "assets/audio/c_687fc00e70.mp3"
          },
          {
            "char": "厉",
            "pinyin": "lì",
            "phrase": "厉害",
            "prompt": "厉害的厉",
            "audio": "assets/audio/c_f63b5053b7.mp3"
          },
          {
            "char": "害",
            "pinyin": "hài",
            "phrase": "害怕",
            "prompt": "害怕的害",
            "audio": "assets/audio/c_5216c604ac.mp3"
          },
          {
            "char": "闯",
            "pinyin": "chuǎng",
            "phrase": "闯关",
            "prompt": "闯关的闯",
            "audio": "assets/audio/c_ba5d06d17f.mp3"
          },
          {
            "char": "摸",
            "pinyin": "mō",
            "phrase": "抚摸",
            "prompt": "抚摸的摸",
            "audio": "assets/audio/c_7b64fe7d78.mp3"
          },
          {
            "char": "歪",
            "pinyin": "wāi",
            "phrase": "歪斜",
            "prompt": "歪斜的歪",
            "audio": "assets/audio/c_b5e55d87c2.mp3"
          },
          {
            "char": "胶",
            "pinyin": "jiāo",
            "phrase": "胶水",
            "prompt": "胶水的胶",
            "audio": "assets/audio/c_93fca72ddf.mp3"
          },
          {
            "char": "纵",
            "pinyin": "zòng",
            "phrase": "纵横",
            "prompt": "纵横的纵",
            "audio": "assets/audio/c_6906fe5981.mp3"
          }
        ]
      },
      {
        "id": "y8-W",
        "unit": "第八单元",
        "title": "语文园地八（会写字）",
        "lessonTitle": "语文园地八",
        "category": "会写字",
        "items": [
          {
            "char": "咳",
            "pinyin": "ké",
            "phrase": "咳嗽",
            "prompt": "咳嗽的咳",
            "audio": "assets/audio/c_4e3563137a.mp3"
          },
          {
            "char": "嗽",
            "pinyin": "sòu",
            "phrase": "咳嗽",
            "prompt": "咳嗽的嗽",
            "audio": "assets/audio/c_856fc4cd29.mp3"
          },
          {
            "char": "唠",
            "pinyin": "láo",
            "phrase": "唠叨",
            "prompt": "唠叨的唠",
            "audio": "assets/audio/c_2172faac75.mp3"
          },
          {
            "char": "叨",
            "pinyin": "dāo",
            "phrase": "唠叨",
            "prompt": "唠叨的叨",
            "audio": "assets/audio/c_5421a4cd6a.mp3"
          },
          {
            "char": "吆",
            "pinyin": "yāo",
            "phrase": "吆喝",
            "prompt": "吆喝的吆",
            "audio": "assets/audio/c_0898ba7314.mp3"
          },
          {
            "char": "讽",
            "pinyin": "fěng",
            "phrase": "讽刺",
            "prompt": "讽刺的讽",
            "audio": "assets/audio/c_d51abadb44.mp3"
          },
          {
            "char": "诫",
            "pinyin": "jiè",
            "phrase": "告诫",
            "prompt": "告诫的诫",
            "audio": "assets/audio/c_00f68e0570.mp3"
          },
          {
            "char": "辩",
            "pinyin": "biàn",
            "phrase": "争辩",
            "prompt": "争辩的辩",
            "audio": "assets/audio/c_4be1881710.mp3"
          }
        ]
      }
    ]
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
