/**
 * 小学生家长减负工作台 · 核心应用逻辑
 * 包含：人教版生字帖排版、口算100题生成、普通话报听写引擎、数学概念可视化实验
 */

// ----------------------------------------------------
// 1. 人教版教材生字词库数据
// ----------------------------------------------------
const TEXTBOOK_DATA = {
  g1s: [
    { title: "识字1: 天地人", words: ["天", "地", "人", "你", "我", "他"], pinyin: ["tiān", "dì", "rén", "nǐ", "wǒ", "tā"] },
    { title: "识字2: 金木水火土", words: ["一", "二", "三", "四", "五", "上", "下"], pinyin: ["yī", "èr", "sān", "sì", "wǔ", "shàng", "xià"] },
    { title: "识字3: 口耳目", words: ["口", "耳", "目", "手", "足", "站", "坐"], pinyin: ["kǒu", "ěr", "mù", "shǒu", "zú", "zhàn", "zuò"] },
    { title: "识字4: 日月水火", words: ["日", "月", "水", "火", "山", "石", "田", "禾"], pinyin: ["rì", "yuè", "shuǐ", "huǒ", "shān", "shí", "tián", "hé"] }
  ],
  g1x: [
    { title: "第一单元 课文1: 春夏秋冬", words: ["春", "风", "冬", "雪", "花", "飞", "入"], pinyin: ["chūn", "fēng", "dōng", "xuě", "huā", "fēi", "rù"] },
    { title: "第一单元 课文2: 姓氏歌", words: ["姓", "什", "么", "双", "国", "王", "方"], pinyin: ["xìng", "shén", "me", "shuāng", "guó", "wáng", "fāng"] },
    { title: "第一单元 课文3: 小青蛙", words: ["青", "清", "气", "晴", "情", "请", "生"], pinyin: ["qīng", "qīng", "qì", "qíng", "qíng", "qǐng", "shēng"] },
    { title: "第二单元 课文1: 吃水不忘挖井人", words: ["吃", "叫", "主", "江", "住", "没", "以"], pinyin: ["chī", "jiào", "zhǔ", "jiāng", "zhù", "méi", "yǐ"] },
    { title: "第二单元 课文2: 我多想去看看", words: ["会", "走", "门", "广", "北", "京", "安"], pinyin: ["huì", "zǒu", "mén", "guǎng", "běi", "jīng", "ān"] }
  ],
  g2s: [
    { title: "第一单元: 小蝌蚪找妈妈", words: ["两", "哪", "宽", "顶", "眼", "睛", "肚", "皮", "孩", "跳"], pinyin: ["liǎng", "nǎ", "kuān", "dǐng", "yǎn", "jīng", "dù", "pí", "hái", "tiào"] },
    { title: "第一单元: 我是什么", words: ["变", "极", "片", "傍", "晚", "洋", "海", "作", "坏", "给"], pinyin: ["biàn", "jí", "piàn", "bàng", "wǎn", "yáng", "hǎi", "zuò", "huài", "gěi"] },
    { title: "第二单元: 场景歌", words: ["处", "园", "桥", "群", "队", "旗", "铜", "号", "领", "巾"], pinyin: ["chù", "yuán", "qiáo", "qún", "duì", "qí", "tóng", "hào", "lǐng", "jīn"] }
  ],
  g2x: [
    { title: "第一单元: 古诗二首(村居/咏柳)", words: ["诗", "村", "童", "碧", "妆", "绿", "丝", "剪"], pinyin: ["shī", "cūn", "tóng", "bì", "zhuāng", "lǜ", "sī", "jiǎn"] },
    { title: "第一单元: 找春天", words: ["冲", "寻", "姑", "娘", "吐", "柳", "荡", "桃", "杏"], pinyin: ["chōng", "xún", "gū", "niáng", "tǔ", "liǔ", "dàng", "táo", "xìng"] },
    { title: "第二单元: 雷锋叔叔你在哪里", words: ["锋", "昨", "冒", "留", "弯", "背", "洒", "温", "暖"], pinyin: ["fēng", "zuó", "mào", "liú", "wān", "bèi", "sǎ", "wēn", "nuǎn"] }
  ],
  g3s: [
    { title: "第一单元: 大青树下的小学", words: ["晨", "绒", "球", "汉", "艳", "服", "装", "扮", "读", "静"], pinyin: ["chén", "róng", "qiú", "hàn", "yàn", "fú", "zhuāng", "bàn", "dú", "jìng"] },
    { title: "第一单元: 花的学校", words: ["落", "荒", "笛", "舞", "狂", "罚", "假", "互", "所", "够"], pinyin: ["luò", "huāng", "dí", "wǔ", "kuáng", "fá", "jiǎ", "hù", "suǒ", "gòu"] }
  ],
  g3x: [
    { title: "第一单元: 古诗三首(绝句/惠崇)", words: ["融", "燕", "鸳", "鸯", "惠", "崇", "芦", "芽", "短", "梅"], pinyin: ["róng", "yàn", "yuān", "yāng", "huì", "chóng", "lú", "yá", "duǎn", "méi"] },
    { title: "第一单元: 燕子", words: ["凑", "拂", "集", "聚", "形", "掠", "偶", "尔", "沾", "倦"], pinyin: ["còu", "fú", "jí", "jù", "xíng", "lüè", "ǒu", "ěr", "zhān", "juàn"] }
  ]
};

