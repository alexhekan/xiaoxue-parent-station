/**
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
  var TEXTBOOK_VOLUMES = [
  {
    "id": "g1s",
    "label": "一年级上册",
    "edition": "统编版（2024年秋季修订新版）",
    "status": "verified",
    "writingCount": 100,
    "recognitionCount": 6,
    "lessonCount": 26,
    "charTypeSummary": "写字表 100 字（25 课/园地）+ 识字1 会认字 6 字",
    "source": "国家中小学智慧教育平台统编版教材目录（经 primary-chinese-kb V1.4_20261204 核对整理）",
    "editionNote": "2024新版已调整课序（如《日月山川》《对韵歌》《两件宝》），与2016版不同。",
    "lessons": [
      {
        "id": "1A-L01-R",
        "unit": "第1单元",
        "title": "识字1：天地人（会认字）",
        "lessonTitle": "识字1：天地人",
        "category": "会认字",
        "items": [
          {
            "char": "天",
            "pinyin": "tiān",
            "phrase": "天地",
            "prompt": "天地的天",
            "audio": "assets/audio/c_8b3b887776.mp3"
          },
          {
            "char": "地",
            "pinyin": "dì",
            "phrase": "天地",
            "prompt": "天地的地",
            "audio": "assets/audio/c_0160e3947c.mp3"
          },
          {
            "char": "人",
            "pinyin": "rén",
            "phrase": "人民",
            "prompt": "人民的人",
            "audio": "assets/audio/c_f091473ec9.mp3"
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
        "id": "1A-L02-W",
        "unit": "第1单元",
        "title": "识字2：金木水火土（会写字）",
        "lessonTitle": "识字2：金木水火土",
        "category": "会写字",
        "items": [
          {
            "char": "一",
            "pinyin": "yī",
            "phrase": "一心",
            "prompt": "一心的一",
            "audio": "assets/audio/c_6ce57e4c6a.mp3"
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
            "phrase": "三月",
            "prompt": "三月的三",
            "audio": "assets/audio/c_cf05d7e6d4.mp3"
          },
          {
            "char": "上",
            "pinyin": "shàng",
            "phrase": "上下",
            "prompt": "上下的上",
            "audio": "assets/audio/c_28e8f9af01.mp3"
          }
        ]
      },
      {
        "id": "1A-L03-W",
        "unit": "第1单元",
        "title": "识字3：口耳目手足（会写字）",
        "lessonTitle": "识字3：口耳目手足",
        "category": "会写字",
        "items": [
          {
            "char": "口",
            "pinyin": "kǒu",
            "phrase": "人口",
            "prompt": "人口的口",
            "audio": "assets/audio/c_adcc21566e.mp3"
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
        "id": "1A-L04-W",
        "unit": "第1单元",
        "title": "识字4：日月山川（会写字）",
        "lessonTitle": "识字4：日月山川",
        "category": "会写字",
        "items": [
          {
            "char": "日",
            "pinyin": "rì",
            "phrase": "日月",
            "prompt": "日月的日",
            "audio": "assets/audio/c_1c301e3efa.mp3"
          },
          {
            "char": "火",
            "pinyin": "huǒ",
            "phrase": "火山",
            "prompt": "火山的火",
            "audio": "assets/audio/c_005b25033f.mp3"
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
        "id": "1A-L05-W",
        "unit": "第1单元",
        "title": "语文园地1（会写字）",
        "lessonTitle": "语文园地1",
        "category": "会写字",
        "items": [
          {
            "char": "六",
            "pinyin": "liù",
            "phrase": "六月",
            "prompt": "六月的六",
            "audio": "assets/audio/c_d7cc5c6723.mp3"
          },
          {
            "char": "七",
            "pinyin": "qī",
            "phrase": "七月",
            "prompt": "七月的七",
            "audio": "assets/audio/c_9b55c79423.mp3"
          },
          {
            "char": "八",
            "pinyin": "bā",
            "phrase": "八方",
            "prompt": "八方的八",
            "audio": "assets/audio/c_281a897699.mp3"
          },
          {
            "char": "十",
            "pinyin": "shí",
            "phrase": "十分",
            "prompt": "十分的十",
            "audio": "assets/audio/c_b5a59252cc.mp3"
          }
        ]
      },
      {
        "id": "1A-L08-W",
        "unit": "第2单元",
        "title": "语文园地2（会写字）",
        "lessonTitle": "语文园地2",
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
            "phrase": "国王",
            "prompt": "国王的王",
            "audio": "assets/audio/c_b1407c34cc.mp3"
          }
        ]
      },
      {
        "id": "1A-L14-W",
        "unit": "第3单元",
        "title": "语文园地3（会写字）",
        "lessonTitle": "语文园地3",
        "category": "会写字",
        "items": [
          {
            "char": "午",
            "pinyin": "wǔ",
            "phrase": "上午",
            "prompt": "上午的午",
            "audio": "assets/audio/c_8d256031ce.mp3"
          },
          {
            "char": "下",
            "pinyin": "xià",
            "phrase": "上下",
            "prompt": "上下的下",
            "audio": "assets/audio/c_1076550445.mp3"
          }
        ]
      },
      {
        "id": "1A-L20-W",
        "unit": "第4单元",
        "title": "语文园地4（会写字）",
        "lessonTitle": "语文园地4",
        "category": "会写字",
        "items": [
          {
            "char": "个",
            "pinyin": "gè",
            "phrase": "个子",
            "prompt": "个子的个",
            "audio": "assets/audio/c_1352acbc76.mp3"
          },
          {
            "char": "去",
            "pinyin": "qù",
            "phrase": "去年",
            "prompt": "去年的去",
            "audio": "assets/audio/c_0155aa5a8d.mp3"
          }
        ]
      },
      {
        "id": "1A-L21-W",
        "unit": "第5单元",
        "title": "第1课：秋天（会写字）",
        "lessonTitle": "第1课：秋天",
        "category": "会写字",
        "items": [
          {
            "char": "了",
            "pinyin": "le",
            "phrase": "为了",
            "prompt": "为了的了",
            "audio": "assets/audio/c_92cf8b6b01.mp3"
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
            "phrase": "大地",
            "prompt": "大地的大",
            "audio": "assets/audio/c_27f7d1179a.mp3"
          },
          {
            "char": "人",
            "pinyin": "rén",
            "phrase": "人民",
            "prompt": "人民的人",
            "audio": "assets/audio/c_f091473ec9.mp3"
          }
        ]
      },
      {
        "id": "1A-L22-W",
        "unit": "第5单元",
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
            "phrase": "西瓜",
            "prompt": "西瓜的西",
            "audio": "assets/audio/c_f2f8bf2d39.mp3"
          }
        ]
      },
      {
        "id": "1A-L23-W",
        "unit": "第5单元",
        "title": "第3课：雪地里的小画家（会写字）",
        "lessonTitle": "第3课：雪地里的小画家",
        "category": "会写字",
        "items": [
          {
            "char": "竹",
            "pinyin": "zhú",
            "phrase": "竹叶",
            "prompt": "竹叶的竹",
            "audio": "assets/audio/c_606e3b5298.mp3"
          },
          {
            "char": "马",
            "pinyin": "mǎ",
            "phrase": "马路",
            "prompt": "马路的马",
            "audio": "assets/audio/c_d3fc74f103.mp3"
          },
          {
            "char": "牙",
            "pinyin": "yá",
            "phrase": "月牙",
            "prompt": "月牙的牙",
            "audio": "assets/audio/c_0745c18bae.mp3"
          },
          {
            "char": "用",
            "pinyin": "yòng",
            "phrase": "不用",
            "prompt": "不用的用",
            "audio": "assets/audio/c_dc0b29437c.mp3"
          },
          {
            "char": "几",
            "pinyin": "jǐ",
            "phrase": "几时",
            "prompt": "几时的几",
            "audio": "assets/audio/c_6779b3484c.mp3"
          }
        ]
      },
      {
        "id": "1A-L24-W",
        "unit": "第5单元",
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
            "phrase": "小桥",
            "prompt": "小桥的小",
            "audio": "assets/audio/c_2f5aaf8ce4.mp3"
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
            "phrase": "可是",
            "prompt": "可是的是",
            "audio": "assets/audio/c_8f03182cc0.mp3"
          },
          {
            "char": "天",
            "pinyin": "tiān",
            "phrase": "秋天",
            "prompt": "秋天的天",
            "audio": "assets/audio/c_5b4ccd3ac7.mp3"
          }
        ]
      },
      {
        "id": "1A-L25-W",
        "unit": "第5单元",
        "title": "语文园地5（会写字）",
        "lessonTitle": "语文园地5",
        "category": "会写字",
        "items": [
          {
            "char": "女",
            "pinyin": "nǚ",
            "phrase": "女生",
            "prompt": "女生的女",
            "audio": "assets/audio/c_b2af274f40.mp3"
          },
          {
            "char": "开",
            "pinyin": "kāi",
            "phrase": "开花",
            "prompt": "开花的开",
            "audio": "assets/audio/c_1fcd8ee9d0.mp3"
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
        "id": "1A-L26-W",
        "unit": "第6单元",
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
            "phrase": "雨水",
            "prompt": "雨水的雨",
            "audio": "assets/audio/c_1e13b2aa16.mp3"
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
            "phrase": "山川",
            "prompt": "山川的山",
            "audio": "assets/audio/c_c521f45608.mp3"
          },
          {
            "char": "水",
            "pinyin": "shuǐ",
            "phrase": "水果",
            "prompt": "水果的水",
            "audio": "assets/audio/c_7f3e187ef9.mp3"
          }
        ]
      },
      {
        "id": "1A-L27-W",
        "unit": "第6单元",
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
            "phrase": "男生",
            "prompt": "男生的男",
            "audio": "assets/audio/c_00b0d83341.mp3"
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
            "phrase": "积木",
            "prompt": "积木的木",
            "audio": "assets/audio/c_b392133df5.mp3"
          },
          {
            "char": "心",
            "pinyin": "xīn",
            "phrase": "心中",
            "prompt": "心中的心",
            "audio": "assets/audio/c_0791596e19.mp3"
          }
        ]
      },
      {
        "id": "1A-L28-W",
        "unit": "第6单元",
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
            "audio": "assets/audio/c_03fc41c5e9.mp3"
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
            "phrase": "不同",
            "prompt": "不同的不",
            "audio": "assets/audio/c_71a99ac9df.mp3"
          },
          {
            "char": "少",
            "pinyin": "shǎo",
            "phrase": "很少",
            "prompt": "很少的少",
            "audio": "assets/audio/c_560ad20512.mp3"
          }
        ]
      },
      {
        "id": "1A-L29-W",
        "unit": "第6单元",
        "title": "识字8：升国旗（会写字）",
        "lessonTitle": "识字8：升国旗",
        "category": "会写字",
        "items": [
          {
            "char": "中",
            "pinyin": "zhōng",
            "phrase": "中间",
            "prompt": "中间的中",
            "audio": "assets/audio/c_1767f35a77.mp3"
          },
          {
            "char": "五",
            "pinyin": "wǔ",
            "phrase": "五官",
            "prompt": "五官的五",
            "audio": "assets/audio/c_6a39ba5721.mp3"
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
            "phrase": "正好",
            "prompt": "正好的正",
            "audio": "assets/audio/c_3928a52e38.mp3"
          }
        ]
      },
      {
        "id": "1A-L30-W",
        "unit": "第6单元",
        "title": "语文园地6（会写字）",
        "lessonTitle": "语文园地6",
        "category": "会写字",
        "items": [
          {
            "char": "工",
            "pinyin": "gōng",
            "phrase": "工人",
            "prompt": "工人的工",
            "audio": "assets/audio/c_d5a7698f62.mp3"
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
            "phrase": "门卫",
            "prompt": "门卫的门",
            "audio": "assets/audio/c_1a2059ca3a.mp3"
          },
          {
            "char": "卫",
            "pinyin": "wèi",
            "phrase": "门卫",
            "prompt": "门卫的卫",
            "audio": "assets/audio/c_5788e32b85.mp3"
          }
        ]
      },
      {
        "id": "1A-L31-W",
        "unit": "第7单元",
        "title": "第5课：小小的船（会写字）",
        "lessonTitle": "第5课：小小的船",
        "category": "会写字",
        "items": [
          {
            "char": "月",
            "pinyin": "yuè",
            "phrase": "日月",
            "prompt": "日月的月",
            "audio": "assets/audio/c_a148564987.mp3"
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
            "phrase": "两头",
            "prompt": "两头的头",
            "audio": "assets/audio/c_f2dbc2c12d.mp3"
          },
          {
            "char": "里",
            "pinyin": "lǐ",
            "phrase": "里外",
            "prompt": "里外的里",
            "audio": "assets/audio/c_d580d38afe.mp3"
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
        "id": "1A-L32-W",
        "unit": "第7单元",
        "title": "第6课：影子（会写字）",
        "lessonTitle": "第6课：影子",
        "category": "会写字",
        "items": [
          {
            "char": "在",
            "pinyin": "zài",
            "phrase": "正在",
            "prompt": "正在的在",
            "audio": "assets/audio/c_dc8b220596.mp3"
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
          }
        ]
      },
      {
        "id": "1A-L33-W",
        "unit": "第7单元",
        "title": "第7课：两件宝（会写字）",
        "lessonTitle": "第7课：两件宝",
        "category": "会写字",
        "items": [
          {
            "char": "和",
            "pinyin": "hé",
            "phrase": "和平",
            "prompt": "和平的和",
            "audio": "assets/audio/c_21a00ad8b1.mp3"
          },
          {
            "char": "也",
            "pinyin": "yě",
            "phrase": "也许",
            "prompt": "也许的也",
            "audio": "assets/audio/c_971c5dfba5.mp3"
          },
          {
            "char": "又",
            "pinyin": "yòu",
            "phrase": "又名",
            "prompt": "又名的又",
            "audio": "assets/audio/c_736307b4ce.mp3"
          },
          {
            "char": "才",
            "pinyin": "cái",
            "phrase": "才能",
            "prompt": "才能的才",
            "audio": "assets/audio/c_ddd6b46313.mp3"
          }
        ]
      },
      {
        "id": "1A-L34-W",
        "unit": "第7单元",
        "title": "语文园地7（会写字）",
        "lessonTitle": "语文园地7",
        "category": "会写字",
        "items": [
          {
            "char": "爸",
            "pinyin": "bà",
            "phrase": "老爸",
            "prompt": "老爸的爸",
            "audio": "assets/audio/c_b8a31c46e0.mp3"
          },
          {
            "char": "妈",
            "pinyin": "mā",
            "phrase": "大妈",
            "prompt": "大妈的妈",
            "audio": "assets/audio/c_a1d017c66c.mp3"
          }
        ]
      },
      {
        "id": "1A-L35-W",
        "unit": "第8单元",
        "title": "第8课：比尾巴（会写字）",
        "lessonTitle": "第8课：比尾巴",
        "category": "会写字",
        "items": [
          {
            "char": "比",
            "pinyin": "bǐ",
            "phrase": "比较",
            "prompt": "比较的比",
            "audio": "assets/audio/c_877d8e79f1.mp3"
          },
          {
            "char": "巴",
            "pinyin": "bā",
            "phrase": "尾巴",
            "prompt": "尾巴的巴",
            "audio": "assets/audio/c_a775d97f33.mp3"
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
            "phrase": "公鸡",
            "prompt": "公鸡的公",
            "audio": "assets/audio/c_1c025c9039.mp3"
          }
        ]
      },
      {
        "id": "1A-L36-W",
        "unit": "第8单元",
        "title": "第9课：乌鸦喝水（会写字）",
        "lessonTitle": "第9课：乌鸦喝水",
        "category": "会写字",
        "items": [
          {
            "char": "只",
            "pinyin": "zhī",
            "phrase": "一只鸟",
            "prompt": "一只鸟的只",
            "audio": "assets/audio/c_e9d333f2d2.mp3"
          },
          {
            "char": "多",
            "pinyin": "duō",
            "phrase": "多么",
            "prompt": "多么的多",
            "audio": "assets/audio/c_1d434dea69.mp3"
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
            "phrase": "出来",
            "prompt": "出来的出",
            "audio": "assets/audio/c_65304091a6.mp3"
          }
        ]
      },
      {
        "id": "1A-L37-W",
        "unit": "第8单元",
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
            "phrase": "半空",
            "prompt": "半空的半",
            "audio": "assets/audio/c_c8eb37b83e.mp3"
          },
          {
            "char": "你",
            "pinyin": "nǐ",
            "phrase": "你们",
            "prompt": "你们的你",
            "audio": "assets/audio/c_17691a328c.mp3"
          },
          {
            "char": "有",
            "pinyin": "yǒu",
            "phrase": "没有",
            "prompt": "没有的有",
            "audio": "assets/audio/c_f8b6f81ddd.mp3"
          }
        ]
      },
      {
        "id": "1A-L38-W",
        "unit": "第8单元",
        "title": "语文园地8（会写字）",
        "lessonTitle": "语文园地8",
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
            "phrase": "小羊",
            "prompt": "小羊的羊",
            "audio": "assets/audio/c_59b3bce5e4.mp3"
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
            "phrase": "白菜",
            "prompt": "白菜的白",
            "audio": "assets/audio/c_8fd325019f.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g1x",
    "label": "一年级下册",
    "edition": "统编版（2025年春季修订版）",
    "status": "verified",
    "writingCount": 200,
    "recognitionCount": 0,
    "lessonCount": 36,
    "charTypeSummary": "写字表 200 字（36 课/园地）",
    "source": "国家中小学智慧教育平台统编版教材目录（经 primary-chinese-kb V1.4_20261204 核对整理）",
    "editionNote": "仅收录写字表（会写字）；与早期2016版可能存在个别课次差异。",
    "lessons": [
      {
        "id": "1B-L01-W",
        "unit": "第1单元",
        "title": "识字1：春夏秋冬（会写字）",
        "lessonTitle": "识字1：春夏秋冬",
        "category": "会写字",
        "items": [
          {
            "char": "春",
            "pinyin": "chūn",
            "phrase": "春风",
            "prompt": "春风的春",
            "audio": "assets/audio/c_37af1ac31c.mp3"
          },
          {
            "char": "冬",
            "pinyin": "dōng",
            "phrase": "冬雪",
            "prompt": "冬雪的冬",
            "audio": "assets/audio/c_6a58383a62.mp3"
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
            "phrase": "红花",
            "prompt": "红花的花",
            "audio": "assets/audio/c_9f42214491.mp3"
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
            "phrase": "入口",
            "prompt": "入口的入",
            "audio": "assets/audio/c_35ebfa105c.mp3"
          }
        ]
      },
      {
        "id": "1B-L02-W",
        "unit": "第1单元",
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
            "phrase": "古代",
            "prompt": "古代的古",
            "audio": "assets/audio/c_05241a2069.mp3"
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
        "id": "1B-L03-W",
        "unit": "第1单元",
        "title": "识字3：小青蛙（会写字）",
        "lessonTitle": "识字3：小青蛙",
        "category": "会写字",
        "items": [
          {
            "char": "青",
            "pinyin": "qīng",
            "phrase": "青蛙",
            "prompt": "青蛙的青",
            "audio": "assets/audio/c_96e5d5f1cd.mp3"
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
            "phrase": "生病",
            "prompt": "生病的生",
            "audio": "assets/audio/c_03fa422dbd.mp3"
          }
        ]
      },
      {
        "id": "1B-L04-W",
        "unit": "第1单元",
        "title": "识字4：猜字谜（会写字）",
        "lessonTitle": "识字4：猜字谜",
        "category": "会写字",
        "items": [
          {
            "char": "字",
            "pinyin": "zì",
            "phrase": "字谜",
            "prompt": "字谜的字",
            "audio": "assets/audio/c_84c4f27f97.mp3"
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
            "phrase": "感动",
            "prompt": "感动的动",
            "audio": "assets/audio/c_3844899cfe.mp3"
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
            "phrase": "无法",
            "prompt": "无法的无",
            "audio": "assets/audio/c_6f74458494.mp3"
          },
          {
            "char": "明",
            "pinyin": "míng",
            "phrase": "明亮",
            "prompt": "明亮的明",
            "audio": "assets/audio/c_79eb098821.mp3"
          }
        ]
      },
      {
        "id": "1B-L05-W",
        "unit": "第1单元",
        "title": "语文园地1（会写字）",
        "lessonTitle": "语文园地1",
        "category": "会写字",
        "items": [
          {
            "char": "文",
            "pinyin": "wén",
            "phrase": "课文",
            "prompt": "课文的文",
            "audio": "assets/audio/c_6008674525.mp3"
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
            "phrase": "卡片",
            "prompt": "卡片的片",
            "audio": "assets/audio/c_d2c6d7e8d5.mp3"
          },
          {
            "char": "合",
            "pinyin": "hé",
            "phrase": "合唱",
            "prompt": "合唱的合",
            "audio": "assets/audio/c_8a56fc2d62.mp3"
          }
        ]
      },
      {
        "id": "1B-L06-W",
        "unit": "第2单元",
        "title": "第1课：热爱中国共产党（会写字）",
        "lessonTitle": "第1课：热爱中国共产党",
        "category": "会写字",
        "items": [
          {
            "char": "共",
            "pinyin": "gòng",
            "phrase": "共同",
            "prompt": "共同的共",
            "audio": "assets/audio/c_f37fe4a07d.mp3"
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
            "phrase": "党员",
            "prompt": "党员的党",
            "audio": "assets/audio/c_704b94cfbb.mp3"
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
            "phrase": "阳光",
            "prompt": "阳光的光",
            "audio": "assets/audio/c_66333e102d.mp3"
          }
        ]
      },
      {
        "id": "1B-L07-W",
        "unit": "第2单元",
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
            "phrase": "主席",
            "prompt": "主席的主",
            "audio": "assets/audio/c_baa60fcfd9.mp3"
          },
          {
            "char": "江",
            "pinyin": "jiāng",
            "phrase": "江水",
            "prompt": "江水的江",
            "audio": "assets/audio/c_8c946650eb.mp3"
          },
          {
            "char": "住",
            "pinyin": "zhù",
            "phrase": "居住",
            "prompt": "居住的住",
            "audio": "assets/audio/c_fdd422ca6a.mp3"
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
            "phrase": "以后",
            "prompt": "以后的后",
            "audio": "assets/audio/c_daf61dd3f1.mp3"
          }
        ]
      },
      {
        "id": "1B-L08-W",
        "unit": "第2单元",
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
            "phrase": "有的",
            "prompt": "有的的的",
            "audio": "assets/audio/c_9a58ab063f.mp3"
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
            "phrase": "北方",
            "prompt": "北方的北",
            "audio": "assets/audio/c_c3d33efd48.mp3"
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
        "id": "1B-L09-W",
        "unit": "第2单元",
        "title": "语文园地2（会写字）",
        "lessonTitle": "语文园地2",
        "category": "会写字",
        "items": [
          {
            "char": "写",
            "pinyin": "xiě",
            "phrase": "写字",
            "prompt": "写字的写",
            "audio": "assets/audio/c_ab9cfc0778.mp3"
          },
          {
            "char": "认",
            "pinyin": "rèn",
            "phrase": "认识",
            "prompt": "认识的认",
            "audio": "assets/audio/c_e12d6e6511.mp3"
          }
        ]
      },
      {
        "id": "1B-L10-W",
        "unit": "第3单元",
        "title": "第4课：小公鸡和小鸭子（会写字）",
        "lessonTitle": "第4课：小公鸡和小鸭子",
        "category": "会写字",
        "items": [
          {
            "char": "走",
            "pinyin": "zǒu",
            "phrase": "走出",
            "prompt": "走出的走",
            "audio": "assets/audio/c_24c6c9a659.mp3"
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
            "phrase": "让开",
            "prompt": "让开的让",
            "audio": "assets/audio/c_6ed12e0285.mp3"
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
        "id": "1B-L11-W",
        "unit": "第3单元",
        "title": "第5课：树和喜鹊（会写字）",
        "lessonTitle": "第5课：树和喜鹊",
        "category": "会写字",
        "items": [
          {
            "char": "从",
            "pinyin": "cóng",
            "phrase": "从前",
            "prompt": "从前的从",
            "audio": "assets/audio/c_206705c0d0.mp3"
          },
          {
            "char": "好",
            "pinyin": "hǎo",
            "phrase": "好看",
            "prompt": "好看的好",
            "audio": "assets/audio/c_293d626094.mp3"
          },
          {
            "char": "们",
            "pinyin": "men",
            "phrase": "他们",
            "prompt": "他们的们",
            "audio": "assets/audio/c_5caec9b9bc.mp3"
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
            "phrase": "回来",
            "prompt": "回来的回",
            "audio": "assets/audio/c_dd9f726883.mp3"
          }
        ]
      },
      {
        "id": "1B-L12-W",
        "unit": "第3单元",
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
            "phrase": "看书",
            "prompt": "看书的书",
            "audio": "assets/audio/c_e08022b623.mp3"
          },
          {
            "char": "画",
            "pinyin": "huà",
            "phrase": "图画",
            "prompt": "图画的画",
            "audio": "assets/audio/c_c91ea32c21.mp3"
          },
          {
            "char": "毛",
            "pinyin": "máo",
            "phrase": "羽毛",
            "prompt": "羽毛的毛",
            "audio": "assets/audio/c_da37be2e66.mp3"
          }
        ]
      },
      {
        "id": "1B-L13-W",
        "unit": "第3单元",
        "title": "语文园地3（会写字）",
        "lessonTitle": "语文园地3",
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
            "phrase": "公斤",
            "prompt": "公斤的斤",
            "audio": "assets/audio/c_9decdeda6a.mp3"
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
        "id": "1B-L14-W",
        "unit": "第4单元",
        "title": "第7课：静夜思（会写字）",
        "lessonTitle": "第7课：静夜思",
        "category": "会写字",
        "items": [
          {
            "char": "思",
            "pinyin": "sī",
            "phrase": "思念",
            "prompt": "思念的思",
            "audio": "assets/audio/c_0aea202998.mp3"
          },
          {
            "char": "床",
            "pinyin": "chuáng",
            "phrase": "床前",
            "prompt": "床前的床",
            "audio": "assets/audio/c_731ee5d0b7.mp3"
          },
          {
            "char": "前",
            "pinyin": "qián",
            "phrase": "床前",
            "prompt": "床前的前",
            "audio": "assets/audio/c_cae0277d6f.mp3"
          },
          {
            "char": "地",
            "pinyin": "dì",
            "phrase": "地上",
            "prompt": "地上的地",
            "audio": "assets/audio/c_8c4df29617.mp3"
          },
          {
            "char": "故",
            "pinyin": "gù",
            "phrase": "故乡",
            "prompt": "故乡的故",
            "audio": "assets/audio/c_66771ee6ca.mp3"
          },
          {
            "char": "乡",
            "pinyin": "xiāng",
            "phrase": "乡亲",
            "prompt": "乡亲的乡",
            "audio": "assets/audio/c_95ce61090a.mp3"
          }
        ]
      },
      {
        "id": "1B-L15-W",
        "unit": "第4单元",
        "title": "第8课：夜色（会写字）",
        "lessonTitle": "第8课：夜色",
        "category": "会写字",
        "items": [
          {
            "char": "色",
            "pinyin": "sè",
            "phrase": "夜色",
            "prompt": "夜色的色",
            "audio": "assets/audio/c_13571a087e.mp3"
          },
          {
            "char": "把",
            "pinyin": "bǎ",
            "phrase": "把手",
            "prompt": "把手的把",
            "audio": "assets/audio/c_e73c037313.mp3"
          },
          {
            "char": "讲",
            "pinyin": "jiǎng",
            "phrase": "讲故事",
            "prompt": "讲故事的讲",
            "audio": "assets/audio/c_4a4cd0a216.mp3"
          },
          {
            "char": "样",
            "pinyin": "yàng",
            "phrase": "一样",
            "prompt": "一样的样",
            "audio": "assets/audio/c_9813e994c9.mp3"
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
        "id": "1B-L16-W",
        "unit": "第4单元",
        "title": "第9课：端午粽（会写字）",
        "lessonTitle": "第9课：端午粽",
        "category": "会写字",
        "items": [
          {
            "char": "节",
            "pinyin": "jié",
            "phrase": "端午节",
            "prompt": "端午节的节",
            "audio": "assets/audio/c_88c014e2a5.mp3"
          },
          {
            "char": "米",
            "pinyin": "mǐ",
            "phrase": "糯米",
            "prompt": "糯米的米",
            "audio": "assets/audio/c_8d56353a44.mp3"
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
            "phrase": "好吃",
            "prompt": "好吃的吃",
            "audio": "assets/audio/c_07b2e1c052.mp3"
          },
          {
            "char": "肉",
            "pinyin": "ròu",
            "phrase": "鲜肉",
            "prompt": "鲜肉的肉",
            "audio": "assets/audio/c_519dadd537.mp3"
          }
        ]
      },
      {
        "id": "1B-L17-W",
        "unit": "第4单元",
        "title": "语文园地4（会写字）",
        "lessonTitle": "语文园地4",
        "category": "会写字",
        "items": [
          {
            "char": "册",
            "pinyin": "cè",
            "phrase": "书册",
            "prompt": "书册的册",
            "audio": "assets/audio/c_725b6f9ddb.mp3"
          },
          {
            "char": "支",
            "pinyin": "zhī",
            "phrase": "支持",
            "prompt": "支持的支",
            "audio": "assets/audio/c_e06e1dcb69.mp3"
          },
          {
            "char": "电",
            "pinyin": "diàn",
            "phrase": "电视",
            "prompt": "电视的电",
            "audio": "assets/audio/c_42b1fc7bf6.mp3"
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
        "id": "1B-L18-W",
        "unit": "第5单元",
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
            "phrase": "创造",
            "prompt": "创造的造",
            "audio": "assets/audio/c_765ab01828.mp3"
          },
          {
            "char": "运",
            "pinyin": "yùn",
            "phrase": "运输",
            "prompt": "运输的运",
            "audio": "assets/audio/c_e5eac3c8d5.mp3"
          },
          {
            "char": "欢",
            "pinyin": "huān",
            "phrase": "欢乐",
            "prompt": "欢乐的欢",
            "audio": "assets/audio/c_e70ba294fe.mp3"
          },
          {
            "char": "房",
            "pinyin": "fáng",
            "phrase": "房前",
            "prompt": "房前的房",
            "audio": "assets/audio/c_da8c0a1d7f.mp3"
          },
          {
            "char": "网",
            "pinyin": "wǎng",
            "phrase": "结网",
            "prompt": "结网的网",
            "audio": "assets/audio/c_b7bdd7121b.mp3"
          }
        ]
      },
      {
        "id": "1B-L19-W",
        "unit": "第5单元",
        "title": "识字6：古对今（会写字）",
        "lessonTitle": "识字6：古对今",
        "category": "会写字",
        "items": [
          {
            "char": "对",
            "pinyin": "duì",
            "phrase": "对方",
            "prompt": "对方的对",
            "audio": "assets/audio/c_939c74533f.mp3"
          },
          {
            "char": "今",
            "pinyin": "jīn",
            "phrase": "古今",
            "prompt": "古今的今",
            "audio": "assets/audio/c_39c23b418d.mp3"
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
            "phrase": "鸟语",
            "prompt": "鸟语的语",
            "audio": "assets/audio/c_575dc04cb3.mp3"
          }
        ]
      },
      {
        "id": "1B-L20-W",
        "unit": "第5单元",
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
            "phrase": "沙包",
            "prompt": "沙包的沙",
            "audio": "assets/audio/c_efbeb38dd8.mp3"
          },
          {
            "char": "包",
            "pinyin": "bāo",
            "phrase": "沙包",
            "prompt": "沙包的包",
            "audio": "assets/audio/c_6ae0147045.mp3"
          }
        ]
      },
      {
        "id": "1B-L21-W",
        "unit": "第5单元",
        "title": "识字8：人之初（会写字）",
        "lessonTitle": "识字8：人之初",
        "category": "会写字",
        "items": [
          {
            "char": "近",
            "pinyin": "jìn",
            "phrase": "相近",
            "prompt": "相近的近",
            "audio": "assets/audio/c_eb6136fc21.mp3"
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
            "phrase": "学习",
            "prompt": "学习的学",
            "audio": "assets/audio/c_58403258ec.mp3"
          },
          {
            "char": "玉",
            "pinyin": "yù",
            "phrase": "玉石",
            "prompt": "玉石的玉",
            "audio": "assets/audio/c_b706e6a1c8.mp3"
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
        "id": "1B-L22-W",
        "unit": "第5单元",
        "title": "语文园地5（会写字）",
        "lessonTitle": "语文园地5",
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
            "phrase": "怀抱",
            "prompt": "怀抱的抱",
            "audio": "assets/audio/c_914ad7b7c4.mp3"
          }
        ]
      },
      {
        "id": "1B-L23-W",
        "unit": "第6单元",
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
            "phrase": "采莲",
            "prompt": "采莲的采",
            "audio": "assets/audio/c_b90b1bee2b.mp3"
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
        "id": "1B-L24-W",
        "unit": "第6单元",
        "title": "第11课：浪花（会写字）",
        "lessonTitle": "第11课：浪花",
        "category": "会写字",
        "items": [
          {
            "char": "眼",
            "pinyin": "yǎn",
            "phrase": "眼泪",
            "prompt": "眼泪的眼",
            "audio": "assets/audio/c_446e28b797.mp3"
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
            "phrase": "贝壳",
            "prompt": "贝壳的贝",
            "audio": "assets/audio/c_89040d351e.mp3"
          },
          {
            "char": "气",
            "pinyin": "qì",
            "phrase": "淘气",
            "prompt": "淘气的气",
            "audio": "assets/audio/c_b61a01fb0e.mp3"
          },
          {
            "char": "娃",
            "pinyin": "wá",
            "phrase": "女娃",
            "prompt": "女娃的娃",
            "audio": "assets/audio/c_335c9259f2.mp3"
          }
        ]
      },
      {
        "id": "1B-L25-W",
        "unit": "第6单元",
        "title": "第12课：荷叶圆圆（会写字）",
        "lessonTitle": "第12课：荷叶圆圆",
        "category": "会写字",
        "items": [
          {
            "char": "机",
            "pinyin": "jī",
            "phrase": "手机",
            "prompt": "手机的机",
            "audio": "assets/audio/c_6e659ccc3c.mp3"
          },
          {
            "char": "台",
            "pinyin": "tái",
            "phrase": "台灯",
            "prompt": "台灯的台",
            "audio": "assets/audio/c_601f5d04ec.mp3"
          },
          {
            "char": "唱",
            "pinyin": "chàng",
            "phrase": "歌唱",
            "prompt": "歌唱的唱",
            "audio": "assets/audio/c_3c24260066.mp3"
          },
          {
            "char": "伞",
            "pinyin": "sǎn",
            "phrase": "凉伞",
            "prompt": "凉伞的伞",
            "audio": "assets/audio/c_0555a5f297.mp3"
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
        "id": "1B-L26-W",
        "unit": "第6单元",
        "title": "第13课：要下雨了（会写字）",
        "lessonTitle": "第13课：要下雨了",
        "category": "会写字",
        "items": [
          {
            "char": "这",
            "pinyin": "zhè",
            "phrase": "这个",
            "prompt": "这个的这",
            "audio": "assets/audio/c_41954daeeb.mp3"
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
            "phrase": "水面",
            "prompt": "水面的面",
            "audio": "assets/audio/c_486dde64b8.mp3"
          },
          {
            "char": "问",
            "pinyin": "wèn",
            "phrase": "问好",
            "prompt": "问好的问",
            "audio": "assets/audio/c_88076502f5.mp3"
          },
          {
            "char": "加",
            "pinyin": "jiā",
            "phrase": "加快",
            "prompt": "加快的加",
            "audio": "assets/audio/c_9c0b18ba6d.mp3"
          }
        ]
      },
      {
        "id": "1B-L27-W",
        "unit": "第6单元",
        "title": "语文园地6（会写字）",
        "lessonTitle": "语文园地6",
        "category": "会写字",
        "items": [
          {
            "char": "豆",
            "pinyin": "dòu",
            "phrase": "绿豆",
            "prompt": "绿豆的豆",
            "audio": "assets/audio/c_a7816ed038.mp3"
          },
          {
            "char": "斗",
            "pinyin": "dǒu",
            "phrase": "烟斗",
            "prompt": "烟斗的斗",
            "audio": "assets/audio/c_0ac3ee4b73.mp3"
          }
        ]
      },
      {
        "id": "1B-L28-W",
        "unit": "第7单元",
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
            "phrase": "道理",
            "prompt": "道理的道",
            "audio": "assets/audio/c_6aacdeed05.mp3"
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
            "phrase": "平安",
            "prompt": "平安的安",
            "audio": "assets/audio/c_2d5f064bed.mp3"
          }
        ]
      },
      {
        "id": "1B-L29-W",
        "unit": "第7单元",
        "title": "第15课：一分钟（会写字）",
        "lessonTitle": "第15课：一分钟",
        "category": "会写字",
        "items": [
          {
            "char": "元",
            "pinyin": "yuán",
            "phrase": "元旦",
            "prompt": "元旦的元",
            "audio": "assets/audio/c_714a12e879.mp3"
          },
          {
            "char": "灯",
            "pinyin": "dēng",
            "phrase": "红灯",
            "prompt": "红灯的灯",
            "audio": "assets/audio/c_6458074220.mp3"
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
        "id": "1B-L30-W",
        "unit": "第7单元",
        "title": "第16课：动物王国开大会（会写字）",
        "lessonTitle": "第16课：动物王国开大会",
        "category": "会写字",
        "items": [
          {
            "char": "国",
            "pinyin": "guó",
            "phrase": "王国",
            "prompt": "王国的国",
            "audio": "assets/audio/c_15b854f864.mp3"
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
            "phrase": "百姓",
            "prompt": "百姓的百",
            "audio": "assets/audio/c_4273065d02.mp3"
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
            "phrase": "时候",
            "prompt": "时候的时",
            "audio": "assets/audio/c_a12ae19503.mp3"
          },
          {
            "char": "点",
            "pinyin": "diǎn",
            "phrase": "八点",
            "prompt": "八点的点",
            "audio": "assets/audio/c_576b3edfc8.mp3"
          },
          {
            "char": "林",
            "pinyin": "lín",
            "phrase": "森林",
            "prompt": "森林的林",
            "audio": "assets/audio/c_5928f33789.mp3"
          }
        ]
      },
      {
        "id": "1B-L31-W",
        "unit": "第7单元",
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
            "phrase": "接着",
            "prompt": "接着的着",
            "audio": "assets/audio/c_9169409f65.mp3"
          },
          {
            "char": "往",
            "pinyin": "wǎng",
            "phrase": "往前",
            "prompt": "往前的往",
            "audio": "assets/audio/c_abe8429dcc.mp3"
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
            "phrase": "兔子",
            "prompt": "兔子的兔",
            "audio": "assets/audio/c_2a0333089f.mp3"
          },
          {
            "char": "进",
            "pinyin": "jìn",
            "phrase": "跑进",
            "prompt": "跑进的进",
            "audio": "assets/audio/c_d620fd71f5.mp3"
          }
        ]
      },
      {
        "id": "1B-L32-W",
        "unit": "第7单元",
        "title": "语文园地7（会写字）",
        "lessonTitle": "语文园地7",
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
            "phrase": "洗澡",
            "prompt": "洗澡的洗",
            "audio": "assets/audio/c_ed181aa80d.mp3"
          }
        ]
      },
      {
        "id": "1B-L33-W",
        "unit": "第8单元",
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
            "phrase": "空中",
            "prompt": "空中的空",
            "audio": "assets/audio/c_d997b2ef62.mp3"
          },
          {
            "char": "还",
            "pinyin": "hái",
            "phrase": "还是",
            "prompt": "还是的还",
            "audio": "assets/audio/c_18ffd50976.mp3"
          },
          {
            "char": "干",
            "pinyin": "gàn",
            "phrase": "树干",
            "prompt": "树干的干",
            "audio": "assets/audio/c_b44fe72d94.mp3"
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
            "phrase": "星空",
            "prompt": "星空的星",
            "audio": "assets/audio/c_b001c9079c.mp3"
          },
          {
            "char": "久",
            "pinyin": "jiǔ",
            "phrase": "不久",
            "prompt": "不久的久",
            "audio": "assets/audio/c_c237979df5.mp3"
          }
        ]
      },
      {
        "id": "1B-L34-W",
        "unit": "第8单元",
        "title": "第19课：咕咚（会写字）",
        "lessonTitle": "第19课：咕咚",
        "category": "会写字",
        "items": [
          {
            "char": "吓",
            "pinyin": "xià",
            "phrase": "吓人",
            "prompt": "吓人的吓",
            "audio": "assets/audio/c_991be16bc0.mp3"
          },
          {
            "char": "为",
            "pinyin": "wèi",
            "phrase": "因为",
            "prompt": "因为的为",
            "audio": "assets/audio/c_06b0313bb3.mp3"
          },
          {
            "char": "怕",
            "pinyin": "pà",
            "phrase": "可怕",
            "prompt": "可怕的怕",
            "audio": "assets/audio/c_f3d808e31b.mp3"
          },
          {
            "char": "家",
            "pinyin": "jiā",
            "phrase": "回家",
            "prompt": "回家的家",
            "audio": "assets/audio/c_69c42071db.mp3"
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
            "phrase": "来到",
            "prompt": "来到的到",
            "audio": "assets/audio/c_7633cd5693.mp3"
          }
        ]
      },
      {
        "id": "1B-L35-W",
        "unit": "第8单元",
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
            "phrase": "左边",
            "prompt": "左边的边",
            "audio": "assets/audio/c_2247a58202.mp3"
          },
          {
            "char": "行",
            "pinyin": "xíng",
            "phrase": "不行",
            "prompt": "不行的行",
            "audio": "assets/audio/c_ab610eef9c.mp3"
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
            "phrase": "赶蝇",
            "prompt": "赶蝇的赶",
            "audio": "assets/audio/c_443ca6b6c6.mp3"
          },
          {
            "char": "过",
            "pinyin": "guò",
            "phrase": "经过",
            "prompt": "经过的过",
            "audio": "assets/audio/c_4281d5ab38.mp3"
          },
          {
            "char": "找",
            "pinyin": "zhǎo",
            "phrase": "找人",
            "prompt": "找人的找",
            "audio": "assets/audio/c_f3617e69b2.mp3"
          }
        ]
      },
      {
        "id": "1B-L36-W",
        "unit": "第8单元",
        "title": "语文园地8（会写字）",
        "lessonTitle": "语文园地8",
        "category": "会写字",
        "items": [
          {
            "char": "页",
            "pinyin": "yè",
            "phrase": "页码",
            "prompt": "页码的页",
            "audio": "assets/audio/c_51e9c81cc8.mp3"
          },
          {
            "char": "户",
            "pinyin": "hù",
            "phrase": "门户",
            "prompt": "门户的户",
            "audio": "assets/audio/c_f512e1af95.mp3"
          },
          {
            "char": "交",
            "pinyin": "jiāo",
            "phrase": "交给",
            "prompt": "交给的交",
            "audio": "assets/audio/c_c02864169b.mp3"
          },
          {
            "char": "父",
            "pinyin": "fù",
            "phrase": "父亲",
            "prompt": "父亲的父",
            "audio": "assets/audio/c_2d6c77ccc3.mp3"
          }
        ]
      }
    ]
  },
  {
    "id": "g2s",
    "label": "二年级上册",
    "edition": "统编版（2025年秋季修订版）",
    "status": "verified",
    "writingCount": 250,
    "recognitionCount": 0,
    "lessonCount": 35,
    "charTypeSummary": "写字表 250 字（35 课/园地）",
    "source": "国家中小学智慧教育平台统编版教材目录（经 primary-chinese-kb V1.4_20261204 核对整理）",
    "editionNote": "仅收录写字表（会写字）；其中5个语气词/量词无双字词，已补充语境提示。",
    "lessons": [
      {
        "id": "2A-L01-W",
        "unit": "第1单元",
        "title": "第1课：小蝌蚪找妈妈（会写字）",
        "lessonTitle": "第1课：小蝌蚪找妈妈",
        "category": "会写字",
        "items": [
          {
            "char": "两",
            "pinyin": "liǎng",
            "phrase": "两边",
            "prompt": "两边的两",
            "audio": "assets/audio/c_baecc0aa74.mp3"
          },
          {
            "char": "条",
            "pinyin": "tiáo",
            "phrase": "面条",
            "prompt": "面条的条",
            "audio": "assets/audio/c_79fc16598d.mp3"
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
            "phrase": "短小",
            "prompt": "短小的短",
            "audio": "assets/audio/c_de5a156b1b.mp3"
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
            "phrase": "长成",
            "prompt": "长成的成",
            "audio": "assets/audio/c_bc3992e5ca.mp3"
          }
        ]
      },
      {
        "id": "2A-L02-W",
        "unit": "第1单元",
        "title": "第2课：我是什么（会写字）",
        "lessonTitle": "第2课：我是什么",
        "category": "会写字",
        "items": [
          {
            "char": "升",
            "pinyin": "shēng",
            "phrase": "升起",
            "prompt": "升起的升",
            "audio": "assets/audio/c_519e64cff1.mp3"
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
            "phrase": "一起",
            "prompt": "一起的起",
            "audio": "assets/audio/c_8b1b39d3cb.mp3"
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
            "char": "许",
            "pinyin": "xǔ",
            "phrase": "许多",
            "prompt": "许多的许",
            "audio": "assets/audio/c_18116e0571.mp3"
          },
          {
            "char": "作",
            "pinyin": "zuò",
            "phrase": "工作",
            "prompt": "工作的作",
            "audio": "assets/audio/c_5865f47966.mp3"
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
        "id": "2A-L03-W",
        "unit": "第1单元",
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
            "phrase": "如果",
            "prompt": "如果的果",
            "audio": "assets/audio/c_04ae281521.mp3"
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
            "phrase": "告别",
            "prompt": "告别的别",
            "audio": "assets/audio/c_bb823bdad5.mp3"
          },
          {
            "char": "轻",
            "pinyin": "qīng",
            "phrase": "轻松",
            "prompt": "轻松的轻",
            "audio": "assets/audio/c_9a8539f255.mp3"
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
            "phrase": "知识",
            "prompt": "知识的识",
            "audio": "assets/audio/c_ae6a29fdc0.mp3"
          }
        ]
      },
      {
        "id": "2A-L04-W",
        "unit": "第1单元",
        "title": "语文园地1（会写字）",
        "lessonTitle": "语文园地1",
        "category": "会写字",
        "items": [
          {
            "char": "转",
            "pinyin": "zhuǎn",
            "phrase": "转晴",
            "prompt": "转晴的转",
            "audio": "assets/audio/c_b82059e716.mp3"
          },
          {
            "char": "夹",
            "pinyin": "jiā",
            "phrase": "雨夹雪",
            "prompt": "雨夹雪的夹",
            "audio": "assets/audio/c_565ea910ae.mp3"
          }
        ]
      },
      {
        "id": "2A-L05-W",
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
            "char": "块",
            "pinyin": "kuài",
            "phrase": "土块",
            "prompt": "土块的块",
            "audio": "assets/audio/c_25b07a90e2.mp3"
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
            "phrase": "花园",
            "prompt": "花园的园",
            "audio": "assets/audio/c_837f405a6b.mp3"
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
            "phrase": "队伍",
            "prompt": "队伍的队",
            "audio": "assets/audio/c_0595d0c732.mp3"
          },
          {
            "char": "领",
            "pinyin": "lǐng",
            "phrase": "红领巾",
            "prompt": "红领巾的领",
            "audio": "assets/audio/c_924af70f14.mp3"
          }
        ]
      },
      {
        "id": "2A-L06-W",
        "unit": "第2单元",
        "title": "识字2：树之歌（会写字）",
        "lessonTitle": "识字2：树之歌",
        "category": "会写字",
        "items": [
          {
            "char": "树",
            "pinyin": "shù",
            "phrase": "杨树",
            "prompt": "杨树的树",
            "audio": "assets/audio/c_f491c1a683.mp3"
          },
          {
            "char": "之",
            "pinyin": "zhī",
            "phrase": "之后",
            "prompt": "之后的之",
            "audio": "assets/audio/c_b339f616e8.mp3"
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
            "char": "化",
            "pinyin": "huà",
            "phrase": "化石",
            "prompt": "化石的化",
            "audio": "assets/audio/c_f6e44c15b7.mp3"
          },
          {
            "char": "金",
            "pinyin": "jīn",
            "phrase": "金桂",
            "prompt": "金桂的金",
            "audio": "assets/audio/c_2a99ee4091.mp3"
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
        "id": "2A-L07-W",
        "unit": "第2单元",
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
            "phrase": "彩色",
            "prompt": "彩色的彩",
            "audio": "assets/audio/c_416ed668db.mp3"
          },
          {
            "char": "丛",
            "pinyin": "cóng",
            "phrase": "丛林",
            "prompt": "丛林的丛",
            "audio": "assets/audio/c_87053d23fd.mp3"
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
            "phrase": "友好",
            "prompt": "友好的友",
            "audio": "assets/audio/c_4b938fd668.mp3"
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
            "phrase": "保护",
            "prompt": "保护的护",
            "audio": "assets/audio/c_ca4df0a323.mp3"
          }
        ]
      },
      {
        "id": "2A-L08-W",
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
            "char": "肥",
            "pinyin": "féi",
            "phrase": "肥大",
            "prompt": "肥大的肥",
            "audio": "assets/audio/c_360cdd09b7.mp3"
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
            "char": "谷",
            "pinyin": "gǔ",
            "phrase": "稻谷",
            "prompt": "稻谷的谷",
            "audio": "assets/audio/c_3205f3e218.mp3"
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
            "phrase": "初冬",
            "prompt": "初冬的初",
            "audio": "assets/audio/c_403ffa5188.mp3"
          },
          {
            "char": "年",
            "pinyin": "nián",
            "phrase": "新年",
            "prompt": "新年的年",
            "audio": "assets/audio/c_61ccb7965a.mp3"
          }
        ]
      },
      {
        "id": "2A-L09-W",
        "unit": "第2单元",
        "title": "语文园地2（会写字）",
        "lessonTitle": "语文园地2",
        "category": "会写字",
        "items": [
          {
            "char": "丑",
            "pinyin": "chǒu",
            "phrase": "丑小鸭",
            "prompt": "丑小鸭的丑",
            "audio": "assets/audio/c_3d5860afe6.mp3"
          },
          {
            "char": "诚",
            "pinyin": "chéng",
            "phrase": "真诚",
            "prompt": "真诚的诚",
            "audio": "assets/audio/c_0362bed489.mp3"
          }
        ]
      },
      {
        "id": "2A-L10-W",
        "unit": "第3单元",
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
            "phrase": "提水",
            "prompt": "提水的提",
            "audio": "assets/audio/c_b239be77cc.mp3"
          },
          {
            "char": "吗",
            "pinyin": "ma",
            "phrase": "好吗",
            "prompt": "是吗、好吗的吗",
            "audio": "assets/audio/c_dc438b7281.mp3",
            "phraseNote": "句末疑问助词，读轻声"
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
            "phrase": "大哥",
            "prompt": "大哥的哥",
            "audio": "assets/audio/c_3cf2a9a17c.mp3"
          },
          {
            "char": "秋",
            "pinyin": "qiū",
            "phrase": "秋千",
            "prompt": "秋千的秋",
            "audio": "assets/audio/c_db001fcfd0.mp3"
          },
          {
            "char": "挂",
            "pinyin": "guà",
            "phrase": "挂住",
            "prompt": "挂住的挂",
            "audio": "assets/audio/c_50bcd06b50.mp3"
          },
          {
            "char": "啊",
            "pinyin": "a",
            "phrase": "真好啊",
            "prompt": "真好啊的啊",
            "audio": "assets/audio/c_490bcb4ec6.mp3",
            "phraseNote": "句末感叹语气词，读轻声"
          }
        ]
      },
      {
        "id": "2A-L11-W",
        "unit": "第3单元",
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
            "phrase": "干活",
            "prompt": "干活的活",
            "audio": "assets/audio/c_87e29f868d.mp3"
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
            "phrase": "诉说",
            "prompt": "诉说的诉",
            "audio": "assets/audio/c_ce07ba777e.mp3"
          },
          {
            "char": "曲",
            "pinyin": "qǔ",
            "phrase": "摇篮曲",
            "prompt": "摇篮曲的曲",
            "audio": "assets/audio/c_7261d2ee90.mp3"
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
        "id": "2A-L12-W",
        "unit": "第3单元",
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
            "phrase": "牛奶",
            "prompt": "牛奶的奶",
            "audio": "assets/audio/c_e76a2a5c78.mp3"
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
            "phrase": "很好",
            "prompt": "很好的很",
            "audio": "assets/audio/c_2463f2172a.mp3"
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
            "phrase": "张开",
            "prompt": "张开的张",
            "audio": "assets/audio/c_22a2d74b69.mp3"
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
        "id": "2A-L13-W",
        "unit": "第3单元",
        "title": "语文园地3（会写字）",
        "lessonTitle": "语文园地3",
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
            "phrase": "泥人",
            "prompt": "泥人的泥",
            "audio": "assets/audio/c_60cd35b850.mp3"
          },
          {
            "char": "铁",
            "pinyin": "tiě",
            "phrase": "铁环",
            "prompt": "铁环的铁",
            "audio": "assets/audio/c_11e3ef2c66.mp3"
          },
          {
            "char": "环",
            "pinyin": "huán",
            "phrase": "铁环",
            "prompt": "铁环的环",
            "audio": "assets/audio/c_f87488db9a.mp3"
          }
        ]
      },
      {
        "id": "2A-L14-W",
        "unit": "第4单元",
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
            "phrase": "穷尽",
            "prompt": "穷尽的穷",
            "audio": "assets/audio/c_86e7120374.mp3"
          },
          {
            "char": "层",
            "pinyin": "céng",
            "phrase": "云层",
            "prompt": "云层的层",
            "audio": "assets/audio/c_9f90d45913.mp3"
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
            "phrase": "香炉",
            "prompt": "香炉的炉",
            "audio": "assets/audio/c_57d6eb8ad1.mp3"
          },
          {
            "char": "烟",
            "pinyin": "yān",
            "phrase": "烟云",
            "prompt": "烟云的烟",
            "audio": "assets/audio/c_613052802e.mp3"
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
            "phrase": "银河",
            "prompt": "银河的银",
            "audio": "assets/audio/c_8313e51424.mp3"
          }
        ]
      },
      {
        "id": "2A-L15-W",
        "unit": "第4单元",
        "title": "第8课：黄山奇石（会写字）",
        "lessonTitle": "第8课：黄山奇石",
        "category": "会写字",
        "items": [
          {
            "char": "仙",
            "pinyin": "xiān",
            "phrase": "仙人",
            "prompt": "仙人的仙",
            "audio": "assets/audio/c_fbb3cd09e6.mp3"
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
            "phrase": "巨石",
            "prompt": "巨石的巨",
            "audio": "assets/audio/c_fe3b59b769.mp3"
          },
          {
            "char": "位",
            "pinyin": "wèi",
            "phrase": "位置",
            "prompt": "位置的位",
            "audio": "assets/audio/c_b910c46081.mp3"
          },
          {
            "char": "闪",
            "pinyin": "shǎn",
            "phrase": "闪光",
            "prompt": "闪光的闪",
            "audio": "assets/audio/c_ca24010ef2.mp3"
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
        "id": "2A-L16-W",
        "unit": "第4单元",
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
            "phrase": "山区",
            "prompt": "山区的区",
            "audio": "assets/audio/c_634b55b07f.mp3"
          },
          {
            "char": "胜",
            "pinyin": "shèng",
            "phrase": "名胜",
            "prompt": "名胜的胜",
            "audio": "assets/audio/c_20ac39f059.mp3"
          },
          {
            "char": "岛",
            "pinyin": "dǎo",
            "phrase": "小岛",
            "prompt": "小岛的岛",
            "audio": "assets/audio/c_927e0b29d5.mp3"
          },
          {
            "char": "弯",
            "pinyin": "wān",
            "phrase": "弯曲",
            "prompt": "弯曲的弯",
            "audio": "assets/audio/c_500ce38647.mp3"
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
            "phrase": "中外",
            "prompt": "中外的外",
            "audio": "assets/audio/c_7c5609efd0.mp3"
          }
        ]
      },
      {
        "id": "2A-L17-W",
        "unit": "第4单元",
        "title": "第10课：葡萄沟（会写字）",
        "lessonTitle": "第10课：葡萄沟",
        "category": "会写字",
        "items": [
          {
            "char": "份",
            "pinyin": "fèn",
            "phrase": "月份",
            "prompt": "月份的份",
            "audio": "assets/audio/c_de90999e52.mp3"
          },
          {
            "char": "枝",
            "pinyin": "zhī",
            "phrase": "枝叶",
            "prompt": "枝叶的枝",
            "audio": "assets/audio/c_e79de4a73b.mp3"
          },
          {
            "char": "客",
            "pinyin": "kè",
            "phrase": "好客",
            "prompt": "好客的客",
            "audio": "assets/audio/c_28743f43a3.mp3"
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
          },
          {
            "char": "孔",
            "pinyin": "kǒng",
            "phrase": "小孔",
            "prompt": "小孔的孔",
            "audio": "assets/audio/c_1baf80b2c1.mp3"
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
        "id": "2A-L18-W",
        "unit": "第4单元",
        "title": "语文园地4（会写字）",
        "lessonTitle": "语文园地4",
        "category": "会写字",
        "items": [
          {
            "char": "号",
            "pinyin": "hào",
            "phrase": "铜号",
            "prompt": "铜号的号",
            "audio": "assets/audio/c_fc32bf7909.mp3"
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
        "id": "2A-L19-W",
        "unit": "第5单元",
        "title": "第11课：坐井观天（会写字）",
        "lessonTitle": "第11课：坐井观天",
        "category": "会写字",
        "items": [
          {
            "char": "观",
            "pinyin": "guān",
            "phrase": "坐井观天",
            "prompt": "坐井观天的观",
            "audio": "assets/audio/c_300b385c26.mp3"
          },
          {
            "char": "呀",
            "pinyin": "ya",
            "phrase": "快呀",
            "prompt": "快呀的呀",
            "audio": "assets/audio/c_c8d9a3ca9d.mp3",
            "phraseNote": "句末感叹语气词，读轻声"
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
            "phrase": "大话",
            "prompt": "大话的话",
            "audio": "assets/audio/c_21cbc5b66c.mp3"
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
            "phrase": "能够",
            "prompt": "能够的能",
            "audio": "assets/audio/c_1ff49d5ab4.mp3"
          },
          {
            "char": "信",
            "pinyin": "xìn",
            "phrase": "相信",
            "prompt": "相信的信",
            "audio": "assets/audio/c_7944ecc55a.mp3"
          }
        ]
      },
      {
        "id": "2A-L20-W",
        "unit": "第5单元",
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
            "phrase": "做事",
            "prompt": "做事的做",
            "audio": "assets/audio/c_14d7176d44.mp3"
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
            "phrase": "寒冷",
            "prompt": "寒冷的冷",
            "audio": "assets/audio/c_df29a03eca.mp3"
          },
          {
            "char": "冰",
            "pinyin": "bīng",
            "phrase": "冰雪",
            "prompt": "冰雪的冰",
            "audio": "assets/audio/c_9623943bea.mp3"
          },
          {
            "char": "亮",
            "pinyin": "liàng",
            "phrase": "天亮",
            "prompt": "天亮的亮",
            "audio": "assets/audio/c_71172b7610.mp3"
          }
        ]
      },
      {
        "id": "2A-L21-W",
        "unit": "第5单元",
        "title": "第13课：我要的是葫芦（会写字）",
        "lessonTitle": "第13课：我要的是葫芦",
        "category": "会写字",
        "items": [
          {
            "char": "种",
            "pinyin": "zhòng",
            "phrase": "种树",
            "prompt": "种树的种",
            "audio": "assets/audio/c_f0a4d7d978.mp3"
          },
          {
            "char": "棵",
            "pinyin": "kē",
            "phrase": "一棵树",
            "prompt": "一棵树的棵",
            "audio": "assets/audio/c_f906ebc77b.mp3",
            "phraseNote": "植物量词"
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
            "phrase": "次数",
            "prompt": "次数的次",
            "audio": "assets/audio/c_d807053b1b.mp3"
          },
          {
            "char": "想",
            "pinyin": "xiǎng",
            "phrase": "想法",
            "prompt": "想法的想",
            "audio": "assets/audio/c_572f10bd49.mp3"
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
            "phrase": "邻居",
            "prompt": "邻居的居",
            "audio": "assets/audio/c_c0a6f78192.mp3"
          },
          {
            "char": "吧",
            "pinyin": "ba",
            "phrase": "走吧",
            "prompt": "走吧、好吧的吧",
            "audio": "assets/audio/c_12d2371370.mp3",
            "phraseNote": "句末商量语气词，读轻声"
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
        "id": "2A-L22-W",
        "unit": "第5单元",
        "title": "语文园地5（会写字）",
        "lessonTitle": "语文园地5",
        "category": "会写字",
        "items": [
          {
            "char": "货",
            "pinyin": "huò",
            "phrase": "货船",
            "prompt": "货船的货",
            "audio": "assets/audio/c_77e1771fd0.mp3"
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
        "id": "2A-L23-W",
        "unit": "第6单元",
        "title": "第14课：八角楼上（会写字）",
        "lessonTitle": "第14课：八角楼上",
        "category": "会写字",
        "items": [
          {
            "char": "楼",
            "pinyin": "lóu",
            "phrase": "楼上",
            "prompt": "楼上的楼",
            "audio": "assets/audio/c_f05e63e25d.mp3"
          },
          {
            "char": "代",
            "pinyin": "dài",
            "phrase": "年代",
            "prompt": "年代的代",
            "audio": "assets/audio/c_a1c99150d8.mp3"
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
            "phrase": "注视",
            "prompt": "注视的视",
            "audio": "assets/audio/c_1c35a4a4c1.mp3"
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
            "phrase": "道路",
            "prompt": "道路的路",
            "audio": "assets/audio/c_139d809516.mp3"
          }
        ]
      },
      {
        "id": "2A-L24-W",
        "unit": "第6单元",
        "title": "第15课：朱德的扁担（会写字）",
        "lessonTitle": "第15课：朱德的扁担",
        "category": "会写字",
        "items": [
          {
            "char": "同",
            "pinyin": "tóng",
            "phrase": "同志",
            "prompt": "同志的同",
            "audio": "assets/audio/c_68d67f5639.mp3"
          },
          {
            "char": "志",
            "pinyin": "zhì",
            "phrase": "同志",
            "prompt": "同志的志",
            "audio": "assets/audio/c_b5f230e39d.mp3"
          },
          {
            "char": "军",
            "pinyin": "jūn",
            "phrase": "红军",
            "prompt": "红军的军",
            "audio": "assets/audio/c_755e5fefa8.mp3"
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
            "phrase": "非常",
            "prompt": "非常的常",
            "audio": "assets/audio/c_4af1c4c48c.mp3"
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
            "phrase": "每次",
            "prompt": "每次的每",
            "audio": "assets/audio/c_d8588d2e2a.mp3"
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
          },
          {
            "char": "戴",
            "pinyin": "dài",
            "phrase": "戴帽子",
            "prompt": "戴帽子的戴",
            "audio": "assets/audio/c_6684749d3b.mp3"
          }
        ]
      },
      {
        "id": "2A-L25-W",
        "unit": "第6单元",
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
            "phrase": "难忘",
            "prompt": "难忘的忘",
            "audio": "assets/audio/c_e50eb8de86.mp3"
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
            "phrase": "总理",
            "prompt": "总理的理",
            "audio": "assets/audio/c_41bca6a09e.mp3"
          },
          {
            "char": "串",
            "pinyin": "chuàn",
            "phrase": "串门",
            "prompt": "串门的串",
            "audio": "assets/audio/c_50f31b1795.mp3"
          },
          {
            "char": "裤",
            "pinyin": "kù",
            "phrase": "长裤",
            "prompt": "长裤的裤",
            "audio": "assets/audio/c_bf3b1e5c77.mp3"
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
        "id": "2A-L26-W",
        "unit": "第6单元",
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
            "phrase": "由于",
            "prompt": "由于的由",
            "audio": "assets/audio/c_9f514e3e6a.mp3"
          },
          {
            "char": "于",
            "pinyin": "yú",
            "phrase": "由于",
            "prompt": "由于的于",
            "audio": "assets/audio/c_e59e1db8d4.mp3"
          },
          {
            "char": "员",
            "pinyin": "yuán",
            "phrase": "共产党员",
            "prompt": "共产党员的员",
            "audio": "assets/audio/c_c579f59b54.mp3"
          },
          {
            "char": "被",
            "pinyin": "bèi",
            "phrase": "被捕",
            "prompt": "被捕的被",
            "audio": "assets/audio/c_9b4287fca6.mp3"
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
            "phrase": "岁数",
            "prompt": "岁数的岁",
            "audio": "assets/audio/c_c539842e5d.mp3"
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
            "phrase": "消息",
            "prompt": "消息的息",
            "audio": "assets/audio/c_dab27d00d7.mp3"
          }
        ]
      },
      {
        "id": "2A-L27-W",
        "unit": "第6单元",
        "title": "语文园地6（会写字）",
        "lessonTitle": "语文园地6",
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
        "id": "2A-L28-W",
        "unit": "第7单元",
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
            "phrase": "灭火",
            "prompt": "灭火的灭",
            "audio": "assets/audio/c_f789419b29.mp3"
          },
          {
            "char": "舟",
            "pinyin": "zhōu",
            "phrase": "孤舟",
            "prompt": "孤舟的舟",
            "audio": "assets/audio/c_30b0d26b4a.mp3"
          },
          {
            "char": "独",
            "pinyin": "dú",
            "phrase": "独自",
            "prompt": "独自的独",
            "audio": "assets/audio/c_70789c7f0b.mp3"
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
            "phrase": "相似",
            "prompt": "相似的似",
            "audio": "assets/audio/c_eb76f9f1af.mp3"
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
            "phrase": "低头",
            "prompt": "低头的低",
            "audio": "assets/audio/c_c1ef5c70e8.mp3"
          }
        ]
      },
      {
        "id": "2A-L29-W",
        "unit": "第7单元",
        "title": "第19课：雾在哪里（会写字）",
        "lessonTitle": "第19课：雾在哪里",
        "category": "会写字",
        "items": [
          {
            "char": "论",
            "pinyin": "lùn",
            "phrase": "无论",
            "prompt": "无论的论",
            "audio": "assets/audio/c_3b4f4bb127.mp3"
          },
          {
            "char": "船",
            "pinyin": "chuán",
            "phrase": "船只",
            "prompt": "船只的船",
            "audio": "assets/audio/c_cd62d6225f.mp3"
          },
          {
            "char": "猫",
            "pinyin": "māo",
            "phrase": "熊猫",
            "prompt": "熊猫的猫",
            "audio": "assets/audio/c_aa7e212cec.mp3"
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
            "phrase": "散步",
            "prompt": "散步的步",
            "audio": "assets/audio/c_202ee86090.mp3"
          },
          {
            "char": "失",
            "pinyin": "shī",
            "phrase": "消失",
            "prompt": "消失的失",
            "audio": "assets/audio/c_a439949f13.mp3"
          }
        ]
      },
      {
        "id": "2A-L30-W",
        "unit": "第7单元",
        "title": "第20课：雪孩子（会写字）",
        "lessonTitle": "第20课：雪孩子",
        "category": "会写字",
        "items": [
          {
            "char": "要",
            "pinyin": "yào",
            "phrase": "要紧",
            "prompt": "要紧的要",
            "audio": "assets/audio/c_1b60308e55.mp3"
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
            "phrase": "闭上",
            "prompt": "闭上的闭",
            "audio": "assets/audio/c_0abc4cd716.mp3"
          },
          {
            "char": "忙",
            "pinyin": "máng",
            "phrase": "连忙",
            "prompt": "连忙的忙",
            "audio": "assets/audio/c_83cb5b6d2b.mp3"
          },
          {
            "char": "谁",
            "pinyin": "shuí",
            "phrase": "谁知",
            "prompt": "谁知的谁",
            "audio": "assets/audio/c_9f22420257.mp3"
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
        "id": "2A-L31-W",
        "unit": "第7单元",
        "title": "语文园地7（会写字）",
        "lessonTitle": "语文园地7",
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
            "phrase": "车库",
            "prompt": "车库的库",
            "audio": "assets/audio/c_e11cdc3106.mp3"
          }
        ]
      },
      {
        "id": "2A-L32-W",
        "unit": "第8单元",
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
            "phrase": "极好",
            "prompt": "极好的极",
            "audio": "assets/audio/c_fd34f28906.mp3"
          },
          {
            "char": "送",
            "pinyin": "sòng",
            "phrase": "送给",
            "prompt": "送给的送",
            "audio": "assets/audio/c_801a0e843b.mp3"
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
            "phrase": "收获",
            "prompt": "收获的收",
            "audio": "assets/audio/c_b89cacd52e.mp3"
          },
          {
            "char": "接",
            "pinyin": "jiē",
            "phrase": "接住",
            "prompt": "接住的接",
            "audio": "assets/audio/c_de4cbdfcf0.mp3"
          }
        ]
      },
      {
        "id": "2A-L33-W",
        "unit": "第8单元",
        "title": "第22课：纸船和风筝（会写字）",
        "lessonTitle": "第22课：纸船和风筝",
        "category": "会写字",
        "items": [
          {
            "char": "纸",
            "pinyin": "zhǐ",
            "phrase": "纸船",
            "prompt": "纸船的纸",
            "audio": "assets/audio/c_377e8a178f.mp3"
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
            "phrase": "长线",
            "prompt": "长线的线",
            "audio": "assets/audio/c_bf78b3a9c2.mp3"
          },
          {
            "char": "吵",
            "pinyin": "chǎo",
            "phrase": "争吵",
            "prompt": "争吵的吵",
            "audio": "assets/audio/c_db76551c13.mp3"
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
            "phrase": "接受",
            "prompt": "接受的受",
            "audio": "assets/audio/c_6715338b5d.mp3"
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
            "phrase": "哭声",
            "prompt": "哭声的哭",
            "audio": "assets/audio/c_8f9e75c9f4.mp3"
          }
        ]
      },
      {
        "id": "2A-L34-W",
        "unit": "第8单元",
        "title": "第23课：快乐的小河（会写字）",
        "lessonTitle": "第23课：快乐的小河",
        "category": "会写字",
        "items": [
          {
            "char": "游",
            "pinyin": "yóu",
            "phrase": "游戏",
            "prompt": "游戏的游",
            "audio": "assets/audio/c_73b7fc0a0b.mp3"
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
            "phrase": "可爱",
            "prompt": "可爱的爱",
            "audio": "assets/audio/c_3bb88c1879.mp3"
          },
          {
            "char": "呢",
            "pinyin": "ne",
            "phrase": "着呢",
            "prompt": "着呢的呢",
            "audio": "assets/audio/c_6605621b74.mp3"
          },
          {
            "char": "跳",
            "pinyin": "tiào",
            "phrase": "跳水",
            "prompt": "跳水的跳",
            "audio": "assets/audio/c_151f298b18.mp3"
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
        "id": "2A-L35-W",
        "unit": "第8单元",
        "title": "语文园地8（会写字）",
        "lessonTitle": "语文园地8",
        "category": "会写字",
        "items": [
          {
            "char": "狼",
            "pinyin": "láng",
            "phrase": "大灰狼",
            "prompt": "大灰狼的狼",
            "audio": "assets/audio/c_e495e899c3.mp3"
          },
          {
            "char": "蛇",
            "pinyin": "shé",
            "phrase": "青蛇",
            "prompt": "青蛇的蛇",
            "audio": "assets/audio/c_7a76e9f999.mp3"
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
