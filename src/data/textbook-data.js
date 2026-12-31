/**
 * 小学生家长减负工作台 · 同步教材字库数据（v2.3 现行修订版 · MIT 兼容）
 *
 * 来源与许可说明：
 * - 源表：data/curriculum_g1s_g1x_g2s.csv（构建脚本 scripts/build-textbook-data.py）
 * - 课表与写字表依据：国家中小学智慧教育平台《义务教育教科书·语文》（2022课标修订版）
 *   一上（2024秋修订版）/ 一下（2025春修订版）/ 二上（2025秋修订版）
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
            "pinyin": "dīng",
            "phrase": "钉子",
            "prompt": "钉子的钉",
            "audio": "assets/audio/c_97517644c0.mp3"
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
            "pinyin": "dé",
            "phrase": "得到",
            "prompt": "得到的得",
            "audio": "assets/audio/c_f456dda387.mp3"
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