// ----------------------------------------------------
// 2. 页面交互控制与 Tab 切换
// ----------------------------------------------------
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active', 'border-indigo-600', 'text-indigo-600');
    btn.classList.add('border-transparent', 'text-slate-600');
  });

  const activeContent = document.getElementById(`section-${tabId}`);
  const activeBtn = document.getElementById(`tab-${tabId}`);
  if (activeContent) activeContent.classList.remove('hidden');
  if (activeBtn) {
    activeBtn.classList.add('active', 'border-indigo-600', 'text-indigo-600');
    activeBtn.classList.remove('border-transparent', 'text-slate-600');
  }

  // 切换后的即时刷新
  if (tabId === 'zitie') renderZitie();
  if (tabId === 'math') {
    if (currentMathProblems.length === 0) generateMathProblems();
  }
  if (tabId === 'lab') {
    updateClockFromSlider();
    updateFraction();
    solveJiTu();
  }
}

// ----------------------------------------------------
// 3. 生字帖模块 (Zitie Module)
// ----------------------------------------------------
function onGradeChange() {
  const grade = document.getElementById('zt-grade').value;
  const lessonSelect = document.getElementById('zt-lesson');
  const customWrap = document.getElementById('zt-custom-wrap');

  if (grade === 'custom') {
    lessonSelect.innerHTML = '<option value="custom">自定义输入模式</option>';
    lessonSelect.disabled = true;
    customWrap.classList.remove('hidden');
  } else {
    customWrap.classList.add('hidden');
    lessonSelect.disabled = false;
    lessonSelect.innerHTML = '';
    const lessons = TEXTBOOK_DATA[grade] || [];
    lessons.forEach((l, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = l.title;
      lessonSelect.appendChild(opt);
    });
  }
  renderZitie();
}

function onLessonChange() {
  renderZitie();
}

function renderZitie() {
  const grade = document.getElementById('zt-grade').value;
  const container = document.getElementById('zt-rows-container');
  const gridType = document.getElementById('zt-grid-type').value; // 'mi' or 'tian'
  const mode = document.getElementById('zt-mode').value; // 'trace-half', 'trace-full', 'blank'

  let words = [];
  let pinyins = [];
  let title = "部编人教版小学语文 · 同步生字练字帖";
  let subtitle = "规范汉字每日书写打卡";

  if (grade === 'custom') {
    const raw = document.getElementById('zt-custom-text').value.trim() || "好好学习天天向上";
    // 过滤只保留汉字
    const chars = raw.match(/[\u4e00-\u9fa5]/g) || ["好", "学", "习"];
    words = chars.slice(0, 10);
    pinyins = words.map(() => "");
    title = "自定义精选题集 · 汉字描红练字帖";
    subtitle = `共选取 ${words.length} 个汉字 · 建议每字练满一整行`;
  } else {
    const lessons = TEXTBOOK_DATA[grade] || [];
    const lessonIdx = parseInt(document.getElementById('zt-lesson').value) || 0;
    const curLesson = lessons[lessonIdx] || lessons[0];
    if (curLesson) {
      words = curLesson.words;
      pinyins = curLesson.pinyin || [];
      title = `部编人教版语文 · ${document.getElementById('zt-grade').selectedOptions[0].text}`;
      subtitle = `${curLesson.title} · 生字书写每日训练`;
    }
  }

  document.getElementById('zt-print-title').textContent = title;
  document.getElementById('zt-print-subtitle').textContent = subtitle;

  container.innerHTML = '';

  words.forEach((char, idx) => {
    const py = pinyins[idx] || "";
    const row = document.createElement('div');
    row.className = "flex items-center space-x-2 pb-2 border-b border-slate-100 last:border-b-0";

    // 左侧汉字标签
    const labelBox = document.createElement('div');
    labelBox.className = "w-16 sm:w-20 text-center flex-shrink-0";
    labelBox.innerHTML = `
      <div class="text-xs text-rose-600 font-mono font-medium">${py}</div>
      <div class="text-2xl font-bold text-slate-800 kaiti-font leading-tight">${char}</div>
    `;
    row.appendChild(labelBox);

    // 格子容器 (一行 7 个格子)
    const gridWrap = document.createElement('div');
    gridWrap.className = "flex flex-wrap sm:flex-nowrap";

    const totalCells = 7;
    for (let c = 0; c < totalCells; c++) {
      const cell = document.createElement('div');
      cell.className = `grid-cell ${gridType === 'mi' ? 'grid-mi' : 'grid-tian'}`;

      if (gridType === 'mi') {
        const d1 = document.createElement('div');
        d1.className = 'grid-mi-diag1';
        const d2 = document.createElement('div');
        d2.className = 'grid-mi-diag2';
        cell.appendChild(d1);
        cell.appendChild(d2);
      }

      // 决定格子中是否放字
      let charSpan = null;
      if (c === 0) {
        // 第一格：实心标准示范
        charSpan = document.createElement('span');
        charSpan.className = 'char-main char-solid';
        charSpan.textContent = char;
      } else if (mode === 'trace-full') {
        // 全行描红
        charSpan = document.createElement('span');
        charSpan.className = 'char-main char-trace';
        charSpan.textContent = char;
      } else if (mode === 'trace-half') {
        // 前 3 格描红，后面空白
        if (c <= 3) {
          charSpan = document.createElement('span');
          charSpan.className = 'char-main char-trace';
          charSpan.textContent = char;
        }
      }
      // blank 模式：除了第0格，全部空白

      if (charSpan) cell.appendChild(charSpan);
      gridWrap.appendChild(cell);
    }

    row.appendChild(gridWrap);
    container.appendChild(row);
  });
}

// ----------------------------------------------------
// 4. 口算 100 题与答案生成器 (Math Module)
// ----------------------------------------------------
let currentMathProblems = [];

function generateMathProblems() {
  const type = document.getElementById('math-type').value;
  const count = parseInt(document.getElementById('math-count').value) || 100;
  const container = document.getElementById('math-problems-grid');
  const answersGrid = document.getElementById('math-answers-grid');

  currentMathProblems = [];

  for (let i = 0; i < count; i++) {
    let prob = createMathItem(type);
    currentMathProblems.push(prob);
  }

  // 渲染题目
  container.innerHTML = '';
  currentMathProblems.forEach((p, index) => {
    const item = document.createElement('div');
    item.className = "flex items-center justify-between py-1.5 px-2 bg-slate-50/50 sm:bg-transparent rounded border border-slate-100 sm:border-0";
    item.innerHTML = `
      <span class="text-xs text-slate-400 font-sans w-6 flex-shrink-0">${index + 1}.</span>
      <span class="font-semibold text-slate-800 tracking-wide flex-1">${p.expr} = </span>
      <span class="w-10 border-b border-slate-400 inline-block text-center text-indigo-600 font-bold"></span>
    `;
    container.appendChild(item);
  });

  // 渲染答案卡
  answersGrid.innerHTML = '';
  currentMathProblems.forEach((p, idx) => {
    const ansItem = document.createElement('div');
    ansItem.innerHTML = `<span class="text-slate-400 text-[10px]">${idx + 1}:</span> <b>${p.ans}</b>`;
    answersGrid.appendChild(ansItem);
  });

  // 更新标题描述
  document.getElementById('math-sheet-title').textContent = `小学数学口算打卡速算卡 (${count}题)`;
}

function createMathItem(type) {
  let a, b, op, expr, ans;

  if (type === '1-add-10') {
    op = Math.random() > 0.5 ? '+' : '-';
    if (op === '+') {
      a = Math.floor(Math.random() * 8) + 1;
      b = Math.floor(Math.random() * (10 - a)) + 1;
      ans = a + b;
    } else {
      a = Math.floor(Math.random() * 9) + 2;
      b = Math.floor(Math.random() * (a - 1)) + 1;
      ans = a - b;
    }
  } else if (type === '1-add-20') {
    op = Math.random() > 0.5 ? '+' : '-';
    if (op === '+') {
      // 进位加法凑十
      a = Math.floor(Math.random() * 9) + 2;
      b = Math.floor(Math.random() * (19 - a)) + 1;
      ans = a + b;
    } else {
      // 退位减法破十
      a = Math.floor(Math.random() * 9) + 11;
      b = Math.floor(Math.random() * 9) + 1;
      ans = a - b;
    }
  } else if (type === '1-mix-20') {
    a = Math.floor(Math.random() * 8) + 3;
    b = Math.floor(Math.random() * 6) + 1;
    let c = Math.floor(Math.random() * 5) + 1;
    let sign1 = Math.random() > 0.5 ? '+' : '-';
    let sign2 = Math.random() > 0.5 ? '+' : '-';
    let mid = sign1 === '+' ? a + b : a - b;
    if (mid < 0) { mid = a + b; sign1 = '+'; }
    if (sign2 === '-' && mid - c < 0) sign2 = '+';
    ans = sign2 === '+' ? mid + c : mid - c;
    return { expr: `${a} ${sign1} ${b} ${sign2} ${c}`, ans };
  } else if (type === '2-add-100') {
    op = Math.random() > 0.5 ? '+' : '-';
    if (op === '+') {
      a = Math.floor(Math.random() * 50) + 10;
      b = Math.floor(Math.random() * (99 - a)) + 1;
      ans = a + b;
    } else {
      a = Math.floor(Math.random() * 70) + 25;
      b = Math.floor(Math.random() * (a - 10)) + 5;
      ans = a - b;
    }
  } else if (type === '2-mult-table') {
    a = Math.floor(Math.random() * 9) + 1;
    b = Math.floor(Math.random() * 9) + 1;
    op = '×';
    ans = a * b;
  } else if (type === '2-div-table') {
    b = Math.floor(Math.random() * 8) + 2;
    ans = Math.floor(Math.random() * 9) + 1;
    a = b * ans;
    op = '÷';
  } else if (type === '3-mult-2x1') {
    a = Math.floor(Math.random() * 80) + 12;
    b = Math.floor(Math.random() * 7) + 2;
    op = '×';
    ans = a * b;
  } else if (type === '3-div-remain') {
    b = Math.floor(Math.random() * 7) + 3;
    let q = Math.floor(Math.random() * 8) + 2;
    let r = Math.floor(Math.random() * (b - 1)) + 1;
    a = b * q + r;
    return { expr: `${a} ÷ ${b}`, ans: `${q}余${r}` };
  } else {
    // 默认两位数运算
    a = Math.floor(Math.random() * 40) + 10;
    b = Math.floor(Math.random() * 40) + 5;
    op = '+';
    ans = a + b;
  }

  expr = `${a} ${op} ${b}`;
  return { expr, ans };
}

function toggleAnswers() {
  const show = document.getElementById('math-show-answers').checked;
  const card = document.getElementById('math-answers-card');
  if (show) card.classList.remove('hidden');
  else card.classList.add('hidden');
}

// ----------------------------------------------------
// 5. 自动标准普通话报听写引擎 (Dictation Module)
// ----------------------------------------------------
let dicWords = [];
let dicIndex = 0;
let isDicPlaying = false;
let dicTimer = null;
let mistakeWords = new Set();

function onDicGradeChange() {
  const g = document.getElementById('dic-grade').value;
  const lessonSelect = document.getElementById('dic-lesson');
  const customBox = document.getElementById('dic-custom-box');

  if (g === 'custom') {
    lessonSelect.disabled = true;
    lessonSelect.innerHTML = '<option>手动输入模式</option>';
    customBox.classList.remove('hidden');
  } else {
    lessonSelect.disabled = false;
    customBox.classList.add('hidden');
    lessonSelect.innerHTML = '';
    const lessons = TEXTBOOK_DATA[g] || [];
    lessons.forEach((l, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = l.title;
      lessonSelect.appendChild(opt);
    });
  }
  loadDicWords();
}

function onDicLessonChange() {
  loadDicWords();
}

function loadDicWords() {
  const g = document.getElementById('dic-grade').value;
  if (g === 'custom') {
    const raw = document.getElementById('dic-custom-words').value.trim() || "春风 飞入 花草 左右 阳光 红花 清水";
    dicWords = raw.split(/\s+/).filter(Boolean);
  } else {
    const lessons = TEXTBOOK_DATA[g] || [];
    const idx = parseInt(document.getElementById('dic-lesson').value) || 0;
    const cur = lessons[idx] || lessons[0];
    dicWords = cur ? cur.words : ["春", "风", "花", "雪"];
  }

  dicIndex = 0;
  updateDicUI();
}

function updateDicUI() {
  if (dicWords.length === 0) return;
  const currentWord = dicWords[dicIndex] || "";
  document.getElementById('dic-current-display').textContent = currentWord;
  document.getElementById('dic-progress-text').textContent = `第 ${dicIndex + 1} / ${dicWords.length} 个词`;
  document.getElementById('dic-pinyin-display').textContent = `准备书写，听清发音`;
  
  const pct = Math.round(((dicIndex + 1) / dicWords.length) * 100);
  document.getElementById('dic-progress-bar').style.width = `${pct}%`;
}

function toggleDictation() {
  if (isDicPlaying) {
    pauseDictation();
  } else {
    startDictation();
  }
}

function startDictation() {
  if (dicWords.length === 0) loadDicWords();
  isDicPlaying = true;
  document.getElementById('dic-play-label').textContent = "暂停听写";
  document.getElementById('dic-play-btn').className = "px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center space-x-2";
  playCurrentWord();
}

function pauseDictation() {
  isDicPlaying = false;
  if (dicTimer) clearTimeout(dicTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  document.getElementById('dic-play-label').textContent = "继续听写";
  document.getElementById('dic-play-btn').className = "px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center space-x-2";
}

function playCurrentWord() {
  if (!isDicPlaying) return;
  if (dicIndex >= dicWords.length) {
    // 听写完成
    isDicPlaying = false;
    document.getElementById('dic-current-display').textContent = "🎉 听写完成！";
    document.getElementById('dic-pinyin-display').textContent = "请家长核对批改或查看错词记录";
    document.getElementById('dic-play-label').textContent = "重新开始";
    return;
  }

  updateDicUI();
  const word = dicWords[dicIndex];
  const repeatCount = parseInt(document.getElementById('dic-repeat').value) || 2;
  const intervalSeconds = parseInt(document.getElementById('dic-interval').value) || 8;

  speakWord(word, repeatCount, () => {
    if (!isDicPlaying) return;
    if (intervalSeconds > 0) {
      document.getElementById('dic-pinyin-display').textContent = `书写等待中 (${intervalSeconds}秒)...`;
      dicTimer = setTimeout(() => {
        dicIndex++;
        playCurrentWord();
      }, intervalSeconds * 1000);
    } else {
      document.getElementById('dic-pinyin-display').textContent = `手动模式：写完后点击【下一词】`;
    }
  });
}

function speakWord(text, times, onFinish) {
  if (!('speechSynthesis' in window)) {
    alert("您的浏览器暂不支持系统语音合成，请在 Chrome 或微信内置浏览器中打开。");
    if (onFinish) onFinish();
    return;
  }

  let count = 0;
  function speakOnce() {
    count++;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.85; // 稍微放慢语速适合小学生
    utterance.pitch = 1.0;

    utterance.onend = () => {
      if (count < times && isDicPlaying) {
        setTimeout(speakOnce, 1200); // 重复间隔1.2秒
      } else {
        if (onFinish) onFinish();
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  speakOnce();
}

function dicNext() {
  if (dicIndex < dicWords.length - 1) {
    dicIndex++;
    updateDicUI();
    if (isDicPlaying) {
      if (dicTimer) clearTimeout(dicTimer);
      playCurrentWord();
    }
  }
}

function dicPrev() {
  if (dicIndex > 0) {
    dicIndex--;
    updateDicUI();
    if (isDicPlaying) {
      if (dicTimer) clearTimeout(dicTimer);
      playCurrentWord();
    }
  }
}

function markCurrentAsMistake() {
  const cur = dicWords[dicIndex];
  if (!cur) return;
  mistakeWords.add(cur);
  const mistakeBox = document.getElementById('dic-mistake-box');
  const mistakeCount = document.getElementById('dic-mistake-count');
  const mistakeTags = document.getElementById('dic-mistake-tags');

  mistakeBox.classList.remove('hidden');
  mistakeCount.textContent = mistakeWords.size;

  mistakeTags.innerHTML = '';
  mistakeWords.forEach(w => {
    const tag = document.createElement('span');
    tag.className = "bg-rose-100 text-rose-800 px-2.5 py-1 rounded-lg border border-rose-200";
    tag.textContent = w;
    mistakeTags.appendChild(tag);
  });
}

function exportMistakeToZitie() {
  if (mistakeWords.size === 0) return;
  switchTab('zitie');
  document.getElementById('zt-grade').value = 'custom';
  onGradeChange();
  document.getElementById('zt-custom-text').value = Array.from(mistakeWords).join(' ');
  renderZitie();
}

// ----------------------------------------------------
// 6. 数学概念具象化实验室 (Math Lab Module)
// ----------------------------------------------------
// 实验 1: 钟表与角度
function updateClockFromSlider() {
  const totalMin = parseInt(document.getElementById('clock-slider').value) || 0;
  const hours = Math.floor(totalMin / 60) % 12;
  const minutes = totalMin % 60;

  const hh = String(hours === 0 ? 12 : hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  document.getElementById('clock-time-text').textContent = `${hh}:${mm}`;

  // 角度计算
  const minuteAngle = minutes * 6; // 每分钟6度
  const hourAngle = (hours + minutes / 60) * 30; // 每小时30度

  // 两针夹角 (小于等于180度)
  let diff = Math.abs(minuteAngle - hourAngle);
  if (diff > 180) diff = 360 - diff;
  diff = Math.round(diff);

  let angleDesc = `${diff}°`;
  if (diff === 90) angleDesc += " (直角)";
  else if (diff < 90) angleDesc += " (锐角)";
  else if (diff === 180) angleDesc += " (平角)";
  else angleDesc += " (钝角)";

  document.getElementById('clock-angle-text').textContent = angleDesc;

  // 旋转 SVG 指针
  const hHand = document.getElementById('clock-hour-hand');
  const mHand = document.getElementById('clock-minute-hand');
  if (hHand && mHand) {
    hHand.setAttribute('transform', `rotate(${hourAngle} 100 100)`);
    mHand.setAttribute('transform', `rotate(${minuteAngle} 100 100)`);
  }
}

// 实验 2: 分数切饼
function updateFraction() {
  const denom = parseInt(document.getElementById('frac-denom').value) || 4;
  const numInput = document.getElementById('frac-num');
  numInput.max = denom;
  if (parseInt(numInput.value) > denom) numInput.value = denom;
  const num = parseInt(numInput.value) || 1;

  document.getElementById('frac-denom-text').textContent = `${denom} 份`;
  document.getElementById('frac-num-text').textContent = `${num} 份`;
  document.getElementById('frac-display-val').textContent = `${num} / ${denom}`;
  const pct = Math.round((num / denom) * 100);
  document.getElementById('frac-percent-val').textContent = `${pct}%`;

  // 绘制 SVG 扇区
  const svg = document.getElementById('fraction-svg');
  svg.innerHTML = '';
  const cx = 100, cy = 100, r = 85;

  for (let i = 0; i < denom; i++) {
    const startAngle = (i * 360 / denom) - 90;
    const endAngle = ((i + 1) * 360 / denom) - 90;
    const isSelected = i < num;

    const x1 = cx + r * Math.cos(Math.PI * startAngle / 180);
    const y1 = cy + r * Math.sin(Math.PI * startAngle / 180);
    const x2 = cx + r * Math.cos(Math.PI * endAngle / 180);
    const y2 = cy + r * Math.sin(Math.PI * endAngle / 180);

    const largeArc = (endAngle - startAngle > 180) ? 1 : 0;
    const pathD = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('fill', isSelected ? '#10b981' : '#f1f5f9');
    path.setAttribute('stroke', '#ffffff');
    path.setAttribute('stroke-width', '2');
    svg.appendChild(path);
  }

  // 中心圆点装饰
  const centerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  centerCircle.setAttribute('cx', cx);
  centerCircle.setAttribute('cy', cy);
  centerCircle.setAttribute('r', '8');
  centerCircle.setAttribute('fill', '#ffffff');
  svg.appendChild(centerCircle);
}

// 实验 3: 鸡兔同笼
function solveJiTu() {
  const heads = parseInt(document.getElementById('jr-heads').value) || 8;
  const legs = parseInt(document.getElementById('jr-legs').value) || 26;
  const solBox = document.getElementById('jr-solution');

  // 鸡2只脚，兔4只脚
  // 假设全是鸡：脚 = heads * 2
  const fakeLegs = heads * 2;
  const diffLegs = legs - fakeLegs;

  if (legs % 2 !== 0 || legs < heads * 2 || legs > heads * 4) {
    solBox.innerHTML = `<span class="text-rose-600 font-bold">⚠️ 无效输入：脚数必须是偶数，且需在 ${heads * 2} ~ ${heads * 4} 只之间。</span>`;
    return;
  }

  const rabbits = diffLegs / 2;
  const chickens = heads - rabbits;

  solBox.innerHTML = `
    <div class="font-bold text-amber-900 border-b border-amber-200/60 pb-1 mb-1">
      计算结果：兔子 <b>${rabbits}</b> 只，小鸡 <b>${chickens}</b> 只
    </div>
    <ol class="list-decimal list-inside space-y-1 text-slate-600">
      <li><b>假设全是鸡</b>：${heads} 只鸡共有 ${heads} × 2 = <b>${fakeLegs}</b> 只脚。</li>
      <li><b>对比实际脚数</b>：多出了 ${legs} - ${fakeLegs} = <b>${diffLegs}</b> 只脚。</li>
      <li><b>把鸡变成兔子</b>：每只兔子多 2 只脚，故兔有 ${diffLegs} ÷ 2 = <b>${rabbits}</b> 只。</li>
      <li><b>求出鸡的数量</b>：${heads} - ${rabbits} = <b>${chickens}</b> 只鸡。</li>
    </ol>
  `;
}

// ----------------------------------------------------
// 7. 页面初始加载执行
// ----------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  onGradeChange();
  onDicGradeChange();
  generateMathProblems();
  updateClockFromSlider();
  updateFraction();
  solveJiTu();
});
